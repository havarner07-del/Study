// Built-in units, written for this app. Unit titles follow the outlines of Khan Academy's college-level
// courses (math) and the AP/College units its science courses are organized around.
//   @ subject | Course      # Unit title      > reference note      front :: back
// Progress is saved by position, so add new units at the end of a course and new cards at the end of a unit.
// Fixing the wording of a line is fine; moving, deleting or inserting lines in the middle is not.
const UNITS=`
@ math | Algebra
# Polynomial arithmetic
> A polynomial is a sum of terms with whole-number exponents. Add by combining like terms. Multiply by distributing every term of one factor over every term of the other.
Degree of a polynomial :: The highest exponent on the variable
Leading coefficient :: The coefficient of the highest-degree term
(a + b)² expanded :: a² + 2ab + b²
(a − b)² expanded :: a² − 2ab + b²
(a + b)(a − b) expanded :: a² − b²
Like terms :: Terms with the same variables raised to the same powers
Average rate of change of f on [a, b] :: (f(b) − f(a)) / (b − a)
# Complex numbers
> A complex number has the form a + bi. Add real parts with real parts and imaginary with imaginary. When multiplying, replace i² with −1.
i² :: −1
i³ :: −i
i⁴ :: 1
Complex conjugate of a + bi :: a − bi
(a + bi)(a − bi) :: a² + b²
Discriminant of ax² + bx + c :: b² − 4ac
What a negative discriminant means :: Two complex (non-real) solutions
# Polynomial factorization
> Always take out the greatest common factor first, then look for a special pattern, then try grouping.
a³ + b³ factored :: (a + b)(a² − ab + b²)
a³ − b³ factored :: (a − b)(a² + ab + b²)
Difference of squares, a² − b² factored :: (a + b)(a − b)
Factor by grouping :: Pair the terms, factor each pair, then take out the shared binomial
To factor x² + bx + c, find two numbers that… :: Multiply to c and add to b
Perfect square trinomial :: One that factors as (a ± b)²
# Polynomial division
> Dividend = divisor × quotient + remainder. Synthetic division is a shortcut that works when the divisor is x − c.
Remainder theorem :: Dividing p(x) by x − c leaves remainder p(c)
Factor theorem :: x − c is a factor of p(x) exactly when p(c) = 0
When synthetic division works :: When the divisor is linear, of the form x − c
The degree of the remainder must be… :: Less than the degree of the divisor
What a remainder of 0 tells you :: The divisor is a factor of the polynomial
# Polynomial graphs
> Zeros give the x-intercepts, multiplicity tells you whether the graph crosses or bounces, and the leading term controls the ends.
Zero of even multiplicity :: The graph touches the x-axis and turns around
Zero of odd multiplicity :: The graph crosses the x-axis
Even degree, positive leading coefficient :: Both ends go up
Odd degree, positive leading coefficient :: Falls to the left and rises to the right
Most turning points a degree n polynomial can have :: n − 1
Most real zeros a degree n polynomial can have :: n
# Rational exponents and radicals
> A fractional exponent is a root: the denominator is the root and the numerator is the power. All the usual exponent rules still apply.
x^(1/n) :: The nth root of x
x^(m/n) :: The nth root of x, raised to the power m
x⁻ⁿ :: 1 / xⁿ
xᵃ · xᵇ :: xᵃ⁺ᵇ
xᵃ / xᵇ :: xᵃ⁻ᵇ
(xᵃ)ᵇ :: xᵃᵇ
x⁰, when x ≠ 0 :: 1
# Exponential models
> Exponential functions multiply by the same factor over equal steps. Compare with linear functions, which add the same amount.
General exponential function :: f(x) = a·bˣ
In a·bˣ, what a means :: The starting value, when x = 0
Growth factor for a 7% increase :: 1.07
Decay factor for a 7% decrease :: 0.93
Compound interest formula :: A = P(1 + r/n)^(nt)
Continuous growth formula :: A = Pe^(rt)
Condition on b for exponential decay :: 0 < b < 1
# Logarithms
> A logarithm answers "what exponent?" The statement log_b(x) = y means the same as bʸ = x.
log_b(x) = y in exponential form :: bʸ = x
log(xy) :: log x + log y
log(x/y) :: log x − log y
log(xⁿ) :: n·log x
Change of base formula :: log_b(x) = ln x / ln b
log_b(1) :: 0
log_b(b) :: 1
Base of the natural log, ln :: e, about 2.718
# Transformations of functions
> Changes outside the function act vertically and as you expect. Changes inside act horizontally and in the opposite direction.
f(x) + k, with k > 0 :: Shifts the graph up k
f(x − h), with h > 0 :: Shifts the graph right h
−f(x) :: Reflects over the x-axis
f(−x) :: Reflects over the y-axis
2f(x) :: Stretches vertically by a factor of 2
f(2x) :: Compresses horizontally by a factor of 2
Even function :: f(−x) = f(x), symmetric about the y-axis
Odd function :: f(−x) = −f(x), symmetric about the origin
# Equations
> Squaring both sides or multiplying by a variable expression can create false solutions, so check every answer in the original equation.
Quadratic formula :: x = (−b ± √(b² − 4ac)) / 2a
Extraneous solution :: An answer that solves the changed equation but not the original
Why check answers to radical equations? :: Squaring both sides can add false solutions
Solutions of a system on a graph :: The points where the graphs intersect
First step in solving √(x + 1) = 5 :: Square both sides
# Rational functions
> A rational function is one polynomial over another. Factor first, cancel common factors, then find asymptotes.
Vertical asymptote :: Where the simplified denominator is 0
Hole in the graph :: Where a factor cancels from the top and bottom
Horizontal asymptote if the bottom degree is larger :: y = 0
Horizontal asymptote if the degrees are equal :: y = ratio of the leading coefficients
Domain of a rational function :: All real numbers except where the denominator is 0
@ math | Trigonometry
# Right triangles & trigonometry
> In a right triangle, SOH-CAH-TOA relates an acute angle to ratios of sides. The ratios depend only on the angle, not on the triangle's size.
sin θ in a right triangle :: Opposite / hypotenuse
cos θ in a right triangle :: Adjacent / hypotenuse
tan θ in a right triangle :: Opposite / adjacent
Sides of a 45-45-90 triangle :: x, x, x√2
Sides of a 30-60-90 triangle :: x, x√3, 2x
sin θ equals the cosine of what angle? :: 90° − θ
csc θ :: 1 / sin θ
sec θ :: 1 / cos θ
cot θ :: 1 / tan θ
# Trigonometric functions
> On the unit circle, the point at angle θ is (cos θ, sin θ). For y = a·sin(bx) + d, a sets the height, b sets the period and d sets the midline.
180° in radians :: π
Convert degrees to radians :: Multiply by π/180
Coordinates on the unit circle at angle θ :: (cos θ, sin θ)
Period of sin x and cos x :: 2π
Period of tan x :: π
Amplitude of y = a·sin(bx) :: |a|
Period of y = a·sin(bx) :: 2π/|b|
sin(π/6) :: 1/2
cos(π/4) :: √2/2
# Non-right triangles & trigonometry
> Use the law of sines when you know an angle and its opposite side. Use the law of cosines for two sides and the angle between them, or for all three sides.
Law of sines :: a/sin A = b/sin B = c/sin C
Law of cosines :: c² = a² + b² − 2ab·cos C
Best law when you know SAS :: Law of cosines
Best law when you know ASA or AAS :: Law of sines
Best law when you know SSS :: Law of cosines
The ambiguous case :: SSA, which can give zero, one or two triangles
Area of a triangle from two sides and the included angle :: ½ab·sin C
# Trigonometric equations and identities
> Identities are true for every angle. To solve a trig equation, isolate the function, find one solution, then use symmetry and the period to find the rest.
Pythagorean identity :: sin²θ + cos²θ = 1
1 + tan²θ :: sec²θ
1 + cot²θ :: csc²θ
sin(a + b) :: sin a cos b + cos a sin b
cos(a + b) :: cos a cos b − sin a sin b
sin 2θ :: 2 sin θ cos θ
cos 2θ :: cos²θ − sin²θ
Range of arcsin :: −π/2 to π/2
Range of arccos :: 0 to π
@ math | Precalculus
# Complex numbers
> Plot a + bi at the point (a, b). In polar form, multiplying complex numbers multiplies their lengths and adds their angles.
Modulus of a + bi :: √(a² + b²)
Polar form of a complex number :: r(cos θ + i sin θ)
Multiplying in polar form :: Multiply the moduli and add the angles
Dividing in polar form :: Divide the moduli and subtract the angles
De Moivre's theorem :: [r(cos θ + i sin θ)]ⁿ = rⁿ(cos nθ + i sin nθ)
Angle of a + bi when a > 0 :: arctan(b/a)
# Polynomials
> The fundamental theorem of algebra says every polynomial has as many complex zeros as its degree, counting repeats.
Fundamental theorem of algebra :: A degree n polynomial has n complex zeros, counting multiplicity
Complex zeros of a real polynomial come in… :: Conjugate pairs
If 3 + 2i is a zero of a real polynomial, so is… :: 3 − 2i
Smallest number of real zeros of a real cubic :: 1
x² + a² factored over the complex numbers :: (x + ai)(x − ai)
# Composite functions
> In f(g(x)), work from the inside out. Two functions are inverses when composing them in either order gives back x.
(f ∘ g)(x) :: f(g(x))
How to test whether f and g are inverses :: Check that f(g(x)) = x and g(f(x)) = x
How to find an inverse function :: Swap x and y, then solve for y
Graph of an inverse function :: The original reflected over the line y = x
Horizontal line test :: If no horizontal line hits the graph twice, the function has an inverse
Domain of f⁻¹ :: The range of f
# Trigonometry
> This unit extends right-triangle trig to all angles, inverse functions and modeling with waves.
tan θ in terms of sine and cosine :: sin θ / cos θ
Quadrants where sine is positive :: I and II
Quadrants where cosine is positive :: I and IV
Range of arctan :: −π/2 to π/2, not including the ends
tan(a + b) :: (tan a + tan b) / (1 − tan a tan b)
Midline of y = a·sin(bx) + d :: y = d
Frequency compared with period :: Frequency = 1 / period
# Vectors
> A vector has a length and a direction. Add vectors by adding matching components, or by placing them tip to tail.
Magnitude of ⟨a, b⟩ :: √(a² + b²)
Unit vector :: A vector with magnitude 1
Components of a vector with magnitude r and angle θ :: ⟨r cos θ, r sin θ⟩
Unit vector in the direction of v :: v / |v|
Multiplying a vector by −1 :: Reverses its direction and keeps its length
Vector from point A to point B :: B − A
# Matrices
> Rows come first when naming a matrix's size. Matrix multiplication pairs rows of the first with columns of the second, so order matters.
Size of a matrix with 2 rows and 3 columns :: 2 × 3
When AB is defined :: Columns of A = rows of B
Determinant of [[a, b], [c, d]] :: ad − bc
Is matrix multiplication commutative? :: No, AB usually does not equal BA
Identity matrix :: 1s on the main diagonal and 0s elsewhere
A 2 × 2 matrix has an inverse when… :: Its determinant is not 0
What |det| tells you about a 2D transformation :: The factor by which areas are scaled
# Series
> A geometric series multiplies by a common ratio r each step. The binomial theorem expands powers of a sum using combinations.
Sum of the first n terms of a geometric series :: a(1 − rⁿ) / (1 − r)
nth term of a geometric sequence :: a·rⁿ⁻¹
nth term of an arithmetic sequence :: a + (n − 1)d
Sum of the first n terms of an arithmetic series :: n(first + last) / 2
Coefficient of aⁿ⁻ᵏbᵏ in (a + b)ⁿ :: n! / (k!(n − k)!)
What Σ means :: Add up the terms
# Conic sections
> Conics are the curves you get by slicing a cone. Complete the square to turn a general equation into standard form.
Circle with center (h, k) and radius r :: (x − h)² + (y − k)² = r²
Ellipse centered at the origin :: x²/a² + y²/b² = 1
Hyperbola opening left and right :: x²/a² − y²/b² = 1
Foci of an ellipse with a > b :: c² = a² − b²
Foci of a hyperbola :: c² = a² + b²
Asymptotes of x²/a² − y²/b² = 1 :: y = ±(b/a)x
Defining property of an ellipse :: Distances to the two foci have a constant sum
Defining property of a hyperbola :: Distances to the two foci have a constant difference
# Probability and combinatorics
> Use permutations when order matters and combinations when it doesn't. Expected value is the long-run average.
Permutations of n things taken k at a time :: n! / (n − k)!
Combinations of n things taken k at a time :: n! / (k!(n − k)!)
P(A or B) :: P(A) + P(B) − P(A and B)
P(A given B) :: P(A and B) / P(B)
P(A and B) for independent events :: P(A) · P(B)
Expected value :: The sum of each value times its probability
0! :: 1
@ math | Calc I
# Limits and continuity
> A limit is the value f(x) heads toward as x gets close to a point, whether or not f is defined there. If plugging in gives 0/0, factor, rationalize or simplify.
A two-sided limit exists when… :: The left-hand and right-hand limits are equal
f is continuous at c when… :: The limit of f(x) as x → c equals f(c)
Limit of sin x / x as x → 0 :: 1
Limit of (1 − cos x) / x as x → 0 :: 0
Squeeze theorem :: If g ≤ f ≤ h and g and h share a limit, f has that limit too
Intermediate value theorem :: A continuous function on [a, b] takes every value between f(a) and f(b)
Removable discontinuity :: A hole, where the limit exists but doesn't equal f(c)
An infinite limit at x = c tells you the graph has… :: A vertical asymptote
A finite limit as x → ∞ tells you the graph has… :: A horizontal asymptote
# Derivatives: definition and basic rules
> The derivative is the instantaneous rate of change and the slope of the tangent line. A function must be continuous to be differentiable, but continuity alone isn't enough.
Limit definition of f′(x) :: lim h→0 of (f(x + h) − f(x)) / h
What f′(a) means on a graph :: The slope of the tangent line at x = a
Power rule: derivative of xⁿ :: n·xⁿ⁻¹
Product rule: derivative of f·g :: f′g + fg′
Quotient rule: derivative of f/g :: (f′g − fg′) / g²
Derivative of sin x :: cos x
Derivative of cos x :: −sin x
Derivative of tan x :: sec² x
Derivative of eˣ :: eˣ
Derivative of ln x :: 1/x
# Derivatives: chain rule and other advanced topics
> Use the chain rule whenever one function is inside another. For implicit differentiation, differentiate both sides and attach dy/dx to every y term.
Chain rule: derivative of f(g(x)) :: f′(g(x)) · g′(x)
Derivative of aˣ :: aˣ · ln a
Derivative of y² with respect to x :: 2y · dy/dx
Derivative of arcsin x :: 1 / √(1 − x²)
Derivative of arctan x :: 1 / (1 + x²)
Derivative of f⁻¹(x) :: 1 / f′(f⁻¹(x))
Derivative of log_b(x) :: 1 / (x ln b)
Second derivative :: The derivative of the derivative
# Applications of derivatives
> For related rates, write an equation linking the quantities, differentiate with respect to time, and only then plug in numbers.
Velocity from position s(t) :: s′(t)
Acceleration from velocity v(t) :: v′(t)
Speed is increasing when… :: Velocity and acceleration have the same sign
Linear approximation of f near a :: L(x) = f(a) + f′(a)(x − a)
L'Hôpital's rule :: For 0/0 or ∞/∞, lim f/g = lim f′/g′
When to plug in numbers in a related rates problem :: After differentiating
# Analyzing functions
> The first derivative tells you where a function rises and falls. The second tells you how it bends.
f is increasing where… :: f′ > 0
f is concave up where… :: f″ > 0
Critical point :: Where f′ = 0 or f′ is undefined
Mean value theorem :: Some c in (a, b) has f′(c) = (f(b) − f(a)) / (b − a)
Extreme value theorem :: A continuous function on [a, b] has an absolute max and min
First derivative test for a local maximum :: f′ changes from positive to negative
Second derivative test for a local minimum :: f′(c) = 0 and f″(c) > 0
Inflection point :: Where the concavity changes
Where to look for absolute extrema on [a, b] :: Critical points and endpoints
# Integrals
> A definite integral is signed area and total accumulated change. The fundamental theorem connects it to antiderivatives.
Fundamental theorem: derivative of ∫ₐˣ f(t) dt :: f(x)
Fundamental theorem: ∫ₐᵇ f(x) dx :: F(b) − F(a), where F′ = f
∫ xⁿ dx, n ≠ −1 :: xⁿ⁺¹ / (n + 1) + C
∫ 1/x dx :: ln|x| + C
∫ eˣ dx :: eˣ + C
∫ sin x dx :: −cos x + C
∫ cos x dx :: sin x + C
Riemann sum :: Rectangles added up to approximate an integral
u-substitution reverses which rule? :: The chain rule
# Differential equations
> A differential equation involves a function and its derivatives. A separable one can be solved by moving all y terms to one side and all x terms to the other.
Solution of dy/dx = ky :: y = Ce^(kx)
Slope field :: Short segments showing dy/dx at many points
Separation of variables :: Put y terms with dy and x terms with dx, then integrate both sides
General solution compared with particular solution :: General keeps the constant C; particular uses an initial condition to find it
How to check a solution :: Substitute it and its derivatives into the equation
Doubling time for y = Ce^(kt) :: ln 2 / k
# Applications of integrals
> Set up the slice first: its area or volume times a tiny thickness. Then integrate over the interval.
Average value of f on [a, b] :: (1/(b − a)) ∫ₐᵇ f(x) dx
Area between f (top) and g (bottom) :: ∫ₐᵇ (f(x) − g(x)) dx
Disc method volume :: π ∫ₐᵇ (r(x))² dx
Washer method volume :: π ∫ₐᵇ (R² − r²) dx
Displacement from velocity :: ∫ v(t) dt
Total distance from velocity :: ∫ |v(t)| dt
Volume from cross sections with area A(x) :: ∫ₐᵇ A(x) dx
@ math | Calc II
# Integrals review
> Refresh the definite integral, the fundamental theorem and the basic antiderivatives before moving on to techniques.
∫ sec² x dx :: tan x + C
∫ sec x tan x dx :: sec x + C
∫ 1/(1 + x²) dx :: arctan x + C
∫ 1/√(1 − x²) dx :: arcsin x + C
∫ aˣ dx :: aˣ / ln a + C
Swapping the limits of an integral :: Changes its sign
∫ₐᵃ f(x) dx :: 0
# Integration techniques
> Try u-substitution first. Use parts for products such as x·eˣ, partial fractions for factorable denominators, and trig substitution for square roots of quadratics.
Integration by parts: ∫ u dv :: uv − ∫ v du
LIATE, the order for choosing u :: Log, inverse trig, algebraic, trig, exponential
Partial fractions are for… :: Rational functions whose denominator factors
Substitution for √(a² − x²) :: x = a sin θ
Substitution for √(a² + x²) :: x = a tan θ
Substitution for √(x² − a²) :: x = a sec θ
Improper integral :: One with an infinite limit or an unbounded integrand
∫₁^∞ 1/xᵖ dx converges when… :: p > 1
# Differential equations
> Euler's method steps along the tangent line. The logistic model grows quickly at first, then levels off at the carrying capacity.
Euler's method step :: y_new = y + h · (dy/dx)
Logistic differential equation :: dP/dt = kP(1 − P/M)
M in the logistic equation :: The carrying capacity
Logistic growth is fastest when… :: P = M/2
Newton's law of cooling :: dT/dt = −k(T − T_surroundings)
Solution of dy/dt = ky with y(0) = y₀ :: y = y₀e^(kt)
# Applications of integrals
> The same slicing idea gives volumes, arc length and work.
Arc length of y = f(x) :: ∫ₐᵇ √(1 + (f′(x))²) dx
Shell method volume around the y-axis :: 2π ∫ₐᵇ x·f(x) dx
Washer method: the outer radius is measured from… :: The axis of rotation to the farther curve
Area between curves that cross :: Split the interval where they cross
Work done by a variable force :: ∫ₐᵇ F(x) dx
# Parametric equations, polar coordinates, and vector-valued functions
> Parametric curves give x and y as functions of t. Polar curves give distance r as a function of angle θ.
dy/dx for a parametric curve :: (dy/dt) / (dx/dt)
Speed along a parametric curve :: √((dx/dt)² + (dy/dt)²)
Arc length of a parametric curve :: ∫ √((dx/dt)² + (dy/dt)²) dt
x in polar coordinates :: r cos θ
y in polar coordinates :: r sin θ
Area inside a polar curve :: ½ ∫ r² dθ
d²y/dx² for a parametric curve :: (d/dt of dy/dx) / (dx/dt)
# Series
> First check whether the terms go to 0. If they don't, the series diverges. If they do, pick a test: ratio for factorials and powers, comparison or integral for p-like terms.
Geometric series Σ arⁿ from n = 0 converges when… :: |r| < 1
Sum of a convergent geometric series :: a / (1 − r)
nth-term test :: If the terms don't approach 0, the series diverges
p-series Σ 1/nᵖ converges when… :: p > 1
Harmonic series Σ 1/n :: Diverges
Ratio test: converges absolutely when… :: The limit of |aₙ₊₁/aₙ| is less than 1
Alternating series test :: Converges if the terms shrink steadily to 0
Taylor series of f at a :: Σ f⁽ⁿ⁾(a)(x − a)ⁿ / n!
Maclaurin series for eˣ :: Σ xⁿ / n!
Maclaurin series for 1/(1 − x) :: Σ xⁿ, for |x| < 1
@ math | Calc III
# Thinking about multivariable functions
> A function of two variables can be pictured as a surface or as a contour map. Closely packed contour lines mean a steep surface.
Contour line :: A curve where f(x, y) stays constant
Dot product a · b :: |a||b| cos θ
a · b = 0 means… :: The vectors are perpendicular
Magnitude of a × b :: |a||b| sin θ
Direction of a × b :: Perpendicular to both, by the right-hand rule
Vector field :: A vector assigned to every point in space
# Derivatives of multivariable functions
> A partial derivative changes one variable and holds the others fixed. The gradient collects the partials into a vector.
Partial derivative ∂f/∂x :: Differentiate in x, treating other variables as constants
Gradient of f(x, y) :: ⟨∂f/∂x, ∂f/∂y⟩
Direction the gradient points :: Steepest increase
Gradient compared with contour lines :: Perpendicular to them
Directional derivative along a unit vector u :: ∇f · u
Chain rule for f(x(t), y(t)) :: ∂f/∂x · dx/dt + ∂f/∂y · dy/dt
Divergence measures… :: How much a field flows out of a point
Curl measures… :: How much a field rotates around a point
# Applications of multivariable derivatives
> Find critical points where the gradient is zero, then classify them with the second partial test. For a constraint, use Lagrange multipliers.
Tangent plane at (a, b) :: z = f(a,b) + f_x(a,b)(x − a) + f_y(a,b)(y − b)
Critical point of f(x, y) :: Where ∇f = 0 or is undefined
Second partial test quantity D :: f_xx f_yy − (f_xy)²
D < 0 at a critical point :: Saddle point
D > 0 and f_xx > 0 :: Local minimum
D > 0 and f_xx < 0 :: Local maximum
Lagrange multiplier condition :: ∇f = λ∇g
# Integrating multivariable functions
> Choose coordinates that match the shape of the region, and remember the extra factor that comes with them.
dA in polar coordinates :: r dr dθ
dV in cylindrical coordinates :: r dz dr dθ
dV in spherical coordinates :: ρ² sin φ dρ dφ dθ
Line integral of a vector field :: ∫ F · dr
Conservative field :: One that is the gradient of some function
Line integral of ∇f from A to B :: f(B) − f(A)
Line integral of a conservative field around a closed loop :: 0
∬ 1 dA over a region :: The area of the region
# Green's, Stokes', and the divergence theorems
> All three say the same kind of thing: a total over a region equals a total over its boundary.
Green's theorem :: ∮ P dx + Q dy = ∬ (∂Q/∂x − ∂P/∂y) dA
Stokes' theorem :: Circulation around a boundary = flux of the curl through the surface
Divergence theorem :: Outward flux through a closed surface = triple integral of the divergence
Flux :: How much of a field passes through a surface
Green's theorem is the flat, 2D case of… :: Stokes' theorem
Positive orientation in Green's theorem :: Counterclockwise
@ math | Differential Equations
# First order differential equations
> Check whether the equation is separable, linear or exact, since each type has its own method.
Linear first order form :: y′ + p(x)y = q(x)
Integrating factor for y′ + p(x)y = q(x) :: e^(∫ p(x) dx)
Exact equation M dx + N dy = 0 requires… :: ∂M/∂y = ∂N/∂x
Order of a differential equation :: The highest derivative that appears
Homogeneous first order equation y′ = F(y/x), substitution :: v = y/x
Equilibrium solution of y′ = f(y) :: A constant y where f(y) = 0
# Second order linear equations
> For ay″ + by′ + cy = 0, solve ar² + br + c = 0. The roots decide the form of the solution.
Characteristic equation of ay″ + by′ + cy = 0 :: ar² + br + c = 0
Solution for two distinct real roots :: C₁e^(r₁x) + C₂e^(r₂x)
Solution for a repeated root r :: (C₁ + C₂x)e^(rx)
Solution for complex roots α ± βi :: e^(αx)(C₁ cos βx + C₂ sin βx)
General solution of a nonhomogeneous equation :: Homogeneous solution + a particular solution
Undetermined coefficients guess for a right side of e^(kx) :: Ae^(kx), or times x if that already solves the homogeneous equation
# Laplace transform
> The Laplace transform turns a differential equation into algebra. Solve for Y(s), then transform back.
Definition of L{f(t)} :: ∫₀^∞ e^(−st) f(t) dt
L{1} :: 1/s
L{e^(at)} :: 1/(s − a)
L{tⁿ} :: n! / sⁿ⁺¹
L{sin at} :: a / (s² + a²)
L{cos at} :: s / (s² + a²)
L{f′(t)} :: sF(s) − f(0)
L{f″(t)} :: s²F(s) − s·f(0) − f′(0)
L of a convolution f * g :: F(s) · G(s)
@ math | Linear Algebra
# Vectors and spaces
> Span is everything you can reach with combinations of the vectors. A basis reaches the whole space with no waste.
Linear combination :: A sum of vectors multiplied by scalars
Span :: All linear combinations of a set of vectors
Linearly independent :: Only the all-zero combination gives the zero vector
Basis :: A linearly independent set that spans the space
Dimension :: The number of vectors in a basis
Null space of A :: All x with Ax = 0
Column space of A :: The span of A's columns
Rank :: The dimension of the column space
Rank-nullity theorem :: Rank + nullity = number of columns
# Matrix transformations
> Every matrix is a linear transformation, and its columns show where the basis vectors land.
Two rules a linear transformation must satisfy :: T(u + v) = T(u) + T(v) and T(cu) = cT(u)
Columns of a transformation's matrix :: The images of the standard basis vectors
Inverse of [[a, b], [c, d]] :: (1/(ad − bc)) · [[d, −b], [−c, a]]
det A = 0 means… :: A is not invertible
det(AB) :: det A · det B
Transpose of AB :: BᵀAᵀ
Matrix for a composition S(T(x)) :: The product ST
# Alternate coordinate systems (bases)
> Choosing a good basis can make a problem simple. Eigenvectors give a basis where a transformation only stretches.
Eigenvector :: A nonzero v with Av = λv
How to find eigenvalues :: Solve det(A − λI) = 0
Orthonormal set :: Mutually perpendicular unit vectors
Inverse of an orthogonal matrix Q :: Qᵀ
Gram-Schmidt process :: Turns a basis into an orthonormal basis
Projection of x onto v :: ((x · v)/(v · v)) v
Orthogonal complement of V :: All vectors perpendicular to every vector in V
Least squares equation :: AᵀAx̂ = Aᵀb
@ math | Statistics
# Analyzing categorical data
> Categorical data sorts things into groups. A two-way table compares two categorical variables at once.
Categorical variable :: One that places each individual in a group
Two-way table :: Counts for two categorical variables together
Marginal distribution :: The totals for one variable alone
Conditional distribution :: The distribution of one variable within a single group of the other
Relative frequency :: Count divided by total
Two variables are associated when… :: The conditional distributions differ between groups
# Displaying and comparing quantitative data
> Describe a distribution by its shape, center, spread and unusual features, always in context.
Histogram :: Bars showing how many values fall in each interval
Skewed right :: The long tail is on the right
Skewed left :: The long tail is on the left
Bimodal :: Having two peaks
Stem-and-leaf plot advantage :: It keeps the actual data values
Four things to describe about a distribution :: Shape, center, spread and outliers
# Summarizing quantitative data
> The median and IQR resist outliers. The mean and standard deviation don't, so use them for roughly symmetric data.
Mean :: The sum divided by the number of values
Median :: The middle value of ordered data
IQR :: Q3 − Q1
Outlier rule :: Below Q1 − 1.5·IQR or above Q3 + 1.5·IQR
Standard deviation :: The typical distance of values from the mean
Sample variance divides by… :: n − 1
In a right-skewed distribution, the mean is usually… :: Greater than the median
Five-number summary :: Minimum, Q1, median, Q3, maximum
# Modeling data distributions
> A z-score tells you how many standard deviations a value is from the mean, so you can compare values from different scales.
z-score :: (value − mean) / standard deviation
Empirical rule for normal data :: About 68%, 95% and 99.7% fall within 1, 2 and 3 standard deviations
Percentile :: The percent of data at or below a value
Total area under a density curve :: 1
Adding a constant to all data changes the standard deviation by… :: Nothing, it stays the same
Multiplying all data by k multiplies the standard deviation by… :: |k|
# Exploring bivariate numerical data
> A regression line predicts y from x. Correlation measures only linear strength, and it never proves cause.
Range of the correlation r :: −1 to 1
Residual :: Actual y − predicted y
Least-squares line :: The line with the smallest sum of squared residuals
Slope of the least-squares line :: r · (s_y / s_x)
r² :: The fraction of variation in y explained by the linear model
The least-squares line always passes through… :: (x̄, ȳ)
Extrapolation :: Predicting outside the range of the data
# Study design
> Random sampling lets you generalize to a population. Random assignment lets you conclude cause and effect.
Simple random sample :: Every group of size n has an equal chance of being chosen
Stratified sample :: Split into similar groups, then sample from every group
Cluster sample :: Randomly choose whole groups and use everyone in them
Experiment compared with observational study :: An experiment imposes a treatment
Confounding variable :: One linked to both variables that can explain the association
Purpose of random assignment :: To balance groups so differences point to the treatment
Placebo effect :: A response to believing you were treated
Double-blind :: Neither subjects nor evaluators know who got which treatment
# Probability
> Decide first whether events are independent or mutually exclusive, because that picks the rule.
Mutually exclusive events :: They cannot both happen
Independent events :: One happening doesn't change the other's probability
P(not A) :: 1 − P(A)
General addition rule :: P(A or B) = P(A) + P(B) − P(A and B)
General multiplication rule :: P(A and B) = P(A) · P(B given A)
Law of large numbers :: The observed proportion approaches the true probability over many trials
Sample space :: The set of all possible outcomes
# Counting, permutations, and combinations
> Multiply the number of choices at each step. Divide out the orders you don't care about.
Counting principle :: Multiply the number of choices at each step
Ways to arrange n different objects :: n!
Permutation :: A selection where order matters
Combination :: A selection where order doesn't matter
5 choose 2 :: 10
Ways to deal a 5-card hand from 52 cards :: 52 choose 5, which is 2,598,960
# Random variables
> A binomial counts successes in a fixed number of trials. A geometric counts trials until the first success.
Mean of a binomial variable :: np
Standard deviation of a binomial variable :: √(np(1 − p))
Binomial probability of k successes :: (n choose k) pᵏ(1 − p)ⁿ⁻ᵏ
Mean of a geometric variable :: 1/p
Var(X + Y) for independent X and Y :: Var(X) + Var(Y)
Var(X − Y) for independent X and Y :: Var(X) + Var(Y)
E(aX + b) :: a·E(X) + b
Conditions for a binomial setting :: Two outcomes, fixed n, independent trials, constant p
# Sampling distributions
> A statistic varies from sample to sample. Bigger samples make it vary less.
Mean of the sampling distribution of x̄ :: The population mean μ
Standard deviation of x̄ :: σ/√n
Standard deviation of p̂ :: √(p(1 − p)/n)
Central limit theorem :: For large n, x̄ is roughly normal whatever the population's shape
Large counts condition :: np ≥ 10 and n(1 − p) ≥ 10
10% condition :: The sample is at most 10% of the population
Unbiased estimator :: Its average over all samples equals the true value
# Confidence intervals
> Every interval is estimate ± margin of error. The confidence level describes how often the method works, not the chance that one interval is right.
General form of a confidence interval :: Estimate ± (critical value)(standard error)
z* for 95% confidence :: 1.96
What 95% confidence means :: About 95% of intervals made this way capture the true value
To cut the margin of error in half, multiply n by… :: 4
Use t instead of z for a mean when… :: The population standard deviation is unknown
Degrees of freedom for a one-sample t interval :: n − 1
Raising the confidence level makes the interval… :: Wider
# Significance tests (hypothesis testing)
> Assume the null hypothesis is true, then ask how surprising your data would be. A small p-value is evidence against the null.
Null hypothesis :: The claim of no effect or no difference
p-value :: The chance of results at least this extreme if the null is true
Reject the null when… :: The p-value is less than α
Type I error :: Rejecting a true null hypothesis
Type II error :: Failing to reject a false null hypothesis
Probability of a Type I error :: α
Power :: The probability of rejecting a false null hypothesis
Test statistic for one mean :: t = (x̄ − μ₀) / (s/√n)
# Two-sample inference for the difference between groups
> Compare two groups by looking at the difference between their statistics. Pair the data when each value has a natural partner.
Standard error of x̄₁ − x̄₂ :: √(s₁²/n₁ + s₂²/n₂)
Null hypothesis for comparing two proportions :: p₁ = p₂
Pooled proportion :: Total successes divided by total sample size
When to use a paired t test :: When each value in one group matches one in the other
A confidence interval for a difference that contains 0 suggests… :: No convincing evidence of a difference
# Inference for categorical data (chi-square tests)
> Chi-square compares the counts you observed with the counts you'd expect if the null were true.
Chi-square statistic :: Σ (observed − expected)² / expected
Goodness-of-fit degrees of freedom :: Number of categories − 1
Expected count in a two-way table :: (row total × column total) / table total
Two-way table degrees of freedom :: (rows − 1)(columns − 1)
Large counts condition for chi-square :: All expected counts are at least 5
Test for homogeneity compared with independence :: Homogeneity uses several samples; independence uses one sample and two variables
# Advanced regression (inference and transforming)
> Test whether the true slope is 0. If the relationship curves, transform a variable to straighten it.
Null hypothesis for a slope test :: β = 0
t statistic for a slope :: (b − 0) / SE_b
Degrees of freedom for slope inference :: n − 2
If log y against x is linear, the model is… :: Exponential
If log y against log x is linear, the model is… :: A power model
What a random residual plot tells you :: A linear model is a good fit
# Analysis of variance (ANOVA)
> ANOVA compares three or more means at once by weighing variation between groups against variation within them.
What ANOVA tests :: Whether several group means are all equal
F statistic :: Mean square between ÷ mean square within
Between-groups degrees of freedom, m groups :: m − 1
Within-groups degrees of freedom, N values in m groups :: N − m
A large F suggests… :: At least one group mean differs
Total sum of squares :: SS between + SS within
@ science | Biology
# Chemistry of life
> Water's polarity explains most of its useful properties. Life is built from four kinds of large carbon-based molecules.
Hydrogen bond :: A weak attraction between a slightly positive H and a nearby N, O or F
Cohesion :: Water molecules sticking to each other
Adhesion :: Water sticking to other surfaces
Monomer of proteins :: Amino acids
Monomer of nucleic acids :: Nucleotides
Monomer of carbohydrates :: Monosaccharides
Dehydration synthesis :: Joins monomers by removing water
Hydrolysis :: Breaks polymers apart by adding water
Primary structure of a protein :: Its sequence of amino acids
# Cell structure and function
> Cells stay small to keep a high surface-area-to-volume ratio. Membranes control what gets in and out.
Mitochondrion :: Makes most of the cell's ATP
Ribosome :: Builds proteins
Rough ER :: Makes and folds proteins for membranes or export
Golgi apparatus :: Modifies, sorts and ships proteins
Lysosome :: Digests waste and worn-out parts
Osmosis :: Diffusion of water across a selectively permeable membrane
Active transport :: Moves substances against their gradient using energy
Hypertonic solution :: Has more solute than the cell, so water leaves the cell
Endosymbiotic theory :: Mitochondria and chloroplasts came from engulfed prokaryotes
# Cellular energetics
> Photosynthesis stores energy in sugar and respiration releases it to make ATP. Enzymes speed both up by lowering activation energy.
What enzymes do to activation energy :: Lower it
Competitive inhibitor :: Blocks the active site
Noncompetitive inhibitor :: Binds elsewhere and changes the enzyme's shape
Where glycolysis happens :: The cytoplasm
Where the Krebs cycle happens :: The mitochondrial matrix
Final electron acceptor in aerobic respiration :: Oxygen
Products of the light reactions :: ATP, NADPH and oxygen
Where the Calvin cycle happens :: The stroma of the chloroplast
What the Calvin cycle does :: Fixes CO₂ into sugar using ATP and NADPH
# Cell communication and cell cycle
> A signal goes through reception, transduction and response. Checkpoints keep damaged cells from dividing.
Three stages of cell signaling :: Reception, transduction, response
Ligand :: A signaling molecule that binds a receptor
Second messenger :: A small molecule, such as cAMP, that relays a signal inside the cell
Negative feedback :: A response that reduces the original change
S phase :: DNA is copied
Order of mitosis :: Prophase, metaphase, anaphase, telophase
Apoptosis :: Programmed cell death
Cyclins :: Proteins that help control the cell cycle
# Heredity
> Meiosis halves the chromosome number and shuffles genes. Mendel's laws describe how those genes are passed on.
Law of segregation :: The two alleles for a gene separate into different gametes
Law of independent assortment :: Genes on different chromosomes sort independently
Crossing over happens in… :: Prophase I
Phenotype ratio of a monohybrid cross, Aa × Aa :: 3 : 1
Phenotype ratio of a dihybrid cross, AaBb × AaBb :: 9 : 3 : 3 : 1
Nondisjunction :: Chromosomes fail to separate, giving gametes the wrong number
Codominance :: Both alleles are fully expressed
Incomplete dominance :: The heterozygote is a blend in between
# Gene expression and regulation
> Information flows from DNA to RNA to protein. Cells control which genes are expressed, and when.
Transcription :: Making RNA from a DNA template
Translation :: Making a protein from mRNA at a ribosome
Codon :: Three mRNA bases that code for an amino acid or a stop
Start codon :: AUG
Direction DNA polymerase builds :: 5′ to 3′
Introns :: Noncoding sections removed from RNA
Operon :: A group of genes controlled together in prokaryotes
Frameshift mutation :: An insertion or deletion that shifts the reading frame
PCR :: A method for making many copies of a DNA segment
# Natural selection
> Natural selection acts on individuals, but populations evolve. Hardy-Weinberg describes a population that isn't evolving.
Hardy-Weinberg equation for genotypes :: p² + 2pq + q² = 1
Genetic drift :: Random changes in allele frequency, strongest in small populations
Bottleneck effect :: Lost variation after a population shrinks sharply
Gene flow :: Alleles moving between populations
Homologous structures :: Similar structures from a shared ancestor
Convergent evolution :: Unrelated species evolve similar traits
Allopatric speciation :: New species form after geographic separation
Fitness in biology :: Reproductive success
# Ecology
> Energy flows through an ecosystem and is lost as heat, while matter cycles. Population growth is limited by resources.
Energy passed to the next trophic level :: About 10%
Carrying capacity :: The largest population an environment can support
Exponential growth curve shape :: J-shaped
Logistic growth curve shape :: S-shaped
Keystone species :: One with a much larger effect than its numbers suggest
Mutualism :: Both species benefit
Commensalism :: One benefits and the other isn't affected
Parasitism :: One benefits and the other is harmed
Biodiversity usually makes ecosystems more… :: Resilient
@ science | Environmental Science
# The living world: Ecosystems
> Follow energy one way through food webs and follow matter around its cycles.
Primary productivity :: The rate at which producers store energy
Net primary productivity :: Gross productivity − respiration
10% rule :: About a tenth of energy moves up each trophic level
Nitrogen fixation :: Turning N₂ gas into forms organisms can use
Biome with the most biodiversity on land :: Tropical rainforest
Main reservoir of phosphorus :: Rocks and sediments
Transpiration :: Water vapor released by plants
# The living world: Biodiversity
> Biodiversity has three levels: genetic, species and ecosystem. It supports the services people depend on.
Species richness :: The number of different species in an area
Species evenness :: How equal the species' numbers are
Provisioning services :: Goods from nature such as food, water and wood
Regulating services :: Benefits such as climate control and pollution filtering
Island biogeography: which islands hold the most species? :: Large ones close to the mainland
Primary succession begins on… :: Bare rock with no soil
Secondary succession begins on… :: Disturbed land that still has soil
# Populations
> Compare how species reproduce and how human populations change as countries develop.
K-selected species :: Few offspring and a lot of parental care
r-selected species :: Many offspring and little parental care
Rule of 70 :: Doubling time ≈ 70 ÷ percent growth rate
Total fertility rate :: Average number of children per woman
Replacement-level fertility :: About 2.1
Type I survivorship curve :: Most individuals survive to old age
Demographic transition :: Shift from high birth and death rates to low ones as a country develops
# Earth systems and resources
> Plate tectonics shapes the land, soils form slowly on top of it, and uneven heating drives the winds.
Convergent boundary :: Plates move toward each other
Divergent boundary :: Plates move apart
Transform boundary :: Plates slide past each other
Soil particles from largest to smallest :: Sand, silt, clay
Layer of the atmosphere where weather happens :: Troposphere
Coriolis effect :: Earth's rotation deflects moving air and water
Rain shadow :: A dry area on the side of a mountain away from the wind
El Niño :: Warming of the eastern tropical Pacific when trade winds weaken
# Land and water use
> Shared resources get overused without rules. Most of the freshwater people use goes to farming.
Tragedy of the commons :: Individuals overuse a shared resource until it's depleted
Clearcutting :: Removing all the trees in an area at once
Green Revolution :: Higher crop yields from new varieties, fertilizer, irrigation and machines
Most efficient irrigation method :: Drip irrigation
Salinization :: Salt building up in soil as irrigation water evaporates
Integrated pest management :: Combining methods to control pests with fewer pesticides
Ecological footprint :: The land and water needed to support a person's use of resources
# Energy resources and consumption
> Compare sources by whether they renew, how reliable they are and what they emit.
Nonrenewable energy sources :: Coal, oil, natural gas and nuclear fuel
Fossil fuel that burns the cleanest :: Natural gas
Cogeneration :: Using a power plant's waste heat as well as its electricity
Fuel used in most nuclear reactors :: Uranium-235
Half-life :: The time for half of a radioactive sample to decay
Drawback shared by solar and wind power :: They are intermittent
Fracking :: Breaking rock with high-pressure fluid to release oil or gas
# Atmospheric pollution
> Primary pollutants come straight from a source. Secondary pollutants form later in the air.
Primary pollutant :: Released directly, such as carbon monoxide
Secondary pollutant :: Forms in the air, such as ground-level ozone
Ingredients of photochemical smog :: Nitrogen oxides, volatile organic compounds and sunlight
Thermal inversion :: Warm air above cooler air traps pollution near the ground
Main causes of acid rain :: Sulfur dioxide and nitrogen oxides
Radon-222 :: A radioactive indoor gas that comes from the ground
Catalytic converter :: Turns harmful car exhaust gases into less harmful ones
# Aquatic and terrestrial pollution
> Point sources can be traced to one spot. Nonpoint sources, such as runoff, are harder to control.
Point source :: Pollution from a single identifiable place
Nonpoint source :: Pollution from many spread-out places
Eutrophication :: Excess nutrients cause algal blooms that lead to low oxygen
Bioaccumulation :: A toxin building up in one organism over time
Biomagnification :: Toxin concentration increasing up the food chain
LD50 :: The dose that kills half of a test population
What secondary sewage treatment uses :: Bacteria that break down organic matter
# Global change
> Ozone depletion and climate change are different problems with different causes.
What the stratospheric ozone layer absorbs :: Ultraviolet radiation
Main cause of ozone depletion :: CFCs
Montreal Protocol :: The agreement that phased out ozone-depleting chemicals
Main greenhouse gas from burning fossil fuels :: Carbon dioxide
Two causes of sea level rise :: Melting land ice and thermal expansion of water
Ocean acidification :: Seawater's pH falls as it absorbs CO₂
HIPPCO :: Habitat destruction, invasive species, population growth, pollution, climate change, overexploitation
@ science | Chemistry
# Atomic structure and properties
> Electron arrangement explains periodic trends. Across a period the nuclear pull on outer electrons grows, so atoms shrink.
Avogadro's number :: 6.022 × 10²³ particles per mole
Moles from mass :: Mass ÷ molar mass
Isotopes :: Atoms of one element with different numbers of neutrons
Atomic radius going left to right across a period :: Decreases
Ionization energy going up a group :: Increases
Most electronegative element :: Fluorine
Aufbau principle :: Electrons fill the lowest-energy orbitals first
Hund's rule :: Electrons fill equal-energy orbitals singly before pairing
# Compound structure and properties
> Count valence electrons to draw a Lewis structure, then use VSEPR to predict the shape.
Ionic bond :: Attraction between oppositely charged ions
Covalent bond :: Atoms sharing electrons
Metallic bond :: Positive ions surrounded by a sea of mobile electrons
Shape with 4 bonding pairs and no lone pairs :: Tetrahedral
Shape with 3 bonding pairs and 1 lone pair :: Trigonal pyramidal
Shape with 2 bonding pairs and 2 lone pairs :: Bent
Hybridization with 4 electron domains :: sp³
Bonds in a double bond :: One sigma and one pi
Formal charge :: Valence electrons − nonbonding electrons − ½(bonding electrons)
# Properties of substances and mixtures
> Stronger intermolecular forces mean higher boiling points and lower vapor pressure.
Ideal gas law :: PV = nRT
Force present between all molecules :: London dispersion forces
Hydrogen bonding needs H attached to… :: N, O or F
Molarity :: Moles of solute per liter of solution
Dilution equation :: M₁V₁ = M₂V₂
Dalton's law :: Total pressure is the sum of the partial pressures
Average kinetic energy of a gas depends on… :: Temperature only
Real gases act least ideal at… :: High pressure and low temperature
Beer-Lambert law :: A = εbc
# Chemical reactions
> Balance the equation first. Stoichiometry uses the mole ratios from the balanced equation.
Limiting reactant :: The one that runs out first
Percent yield :: (Actual ÷ theoretical) × 100
Oxidation :: Loss of electrons
Reduction :: Gain of electrons
Precipitation reaction :: Ions in solution form an insoluble solid
Net ionic equation leaves out… :: Spectator ions
Acid + base produces… :: A salt and, usually, water
Titration equivalence point :: Moles of titrant exactly match moles of analyte
# Kinetics
> Rate laws come from experiments, not from the balanced equation. The slowest step sets the overall rate.
Rate law :: rate = k[A]ᵐ[B]ⁿ
Plot that is linear for a first order reaction :: ln[A] against time
Plot that is linear for a second order reaction :: 1/[A] against time
Half-life of a first order reaction :: 0.693 / k
What a catalyst does :: Provides a path with lower activation energy
Rate-determining step :: The slowest step of the mechanism
Two requirements for an effective collision :: Enough energy and the right orientation
Arrhenius equation :: k = Ae^(−Ea/RT)
# Thermochemistry
> Breaking bonds takes in energy and forming bonds releases it.
Heat from a temperature change :: q = mcΔT
Sign of ΔH for an exothermic reaction :: Negative
Hess's law :: Add the ΔH of the steps to get the overall ΔH
ΔH° from enthalpies of formation :: Σ ΔHf°(products) − Σ ΔHf°(reactants)
ΔH from bond energies :: Bonds broken − bonds formed
Specific heat of liquid water :: 4.18 J/(g·°C)
ΔHf° of an element in its standard state :: 0
# Equilibrium
> At equilibrium the forward and reverse rates are equal. Compare Q with K to see which way a reaction will go.
K for aA + bB ⇌ cC + dD :: [C]ᶜ[D]ᵈ / [A]ᵃ[B]ᵇ
What K leaves out :: Pure solids and pure liquids
Q < K :: The reaction shifts toward products
Q > K :: The reaction shifts toward reactants
Le Châtelier's principle :: A disturbed equilibrium shifts to partly undo the change
Only change that alters the value of K :: Temperature
K of a reversed reaction :: 1/K
Ksp :: Equilibrium constant for dissolving a slightly soluble salt
Common ion effect :: A shared ion lowers a salt's solubility
# Acids and bases
> A buffer resists pH change because it holds both a weak acid and its conjugate base.
pH :: −log[H⁺]
pH + pOH at 25 °C :: 14
Kw at 25 °C :: 1.0 × 10⁻¹⁴
Brønsted-Lowry acid :: A proton donor
Ka · Kb for a conjugate pair :: Kw
Henderson-Hasselbalch equation :: pH = pKa + log([A⁻]/[HA])
pH at the half-equivalence point :: pKa
Common strong acids :: HCl, HBr, HI, HNO₃, HClO₄, H₂SO₄
Buffer :: A weak acid mixed with its conjugate base
# Thermodynamics and electrochemistry
> A process is favorable when ΔG is negative. A galvanic cell turns a favorable reaction into electricity.
Entropy :: A measure of how spread out energy and matter are
Gibbs free energy change :: ΔG = ΔH − TΔS
ΔG° from K :: −RT ln K
ΔG° from cell potential :: −nFE°
Where oxidation happens :: At the anode
Where reduction happens :: At the cathode
E° of a cell :: E°(cathode) − E°(anode)
Direction electrons flow :: From anode to cathode through the wire
Faraday's constant :: About 96,485 C per mole of electrons
@ science | Physics
# Kinematics
> Displacement and velocity have direction. The constant acceleration equations only work when acceleration doesn't change.
Velocity with constant acceleration :: v = v₀ + at
Position with constant acceleration :: x = x₀ + v₀t + ½at²
Equation without time :: v² = v₀² + 2a(x − x₀)
Slope of a position-time graph :: Velocity
Slope of a velocity-time graph :: Acceleration
Area under a velocity-time graph :: Displacement
Horizontal acceleration of a projectile, no air resistance :: 0
Free-fall acceleration near Earth's surface :: About 9.8 m/s² downward
# Force and translational dynamics
> Draw a free-body diagram, choose axes, then write ΣF = ma for each axis.
Newton's first law :: Velocity stays constant unless a net force acts
Newton's second law :: a = ΣF / m
Newton's third law :: Forces between two objects are equal and opposite
Weight :: mg
Kinetic friction :: μₖ N
Maximum static friction :: μₛ N
Centripetal acceleration :: v²/r
Law of universal gravitation :: F = G m₁m₂ / r²
Hooke's law :: F = −kx
# Work, energy, and power
> Energy is conserved. If only conservative forces do work, kinetic plus potential energy stays the same.
Work by a constant force :: W = Fd cos θ
Kinetic energy :: ½mv²
Gravitational potential energy near Earth :: mgy
Spring potential energy :: ½kx²
Work-energy theorem :: Net work = change in kinetic energy
Power :: Work ÷ time, or Fv
Unit of power :: Watt, one joule per second
Work done by a force perpendicular to the motion :: 0
# Linear momentum
> Total momentum is conserved when no net external force acts. Kinetic energy is conserved only in elastic collisions.
Momentum :: p = mv
Impulse :: FΔt, which equals the change in momentum
Area under a force-time graph :: Impulse
Elastic collision :: Kinetic energy is conserved
Perfectly inelastic collision :: The objects stick together
Center of mass of two objects :: (m₁x₁ + m₂x₂) / (m₁ + m₂)
Why airbags help :: They lengthen the stopping time, which lowers the force
# Torque and rotational dynamics
> Rotation mirrors straight-line motion: torque plays the part of force and rotational inertia plays the part of mass.
Torque :: τ = rF sin θ
Newton's second law for rotation :: α = Στ / I
Arc length from angle :: s = rθ
Linear speed from angular speed :: v = rω
Rotational inertia of a point mass :: mr²
Parallel axis theorem :: I = I_cm + Md²
Condition for rotational equilibrium :: Net torque is 0
# Energy and momentum of rotating systems
> A rolling object has both translational and rotational kinetic energy. Angular momentum is conserved when no net external torque acts.
Rotational kinetic energy :: ½Iω²
Angular momentum :: L = Iω
Angular impulse :: τΔt, which equals the change in angular momentum
Condition for rolling without slipping :: v = rω
A skater pulls in their arms, so angular speed… :: Increases, because I decreases and L stays constant
Orbital speed around mass M at radius r :: √(GM/r)
Escape speed from mass M at radius r :: √(2GM/r)
# Oscillations
> Simple harmonic motion happens when the restoring force is proportional to displacement.
Period of a mass on a spring :: 2π√(m/k)
Period of a simple pendulum, small angles :: 2π√(L/g)
Frequency :: 1 / period
Where speed is greatest in simple harmonic motion :: At the equilibrium position
Where acceleration is greatest in simple harmonic motion :: At maximum displacement
Total energy of a mass on a spring :: ½kA²
Position in simple harmonic motion :: x = A cos(2πft)
# Fluids
> Pressure grows with depth. Faster flow along a streamline goes with lower pressure at the same height.
Density :: Mass ÷ volume
Pressure :: Force ÷ area
Pressure at depth h :: P₀ + ρgh
Buoyant force :: Weight of the displaced fluid, ρVg
Continuity equation :: A₁v₁ = A₂v₂
Bernoulli's equation :: P + ρgy + ½ρv² is constant
Torricelli's theorem :: v = √(2gh)
A floating object displaces fluid equal to its… :: Weight
# Thermodynamics
> Temperature measures average kinetic energy. The first law is conservation of energy that includes heat.
First law of thermodynamics :: ΔU = Q + W, where W is work done on the system
Average kinetic energy of a gas molecule :: (3/2)k_B T
Isothermal process :: Temperature stays constant
Adiabatic process :: No heat is exchanged
Isobaric process :: Pressure stays constant
Work done on a gas at constant pressure :: −PΔV
Second law of thermodynamics :: The entropy of an isolated system never decreases
Rate of heat conduction :: kAΔT / L
# Electric force, field, and potential
> Field lines leave positive charges and enter negative ones. Potential is energy per charge.
Coulomb's law :: F = k|q₁q₂| / r²
Electric field :: Force per unit charge, F/q
Field of a point charge :: k|q| / r²
Potential of a point charge :: kq / r
Field between parallel plates :: ΔV / d
Capacitance :: C = Q/ΔV
Energy stored in a capacitor :: ½QΔV, or ½C(ΔV)²
Electric field inside a conductor at equilibrium :: 0
# Electric circuits
> Resistors in series share the same current. Resistors in parallel share the same voltage.
Current :: Charge ÷ time
Ohm's law :: I = ΔV/R
Electric power :: P = IΔV
Resistance of a wire :: ρL/A
Resistors in series :: R₁ + R₂ + …
Resistors in parallel :: 1/R = 1/R₁ + 1/R₂ + …
Capacitors in parallel :: C₁ + C₂ + …
Kirchhoff's junction rule :: Current in = current out
Kirchhoff's loop rule :: Voltage changes around a loop add to 0
Time constant of an RC circuit :: RC
# Magnetism and electromagnetism
> Moving charges make magnetic fields and feel magnetic forces. A changing magnetic flux creates a voltage.
Magnetic force on a moving charge :: qvB sin θ
Magnetic force on a wire :: BIL sin θ
Field around a long straight wire :: μ₀I / (2πr)
Magnetic flux :: BA cos θ
Faraday's law :: Induced emf = −ΔΦ/Δt
Lenz's law :: Induced current opposes the change in flux
Emf in a rod moving through a field :: BLv
Work done by a magnetic force on a moving charge :: 0
# Geometric optics
> Trace rays to find an image. Real images have positive image distance and can be shown on a screen.
Law of reflection :: Angle in = angle out, measured from the normal
Index of refraction :: n = c/v
Snell's law :: n₁ sin θ₁ = n₂ sin θ₂
Condition for total internal reflection :: Going to a lower index, beyond the critical angle
Critical angle :: sin θc = n₂/n₁
Thin lens and mirror equation :: 1/s_i + 1/s_o = 1/f
Magnification :: −s_i / s_o
Lens that converges light :: Convex
# Waves, sound, and physical optics
> When waves overlap, their displacements add. Interference and diffraction show that light acts as a wave.
Wave speed :: v = fλ
Constructive interference path difference :: A whole number of wavelengths
Destructive interference path difference :: A half-integer number of wavelengths
Double-slit bright fringes :: d sin θ = mλ
Beat frequency :: |f₁ − f₂|
Doppler effect when the source approaches :: The observed frequency is higher
Standing wave wavelengths on a string fixed at both ends :: 2L/n
Sound is which type of wave? :: Longitudinal
# Modern physics
> Light comes in photons, matter has a wavelength, and mass is a form of energy.
Energy of a photon :: E = hf
De Broglie wavelength :: λ = h/p
Photoelectric effect maximum kinetic energy :: hf − φ
Mass-energy equivalence :: E = mc²
Alpha particle :: A helium nucleus, 2 protons and 2 neutrons
What beta-minus decay emits :: An electron and an antineutrino
Peak wavelength of a hotter blackbody :: Shorter
Atoms emit a photon when an electron… :: Drops to a lower energy level
@ science | Anatomy
# Introduction to body systems
> Structure fits function at every level, and homeostasis keeps conditions steady.
Levels of organization, small to large :: Cell, tissue, organ, organ system, organism
Four tissue types :: Epithelial, connective, muscle, nervous
Homeostasis :: Keeping internal conditions stable
Anterior :: Toward the front
Posterior :: Toward the back
Proximal :: Closer to where a limb attaches
Distal :: Farther from where a limb attaches
Medial :: Toward the midline
# Circulatory system
> The right heart sends blood to the lungs and the left heart sends it to the body.
Chamber that pumps blood to the body :: Left ventricle
Chamber that pumps blood to the lungs :: Right ventricle
Artery :: Carries blood away from the heart
Vein :: Carries blood toward the heart
Only arteries that carry oxygen-poor blood in adults :: Pulmonary arteries
The heart's natural pacemaker :: The sinoatrial (SA) node
Cardiac output :: Heart rate × stroke volume
Protein that carries oxygen in red blood cells :: Hemoglobin
Valve between the left atrium and left ventricle :: Mitral (bicuspid) valve
# Respiratory system
> Air moves because the diaphragm changes the pressure in the chest. Gases cross the alveoli by diffusion.
Where gas exchange happens :: The alveoli
Main breathing muscle :: The diaphragm
Diaphragm during inhalation :: Contracts and moves down
Surfactant :: Lowers surface tension so alveoli don't collapse
Tidal volume :: Air moved in a normal breath
Main form in which blood carries CO₂ :: Bicarbonate ions
Main trigger for breathing faster :: Rising CO₂, which lowers blood pH
# Digestive system
> Food is broken down mechanically and chemically, then mostly absorbed in the small intestine.
Order of the digestive tract :: Mouth, esophagus, stomach, small intestine, large intestine
Where most nutrients are absorbed :: Small intestine
Order of the small intestine's parts :: Duodenum, jejunum, ileum
What bile does :: Breaks fat into small droplets (emulsifies it)
Where bile is made :: The liver
Where bile is stored :: The gallbladder
Enzyme that starts digesting starch :: Amylase
Peristalsis :: Waves of muscle contraction that move food along
Main job of the large intestine :: Absorbing water
# Urinary system
> The kidneys filter blood, take back what the body needs and send the rest out as urine.
Working unit of the kidney :: The nephron
Where blood is filtered in the nephron :: The glomerulus
Where most reabsorption happens :: The proximal tubule
What ADH does :: Makes the kidneys take back more water
What aldosterone does :: Makes the kidneys take back more sodium
Path of urine out of the body :: Kidney, ureter, bladder, urethra
Main nitrogen waste in urine :: Urea
# Nervous system
> Signals travel electrically along a neuron and chemically across a synapse.
Central nervous system :: The brain and spinal cord
Part of a neuron that receives signals :: Dendrites
Part of a neuron that sends signals :: The axon
Resting membrane potential of a neuron :: About −70 mV
Depolarization is caused by… :: Sodium ions rushing in
Myelin sheath :: Insulates axons and speeds up signals
Sympathetic nervous system :: Fight or flight
Parasympathetic nervous system :: Rest and digest
Brain part for balance and coordination :: The cerebellum
# Endocrine system
> Hormones travel in the blood and act on cells with the right receptors. Most are controlled by negative feedback.
Insulin :: Lowers blood glucose
Glucagon :: Raises blood glucose
Where insulin is made :: Beta cells of the pancreas
Cortisol :: A stress hormone from the adrenal cortex
Thyroid hormones control… :: Metabolic rate
Parathyroid hormone :: Raises blood calcium
Brain region that controls the pituitary :: The hypothalamus
Epinephrine comes from… :: The adrenal medulla
# Skeletal system
> Bones support, protect, store minerals and make blood cells. Bone is constantly rebuilt.
Number of bones in a typical adult :: 206
Osteoblasts :: Build bone
Osteoclasts :: Break down bone
Ligament :: Connects bone to bone
Tendon :: Connects muscle to bone
Where blood cells are made :: Red bone marrow
Longest bone in the body :: The femur
Axial skeleton :: Skull, vertebral column and rib cage
# Muscular system
> A muscle shortens when its thin filaments slide past its thick ones, powered by ATP.
Three types of muscle :: Skeletal, cardiac, smooth
Sarcomere :: The basic contracting unit of a muscle fiber
Protein of the thick filaments :: Myosin
Protein of the thin filaments :: Actin
Ion that triggers contraction :: Calcium
Neurotransmitter at the neuromuscular junction :: Acetylcholine
Muscles you control voluntarily :: Skeletal
Agonist and antagonist muscles :: One contracts to move a joint while the other relaxes
# Immune system
> Innate immunity is fast and general. Adaptive immunity is slower, specific and remembers.
Innate immunity :: Fast, general defenses you're born with
Adaptive immunity :: Slower, specific defenses with memory
Cells that make antibodies :: Plasma cells, which come from B cells
Helper T cells :: Coordinate the immune response
Cytotoxic T cells :: Kill infected cells
Antigen :: A molecule the immune system recognizes
How vaccines work :: They create memory cells without causing the disease
Phagocyte :: A cell that engulfs and digests invaders
# Reproductive system
> Hormones from the brain and gonads control gamete production and the menstrual cycle.
Where sperm are made :: The seminiferous tubules of the testes
Hormone surge that triggers ovulation :: LH
Where fertilization usually happens :: The fallopian tube
Hormone that keeps the uterine lining in place :: Progesterone
Hormone detected by pregnancy tests :: hCG
Organ that exchanges nutrients and gases with the fetus :: The placenta
Chromosomes in a human gamete :: 23
# Integumentary system
> Skin is the largest organ. It protects, senses, controls temperature and helps make vitamin D.
Layers of skin, outside to inside :: Epidermis, dermis, hypodermis
Pigment made by melanocytes :: Melanin
Protein that makes skin tough and water resistant :: Keratin
Layer with blood vessels, nerves and hair follicles :: The dermis
Vitamin the skin helps make :: Vitamin D
Two ways skin cools the body :: Sweating and widening blood vessels
@ science | Engineering
# Circuit analysis
> These units follow Khan Academy's electrical engineering topics. Label currents and voltages first, then apply Kirchhoff's laws.
Kirchhoff's current law :: Currents entering a node equal currents leaving it
Kirchhoff's voltage law :: Voltages around a loop add to 0
Voltage divider output across R₂ :: V_in · R₂ / (R₁ + R₂)
Thévenin equivalent :: One voltage source in series with one resistor
Norton equivalent :: One current source in parallel with one resistor
Current through a capacitor :: i = C dv/dt
Voltage across an inductor :: v = L di/dt
Time constant of an RL circuit :: L/R
Impedance of a capacitor :: 1/(jωC)
Impedance of an inductor :: jωL
# Amplifiers
> With negative feedback, an ideal op-amp drives its two inputs to the same voltage and draws no input current.
Input current of an ideal op-amp :: 0
Ideal op-amp inputs under negative feedback :: Held at the same voltage
Gain of an inverting amplifier :: −R_f / R_in
Gain of a non-inverting amplifier :: 1 + R_f / R_g
Gain of a voltage follower :: 1
Why use a voltage follower? :: To buffer a signal without loading its source
Ideal op-amp open-loop gain :: Infinite
# Semiconductor devices
> Doping adds charge carriers to silicon. Joining n-type and p-type material makes a diode.
Main charge carriers in n-type silicon :: Electrons
Main charge carriers in p-type silicon :: Holes
What a diode does :: Lets current flow mainly in one direction
Typical forward voltage of a silicon diode :: About 0.6 to 0.7 V
Terminals of a bipolar transistor :: Base, collector, emitter
Terminals of a MOSFET :: Gate, drain, source, plus the body
What controls current in a MOSFET :: The gate voltage
# Signals and systems
> A periodic signal can be built from sines and cosines. The Fourier series finds how much of each you need.
Fourier series :: Writes a periodic signal as a sum of sines and cosines
Fundamental frequency of a signal with period T :: 1/T
Harmonic :: A whole-number multiple of the fundamental frequency
Harmonics present in an ideal square wave :: Only the odd ones
Fourier series term that gives the average value :: The constant term, a₀
Angular frequency ω :: 2πf
@ army | General Knowledge
# US Army enlisted ranks
E-1 :: Private (PVT)
E-2 :: Private (PV2)
E-3 :: Private First Class (PFC)
E-4 :: Specialist (SPC) or Corporal (CPL)
E-5 :: Sergeant (SGT)
E-6 :: Staff Sergeant (SSG)
E-7 :: Sergeant First Class (SFC)
E-8 :: Master Sergeant (MSG) or First Sergeant (1SG)
E-9 :: Sergeant Major (SGM), Command Sergeant Major (CSM) or Sergeant Major of the Army (SMA)
# US Army values
> The first letters spell LDRSHIP.
L in LDRSHIP :: Loyalty
D in LDRSHIP :: Duty
R in LDRSHIP :: Respect
S in LDRSHIP :: Selfless Service
H in LDRSHIP :: Honor
I in LDRSHIP :: Integrity
P in LDRSHIP :: Personal Courage
@ army | Radio
# Phonetic alphabet
A :: Alfa
B :: Bravo
C :: Charlie
D :: Delta
E :: Echo
F :: Foxtrot
G :: Golf
H :: Hotel
I :: India
J :: Juliett
K :: Kilo
L :: Lima
M :: Mike
N :: November
O :: Oscar
P :: Papa
Q :: Quebec
R :: Romeo
S :: Sierra
T :: Tango
U :: Uniform
V :: Victor
W :: Whiskey
X :: X-ray
Y :: Yankee
Z :: Zulu
`;
