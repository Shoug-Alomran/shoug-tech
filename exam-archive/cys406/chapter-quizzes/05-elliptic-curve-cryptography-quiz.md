# CYS406 · Chapter 5 Quiz — Elliptic Curves — Big Security, Tiny Keys

Course: CYS406  
Source: docs/academics/cybersecurity/cys406/exams/05-elliptic-curve-cryptography-quiz/elliptic-curve-cryptography-quiz.html

## Paper

SELF-GRADED · COMPREHENSIVE PRACTICE

### Elliptic Curves — Big Security, Tiny Keys

 Apply the chapter’s definitions, distinctions, techniques, and quality implications. Submit for instant grading; every item includes an explanation or model answer.

 76 questions64 MCQ + 12 short answer88 points110 minutes

### Multiple Choice — Concept Application

Q1
Which concept best matches this statement? “Forget "ellipse" — an elliptic curve has nothing to do with ellipses. It's simply the set of points (x, y) that satisfy a specific cubic equation:”

( )  A. What Is an Elliptic Curve?

( )  B. Properties of Elliptic Curves

( )  C. Groups & Group Properties

( )  D. Groups Over Elliptic Curves — Point Addition

Q2
During a review, the team identifies this concern: “Why cryptographers like this shape: Elliptic curves used in crypto are actually computed over a finite field (integers mod a prime p), not over real numbers — so the "smooth curve" picture is really just a scatter of discrete points. The geometric picture (lines, tangents) is only a visual aid for understanding the algebraic rule.” Which topic should guide the response?

( )  A. Properties of Elliptic Curves

( )  B. Groups & Group Properties

( )  C. Groups Over Elliptic Curves — Point Addition

( )  D. What Is an Elliptic Curve?

Q3
Which chapter area includes the following principle or practice? “a, b: The two constants that shape the curve. Different (a, b) pairs give visibly different curve shapes.”

( )  A. Groups & Group Properties

( )  B. Groups Over Elliptic Curves — Point Addition

( )  C. What Is an Elliptic Curve?

( )  D. Properties of Elliptic Curves

Q4
Which concept best matches this statement? “Nonsingular: 4a³ + 27b² ≠ 0. Guarantees a smooth curve with a well-defined tangent everywhere.”

( )  A. Groups Over Elliptic Curves — Point Addition

( )  B. What Is an Elliptic Curve?

( )  C. Properties of Elliptic Curves

( )  D. Groups & Group Properties

Q5
During a review, the team identifies this concern: “Point at Infinity (O): An imaginary "extra" point added to the curve that acts as the identity element of the group.” Which topic should guide the response?

( )  A. What Is an Elliptic Curve?

( )  B. Properties of Elliptic Curves

( )  C. Groups & Group Properties

( )  D. Groups Over Elliptic Curves — Point Addition

Q6
Which chapter area includes the following principle or practice? “Two structural facts about the curve make the whole cryptosystem work:”

( )  A. What Is an Elliptic Curve?

( )  B. Groups & Group Properties

( )  C. Groups Over Elliptic Curves — Point Addition

( )  D. Properties of Elliptic Curves

Q7
Which concept best matches this statement? “Symmetric about the x-axis: For every point (x, y) on the curve, the point (x, −y) is also on the curve. This symmetry is exactly what defines the "inverse" of a point in the group (see Section 04).”

( )  A. Groups & Group Properties

( )  B. Groups Over Elliptic Curves — Point Addition

( )  C. Properties of Elliptic Curves

( )  D. What Is an Elliptic Curve?

Q8
During a review, the team identifies this concern: “A line meets the curve at exactly 3 points: Any non-vertical straight line drawn through the curve intersects it at exactly three points (counting the point at infinity and tangency/multiplicity). This is the geometric engine behind point addition.” Which topic should guide the response?

( )  A. Groups Over Elliptic Curves — Point Addition

( )  B. Properties of Elliptic Curves

( )  C. What Is an Elliptic Curve?

( )  D. Groups & Group Properties

Q9
Which chapter area includes the following principle or practice? “Trapdoor function: Given a secret "trapdoor" value t , certain operations become easy to compute forward but practically impossible to reverse without knowing t. ECC's trapdoor is point multiplication : computing kP (k copies of P added together) is fast, but recovering k from kP and P is (believed to be) extremely hard. This asymmetry — easy forward, hard backward — is the entire basis of public-key cryptography.”

( )  A. Properties of Elliptic Curves

( )  B. What Is an Elliptic Curve?

( )  C. Groups & Group Properties

( )  D. Groups Over Elliptic Curves — Point Addition

Q10
Which concept best matches this statement? “A group is a set G with a binary operation ("+") that satisfies four rules. Add a fifth rule and it becomes an abelian group (commutative group).”

( )  A. What Is an Elliptic Curve?

( )  B. Properties of Elliptic Curves

( )  C. Groups Over Elliptic Curves — Point Addition

( )  D. Groups & Group Properties

Q11
During a review, the team identifies this concern: “A group is a set G with a binary operation ("+") that satisfies four rules. Add a fifth rule and it becomes an abelian group (commutative group).” Which topic should guide the response?

( )  A. Properties of Elliptic Curves

( )  B. Groups Over Elliptic Curves — Point Addition

( )  C. Groups & Group Properties

( )  D. What Is an Elliptic Curve?

Q12
Which chapter area includes the following principle or practice? “We can define an abelian group directly on the points of an elliptic curve:”

( )  A. Groups & Group Properties

( )  B. Groups Over Elliptic Curves — Point Addition

( )  C. What Is an Elliptic Curve?

( )  D. Properties of Elliptic Curves

Q13
Which concept best matches this statement? “Elements: Every point on the curve, plus the point at infinity O.”

( )  A. Groups Over Elliptic Curves — Point Addition

( )  B. What Is an Elliptic Curve?

( )  C. Properties of Elliptic Curves

( )  D. Groups & Group Properties

Q14
During a review, the team identifies this concern: “Identity: The point at infinity, O. P + O = P for any point P.” Which topic should guide the response?

( )  A. What Is an Elliptic Curve?

( )  B. Properties of Elliptic Curves

( )  C. Groups & Group Properties

( )  D. Groups Over Elliptic Curves — Point Addition

Q15
Which chapter area includes the following principle or practice? “Inverse of P: The point symmetric about the x-axis — if P=(x,y) then −P=(x,−y).”

( )  A. Properties of Elliptic Curves

( )  B. Groups & Group Properties

( )  C. Groups Over Elliptic Curves — Point Addition

( )  D. What Is an Elliptic Curve?

Q16
Which concept best matches this statement? “Addition rule: Given three aligned, non-zero points P, Q, R on a straight line, their sum P+Q+R = O.”

( )  A. Groups & Group Properties

( )  B. Groups Over Elliptic Curves — Point Addition

( )  C. What Is an Elliptic Curve?

( )  D. Properties of Elliptic Curves

Q17
During a review, the team identifies this concern: “Real ECC doesn't run on the real-number plane — it runs on a finite field : a set with a finite number of elements. The simplest example is the integers modulo a prime p, written Z/p , GF(p) , or F p .” Which topic should guide the response?

( )  A. Finite Fields (Fp)

( )  B. What Is an Elliptic Curve?

( )  C. Properties of Elliptic Curves

( )  D. Groups & Group Properties

Q18
Which chapter area includes the following principle or practice? “Two operations: Fields define addition (+) and multiplication (·). Both are closed, associative, and commutative. Each has a unique identity element (0 for +, 1 for ·) and every element has a unique inverse.”

( )  A. What Is an Elliptic Curve?

( )  B. Properties of Elliptic Curves

( )  C. Groups & Group Properties

( )  D. Finite Fields (Fp)

Q19
Which concept best matches this statement? “Distributive law: Multiplication distributes over addition: x·(y+z) = x·y + x·z — exactly like ordinary arithmetic, just "wrapped around" modulo p.”

( )  A. Properties of Elliptic Curves

( )  B. Groups & Group Properties

( )  C. Finite Fields (Fp)

( )  D. What Is an Elliptic Curve?

Q20
During a review, the team identifies this concern: “Core concepts, distinctions, and defensive implications of Point Multiplication, Order & Base Points.” Which topic should guide the response?

( )  A. Groups & Group Properties

( )  B. Point Multiplication, Order & Base Points

( )  C. What Is an Elliptic Curve?

( )  D. Properties of Elliptic Curves

Q21
Which chapter area includes the following principle or practice? “Lagrange-style rule: The order of any subgroup always divides the order of the parent group. If the whole elliptic curve has N points and a subgroup has n points, then n | N (n is a divisor of N).”

( )  A. Point Multiplication, Order & Base Points

( )  B. What Is an Elliptic Curve?

( )  C. Properties of Elliptic Curves

( )  D. Groups & Group Properties

Q22
Which concept best matches this statement? “Algorithm — Finding a Base Point”

( )  A. What Is an Elliptic Curve?

( )  B. Properties of Elliptic Curves

( )  C. Groups & Group Properties

( )  D. Point Multiplication, Order & Base Points

Q23
During a review, the team identifies this concern: “Calculate N: Find the order N of the whole elliptic curve (total number of points on it, including O).” Which topic should guide the response?

( )  A. Properties of Elliptic Curves

( )  B. Groups & Group Properties

( )  C. Point Multiplication, Order & Base Points

( )  D. What Is an Elliptic Curve?

Q24
Which chapter area includes the following principle or practice? “Choose subgroup order n: Pick n such that it is prime and divides N. (The algorithm only works correctly if n is prime.)”

( )  A. Groups & Group Properties

( )  B. Point Multiplication, Order & Base Points

( )  C. What Is an Elliptic Curve?

( )  D. Properties of Elliptic Curves

Q25
Which concept best matches this statement? “Compute the cofactor: h = N / n.”

( )  A. Point Multiplication, Order & Base Points

( )  B. What Is an Elliptic Curve?

( )  C. Properties of Elliptic Curves

( )  D. Groups & Group Properties

Q26
During a review, the team identifies this concern: “Pick a random point P: Any point on the curve.” Which topic should guide the response?

( )  A. What Is an Elliptic Curve?

( )  B. Properties of Elliptic Curves

( )  C. Groups & Group Properties

( )  D. Point Multiplication, Order & Base Points

Q27
Which chapter area includes the following principle or practice? “Compute G = hP: If G = O, go back to step 4 and try a different P.”

( )  A. Properties of Elliptic Curves

( )  B. Groups & Group Properties

( )  C. Point Multiplication, Order & Base Points

( )  D. What Is an Elliptic Curve?

Q28
Which concept best matches this statement? “Done: Otherwise G is a generator of a subgroup of order n with cofactor h. G is your base point.”

( )  A. Groups & Group Properties

( )  B. Point Multiplication, Order & Base Points

( )  C. What Is an Elliptic Curve?

( )  D. Properties of Elliptic Curves

Q29
During a review, the team identifies this concern: “ECC systems were first proposed independently in 1985 by Neal Koblitz and Victor Miller . Both built on the same intuition as classic Diffie-Hellman, but swapped "exponentiation mod p" for "point multiplication on a curve."” Which topic should guide the response?

( )  A. ECC as a Cryptosystem — The Discrete Log Problem

( )  B. What Is an Elliptic Curve?

( )  C. Properties of Elliptic Curves

( )  D. Groups & Group Properties

Q30
Which chapter area includes the following principle or practice? “Elliptic Curve over K: A nonsingular cubic curve f(x,y)=0 with a rational point (possibly the point at infinity). K is usually reals, rationals, or a finite field.”

( )  A. What Is an Elliptic Curve?

( )  B. Properties of Elliptic Curves

( )  C. Groups & Group Properties

( )  D. ECC as a Cryptosystem — The Discrete Log Problem

Q31
Which concept best matches this statement? “ECC: A public-key cryptosystem — just like RSA, Rabin, or ElGamal — where every user has a public key (encryption/verify) and a private key (decrypt/sign), but built on elliptic curve math.”

( )  A. Properties of Elliptic Curves

( )  B. Groups & Group Properties

( )  C. ECC as a Cryptosystem — The Discrete Log Problem

( )  D. What Is an Elliptic Curve?

Q32
During a review, the team identifies this concern: “Every public-key cryptosystem has one underlying "hard to reverse" math operation: RSA uses exponentiation ; ECC uses point multiplication (repeated point addition).” Which topic should guide the response?

( )  A. Groups & Group Properties

( )  B. The Generic ECC Procedure

( )  C. What Is an Elliptic Curve?

( )  D. Properties of Elliptic Curves

Q33
Which chapter area includes the following principle or practice? “Step 1 — Public parameters (agreed by everyone)”

( )  A. The Generic ECC Procedure

( )  B. What Is an Elliptic Curve?

( )  C. Properties of Elliptic Curves

( )  D. Groups & Group Properties

Q34
Which concept best matches this statement? “Step 2 — Each user's key pair: Notice the shape: private key is a plain number, public key is that number multiplied into the base point. Recovering x from Q and B means solving the ECDLP.”

( )  A. What Is an Elliptic Curve?

( )  B. Properties of Elliptic Curves

( )  C. Groups & Group Properties

( )  D. The Generic ECC Procedure

Q35
During a review, the team identifies this concern: “The elliptic curve equation (values of a and b)” Which topic should guide the response?

( )  A. Properties of Elliptic Curves

( )  B. Groups & Group Properties

( )  C. The Generic ECC Procedure

( )  D. What Is an Elliptic Curve?

Q36
Which chapter area includes the following principle or practice? “A prime, p, defining the field F p”

( )  A. Groups & Group Properties

( )  B. The Generic ECC Procedure

( )  C. What Is an Elliptic Curve?

( )  D. Properties of Elliptic Curves

Q37
Which concept best matches this statement? “The elliptic group computed from the curve equation”

( )  A. The Generic ECC Procedure

( )  B. What Is an Elliptic Curve?

( )  C. Properties of Elliptic Curves

( )  D. Groups & Group Properties

Q38
During a review, the team identifies this concern: “A base point B, taken from the elliptic group (analogous to the generator g in classic Diffie-Hellman)” Which topic should guide the response?

( )  A. What Is an Elliptic Curve?

( )  B. Properties of Elliptic Curves

( )  C. Groups & Group Properties

( )  D. The Generic ECC Procedure

Q39
Which chapter area includes the following principle or practice? “Suppose Alice wants to send Bob an encrypted message M.”

( )  A. Properties of Elliptic Curves

( )  B. Groups & Group Properties

( )  C. ECC Encryption — the ElGamal Analog

( )  D. What Is an Elliptic Curve?

Q40
Which concept best matches this statement? “Agree on base point B: Both Alice and Bob already know the shared curve, field, and base point B.”

( )  A. Groups & Group Properties

( )  B. ECC Encryption — the ElGamal Analog

( )  C. What Is an Elliptic Curve?

( )  D. Properties of Elliptic Curves

Q41
During a review, the team identifies this concern: “Generate key pairs: Alice: private a, public P A = a·B. Bob: private b, public P B = b·B.” Which topic should guide the response?

( )  A. ECC Encryption — the ElGamal Analog

( )  B. What Is an Elliptic Curve?

( )  C. Properties of Elliptic Curves

( )  D. Groups & Group Properties

Q42
Which chapter area includes the following principle or practice? “Encode the message: Alice encodes plaintext M onto a point P M in the elliptic group.”

( )  A. What Is an Elliptic Curve?

( )  B. Properties of Elliptic Curves

( )  C. Groups & Group Properties

( )  D. ECC Encryption — the ElGamal Analog

Q43
Which concept best matches this statement? “Pick random k: Alice chooses a random integer k from [1, p−1] — a fresh "session" value, used once.”

( )  A. Properties of Elliptic Curves

( )  B. Groups & Group Properties

( )  C. ECC Encryption — the ElGamal Analog

( )  D. What Is an Elliptic Curve?

Q44
During a review, the team identifies this concern: “Build the ciphertext pair: P C = [ (kB), (P M + kP B ) ] — two points sent to Bob.” Which topic should guide the response?

( )  A. Groups & Group Properties

( )  B. ECC Encryption — the ElGamal Analog

( )  C. What Is an Elliptic Curve?

( )  D. Properties of Elliptic Curves

Q45
Which chapter area includes the following principle or practice? “Bob decrypts: Bob computes b·(kB), then subtracts it from the second point: (P M + kP B ) − b(kB) = P M + k(bB) − b(kB) = P M .”

( )  A. ECC Encryption — the ElGamal Analog

( )  B. What Is an Elliptic Curve?

( )  C. Properties of Elliptic Curves

( )  D. Groups & Group Properties

Q46
Which concept best matches this statement? “Decode: Bob decodes P M back into the original message M.”

( )  A. What Is an Elliptic Curve?

( )  B. Properties of Elliptic Curves

( )  C. Groups & Group Properties

( )  D. ECC Encryption — the ElGamal Analog

Q47
During a review, the team identifies this concern: “Comparison to classic ElGamal: Ciphertext = [ (kB), (P M + kP B ) ] — a pair of curve points.” Which topic should guide the response?

( )  A. Properties of Elliptic Curves

( )  B. Groups & Group Properties

( )  C. ECC Encryption — the ElGamal Analog

( )  D. What Is an Elliptic Curve?

Q48
Which chapter area includes the following principle or practice? “Public: the elliptic curve and a point B=(x,y) on it. Secret: Alice's number a and Bob's number b.”

( )  A. Groups & Group Properties

( )  B. ECC Diffie-Hellman Key Exchange

( )  C. What Is an Elliptic Curve?

( )  D. Properties of Elliptic Curves

Q49
Which concept best matches this statement? “Both generate key pairs: Alice: private a, public P A = a·B. Bob: private b, public P B = b·B.”

( )  A. ECC Diffie-Hellman Key Exchange

( )  B. What Is an Elliptic Curve?

( )  C. Properties of Elliptic Curves

( )  D. Groups & Group Properties

Q50
During a review, the team identifies this concern: “Exchange public keys: Alice and Bob send each other P A and P B over the open channel.” Which topic should guide the response?

( )  A. What Is an Elliptic Curve?

( )  B. Properties of Elliptic Curves

( )  C. Groups & Group Properties

( )  D. ECC Diffie-Hellman Key Exchange

Q51
Which chapter area includes the following principle or practice? “Combine with own private key: Alice computes K AB = a(bB) = a·P B . Bob computes K AB = b(aB) = b·P A .”

( )  A. Properties of Elliptic Curves

( )  B. Groups & Group Properties

( )  C. ECC Diffie-Hellman Key Exchange

( )  D. What Is an Elliptic Curve?

Q52
Which concept best matches this statement? “Same shared secret: Both land on K AB = abB, since scalar multiplication is commutative (ab = ba).”

( )  A. Groups & Group Properties

( )  B. ECC Diffie-Hellman Key Exchange

( )  C. What Is an Elliptic Curve?

( )  D. Properties of Elliptic Curves

Q53
During a review, the team identifies this concern: “To analyze any cryptosystem, ask: how hard is the underlying math problem?” Which topic should guide the response?

( )  A. Why Use ECC? Security & Key Size

( )  B. What Is an Elliptic Curve?

( )  C. Properties of Elliptic Curves

( )  D. Groups & Group Properties

Q54
Which chapter area includes the following principle or practice? “Key size to protect a 128-bit AES key”

( )  A. What Is an Elliptic Curve?

( )  B. Properties of Elliptic Curves

( )  C. Groups & Group Properties

( )  D. Why Use ECC? Security & Key Size

Q55
Which concept best matches this statement? “"Just increase RSA's key length" — impractical: Because factoring difficulty grows sub-exponentially with key size, RSA needs huge keys to keep up. ECC's harder underlying problem means small keys already give strong security — a real advantage on constrained hardware.”

( )  A. Properties of Elliptic Curves

( )  B. Groups & Group Properties

( )  C. Why Use ECC? Security & Key Size

( )  D. What Is an Elliptic Curve?

Q56
During a review, the team identifies this concern: “Core concepts, distinctions, and defensive implications of Applications & Benefits of ECC.” Which topic should guide the response?

( )  A. Groups & Group Properties

( )  B. Applications & Benefits of ECC

( )  C. What Is an Elliptic Curve?

( )  D. Properties of Elliptic Curves

Q57
Which chapter area includes the following principle or practice? “Where ECC shines”

( )  A. Applications & Benefits of ECC

( )  B. What Is an Elliptic Curve?

( )  C. Properties of Elliptic Curves

( )  D. Groups & Group Properties

Q58
Which concept best matches this statement? “Benefits over classic cryptosystems: Q = kP, where Q and P belong to a prime curve. Given k and P, computing Q is easy (just repeated point addition). Given Q and P, finding k is hard — the elliptic curve logarithm problem — provided k is large enough. ECC's security rests entirely on this asymmetry, and because it needs much smaller keys than factoring-based systems for the same security level, it offers a real computational edge.”

( )  A. What Is an Elliptic Curve?

( )  B. Properties of Elliptic Curves

( )  C. Groups & Group Properties

( )  D. Applications & Benefits of ECC

Q59
During a review, the team identifies this concern: “Wireless communication devices” Which topic should guide the response?

( )  A. Properties of Elliptic Curves

( )  B. Groups & Group Properties

( )  C. Applications & Benefits of ECC

( )  D. What Is an Elliptic Curve?

Q60
Which chapter area includes the following principle or practice? “Web servers handling many concurrent encryption sessions”

( )  A. Groups & Group Properties

( )  B. Applications & Benefits of ECC

( )  C. What Is an Elliptic Curve?

( )  D. Properties of Elliptic Curves

Q61
Which concept best matches this statement? “Any application needing strong security without the power/storage/compute budget for RSA-sized keys”

( )  A. Applications & Benefits of ECC

( )  B. What Is an Elliptic Curve?

( )  C. Properties of Elliptic Curves

( )  D. Groups & Group Properties

Q62
During a review, the team identifies this concern: “Same guarantees: confidentiality, integrity, authentication, non-repudiation” Which topic should guide the response?

( )  A. What Is an Elliptic Curve?

( )  B. Properties of Elliptic Curves

( )  C. Groups & Group Properties

( )  D. Applications & Benefits of ECC

Q63
Which chapter area includes the following principle or practice? “Much shorter key lengths for equivalent security”

( )  A. Properties of Elliptic Curves

( )  B. Groups & Group Properties

( )  C. Applications & Benefits of ECC

( )  D. What Is an Elliptic Curve?

Q64
Which concept best matches this statement? “Faster encryption, decryption, and signature verification”

( )  A. Groups & Group Properties

( )  B. Applications & Benefits of ECC

( )  C. What Is an Elliptic Curve?

( )  D. Properties of Elliptic Curves

### Short Answer — Explain and Connect

Q65
In 1–2 sentences, explain What Is an Elliptic Curve? and include one important detail.

____

Q66
In 1–2 sentences, explain Properties of Elliptic Curves and include one important detail.

____

Q67
In 1–2 sentences, explain Groups & Group Properties and include one important detail.

____

Q68
In 1–2 sentences, explain Groups Over Elliptic Curves — Point Addition and include one important detail.

____

Q69
In 1–2 sentences, explain Finite Fields (Fp) and include one important detail.

____

Q70
In 1–2 sentences, explain Point Multiplication, Order & Base Points and include one important detail.

____

Q71
In 1–2 sentences, explain ECC as a Cryptosystem — The Discrete Log Problem and include one important detail.

____

Q72
In 1–2 sentences, explain The Generic ECC Procedure and include one important detail.

____

Q73
In 1–2 sentences, explain ECC Encryption — the ElGamal Analog and include one important detail.

____

Q74
In 1–2 sentences, explain ECC Diffie-Hellman Key Exchange and include one important detail.

____

Q75
In 1–2 sentences, explain Why Use ECC? Security & Key Size and include one important detail.

____

Q76
In 1–2 sentences, explain Applications & Benefits of ECC and include one important detail.

____

## Questions with answers (76)

Answer numbers count from 0, matching the numbered options.

### 1

- q: Which concept best matches this statement? “Forget "ellipse" — an elliptic curve has nothing to do with ellipses. It's simply the set of points (x, y) that satisfy a specific cubic equation:”
- options: 
  0. What Is an Elliptic Curve?
  1. Properties of Elliptic Curves
  2. Groups & Group Properties
  3. Groups Over Elliptic Curves — Point Addition
- correct: 0
- why: What Is an Elliptic Curve? is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Elliptic Curves — Big Security, Tiny Keys.
- CORRECT ANSWER: What Is an Elliptic Curve?

### 2

- q: During a review, the team identifies this concern: “Why cryptographers like this shape: Elliptic curves used in crypto are actually computed over a finite field (integers mod a prime p), not over real numbers — so the "smooth curve" picture is really just a scatter of discrete points. The geometric picture (lines, tangents) is only a visual aid for understanding the algebraic rule.” Which topic should guide the response?
- options: 
  0. Properties of Elliptic Curves
  1. Groups & Group Properties
  2. Groups Over Elliptic Curves — Point Addition
  3. What Is an Elliptic Curve?
- correct: 3
- why: What Is an Elliptic Curve? is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Elliptic Curves — Big Security, Tiny Keys.
- CORRECT ANSWER: What Is an Elliptic Curve?

### 3

- q: Which chapter area includes the following principle or practice? “a, b: The two constants that shape the curve. Different (a, b) pairs give visibly different curve shapes.”
- options: 
  0. Groups & Group Properties
  1. Groups Over Elliptic Curves — Point Addition
  2. What Is an Elliptic Curve?
  3. Properties of Elliptic Curves
- correct: 2
- why: What Is an Elliptic Curve? is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Elliptic Curves — Big Security, Tiny Keys.
- CORRECT ANSWER: What Is an Elliptic Curve?

### 4

- q: Which concept best matches this statement? “Nonsingular: 4a³ + 27b² ≠ 0. Guarantees a smooth curve with a well-defined tangent everywhere.”
- options: 
  0. Groups Over Elliptic Curves — Point Addition
  1. What Is an Elliptic Curve?
  2. Properties of Elliptic Curves
  3. Groups & Group Properties
- correct: 1
- why: What Is an Elliptic Curve? is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Elliptic Curves — Big Security, Tiny Keys.
- CORRECT ANSWER: What Is an Elliptic Curve?

### 5

- q: During a review, the team identifies this concern: “Point at Infinity (O): An imaginary "extra" point added to the curve that acts as the identity element of the group.” Which topic should guide the response?
- options: 
  0. What Is an Elliptic Curve?
  1. Properties of Elliptic Curves
  2. Groups & Group Properties
  3. Groups Over Elliptic Curves — Point Addition
- correct: 0
- why: What Is an Elliptic Curve? is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Elliptic Curves — Big Security, Tiny Keys.
- CORRECT ANSWER: What Is an Elliptic Curve?

### 6

- q: Which chapter area includes the following principle or practice? “Two structural facts about the curve make the whole cryptosystem work:”
- options: 
  0. What Is an Elliptic Curve?
  1. Groups & Group Properties
  2. Groups Over Elliptic Curves — Point Addition
  3. Properties of Elliptic Curves
- correct: 3
- why: Properties of Elliptic Curves is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Elliptic Curves — Big Security, Tiny Keys.
- CORRECT ANSWER: Properties of Elliptic Curves

### 7

- q: Which concept best matches this statement? “Symmetric about the x-axis: For every point (x, y) on the curve, the point (x, −y) is also on the curve. This symmetry is exactly what defines the "inverse" of a point in the group (see Section 04).”
- options: 
  0. Groups & Group Properties
  1. Groups Over Elliptic Curves — Point Addition
  2. Properties of Elliptic Curves
  3. What Is an Elliptic Curve?
- correct: 2
- why: Properties of Elliptic Curves is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Elliptic Curves — Big Security, Tiny Keys.
- CORRECT ANSWER: Properties of Elliptic Curves

### 8

- q: During a review, the team identifies this concern: “A line meets the curve at exactly 3 points: Any non-vertical straight line drawn through the curve intersects it at exactly three points (counting the point at infinity and tangency/multiplicity). This is the geometric engine behind point addition.” Which topic should guide the response?
- options: 
  0. Groups Over Elliptic Curves — Point Addition
  1. Properties of Elliptic Curves
  2. What Is an Elliptic Curve?
  3. Groups & Group Properties
- correct: 1
- why: Properties of Elliptic Curves is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Elliptic Curves — Big Security, Tiny Keys.
- CORRECT ANSWER: Properties of Elliptic Curves

### 9

- q: Which chapter area includes the following principle or practice? “Trapdoor function: Given a secret "trapdoor" value t , certain operations become easy to compute forward but practically impossible to reverse without knowing t. ECC's trapdoor is point multiplication : computing kP (k copies of P added together) is fast, but recovering k from kP and P is (believed to be) extremely hard. This asymmetry — easy forward, hard backward — is the entire basis of public-key cryptography.”
- options: 
  0. Properties of Elliptic Curves
  1. What Is an Elliptic Curve?
  2. Groups & Group Properties
  3. Groups Over Elliptic Curves — Point Addition
- correct: 0
- why: Properties of Elliptic Curves is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Elliptic Curves — Big Security, Tiny Keys.
- CORRECT ANSWER: Properties of Elliptic Curves

### 10

- q: Which concept best matches this statement? “A group is a set G with a binary operation ("+") that satisfies four rules. Add a fifth rule and it becomes an abelian group (commutative group).”
- options: 
  0. What Is an Elliptic Curve?
  1. Properties of Elliptic Curves
  2. Groups Over Elliptic Curves — Point Addition
  3. Groups & Group Properties
- correct: 3
- why: Groups & Group Properties is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Elliptic Curves — Big Security, Tiny Keys.
- CORRECT ANSWER: Groups & Group Properties

### 11

- q: During a review, the team identifies this concern: “A group is a set G with a binary operation ("+") that satisfies four rules. Add a fifth rule and it becomes an abelian group (commutative group).” Which topic should guide the response?
- options: 
  0. Properties of Elliptic Curves
  1. Groups Over Elliptic Curves — Point Addition
  2. Groups & Group Properties
  3. What Is an Elliptic Curve?
- correct: 2
- why: Groups & Group Properties is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Elliptic Curves — Big Security, Tiny Keys.
- CORRECT ANSWER: Groups & Group Properties

### 12

- q: Which chapter area includes the following principle or practice? “We can define an abelian group directly on the points of an elliptic curve:”
- options: 
  0. Groups & Group Properties
  1. Groups Over Elliptic Curves — Point Addition
  2. What Is an Elliptic Curve?
  3. Properties of Elliptic Curves
- correct: 1
- why: Groups Over Elliptic Curves — Point Addition is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Elliptic Curves — Big Security, Tiny Keys.
- CORRECT ANSWER: Groups Over Elliptic Curves — Point Addition

### 13

- q: Which concept best matches this statement? “Elements: Every point on the curve, plus the point at infinity O.”
- options: 
  0. Groups Over Elliptic Curves — Point Addition
  1. What Is an Elliptic Curve?
  2. Properties of Elliptic Curves
  3. Groups & Group Properties
- correct: 0
- why: Groups Over Elliptic Curves — Point Addition is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Elliptic Curves — Big Security, Tiny Keys.
- CORRECT ANSWER: Groups Over Elliptic Curves — Point Addition

### 14

- q: During a review, the team identifies this concern: “Identity: The point at infinity, O. P + O = P for any point P.” Which topic should guide the response?
- options: 
  0. What Is an Elliptic Curve?
  1. Properties of Elliptic Curves
  2. Groups & Group Properties
  3. Groups Over Elliptic Curves — Point Addition
- correct: 3
- why: Groups Over Elliptic Curves — Point Addition is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Elliptic Curves — Big Security, Tiny Keys.
- CORRECT ANSWER: Groups Over Elliptic Curves — Point Addition

### 15

- q: Which chapter area includes the following principle or practice? “Inverse of P: The point symmetric about the x-axis — if P=(x,y) then −P=(x,−y).”
- options: 
  0. Properties of Elliptic Curves
  1. Groups & Group Properties
  2. Groups Over Elliptic Curves — Point Addition
  3. What Is an Elliptic Curve?
- correct: 2
- why: Groups Over Elliptic Curves — Point Addition is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Elliptic Curves — Big Security, Tiny Keys.
- CORRECT ANSWER: Groups Over Elliptic Curves — Point Addition

### 16

- q: Which concept best matches this statement? “Addition rule: Given three aligned, non-zero points P, Q, R on a straight line, their sum P+Q+R = O.”
- options: 
  0. Groups & Group Properties
  1. Groups Over Elliptic Curves — Point Addition
  2. What Is an Elliptic Curve?
  3. Properties of Elliptic Curves
- correct: 1
- why: Groups Over Elliptic Curves — Point Addition is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Elliptic Curves — Big Security, Tiny Keys.
- CORRECT ANSWER: Groups Over Elliptic Curves — Point Addition

### 17

- q: During a review, the team identifies this concern: “Real ECC doesn't run on the real-number plane — it runs on a finite field : a set with a finite number of elements. The simplest example is the integers modulo a prime p, written Z/p , GF(p) , or F p .” Which topic should guide the response?
- options: 
  0. Finite Fields (Fp)
  1. What Is an Elliptic Curve?
  2. Properties of Elliptic Curves
  3. Groups & Group Properties
- correct: 0
- why: Finite Fields (Fp) is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Elliptic Curves — Big Security, Tiny Keys.
- CORRECT ANSWER: Finite Fields (Fp)

### 18

- q: Which chapter area includes the following principle or practice? “Two operations: Fields define addition (+) and multiplication (·). Both are closed, associative, and commutative. Each has a unique identity element (0 for +, 1 for ·) and every element has a unique inverse.”
- options: 
  0. What Is an Elliptic Curve?
  1. Properties of Elliptic Curves
  2. Groups & Group Properties
  3. Finite Fields (Fp)
- correct: 3
- why: Finite Fields (Fp) is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Elliptic Curves — Big Security, Tiny Keys.
- CORRECT ANSWER: Finite Fields (Fp)

### 19

- q: Which concept best matches this statement? “Distributive law: Multiplication distributes over addition: x·(y+z) = x·y + x·z — exactly like ordinary arithmetic, just "wrapped around" modulo p.”
- options: 
  0. Properties of Elliptic Curves
  1. Groups & Group Properties
  2. Finite Fields (Fp)
  3. What Is an Elliptic Curve?
- correct: 2
- why: Finite Fields (Fp) is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Elliptic Curves — Big Security, Tiny Keys.
- CORRECT ANSWER: Finite Fields (Fp)

### 20

- q: During a review, the team identifies this concern: “Core concepts, distinctions, and defensive implications of Point Multiplication, Order & Base Points.” Which topic should guide the response?
- options: 
  0. Groups & Group Properties
  1. Point Multiplication, Order & Base Points
  2. What Is an Elliptic Curve?
  3. Properties of Elliptic Curves
- correct: 1
- why: Point Multiplication, Order & Base Points is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Elliptic Curves — Big Security, Tiny Keys.
- CORRECT ANSWER: Point Multiplication, Order & Base Points

### 21

- q: Which chapter area includes the following principle or practice? “Lagrange-style rule: The order of any subgroup always divides the order of the parent group. If the whole elliptic curve has N points and a subgroup has n points, then n | N (n is a divisor of N).”
- options: 
  0. Point Multiplication, Order & Base Points
  1. What Is an Elliptic Curve?
  2. Properties of Elliptic Curves
  3. Groups & Group Properties
- correct: 0
- why: Point Multiplication, Order & Base Points is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Elliptic Curves — Big Security, Tiny Keys.
- CORRECT ANSWER: Point Multiplication, Order & Base Points

### 22

- q: Which concept best matches this statement? “Algorithm — Finding a Base Point”
- options: 
  0. What Is an Elliptic Curve?
  1. Properties of Elliptic Curves
  2. Groups & Group Properties
  3. Point Multiplication, Order & Base Points
- correct: 3
- why: Point Multiplication, Order & Base Points is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Elliptic Curves — Big Security, Tiny Keys.
- CORRECT ANSWER: Point Multiplication, Order & Base Points

### 23

- q: During a review, the team identifies this concern: “Calculate N: Find the order N of the whole elliptic curve (total number of points on it, including O).” Which topic should guide the response?
- options: 
  0. Properties of Elliptic Curves
  1. Groups & Group Properties
  2. Point Multiplication, Order & Base Points
  3. What Is an Elliptic Curve?
- correct: 2
- why: Point Multiplication, Order & Base Points is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Elliptic Curves — Big Security, Tiny Keys.
- CORRECT ANSWER: Point Multiplication, Order & Base Points

### 24

- q: Which chapter area includes the following principle or practice? “Choose subgroup order n: Pick n such that it is prime and divides N. (The algorithm only works correctly if n is prime.)”
- options: 
  0. Groups & Group Properties
  1. Point Multiplication, Order & Base Points
  2. What Is an Elliptic Curve?
  3. Properties of Elliptic Curves
- correct: 1
- why: Point Multiplication, Order & Base Points is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Elliptic Curves — Big Security, Tiny Keys.
- CORRECT ANSWER: Point Multiplication, Order & Base Points

### 25

- q: Which concept best matches this statement? “Compute the cofactor: h = N / n.”
- options: 
  0. Point Multiplication, Order & Base Points
  1. What Is an Elliptic Curve?
  2. Properties of Elliptic Curves
  3. Groups & Group Properties
- correct: 0
- why: Point Multiplication, Order & Base Points is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Elliptic Curves — Big Security, Tiny Keys.
- CORRECT ANSWER: Point Multiplication, Order & Base Points

### 26

- q: During a review, the team identifies this concern: “Pick a random point P: Any point on the curve.” Which topic should guide the response?
- options: 
  0. What Is an Elliptic Curve?
  1. Properties of Elliptic Curves
  2. Groups & Group Properties
  3. Point Multiplication, Order & Base Points
- correct: 3
- why: Point Multiplication, Order & Base Points is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Elliptic Curves — Big Security, Tiny Keys.
- CORRECT ANSWER: Point Multiplication, Order & Base Points

### 27

- q: Which chapter area includes the following principle or practice? “Compute G = hP: If G = O, go back to step 4 and try a different P.”
- options: 
  0. Properties of Elliptic Curves
  1. Groups & Group Properties
  2. Point Multiplication, Order & Base Points
  3. What Is an Elliptic Curve?
- correct: 2
- why: Point Multiplication, Order & Base Points is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Elliptic Curves — Big Security, Tiny Keys.
- CORRECT ANSWER: Point Multiplication, Order & Base Points

### 28

- q: Which concept best matches this statement? “Done: Otherwise G is a generator of a subgroup of order n with cofactor h. G is your base point.”
- options: 
  0. Groups & Group Properties
  1. Point Multiplication, Order & Base Points
  2. What Is an Elliptic Curve?
  3. Properties of Elliptic Curves
- correct: 1
- why: Point Multiplication, Order & Base Points is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Elliptic Curves — Big Security, Tiny Keys.
- CORRECT ANSWER: Point Multiplication, Order & Base Points

### 29

- q: During a review, the team identifies this concern: “ECC systems were first proposed independently in 1985 by Neal Koblitz and Victor Miller . Both built on the same intuition as classic Diffie-Hellman, but swapped "exponentiation mod p" for "point multiplication on a curve."” Which topic should guide the response?
- options: 
  0. ECC as a Cryptosystem — The Discrete Log Problem
  1. What Is an Elliptic Curve?
  2. Properties of Elliptic Curves
  3. Groups & Group Properties
- correct: 0
- why: ECC as a Cryptosystem — The Discrete Log Problem is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Elliptic Curves — Big Security, Tiny Keys.
- CORRECT ANSWER: ECC as a Cryptosystem — The Discrete Log Problem

### 30

- q: Which chapter area includes the following principle or practice? “Elliptic Curve over K: A nonsingular cubic curve f(x,y)=0 with a rational point (possibly the point at infinity). K is usually reals, rationals, or a finite field.”
- options: 
  0. What Is an Elliptic Curve?
  1. Properties of Elliptic Curves
  2. Groups & Group Properties
  3. ECC as a Cryptosystem — The Discrete Log Problem
- correct: 3
- why: ECC as a Cryptosystem — The Discrete Log Problem is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Elliptic Curves — Big Security, Tiny Keys.
- CORRECT ANSWER: ECC as a Cryptosystem — The Discrete Log Problem

### 31

- q: Which concept best matches this statement? “ECC: A public-key cryptosystem — just like RSA, Rabin, or ElGamal — where every user has a public key (encryption/verify) and a private key (decrypt/sign), but built on elliptic curve math.”
- options: 
  0. Properties of Elliptic Curves
  1. Groups & Group Properties
  2. ECC as a Cryptosystem — The Discrete Log Problem
  3. What Is an Elliptic Curve?
- correct: 2
- why: ECC as a Cryptosystem — The Discrete Log Problem is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Elliptic Curves — Big Security, Tiny Keys.
- CORRECT ANSWER: ECC as a Cryptosystem — The Discrete Log Problem

### 32

- q: During a review, the team identifies this concern: “Every public-key cryptosystem has one underlying "hard to reverse" math operation: RSA uses exponentiation ; ECC uses point multiplication (repeated point addition).” Which topic should guide the response?
- options: 
  0. Groups & Group Properties
  1. The Generic ECC Procedure
  2. What Is an Elliptic Curve?
  3. Properties of Elliptic Curves
- correct: 1
- why: The Generic ECC Procedure is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Elliptic Curves — Big Security, Tiny Keys.
- CORRECT ANSWER: The Generic ECC Procedure

### 33

- q: Which chapter area includes the following principle or practice? “Step 1 — Public parameters (agreed by everyone)”
- options: 
  0. The Generic ECC Procedure
  1. What Is an Elliptic Curve?
  2. Properties of Elliptic Curves
  3. Groups & Group Properties
- correct: 0
- why: The Generic ECC Procedure is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Elliptic Curves — Big Security, Tiny Keys.
- CORRECT ANSWER: The Generic ECC Procedure

### 34

- q: Which concept best matches this statement? “Step 2 — Each user's key pair: Notice the shape: private key is a plain number, public key is that number multiplied into the base point. Recovering x from Q and B means solving the ECDLP.”
- options: 
  0. What Is an Elliptic Curve?
  1. Properties of Elliptic Curves
  2. Groups & Group Properties
  3. The Generic ECC Procedure
- correct: 3
- why: The Generic ECC Procedure is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Elliptic Curves — Big Security, Tiny Keys.
- CORRECT ANSWER: The Generic ECC Procedure

### 35

- q: During a review, the team identifies this concern: “The elliptic curve equation (values of a and b)” Which topic should guide the response?
- options: 
  0. Properties of Elliptic Curves
  1. Groups & Group Properties
  2. The Generic ECC Procedure
  3. What Is an Elliptic Curve?
- correct: 2
- why: The Generic ECC Procedure is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Elliptic Curves — Big Security, Tiny Keys.
- CORRECT ANSWER: The Generic ECC Procedure

### 36

- q: Which chapter area includes the following principle or practice? “A prime, p, defining the field F p”
- options: 
  0. Groups & Group Properties
  1. The Generic ECC Procedure
  2. What Is an Elliptic Curve?
  3. Properties of Elliptic Curves
- correct: 1
- why: The Generic ECC Procedure is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Elliptic Curves — Big Security, Tiny Keys.
- CORRECT ANSWER: The Generic ECC Procedure

### 37

- q: Which concept best matches this statement? “The elliptic group computed from the curve equation”
- options: 
  0. The Generic ECC Procedure
  1. What Is an Elliptic Curve?
  2. Properties of Elliptic Curves
  3. Groups & Group Properties
- correct: 0
- why: The Generic ECC Procedure is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Elliptic Curves — Big Security, Tiny Keys.
- CORRECT ANSWER: The Generic ECC Procedure

### 38

- q: During a review, the team identifies this concern: “A base point B, taken from the elliptic group (analogous to the generator g in classic Diffie-Hellman)” Which topic should guide the response?
- options: 
  0. What Is an Elliptic Curve?
  1. Properties of Elliptic Curves
  2. Groups & Group Properties
  3. The Generic ECC Procedure
- correct: 3
- why: The Generic ECC Procedure is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Elliptic Curves — Big Security, Tiny Keys.
- CORRECT ANSWER: The Generic ECC Procedure

### 39

- q: Which chapter area includes the following principle or practice? “Suppose Alice wants to send Bob an encrypted message M.”
- options: 
  0. Properties of Elliptic Curves
  1. Groups & Group Properties
  2. ECC Encryption — the ElGamal Analog
  3. What Is an Elliptic Curve?
- correct: 2
- why: ECC Encryption — the ElGamal Analog is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Elliptic Curves — Big Security, Tiny Keys.
- CORRECT ANSWER: ECC Encryption — the ElGamal Analog

### 40

- q: Which concept best matches this statement? “Agree on base point B: Both Alice and Bob already know the shared curve, field, and base point B.”
- options: 
  0. Groups & Group Properties
  1. ECC Encryption — the ElGamal Analog
  2. What Is an Elliptic Curve?
  3. Properties of Elliptic Curves
- correct: 1
- why: ECC Encryption — the ElGamal Analog is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Elliptic Curves — Big Security, Tiny Keys.
- CORRECT ANSWER: ECC Encryption — the ElGamal Analog

### 41

- q: During a review, the team identifies this concern: “Generate key pairs: Alice: private a, public P A = a·B. Bob: private b, public P B = b·B.” Which topic should guide the response?
- options: 
  0. ECC Encryption — the ElGamal Analog
  1. What Is an Elliptic Curve?
  2. Properties of Elliptic Curves
  3. Groups & Group Properties
- correct: 0
- why: ECC Encryption — the ElGamal Analog is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Elliptic Curves — Big Security, Tiny Keys.
- CORRECT ANSWER: ECC Encryption — the ElGamal Analog

### 42

- q: Which chapter area includes the following principle or practice? “Encode the message: Alice encodes plaintext M onto a point P M in the elliptic group.”
- options: 
  0. What Is an Elliptic Curve?
  1. Properties of Elliptic Curves
  2. Groups & Group Properties
  3. ECC Encryption — the ElGamal Analog
- correct: 3
- why: ECC Encryption — the ElGamal Analog is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Elliptic Curves — Big Security, Tiny Keys.
- CORRECT ANSWER: ECC Encryption — the ElGamal Analog

### 43

- q: Which concept best matches this statement? “Pick random k: Alice chooses a random integer k from [1, p−1] — a fresh "session" value, used once.”
- options: 
  0. Properties of Elliptic Curves
  1. Groups & Group Properties
  2. ECC Encryption — the ElGamal Analog
  3. What Is an Elliptic Curve?
- correct: 2
- why: ECC Encryption — the ElGamal Analog is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Elliptic Curves — Big Security, Tiny Keys.
- CORRECT ANSWER: ECC Encryption — the ElGamal Analog

### 44

- q: During a review, the team identifies this concern: “Build the ciphertext pair: P C = [ (kB), (P M + kP B ) ] — two points sent to Bob.” Which topic should guide the response?
- options: 
  0. Groups & Group Properties
  1. ECC Encryption — the ElGamal Analog
  2. What Is an Elliptic Curve?
  3. Properties of Elliptic Curves
- correct: 1
- why: ECC Encryption — the ElGamal Analog is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Elliptic Curves — Big Security, Tiny Keys.
- CORRECT ANSWER: ECC Encryption — the ElGamal Analog

### 45

- q: Which chapter area includes the following principle or practice? “Bob decrypts: Bob computes b·(kB), then subtracts it from the second point: (P M + kP B ) − b(kB) = P M + k(bB) − b(kB) = P M .”
- options: 
  0. ECC Encryption — the ElGamal Analog
  1. What Is an Elliptic Curve?
  2. Properties of Elliptic Curves
  3. Groups & Group Properties
- correct: 0
- why: ECC Encryption — the ElGamal Analog is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Elliptic Curves — Big Security, Tiny Keys.
- CORRECT ANSWER: ECC Encryption — the ElGamal Analog

### 46

- q: Which concept best matches this statement? “Decode: Bob decodes P M back into the original message M.”
- options: 
  0. What Is an Elliptic Curve?
  1. Properties of Elliptic Curves
  2. Groups & Group Properties
  3. ECC Encryption — the ElGamal Analog
- correct: 3
- why: ECC Encryption — the ElGamal Analog is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Elliptic Curves — Big Security, Tiny Keys.
- CORRECT ANSWER: ECC Encryption — the ElGamal Analog

### 47

- q: During a review, the team identifies this concern: “Comparison to classic ElGamal: Ciphertext = [ (kB), (P M + kP B ) ] — a pair of curve points.” Which topic should guide the response?
- options: 
  0. Properties of Elliptic Curves
  1. Groups & Group Properties
  2. ECC Encryption — the ElGamal Analog
  3. What Is an Elliptic Curve?
- correct: 2
- why: ECC Encryption — the ElGamal Analog is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Elliptic Curves — Big Security, Tiny Keys.
- CORRECT ANSWER: ECC Encryption — the ElGamal Analog

### 48

- q: Which chapter area includes the following principle or practice? “Public: the elliptic curve and a point B=(x,y) on it. Secret: Alice's number a and Bob's number b.”
- options: 
  0. Groups & Group Properties
  1. ECC Diffie-Hellman Key Exchange
  2. What Is an Elliptic Curve?
  3. Properties of Elliptic Curves
- correct: 1
- why: ECC Diffie-Hellman Key Exchange is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Elliptic Curves — Big Security, Tiny Keys.
- CORRECT ANSWER: ECC Diffie-Hellman Key Exchange

### 49

- q: Which concept best matches this statement? “Both generate key pairs: Alice: private a, public P A = a·B. Bob: private b, public P B = b·B.”
- options: 
  0. ECC Diffie-Hellman Key Exchange
  1. What Is an Elliptic Curve?
  2. Properties of Elliptic Curves
  3. Groups & Group Properties
- correct: 0
- why: ECC Diffie-Hellman Key Exchange is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Elliptic Curves — Big Security, Tiny Keys.
- CORRECT ANSWER: ECC Diffie-Hellman Key Exchange

### 50

- q: During a review, the team identifies this concern: “Exchange public keys: Alice and Bob send each other P A and P B over the open channel.” Which topic should guide the response?
- options: 
  0. What Is an Elliptic Curve?
  1. Properties of Elliptic Curves
  2. Groups & Group Properties
  3. ECC Diffie-Hellman Key Exchange
- correct: 3
- why: ECC Diffie-Hellman Key Exchange is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Elliptic Curves — Big Security, Tiny Keys.
- CORRECT ANSWER: ECC Diffie-Hellman Key Exchange

### 51

- q: Which chapter area includes the following principle or practice? “Combine with own private key: Alice computes K AB = a(bB) = a·P B . Bob computes K AB = b(aB) = b·P A .”
- options: 
  0. Properties of Elliptic Curves
  1. Groups & Group Properties
  2. ECC Diffie-Hellman Key Exchange
  3. What Is an Elliptic Curve?
- correct: 2
- why: ECC Diffie-Hellman Key Exchange is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Elliptic Curves — Big Security, Tiny Keys.
- CORRECT ANSWER: ECC Diffie-Hellman Key Exchange

### 52

- q: Which concept best matches this statement? “Same shared secret: Both land on K AB = abB, since scalar multiplication is commutative (ab = ba).”
- options: 
  0. Groups & Group Properties
  1. ECC Diffie-Hellman Key Exchange
  2. What Is an Elliptic Curve?
  3. Properties of Elliptic Curves
- correct: 1
- why: ECC Diffie-Hellman Key Exchange is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Elliptic Curves — Big Security, Tiny Keys.
- CORRECT ANSWER: ECC Diffie-Hellman Key Exchange

### 53

- q: During a review, the team identifies this concern: “To analyze any cryptosystem, ask: how hard is the underlying math problem?” Which topic should guide the response?
- options: 
  0. Why Use ECC? Security & Key Size
  1. What Is an Elliptic Curve?
  2. Properties of Elliptic Curves
  3. Groups & Group Properties
- correct: 0
- why: Why Use ECC? Security & Key Size is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Elliptic Curves — Big Security, Tiny Keys.
- CORRECT ANSWER: Why Use ECC? Security & Key Size

### 54

- q: Which chapter area includes the following principle or practice? “Key size to protect a 128-bit AES key”
- options: 
  0. What Is an Elliptic Curve?
  1. Properties of Elliptic Curves
  2. Groups & Group Properties
  3. Why Use ECC? Security & Key Size
- correct: 3
- why: Why Use ECC? Security & Key Size is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Elliptic Curves — Big Security, Tiny Keys.
- CORRECT ANSWER: Why Use ECC? Security & Key Size

### 55

- q: Which concept best matches this statement? “"Just increase RSA's key length" — impractical: Because factoring difficulty grows sub-exponentially with key size, RSA needs huge keys to keep up. ECC's harder underlying problem means small keys already give strong security — a real advantage on constrained hardware.”
- options: 
  0. Properties of Elliptic Curves
  1. Groups & Group Properties
  2. Why Use ECC? Security & Key Size
  3. What Is an Elliptic Curve?
- correct: 2
- why: Why Use ECC? Security & Key Size is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Elliptic Curves — Big Security, Tiny Keys.
- CORRECT ANSWER: Why Use ECC? Security & Key Size

### 56

- q: During a review, the team identifies this concern: “Core concepts, distinctions, and defensive implications of Applications & Benefits of ECC.” Which topic should guide the response?
- options: 
  0. Groups & Group Properties
  1. Applications & Benefits of ECC
  2. What Is an Elliptic Curve?
  3. Properties of Elliptic Curves
- correct: 1
- why: Applications & Benefits of ECC is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Elliptic Curves — Big Security, Tiny Keys.
- CORRECT ANSWER: Applications & Benefits of ECC

### 57

- q: Which chapter area includes the following principle or practice? “Where ECC shines”
- options: 
  0. Applications & Benefits of ECC
  1. What Is an Elliptic Curve?
  2. Properties of Elliptic Curves
  3. Groups & Group Properties
- correct: 0
- why: Applications & Benefits of ECC is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Elliptic Curves — Big Security, Tiny Keys.
- CORRECT ANSWER: Applications & Benefits of ECC

### 58

- q: Which concept best matches this statement? “Benefits over classic cryptosystems: Q = kP, where Q and P belong to a prime curve. Given k and P, computing Q is easy (just repeated point addition). Given Q and P, finding k is hard — the elliptic curve logarithm problem — provided k is large enough. ECC's security rests entirely on this asymmetry, and because it needs much smaller keys than factoring-based systems for the same security level, it offers a real computational edge.”
- options: 
  0. What Is an Elliptic Curve?
  1. Properties of Elliptic Curves
  2. Groups & Group Properties
  3. Applications & Benefits of ECC
- correct: 3
- why: Applications & Benefits of ECC is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Elliptic Curves — Big Security, Tiny Keys.
- CORRECT ANSWER: Applications & Benefits of ECC

### 59

- q: During a review, the team identifies this concern: “Wireless communication devices” Which topic should guide the response?
- options: 
  0. Properties of Elliptic Curves
  1. Groups & Group Properties
  2. Applications & Benefits of ECC
  3. What Is an Elliptic Curve?
- correct: 2
- why: Applications & Benefits of ECC is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Elliptic Curves — Big Security, Tiny Keys.
- CORRECT ANSWER: Applications & Benefits of ECC

### 60

- q: Which chapter area includes the following principle or practice? “Web servers handling many concurrent encryption sessions”
- options: 
  0. Groups & Group Properties
  1. Applications & Benefits of ECC
  2. What Is an Elliptic Curve?
  3. Properties of Elliptic Curves
- correct: 1
- why: Applications & Benefits of ECC is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Elliptic Curves — Big Security, Tiny Keys.
- CORRECT ANSWER: Applications & Benefits of ECC

### 61

- q: Which concept best matches this statement? “Any application needing strong security without the power/storage/compute budget for RSA-sized keys”
- options: 
  0. Applications & Benefits of ECC
  1. What Is an Elliptic Curve?
  2. Properties of Elliptic Curves
  3. Groups & Group Properties
- correct: 0
- why: Applications & Benefits of ECC is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Elliptic Curves — Big Security, Tiny Keys.
- CORRECT ANSWER: Applications & Benefits of ECC

### 62

- q: During a review, the team identifies this concern: “Same guarantees: confidentiality, integrity, authentication, non-repudiation” Which topic should guide the response?
- options: 
  0. What Is an Elliptic Curve?
  1. Properties of Elliptic Curves
  2. Groups & Group Properties
  3. Applications & Benefits of ECC
- correct: 3
- why: Applications & Benefits of ECC is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Elliptic Curves — Big Security, Tiny Keys.
- CORRECT ANSWER: Applications & Benefits of ECC

### 63

- q: Which chapter area includes the following principle or practice? “Much shorter key lengths for equivalent security”
- options: 
  0. Properties of Elliptic Curves
  1. Groups & Group Properties
  2. Applications & Benefits of ECC
  3. What Is an Elliptic Curve?
- correct: 2
- why: Applications & Benefits of ECC is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Elliptic Curves — Big Security, Tiny Keys.
- CORRECT ANSWER: Applications & Benefits of ECC

### 64

- q: Which concept best matches this statement? “Faster encryption, decryption, and signature verification”
- options: 
  0. Groups & Group Properties
  1. Applications & Benefits of ECC
  2. What Is an Elliptic Curve?
  3. Properties of Elliptic Curves
- correct: 1
- why: Applications & Benefits of ECC is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Elliptic Curves — Big Security, Tiny Keys.
- CORRECT ANSWER: Applications & Benefits of ECC

### 65

- q: In 1–2 sentences, explain What Is an Elliptic Curve? and include one important detail.
- keywords: what is an elliptic curve? | forget | ellipse | elliptic
- answer: Forget "ellipse" — an elliptic curve has nothing to do with ellipses. It's simply the set of points (x, y) that satisfy a specific cubic equation:

### 66

- q: In 1–2 sentences, explain Properties of Elliptic Curves and include one important detail.
- keywords: properties of elliptic curves | structural | facts | curve
- answer: Two structural facts about the curve make the whole cryptosystem work:

### 67

- q: In 1–2 sentences, explain Groups & Group Properties and include one important detail.
- keywords: groups & group properties | group | binary | operation
- answer: A group is a set G with a binary operation ("+") that satisfies four rules. Add a fifth rule and it becomes an abelian group (commutative group).

### 68

- q: In 1–2 sentences, explain Groups Over Elliptic Curves — Point Addition and include one important detail.
- keywords: groups over elliptic curves — point addition | define | abelian | group
- answer: We can define an abelian group directly on the points of an elliptic curve:

### 69

- q: In 1–2 sentences, explain Finite Fields (Fp) and include one important detail.
- keywords: finite fields (fp) | doesn | number | plane
- answer: Real ECC doesn't run on the real-number plane — it runs on a finite field : a set with a finite number of elements. The simplest example is the integers modulo a prime p, written Z/p , GF(p) , or F p .

### 70

- q: In 1–2 sentences, explain Point Multiplication, Order & Base Points and include one important detail.
- keywords: point multiplication, order & base points | concepts | distinctions | defensive
- answer: Core concepts, distinctions, and defensive implications of Point Multiplication, Order & Base Points.

### 71

- q: In 1–2 sentences, explain ECC as a Cryptosystem — The Discrete Log Problem and include one important detail.
- keywords: ecc as a cryptosystem — the discrete log problem | systems | first | proposed
- answer: ECC systems were first proposed independently in 1985 by Neal Koblitz and Victor Miller . Both built on the same intuition as classic Diffie-Hellman, but swapped "exponentiation mod p" for "point multiplication on a curve."

### 72

- q: In 1–2 sentences, explain The Generic ECC Procedure and include one important detail.
- keywords: the generic ecc procedure | public | cryptosystem | underlying
- answer: Every public-key cryptosystem has one underlying "hard to reverse" math operation: RSA uses exponentiation ; ECC uses point multiplication (repeated point addition).

### 73

- q: In 1–2 sentences, explain ECC Encryption — the ElGamal Analog and include one important detail.
- keywords: ecc encryption — the elgamal analog | suppose | alice | wants
- answer: Suppose Alice wants to send Bob an encrypted message M.

### 74

- q: In 1–2 sentences, explain ECC Diffie-Hellman Key Exchange and include one important detail.
- keywords: ecc diffie-hellman key exchange | public | elliptic | curve
- answer: Public: the elliptic curve and a point B=(x,y) on it. Secret: Alice's number a and Bob's number b.

### 75

- q: In 1–2 sentences, explain Why Use ECC? Security & Key Size and include one important detail.
- keywords: why use ecc? security & key size | analyze | cryptosystem | underlying
- answer: To analyze any cryptosystem, ask: how hard is the underlying math problem?

### 76

- q: In 1–2 sentences, explain Applications & Benefits of ECC and include one important detail.
- keywords: applications & benefits of ecc | concepts | distinctions | defensive
- answer: Core concepts, distinctions, and defensive implications of Applications & Benefits of ECC.
