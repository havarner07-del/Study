const {chromium}=require('playwright');
// Runs the page in a browser with stand-ins for saving and for Claude.
const DECKS='data/users/u1',CARDS=DECKS+'/lists/cards';
(async()=>{const b=await chromium.launch();
const ok=(n,v)=>{console.log(v?'ok  ':'FAIL',n);if(!v)process.exitCode=1};
const open=async(seed,size)=>{const p=await(await b.newContext({viewport:size})).newPage();p.setDefaultTimeout(4000);p.on('pageerror',e=>ok('page error '+e.message,false));
 await p.route(/googleapis|gstatic/,r=>r.abort());
 await p.addInitScript(seed=>{const st=window.__st=seed,ls=[];const snap=k=>({metadata:{fromCache:false},docs:Object.entries(st[k]||{}).map(([id,v])=>({id,exists:true,data:()=>Object.freeze(v)}))});
  const fire=k=>ls.filter(l=>l[0]===k).forEach(l=>l[1](snap(k)));
  const db={collection:k=>({onSnapshot:f=>{ls.push([k,f]);setTimeout(()=>f(snap(k)),50)},doc:id=>({set:async v=>{(st[k]??={})[id]=JSON.parse(JSON.stringify(v));fire(k)},delete:async()=>{delete st[k]?.[id];fire(k)}})})};
  const s=async(i,o)=>{o.onText?.({text:'Because.'});return{text:'Because.'}};s.json=async()=>({title:'<b>Cells',cards:[{q:'<img src=x onerror=alert(1)>',a:'1'},{q:'B',a:'2'}]});
  window.claude={use:async n=>({db,user:{id:async()=>'u1'},sample:s})[n]||null}},seed);
 await p.goto('file://'+require('path').resolve(__dirname,'../index.html'));await p.waitForTimeout(150);return p};
const w=p=>p.waitForTimeout(120),t=p=>p.innerText('main'),wide=async(p,n)=>ok('no overflow '+n,await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));

const saved=(p,k)=>p.evaluate(k=>__st[k]||{},k);
const library=async()=>{const p=await open({}, {width:390,height:800}),click=s=>p.click(s);
 ok('nothing due at first',(await t(p)).includes('pick a course to start')&&await p.locator('tbody tr').count()===3);
 await click('[data-i=math]');await w(p);ok('math courses',(await p.locator('td button').allInnerTexts()).join()==='Algebra,Trigonometry,Precalculus,Calc I,Calc II,Calc III,Differential Equations,Linear Algebra,Statistics');await wide(p,'subject');
 await click('td [data-i="Calc I"]');await w(p);const u=await p.locator('td button').allInnerTexts();ok('Calc I has 8 units in order',u.length===8&&u[0]==='Unit 1: Limits and continuity'&&u[7]==='Unit 8: Applications of integrals');await wide(p,'course');
 await click('td button >> nth=1');await w(p);ok('unit has cards',(await t(p)).includes('10 new, 0 due, 10 in total'));await wide(p,'unit');ok('opening saves nothing',Object.keys(await saved(p,DECKS)).length===0&&Object.keys(await saved(p,CARDS)).length===0);
 await click('[data-do=ref]');ok('reference notes',(await p.innerText('.ref')).startsWith('The derivative is'));await click('[data-do=deck]');
 // Flashcards
 await click('[data-do=flash]');ok('flashcards',(await p.innerText('#card')).includes('1 of 10, front'));await p.keyboard.press(' ');ok('flips',(await p.innerText('#card')).includes('back'));await wide(p,'flashcards');await p.keyboard.press('ArrowRight');await p.keyboard.press('ArrowLeft');await click('[data-do=shuffle]');for(let i=0;i<10;i++)await p.keyboard.press('ArrowRight');ok('flashcards end',(await t(p)).includes("That's every card"));
 // Learn: miss the first question, then answer everything
 await click('main .go');let miss=0,kinds=new Set(),steps=0;
 const back=await p.evaluate(()=>{const o={};for(const l of UNITS.split('\n'))if(l.includes(' :: ')){const[a,b]=l.split(' :: ');(o[a]??=[]).push(b)}return o});
 while(steps++<60&&!(await p.innerText('h1').catch(()=>'')).startsWith('You learned')){const q=await p.innerText('.ix b'),a=back[q];
  if(await p.locator('.opt').count()){kinds.add('mc');const o=await p.locator('.opt').allInnerTexts(),i=o.findIndex(x=>a.includes(x.replace(/^\d\. /,'')));if(!miss){miss=1;await click(`.opt >> nth=${i?0:1}`);await wide(p,'learn')}else await p.keyboard.press(String(i+1))}
  else if(await p.locator('#lt').count()){kinds.add('type');await p.fill('#lt',a[0].toUpperCase());await click('#lform .go')}
  else{kinds.add('self');await click('[data-do=lshow]');await click('[data-do=lself][data-x="1"]')}
  await click('#next')}
 ok('learn finishes',(await p.innerText('h1'))==='You learned 10 cards'&&(await t(p)).includes('missed 1 time'));ok('learn mixes question types',kinds.has('mc')&&kinds.has('self'));
 const c1=Object.values(await saved(p,CARDS));ok('learn counts as review',c1.length===9&&c1.every(c=>c.box===1&&!c.v&&c.deck==='lib-calc-i-2'));
 // Test
 await click('main .go');await p.check('#t-wr');await click('#tset .go');ok('10 questions',await p.locator('#tform fieldset').count()===10);await click('#tform .go');ok('warns about blanks',(await p.innerText('#toast')).includes('left blank'));
 for(const f of await p.locator('#tform fieldset').all()){const q=(await f.locator('legend').innerText()).replace(/^\d+\. /,''),a=back[q];if(await f.locator('p').count()){const say=await f.locator('p b').innerText();await f.locator('.pick').nth(a.includes(say)?0:1).click()}else if(await f.locator('.pick').count()){for(const l of await f.locator('.pick').all())if(a.includes(await l.innerText())){await l.click();break}}else await f.locator('input').fill(a[0])}
 await wide(p,'test');await click('#tform .go');ok('full marks',(await p.innerText('h1'))==='You got 10 of 10');await click('[data-do=test]');await click('#tset .go');await click('#tform .go');await click('#tform .go');ok('blank test scores 0',(await p.innerText('h1'))==='You got 0 of 10');await click('[data-do=learnmissed]');ok('learn missed',await p.locator('.opt').count()===4);
 await click('[data-do=out]');await w(p);ok('back to unit',(await t(p)).includes('1 new, 0 due, 10 in total'));
 // Review a built-in unit, undo, edit, delete
 await click('main [data-do=up]');await click('td button >> nth=0');await click('main .go');await p.keyboard.press(' ');await p.keyboard.press('4');await click('[data-do=unrate]');await w(p);ok('undo leaves built-in card untouched',Object.keys(await saved(p,CARDS)).length===9);
 await click('[data-do=out]');await w(p);await p.locator('[data-do=del]').first().click();await w(p);ok('delete built-in card',(await t(p)).includes('8 in total')&&Object.values(await saved(p,CARDS)).some(c=>c.gone));await click('#toast button');await w(p);ok('restore built-in card',(await t(p)).includes('9 in total')&&!Object.values(await saved(p,CARDS)).some(c=>c.gone));
 await p.locator('[data-do=edit]').first().click();await p.fill('#ea','My wording');await click('[data-do=saveedit]');await w(p);ok('edit built-in card',(await t(p)).includes('My wording'));
 await click('[data-do=deldeck]');await w(p);ok('delete built-in unit',await p.locator('td button').count()===7);await click('#toast button');await w(p);ok('restore built-in unit',await p.locator('td button').count()===8);
 await click('#home');await w(p);ok('started course on homepage',(await p.locator('td button').allInnerTexts()).join()==='Calc I');
 await click('td button');await click('h2 + .modes [data-do=test]');ok('whole course test',(await t(p)).includes('All 6')||(await t(p)).includes('50'));await p.close()};
const own=async()=>{const d='2020-01-01',seed={[DECKS]:{a:{name:'Statics',s:'engineering',at:1},b:{name:'Loose',at:1},p:{name:'Phonetic alphabet',s:'army',k:'Radio',at:1},c:{name:'Algebra',s:'math',at:1}},[CARDS]:{x:{deck:'a',q:'Q1',a:'A1',box:2,due:d,n:1},y:{deck:'b',q:'Q2',a:'A2',box:0,due:d,n:1},z:{deck:'c',q:'Q3',a:'A3',box:0,due:d,n:1},pa:{deck:'p',q:'A',a:'Alfa',box:3,due:'2099-01-01',n:1,seen:1}}};
 const p=await open(seed,{width:360,height:640}),click=s=>p.click(s);ok('old units counted',(await p.innerText('main .go'))==='Review all 3 cards'&&(await t(p)).includes('Loose'));await wide(p,'360 home');
 await click('[data-i=army]');await click('td [data-i=Radio]');await w(p);ok('no duplicate of a unit added before',await p.locator('td button').count()===1);await click('td button');ok('its progress kept',(await t(p)).includes('0 new, 0 due, 1 in total'));
 await click('#home');await click('[data-i=math]');ok('unit without course kept',(await t(p)).includes('Units not in a course yet'));await click('[data-do=deck]:has-text("Algebra")');await p.selectOption('#mv','math|Calc I');await w(p);await click('main [data-do=up]');await w(p);ok('moved into Calc I',await p.locator('td button').count()===9);
 await p.fill('#un','My unit');await click('#unit button');await w(p);await p.fill('#q','Q');await p.fill('#a','Ribosome');await click('#add button');await w(p);await click('[data-do=make][data-i]');await p.fill('#notes','one: 1\ntwo: 2');await click('[data-do=split]');await click('#keep .go');await w(p);ok('own unit',(await t(p)).includes('3 new, 0 due, 3 in total'));
 await click('#home');await click('claude-header [data-do=make]');await p.fill('#notes','Cells are the basic unit of life. '.repeat(6));await click('[data-do=gen]');await w(p);await p.selectOption('#sub','science|Biology');await click('#keep .go');await w(p);ok('made by Claude, shown as text',await p.locator('#list li').count()===2&&await p.locator('main img').count()===0);
 for(const b of ['flash','learn','test']){await click(`.modes [data-do=${b}]`);await wide(p,'360 '+b);await click('[data-do=out]')}
 await click('#home');await click('[data-i=science]');await p.fill('#cn','Astronomy');await click('#cform button');await w(p);await click('[data-do=delcourse]');await w(p);ok('own course added and removed',!(await p.locator('td button').allInnerTexts()).includes('Astronomy'));
 await p.setViewportSize({width:1100,height:800});await p.emulateMedia({colorScheme:'dark'});await click('td [data-i=Physics]');ok('15 physics units',await p.locator('td button').count()===15);await p.close()};
// Random problems: answers come from the problem makers themselves, recorded as the page asks for them.
const practice=async()=>{const p=await open({[DECKS]:{o:{name:'My unit',s:'math',k:'Calc I',at:1}}},{width:390,height:800}),click=s=>p.click(s);
 await p.evaluate(()=>{window.__p={};for(const g of Object.values(PROBLEMS))g.forEach((f,i)=>g[i]=()=>{const x=f();window.__p[S0(x.q)]={a:x.a.s||x.a,n:x.a.n};return x});function S0(q){return q.replace(/\W/g,'')}});
 const answer=async good=>{const q=await p.evaluate(()=>{const e=document.querySelector('.pq').cloneNode(true);return e.textContent.replace(/\W/g,'')}),k=await p.evaluate(q=>{const n=s=>s.replace(/\W/g,'').replace(/ /g,'');return __p[q]||Object.entries(__p).find(([k])=>n(k)===q)?.[1]},q);
  if(await p.locator('.opt').count()){const o=await p.evaluate(()=>[...document.querySelectorAll('.opt')].map(e=>e.textContent.replace(/^\d\. /,'').replace(/[\s,^()[\]]/g,''))),i=o.indexOf(String(k.a).replace(/[\s,^()[\]]/g,''));await p.keyboard.press(String((good?i:(i+1)%o.length)+1))}
  else{await p.fill('#pa',good?k.a:String(k.n+50));await click('#pform .go')}
  const s=await p.innerText('main [role=status]');return s.startsWith(good?'Correct.':'Not quite.')};
 await click('[data-i=math]');await w(p);ok('problems for all of math',await p.locator('[data-do=prac]').count()===1);
 await click('[data-do=prac]');await wide(p,'problem setup');await click('label:has(#pn2)');await click('#pset .go');let good=0;for(let i=0;i<20;i++){good+=await answer(true);await wide(p,'problem '+(i+1));await click('#next')}ok('20 mixed problems all marked right',good===20&&(await p.innerText('h1'))==='You got 20 of 20');
 await click('[data-do=out]');await w(p);await click('td [data-i="Calc I"]');await w(p);ok('problems for the course',await p.locator('[data-do=prac]').count()===1);await click('td button:has-text("My unit")');ok('none for a unit with no known topic',await p.locator('[data-do=prac]').count()===0);await click('main [data-do=up]');
 await click('td button:has-text("Unit 2")');await click('[data-do=prac]');await click('label:has(#pn0)');await click('#pset .go');const first=await p.innerText('.pq');
 let bad=0;for(let i=0;i<5;i++){if(!i&&await p.locator('#pa').count()){await p.fill('#pa','abc');await click('#pform .go');ok('asks for a number',(await p.innerText('#toast')).includes('as a number'))}bad+=await answer(false);await click('#next')}
 ok('wrong answers marked wrong',bad===5&&(await p.innerText('h1'))==='You got 0 of 5'&&await p.locator('main li').count()===5);await wide(p,'problem score');
 await click('[data-do=pmore]');ok('new problems',await p.locator('.pq').count()===1&&(await p.innerText('.pq'))!==first);await click('[data-do=out]');ok('back to the unit',(await p.innerText('h1')).startsWith('Unit 2'));ok('problems save nothing',Object.keys(await saved(p,CARDS)).length===0);
 await click('#home');await click('[data-i=science]');await w(p);ok('no problems outside math',await p.locator('[data-do=prac]').count()===0);await p.close()};
await Promise.all([library(),own(),practice()]);await b.close()})().catch(e=>{console.log('CRASH',e.message);process.exit(1)});
