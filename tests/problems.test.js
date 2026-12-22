// Runs every problem maker many times and checks the answers against a second method where there is one.
const {PROBLEMS,problemChoices}=require('../problems.js'),fs=require('fs'),path=require('path');
const units=[];{let s,id,u;for(const l of fs.readFileSync(path.join(__dirname,'../units.js'),'utf8').split('\n')){if(l[0]==='@'){let k;[s,k]=l.slice(2).split(' | ');id='lib-'+k.toLowerCase().replace(/ /g,'-');u=0}else if(l[0]==='#'){u++;if(s==='math')units.push(id+'-'+u)}}}
const near=(a,b,t=1e-4)=>Math.abs(a-b)<=t*Math.max(1,Math.abs(a),Math.abs(b)),X=[.37,.83,1.21];
let fails=0,makers=0,checked=0;const seen=new Set(),fail=(id,why,p)=>{const k=id+why;if(!seen.has(k)){seen.add(k);fails++;console.log('FAIL',id,why,'|',p.q,'|',p.a.s||p.a,'|',JSON.stringify((p.w||[]).map(w=>w.s||w)))}};
for(const u of units)if(!PROBLEMS[u])fail(u,'no makers',{q:'',a:''});
for(const id of Object.keys(PROBLEMS))if(!units.includes(id))fail(id,'no such unit',{q:'',a:''});
for(const [id,gs] of Object.entries(PROBLEMS))gs.forEach((g,i)=>{makers++;const key=id+' #'+(i+1),qs=new Set();let two=false,heavy=0;
 for(let n=0;n<400;n++){const p=g(),a=p.a,num=a.n!==undefined;qs.add(p.q);
  if(/undefined|NaN|Infinity|\bnull[,)}]|\[object/.test(p.q+p.how+(a.s||a)+(p.w||[]).map(w=>w.s||w)))fail(key,'bad text',p);
  if(/\+ [−-]|− −|[^0-9.]0x|\b(?<![.])[01]([xy]|y′)|(?<!\w)[01](sin|cos)|  /.test(p.q+'|'+(a.s||a)))fail(key,'awkward text',p);
  if(num&&!Number.isFinite(a.n))fail(key,'bad number',p);
  if(num&&a.p==null&&!/\//.test(a.s)&&!near(+a.s.replace('−','-'),a.n,1e-9))fail(key,'needs rounding note',p);
  if(num&&a.p!=null&&!/[Rr]ound|cent/.test(p.q))fail(key,'no rounding note',p);
  if(!num){const c=problemChoices(p);if(c.length<2||new Set(c).size<c.length||c.filter(s=>s===(a.s||a)).length!==1)fail(key,'no wrong choices',p)}
  if(n<60&&heavy<60){if(p.v||p.chk)two=true;
   if(p.v&&num&&!near(p.v(),a.n,p.tol))fail(key,'answer disagrees: '+p.v(),p);
   if(p.v&&!num&&!X.every(x=>near(a.f(x),p.v(x),p.tol)))fail(key,'expression disagrees',p);
   if(p.chk&&!p.chk())fail(key,'check failed',p)}}
 if(two)checked++;if(qs.size<2)fail(key,'always the same',{q:[...qs][0],a:''})});
console.log(`${makers} makers for ${Object.keys(PROBLEMS).length} units, ${checked} checked a second way, ${fails} failures`);if(fails)process.exitCode=1;
