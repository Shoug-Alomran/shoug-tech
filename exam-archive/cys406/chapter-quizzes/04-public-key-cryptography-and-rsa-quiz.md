# CYS406 · Chapter 4 Quiz — Public-Key Cryptography & RSA

Course: CYS406  
Source: docs/academics/cybersecurity/cys406/exams/04-public-key-cryptography-and-rsa-quiz/public-key-cryptography-and-rsa-quiz.html

## Paper

SELF-GRADED · COMPREHENSIVE PRACTICE

### Public-Key Cryptography & RSA

 Apply the chapter’s definitions, distinctions, techniques, and quality implications. Submit for instant grading; every item includes an explanation or model answer.

 66 questions58 MCQ + 8 short answer74 points95 minutes

### Multiple Choice — Concept Application

Q1
Which concept best matches this statement? “Traditional private/secret/single-key cryptography (everything in Chapter 3 — DES, AES) uses one key , shared by both the sender and the receiver. It is symmetric — both parties are equal. That equality is exactly its weak point: if the key is disclosed, all communications using it are compromised, and because both sides hold the identical key, the scheme cannot stop the receiver from forging a message and claiming it came from the sender (or vice versa).”

( )  A. Why Private-Key Crypto Isn't Enough

( )  B. Public-Key Cryptography

( )  C. Requirements, Applications & Security Basis

( )  D. RSA — The Best-Known Public-Key Scheme

Q2
During a review, the team identifies this concern: “Challenges To Be Considered: Imagine Bob wants to send secret Message A to Alice, while an eavesdropper/attacker named Darth sits on the channel in between. A secure system needs to answer:” Which topic should guide the response?

( )  A. Public-Key Cryptography

( )  B. Requirements, Applications & Security Basis

( )  C. RSA — The Best-Known Public-Key Scheme

( )  D. Why Private-Key Crypto Isn't Enough

Q3
Which chapter area includes the following principle or practice? “Symmetric Cipher: The Confidentiality Cost: With a shared secret key, 2 users need only 1 key between them. But scale that up to n users who all want to talk securely to each other, and the number of keys needed explodes:”

( )  A. Requirements, Applications & Security Basis

( )  B. RSA — The Best-Known Public-Key Scheme

( )  C. Why Private-Key Crypto Isn't Enough

( )  D. Public-Key Cryptography

Q4
Which concept best matches this statement? “Symmetric Cipher: The Authentication Problem: One fix for authentication is to create a signature for the message — but doing this with symmetric keys depends on a trusted third party, e.g. a Key Distribution Center (KDC) . Even then, it still does not protect the sender from the receiver forging a message and falsely claiming it was sent by the sender, since both sides hold the same key.”

( )  A. RSA — The Best-Known Public-Key Scheme

( )  B. Why Private-Key Crypto Isn't Enough

( )  C. Public-Key Cryptography

( )  D. Requirements, Applications & Security Basis

Q5
During a review, the team identifies this concern: “Public-key cryptography is arguably the most significant advance in the 3,000-year history of cryptography . It uses two keys — a public key and a private key — and is called asymmetric because the two parties are not equal: what one key does, only the other key can undo. It relies on a clever application of number-theoretic concepts , and it complements — rather than replaces — private-key cryptography (both are still used together in practice, e.g. RSA to exchange a symmetric session key, then AES to encrypt the bulk data).” Which topic should guide the response?

( )  A. Public-Key Cryptography

( )  B. Why Private-Key Crypto Isn't Enough

( )  C. Requirements, Applications & Security Basis

( )  D. RSA — The Best-Known Public-Key Scheme

Q6
Which chapter area includes the following principle or practice? “Why Public-Key Cryptography Was Developed: It was developed specifically to address two problems symmetric crypto struggles with:”

( )  A. Why Private-Key Crypto Isn't Enough

( )  B. Requirements, Applications & Security Basis

( )  C. RSA — The Best-Known Public-Key Scheme

( )  D. Public-Key Cryptography

Q7
Which concept best matches this statement? “A Bit of History: Public invention of public-key cryptography is credited to Whitfield Diffie & Martin Hellman at Stanford University in 1976 . It was later revealed in 1997 that James H. Ellis, Clifford Cocks, and Malcolm J. Williamson of GCHQ (the British signals intelligence agency) had secretly discovered the same idea back in 1969 — but it stayed classified for decades.”

( )  A. Requirements, Applications & Security Basis

( )  B. RSA — The Best-Known Public-Key Scheme

( )  C. Public-Key Cryptography

( )  D. Why Private-Key Crypto Isn't Enough

Q8
During a review, the team identifies this concern: “How Public-Key Cryptography Works: Public-key / two-key / asymmetric cryptography involves two keys:” Which topic should guide the response?

( )  A. RSA — The Best-Known Public-Key Scheme

( )  B. Public-Key Cryptography

( )  C. Why Private-Key Crypto Isn't Enough

( )  D. Requirements, Applications & Security Basis

Q9
Which chapter area includes the following principle or practice? “Public Key: May be known by anybody. Used to encrypt messages and verify signatures.”

( )  A. Public-Key Cryptography

( )  B. Why Private-Key Crypto Isn't Enough

( )  C. Requirements, Applications & Security Basis

( )  D. RSA — The Best-Known Public-Key Scheme

Q10
Which concept best matches this statement? “Private Key: Known only to the recipient. Used to decrypt messages and sign (create) signatures.”

( )  A. Why Private-Key Crypto Isn't Enough

( )  B. Requirements, Applications & Security Basis

( )  C. RSA — The Best-Known Public-Key Scheme

( )  D. Public-Key Cryptography

Q11
During a review, the team identifies this concern: “Core concepts, distinctions, and defensive implications of Requirements, Applications & Security Basis.” Which topic should guide the response?

( )  A. Public-Key Cryptography

( )  B. RSA — The Best-Known Public-Key Scheme

( )  C. Requirements, Applications & Security Basis

( )  D. Why Private-Key Crypto Isn't Enough

Q12
Which chapter area includes the following principle or practice? “Public-Key Applications — 3 Categories: Public-key algorithms can be classified into three broad uses. Some algorithms are suitable for all three; others are specific to just one.”

( )  A. RSA — The Best-Known Public-Key Scheme

( )  B. Requirements, Applications & Security Basis

( )  C. Why Private-Key Crypto Isn't Enough

( )  D. Public-Key Cryptography

Q13
Which concept best matches this statement? “Encryption / Decryption: Provides secrecy — hides the content of a message from anyone but the intended recipient.”

( )  A. Requirements, Applications & Security Basis

( )  B. Why Private-Key Crypto Isn't Enough

( )  C. Public-Key Cryptography

( )  D. RSA — The Best-Known Public-Key Scheme

Q14
During a review, the team identifies this concern: “Digital Signatures: Provides authentication — proves who created/sent a message and that it wasn't altered.” Which topic should guide the response?

( )  A. Why Private-Key Crypto Isn't Enough

( )  B. Public-Key Cryptography

( )  C. RSA — The Best-Known Public-Key Scheme

( )  D. Requirements, Applications & Security Basis

Q15
Which chapter area includes the following principle or practice? “Key Exchange: Used to securely exchange a session key that will then be used for fast symmetric encryption of the actual bulk data.”

( )  A. Public-Key Cryptography

( )  B. RSA — The Best-Known Public-Key Scheme

( )  C. Requirements, Applications & Security Basis

( )  D. Why Private-Key Crypto Isn't Enough

Q16
Which concept best matches this statement? “Public-Key Requirements: Public-key algorithms rely on two keys where:”

( )  A. RSA — The Best-Known Public-Key Scheme

( )  B. Requirements, Applications & Security Basis

( )  C. Why Private-Key Crypto Isn't Enough

( )  D. Public-Key Cryptography

Q17
During a review, the team identifies this concern: “Infeasible to derive the decryption key: It is computationally infeasible to find the decryption key knowing only the algorithm and the encryption key.” Which topic should guide the response?

( )  A. Requirements, Applications & Security Basis

( )  B. Why Private-Key Crypto Isn't Enough

( )  C. Public-Key Cryptography

( )  D. RSA — The Best-Known Public-Key Scheme

Q18
Which chapter area includes the following principle or practice? “Easy to encrypt / decrypt when key is known: It is computationally easy to encrypt or decrypt messages when the relevant (encrypt/decrypt) key is known.”

( )  A. Why Private-Key Crypto Isn't Enough

( )  B. Public-Key Cryptography

( )  C. RSA — The Best-Known Public-Key Scheme

( )  D. Requirements, Applications & Security Basis

Q19
Which concept best matches this statement? “Either key can play either role (for some algorithms): Either of the two related keys can be used for encryption, with the other used for decryption.”

( )  A. Public-Key Cryptography

( )  B. RSA — The Best-Known Public-Key Scheme

( )  C. Requirements, Applications & Security Basis

( )  D. Why Private-Key Crypto Isn't Enough

Q20
During a review, the team identifies this concern: “RSA was designed by Ron Rivest, Adi Shamir, and Leonard Adleman of MIT in 1977 — the initials of their surnames give the algorithm its name. It is the best-known and most widely used public-key scheme in the world.” Which topic should guide the response?

( )  A. Requirements, Applications & Security Basis

( )  B. RSA — The Best-Known Public-Key Scheme

( )  C. Why Private-Key Crypto Isn't Enough

( )  D. Public-Key Cryptography

Q21
Which chapter area includes the following principle or practice? “Easy forward, hard backward — the whole point: Multiplying two primes together (p × q = n) is fast even for huge numbers. Factoring that product n back into p and q, without already knowing them, is what's believed to be computationally infeasible for large enough n. That asymmetry in difficulty is RSA's trapdoor.”

( )  A. RSA — The Best-Known Public-Key Scheme

( )  B. Why Private-Key Crypto Isn't Enough

( )  C. Public-Key Cryptography

( )  D. Requirements, Applications & Security Basis

Q22
Which concept best matches this statement? “Mathematical Basis: Exponentiation in a finite (Galois) field over integers modulo a prime.”

( )  A. Why Private-Key Crypto Isn't Enough

( )  B. Public-Key Cryptography

( )  C. Requirements, Applications & Security Basis

( )  D. RSA — The Best-Known Public-Key Scheme

Q23
During a review, the team identifies this concern: “Speed of Exponentiation: Exponentiation takes O((log n)³) operations — easy / fast.” Which topic should guide the response?

( )  A. Public-Key Cryptography

( )  B. Requirements, Applications & Security Basis

( )  C. RSA — The Best-Known Public-Key Scheme

( )  D. Why Private-Key Crypto Isn't Enough

Q24
Which chapter area includes the following principle or practice? “Key Size: Uses large integers, e.g. 1024 bits, in practical deployments.”

( )  A. Requirements, Applications & Security Basis

( )  B. RSA — The Best-Known Public-Key Scheme

( )  C. Why Private-Key Crypto Isn't Enough

( )  D. Public-Key Cryptography

Q25
Which concept best matches this statement? “Security Basis: Cost of factoring large numbers — takes O(e^(log n · log log n)) operations, i.e. hard.”

( )  A. RSA — The Best-Known Public-Key Scheme

( )  B. Why Private-Key Crypto Isn't Enough

( )  C. Public-Key Cryptography

( )  D. Requirements, Applications & Security Basis

Q26
During a review, the team identifies this concern: “Core concepts, distinctions, and defensive implications of RSA Encryption, Decryption & Key Setup.” Which topic should guide the response?

( )  A. Why Private-Key Crypto Isn't Enough

( )  B. Public-Key Cryptography

( )  C. Requirements, Applications & Security Basis

( )  D. RSA Encryption, Decryption & Key Setup

Q27
Which chapter area includes the following principle or practice? “RSA Encryption / Decryption: To encrypt a message M, the sender:”

( )  A. Public-Key Cryptography

( )  B. Requirements, Applications & Security Basis

( )  C. RSA Encryption, Decryption & Key Setup

( )  D. Why Private-Key Crypto Isn't Enough

Q28
Which concept best matches this statement? “RSA Key Setup — The Full Recipe: Each user generates their public/private key pair as follows:”

( )  A. Requirements, Applications & Security Basis

( )  B. RSA Encryption, Decryption & Key Setup

( )  C. Why Private-Key Crypto Isn't Enough

( )  D. Public-Key Cryptography

Q29
During a review, the team identifies this concern: “Select two large primes at random: p, q: Kept secret — never published.” Which topic should guide the response?

( )  A. RSA Encryption, Decryption & Key Setup

( )  B. Why Private-Key Crypto Isn't Enough

( )  C. Public-Key Cryptography

( )  D. Requirements, Applications & Security Basis

Q30
Which chapter area includes the following principle or practice? “Compute the modulus n = p · q: n becomes part of both the public and private key.”

( )  A. Why Private-Key Crypto Isn't Enough

( )  B. Public-Key Cryptography

( )  C. Requirements, Applications & Security Basis

( )  D. RSA Encryption, Decryption & Key Setup

Q31
Which concept best matches this statement? “Compute Euler's totient φ(n) = (p − 1)(q − 1): Counts integers less than n that are coprime to n. Kept secret.”

( )  A. Public-Key Cryptography

( )  B. Requirements, Applications & Security Basis

( )  C. RSA Encryption, Decryption & Key Setup

( )  D. Why Private-Key Crypto Isn't Enough

Q32
During a review, the team identifies this concern: “Select e at random: 1 < e < φ(n), gcd(e, φ(n)) = 1: e must share no common factors with φ(n) — this is the public encryption exponent.” Which topic should guide the response?

( )  A. Requirements, Applications & Security Basis

( )  B. RSA Encryption, Decryption & Key Setup

( )  C. Why Private-Key Crypto Isn't Enough

( )  D. Public-Key Cryptography

Q33
Which chapter area includes the following principle or practice? “Solve for d: e · d ≡ 1 (mod φ(n)), 0 ≤ d ≤ n: d is the modular multiplicative inverse of e mod φ(n) — the private decryption exponent.”

( )  A. RSA Encryption, Decryption & Key Setup

( )  B. Why Private-Key Crypto Isn't Enough

( )  C. Public-Key Cryptography

( )  D. Requirements, Applications & Security Basis

Q34
Which concept best matches this statement? “Publish the public key PU = {e, n}: Anyone can use this to encrypt a message to you.”

( )  A. Why Private-Key Crypto Isn't Enough

( )  B. Public-Key Cryptography

( )  C. Requirements, Applications & Security Basis

( )  D. RSA Encryption, Decryption & Key Setup

Q35
During a review, the team identifies this concern: “This is the classic textbook toy example (Alice/Bob/Darth scenario) — small enough to compute by hand, just to see every step of the RSA machinery in action. Never use numbers this small in real life — real RSA uses 1024+ bit primes.” Which topic should guide the response?

( )  A. Public-Key Cryptography

( )  B. Requirements, Applications & Security Basis

( )  C. RSA By Hand — A Small Numeric Example

( )  D. Why Private-Key Crypto Isn't Enough

Q36
Which chapter area includes the following principle or practice? “Step-by-Step Key Setup”

( )  A. Requirements, Applications & Security Basis

( )  B. RSA By Hand — A Small Numeric Example

( )  C. Why Private-Key Crypto Isn't Enough

( )  D. Public-Key Cryptography

Q37
Which concept best matches this statement? “The Scenario: Alice generates the key pair above and publishes PU = {7, 187} — anyone, including an eavesdropper Darth, can see this public key. Alice keeps PR = {23, 187} secret. Bob wants to send Alice the message M = 88 (note 88 < 187, satisfying the requirement that M < n).”

( )  A. RSA By Hand — A Small Numeric Example

( )  B. Why Private-Key Crypto Isn't Enough

( )  C. Public-Key Cryptography

( )  D. Requirements, Applications & Security Basis

Q38
During a review, the team identifies this concern: “Encryption (Bob → Alice): C = 88⁷ mod 187 = 11” Which topic should guide the response?

( )  A. Why Private-Key Crypto Isn't Enough

( )  B. Public-Key Cryptography

( )  C. Requirements, Applications & Security Basis

( )  D. RSA By Hand — A Small Numeric Example

Q39
Which chapter area includes the following principle or practice? “Decryption (Alice recovers M): M = 11²³ mod 187 = 88”

( )  A. Public-Key Cryptography

( )  B. Requirements, Applications & Security Basis

( )  C. RSA By Hand — A Small Numeric Example

( )  D. Why Private-Key Crypto Isn't Enough

Q40
Which concept best matches this statement? “Why this example is toy-sized only: n = 187 = 17 × 11 can be factored by trial division in seconds. Real RSA keys use primes hundreds of digits long specifically so factoring n back into p and q is computationally infeasible — that gap between "toy" and "real" security is entirely about the size of p and q.”

( )  A. Requirements, Applications & Security Basis

( )  B. RSA By Hand — A Small Numeric Example

( )  C. Why Private-Key Crypto Isn't Enough

( )  D. Public-Key Cryptography

Q41
During a review, the team identifies this concern: “Computing something like 88²³ mod 187 by literally multiplying 88 by itself 23 times would be wasteful. RSA instead uses the Square and Multiply Algorithm — a fast, efficient method for modular exponentiation.” Which topic should guide the response?

( )  A. Efficient Exponentiation — Square & Multiply

( )  B. Why Private-Key Crypto Isn't Enough

( )  C. Public-Key Cryptography

( )  D. Requirements, Applications & Security Basis

Q42
Which chapter area includes the following principle or practice? “The Algorithm for Computing aᵇ mod n: The integer exponent b is expressed in binary as bₖbₖ₋₁…b₀:”

( )  A. Why Private-Key Crypto Isn't Enough

( )  B. Public-Key Cryptography

( )  C. Requirements, Applications & Security Basis

( )  D. Efficient Exponentiation — Square & Multiply

Q43
Which concept best matches this statement? “Efficient Encryption — Choosing e: Encryption uses exponentiation to the power e , so a small e makes encryption faster. Common choices:”

( )  A. Public-Key Cryptography

( )  B. Requirements, Applications & Security Basis

( )  C. Efficient Exponentiation — Square & Multiply

( )  D. Why Private-Key Crypto Isn't Enough

Q44
During a review, the team identifies this concern: “Efficient Decryption — Using the CRT: Decryption uses exponentiation to the power d , which is typically large — this makes naive decryption slow (and, done carelessly, insecure). Instead, decryption can use the Chinese Remainder Theorem (CRT) to compute the result modulo p and modulo q separately , then combine the two partial results — this is roughly 4× faster than computing C^d mod n directly. Only the owner of the private key, who knows the values of p and q, can use this speed-up.” Which topic should guide the response?

( )  A. Requirements, Applications & Security Basis

( )  B. Efficient Exponentiation — Square & Multiply

( )  C. Why Private-Key Crypto Isn't Enough

( )  D. Public-Key Cryptography

Q45
Which chapter area includes the following principle or practice? “RSA Key Generation — the practical checklist: Users of RSA must: (1) determine two random primes p, q that are large enough that n = p·q cannot be feasibly factored, and typically found via a probabilistic primality test (guess-and-check); (2) select either e or d and compute the other, since e and d are modular inverses of each other mod φ(n) — an inverse-computing algorithm derives whichever one wasn't chosen.”

( )  A. Efficient Exponentiation — Square & Multiply

( )  B. Why Private-Key Crypto Isn't Enough

( )  C. Public-Key Cryptography

( )  D. Requirements, Applications & Security Basis

Q46
Which concept best matches this statement? “Core Idea: Repeatedly square the base, and multiply in the terms needed, based on the binary representation of the exponent.”

( )  A. Why Private-Key Crypto Isn't Enough

( )  B. Public-Key Cryptography

( )  C. Requirements, Applications & Security Basis

( )  D. Efficient Exponentiation — Square & Multiply

Q47
During a review, the team identifies this concern: “Efficiency: Only takes O(log₂ n) multiplications for exponent n — dramatically faster than naive repeated multiplication.” Which topic should guide the response?

( )  A. Public-Key Cryptography

( )  B. Requirements, Applications & Security Basis

( )  C. Efficient Exponentiation — Square & Multiply

( )  D. Why Private-Key Crypto Isn't Enough

Q48
Which chapter area includes the following principle or practice? “Often choose e = 65537 (which is 2¹⁶ + 1) — small enough to be fast, large enough to be safe”

( )  A. Requirements, Applications & Security Basis

( )  B. Efficient Exponentiation — Square & Multiply

( )  C. Why Private-Key Crypto Isn't Enough

( )  D. Public-Key Cryptography

Q49
Which concept best matches this statement? “Also sometimes see e = 3 or e = 17”

( )  A. Efficient Exponentiation — Square & Multiply

( )  B. Why Private-Key Crypto Isn't Enough

( )  C. Public-Key Cryptography

( )  D. Requirements, Applications & Security Basis

Q50
During a review, the team identifies this concern: “There are four broad classes of possible attack against RSA:” Which topic should guide the response?

( )  A. Why Private-Key Crypto Isn't Enough

( )  B. Public-Key Cryptography

( )  C. Requirements, Applications & Security Basis

( )  D. RSA Security — Attacks & Countermeasures

Q51
Which chapter area includes the following principle or practice? “Brute Force Key Search: Infeasible given the size of the numbers involved — trying every possible private key is impractical for keys of 1024+ bits.”

( )  A. Public-Key Cryptography

( )  B. Requirements, Applications & Security Basis

( )  C. RSA Security — Attacks & Countermeasures

( )  D. Why Private-Key Crypto Isn't Enough

Q52
Which concept best matches this statement? “Mathematical Attacks: Based on the difficulty of computing φ(n) by factoring the modulus n . This is the headline attack — see the Factoring Problem below.”

( )  A. Requirements, Applications & Security Basis

( )  B. RSA Security — Attacks & Countermeasures

( )  C. Why Private-Key Crypto Isn't Enough

( )  D. Public-Key Cryptography

Q53
During a review, the team identifies this concern: “Timing Attacks: Attacks based on how long the decryption operation takes to run — timing can leak information about the private key.” Which topic should guide the response?

( )  A. RSA Security — Attacks & Countermeasures

( )  B. Why Private-Key Crypto Isn't Enough

( )  C. Public-Key Cryptography

( )  D. Requirements, Applications & Security Basis

Q54
Which chapter area includes the following principle or practice? “Chosen Ciphertext Attacks (CCA): Exploits mathematical properties of the RSA algorithm itself, using specially chosen ciphertexts.”

( )  A. Why Private-Key Crypto Isn't Enough

( )  B. Public-Key Cryptography

( )  C. Requirements, Applications & Security Basis

( )  D. RSA Security — Attacks & Countermeasures

Q55
Which concept best matches this statement? “The Factoring Problem: The mathematical approach to breaking RSA takes three equivalent forms:”

( )  A. Public-Key Cryptography

( )  B. Requirements, Applications & Security Basis

( )  C. RSA Security — Attacks & Countermeasures

( )  D. Why Private-Key Crypto Isn't Enough

Q56
During a review, the team identifies this concern: “Progress in factoring: Factoring records are measured in "MIPS-years" — the number of instructions executed during one year of computing at one million instructions per second. Progress has been steady but slow, driven mostly by smarter algorithms, not just faster computers — which is why doubling key sizes (rather than waiting for hardware to catch up) keeps RSA ahead of factoring advances.” Which topic should guide the response?

( )  A. Requirements, Applications & Security Basis

( )  B. RSA Security — Attacks & Countermeasures

( )  C. Why Private-Key Crypto Isn't Enough

( )  D. Public-Key Cryptography

Q57
Which chapter area includes the following principle or practice? “Timing Attacks: Developed by Paul Kocher in the mid-1990s. These exploit small timing variations in operations — e.g. multiplying by a small number vs. a large number, or conditional branches (IF statements) that execute different instructions depending on secret bits. By carefully measuring how long an operation takes, an attacker can infer operand size and, bit by bit, reconstruct the private key. RSA is vulnerable because the time taken during exponentiation can vary with the exponent's bits.”

( )  A. RSA Security — Attacks & Countermeasures

( )  B. Why Private-Key Crypto Isn't Enough

( )  C. Public-Key Cryptography

( )  D. Requirements, Applications & Security Basis

Q58
Which concept best matches this statement? “Chosen Ciphertext Attacks (CCA): RSA is vulnerable to a chosen ciphertext attack: the attacker chooses ciphertexts and gets the corresponding decrypted plaintext back (e.g. tricking a system into decrypting things for them), then chooses the ciphertext specifically to exploit mathematical properties of RSA and leak information useful for cryptanalysis.”

( )  A. Why Private-Key Crypto Isn't Enough

( )  B. Public-Key Cryptography

( )  C. Requirements, Applications & Security Basis

( )  D. RSA Security — Attacks & Countermeasures

### Short Answer — Explain and Connect

Q59
In 1–2 sentences, explain Why Private-Key Crypto Isn't Enough and include one important detail.

____

Q60
In 1–2 sentences, explain Public-Key Cryptography and include one important detail.

____

Q61
In 1–2 sentences, explain Requirements, Applications & Security Basis and include one important detail.

____

Q62
In 1–2 sentences, explain RSA — The Best-Known Public-Key Scheme and include one important detail.

____

Q63
In 1–2 sentences, explain RSA Encryption, Decryption & Key Setup and include one important detail.

____

Q64
In 1–2 sentences, explain RSA By Hand — A Small Numeric Example and include one important detail.

____

Q65
In 1–2 sentences, explain Efficient Exponentiation — Square & Multiply and include one important detail.

____

Q66
In 1–2 sentences, explain RSA Security — Attacks & Countermeasures and include one important detail.

____

## Questions with answers (66)

Answer numbers count from 0, matching the numbered options.

### 1

- q: Which concept best matches this statement? “Traditional private/secret/single-key cryptography (everything in Chapter 3 — DES, AES) uses one key , shared by both the sender and the receiver. It is symmetric — both parties are equal. That equality is exactly its weak point: if the key is disclosed, all communications using it are compromised, and because both sides hold the identical key, the scheme cannot stop the receiver from forging a message and claiming it came from the sender (or vice versa).”
- options: 
  0. Why Private-Key Crypto Isn't Enough
  1. Public-Key Cryptography
  2. Requirements, Applications & Security Basis
  3. RSA — The Best-Known Public-Key Scheme
- correct: 0
- why: Why Private-Key Crypto Isn't Enough is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Public-Key Cryptography & RSA.
- CORRECT ANSWER: Why Private-Key Crypto Isn't Enough

### 2

- q: During a review, the team identifies this concern: “Challenges To Be Considered: Imagine Bob wants to send secret Message A to Alice, while an eavesdropper/attacker named Darth sits on the channel in between. A secure system needs to answer:” Which topic should guide the response?
- options: 
  0. Public-Key Cryptography
  1. Requirements, Applications & Security Basis
  2. RSA — The Best-Known Public-Key Scheme
  3. Why Private-Key Crypto Isn't Enough
- correct: 3
- why: Why Private-Key Crypto Isn't Enough is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Public-Key Cryptography & RSA.
- CORRECT ANSWER: Why Private-Key Crypto Isn't Enough

### 3

- q: Which chapter area includes the following principle or practice? “Symmetric Cipher: The Confidentiality Cost: With a shared secret key, 2 users need only 1 key between them. But scale that up to n users who all want to talk securely to each other, and the number of keys needed explodes:”
- options: 
  0. Requirements, Applications & Security Basis
  1. RSA — The Best-Known Public-Key Scheme
  2. Why Private-Key Crypto Isn't Enough
  3. Public-Key Cryptography
- correct: 2
- why: Why Private-Key Crypto Isn't Enough is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Public-Key Cryptography & RSA.
- CORRECT ANSWER: Why Private-Key Crypto Isn't Enough

### 4

- q: Which concept best matches this statement? “Symmetric Cipher: The Authentication Problem: One fix for authentication is to create a signature for the message — but doing this with symmetric keys depends on a trusted third party, e.g. a Key Distribution Center (KDC) . Even then, it still does not protect the sender from the receiver forging a message and falsely claiming it was sent by the sender, since both sides hold the same key.”
- options: 
  0. RSA — The Best-Known Public-Key Scheme
  1. Why Private-Key Crypto Isn't Enough
  2. Public-Key Cryptography
  3. Requirements, Applications & Security Basis
- correct: 1
- why: Why Private-Key Crypto Isn't Enough is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Public-Key Cryptography & RSA.
- CORRECT ANSWER: Why Private-Key Crypto Isn't Enough

### 5

- q: During a review, the team identifies this concern: “Public-key cryptography is arguably the most significant advance in the 3,000-year history of cryptography . It uses two keys — a public key and a private key — and is called asymmetric because the two parties are not equal: what one key does, only the other key can undo. It relies on a clever application of number-theoretic concepts , and it complements — rather than replaces — private-key cryptography (both are still used together in practice, e.g. RSA to exchange a symmetric session key, then AES to encrypt the bulk data).” Which topic should guide the response?
- options: 
  0. Public-Key Cryptography
  1. Why Private-Key Crypto Isn't Enough
  2. Requirements, Applications & Security Basis
  3. RSA — The Best-Known Public-Key Scheme
- correct: 0
- why: Public-Key Cryptography is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Public-Key Cryptography & RSA.
- CORRECT ANSWER: Public-Key Cryptography

### 6

- q: Which chapter area includes the following principle or practice? “Why Public-Key Cryptography Was Developed: It was developed specifically to address two problems symmetric crypto struggles with:”
- options: 
  0. Why Private-Key Crypto Isn't Enough
  1. Requirements, Applications & Security Basis
  2. RSA — The Best-Known Public-Key Scheme
  3. Public-Key Cryptography
- correct: 3
- why: Public-Key Cryptography is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Public-Key Cryptography & RSA.
- CORRECT ANSWER: Public-Key Cryptography

### 7

- q: Which concept best matches this statement? “A Bit of History: Public invention of public-key cryptography is credited to Whitfield Diffie & Martin Hellman at Stanford University in 1976 . It was later revealed in 1997 that James H. Ellis, Clifford Cocks, and Malcolm J. Williamson of GCHQ (the British signals intelligence agency) had secretly discovered the same idea back in 1969 — but it stayed classified for decades.”
- options: 
  0. Requirements, Applications & Security Basis
  1. RSA — The Best-Known Public-Key Scheme
  2. Public-Key Cryptography
  3. Why Private-Key Crypto Isn't Enough
- correct: 2
- why: Public-Key Cryptography is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Public-Key Cryptography & RSA.
- CORRECT ANSWER: Public-Key Cryptography

### 8

- q: During a review, the team identifies this concern: “How Public-Key Cryptography Works: Public-key / two-key / asymmetric cryptography involves two keys:” Which topic should guide the response?
- options: 
  0. RSA — The Best-Known Public-Key Scheme
  1. Public-Key Cryptography
  2. Why Private-Key Crypto Isn't Enough
  3. Requirements, Applications & Security Basis
- correct: 1
- why: Public-Key Cryptography is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Public-Key Cryptography & RSA.
- CORRECT ANSWER: Public-Key Cryptography

### 9

- q: Which chapter area includes the following principle or practice? “Public Key: May be known by anybody. Used to encrypt messages and verify signatures.”
- options: 
  0. Public-Key Cryptography
  1. Why Private-Key Crypto Isn't Enough
  2. Requirements, Applications & Security Basis
  3. RSA — The Best-Known Public-Key Scheme
- correct: 0
- why: Public-Key Cryptography is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Public-Key Cryptography & RSA.
- CORRECT ANSWER: Public-Key Cryptography

### 10

- q: Which concept best matches this statement? “Private Key: Known only to the recipient. Used to decrypt messages and sign (create) signatures.”
- options: 
  0. Why Private-Key Crypto Isn't Enough
  1. Requirements, Applications & Security Basis
  2. RSA — The Best-Known Public-Key Scheme
  3. Public-Key Cryptography
- correct: 3
- why: Public-Key Cryptography is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Public-Key Cryptography & RSA.
- CORRECT ANSWER: Public-Key Cryptography

### 11

- q: During a review, the team identifies this concern: “Core concepts, distinctions, and defensive implications of Requirements, Applications & Security Basis.” Which topic should guide the response?
- options: 
  0. Public-Key Cryptography
  1. RSA — The Best-Known Public-Key Scheme
  2. Requirements, Applications & Security Basis
  3. Why Private-Key Crypto Isn't Enough
- correct: 2
- why: Requirements, Applications & Security Basis is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Public-Key Cryptography & RSA.
- CORRECT ANSWER: Requirements, Applications & Security Basis

### 12

- q: Which chapter area includes the following principle or practice? “Public-Key Applications — 3 Categories: Public-key algorithms can be classified into three broad uses. Some algorithms are suitable for all three; others are specific to just one.”
- options: 
  0. RSA — The Best-Known Public-Key Scheme
  1. Requirements, Applications & Security Basis
  2. Why Private-Key Crypto Isn't Enough
  3. Public-Key Cryptography
- correct: 1
- why: Requirements, Applications & Security Basis is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Public-Key Cryptography & RSA.
- CORRECT ANSWER: Requirements, Applications & Security Basis

### 13

- q: Which concept best matches this statement? “Encryption / Decryption: Provides secrecy — hides the content of a message from anyone but the intended recipient.”
- options: 
  0. Requirements, Applications & Security Basis
  1. Why Private-Key Crypto Isn't Enough
  2. Public-Key Cryptography
  3. RSA — The Best-Known Public-Key Scheme
- correct: 0
- why: Requirements, Applications & Security Basis is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Public-Key Cryptography & RSA.
- CORRECT ANSWER: Requirements, Applications & Security Basis

### 14

- q: During a review, the team identifies this concern: “Digital Signatures: Provides authentication — proves who created/sent a message and that it wasn't altered.” Which topic should guide the response?
- options: 
  0. Why Private-Key Crypto Isn't Enough
  1. Public-Key Cryptography
  2. RSA — The Best-Known Public-Key Scheme
  3. Requirements, Applications & Security Basis
- correct: 3
- why: Requirements, Applications & Security Basis is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Public-Key Cryptography & RSA.
- CORRECT ANSWER: Requirements, Applications & Security Basis

### 15

- q: Which chapter area includes the following principle or practice? “Key Exchange: Used to securely exchange a session key that will then be used for fast symmetric encryption of the actual bulk data.”
- options: 
  0. Public-Key Cryptography
  1. RSA — The Best-Known Public-Key Scheme
  2. Requirements, Applications & Security Basis
  3. Why Private-Key Crypto Isn't Enough
- correct: 2
- why: Requirements, Applications & Security Basis is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Public-Key Cryptography & RSA.
- CORRECT ANSWER: Requirements, Applications & Security Basis

### 16

- q: Which concept best matches this statement? “Public-Key Requirements: Public-key algorithms rely on two keys where:”
- options: 
  0. RSA — The Best-Known Public-Key Scheme
  1. Requirements, Applications & Security Basis
  2. Why Private-Key Crypto Isn't Enough
  3. Public-Key Cryptography
- correct: 1
- why: Requirements, Applications & Security Basis is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Public-Key Cryptography & RSA.
- CORRECT ANSWER: Requirements, Applications & Security Basis

### 17

- q: During a review, the team identifies this concern: “Infeasible to derive the decryption key: It is computationally infeasible to find the decryption key knowing only the algorithm and the encryption key.” Which topic should guide the response?
- options: 
  0. Requirements, Applications & Security Basis
  1. Why Private-Key Crypto Isn't Enough
  2. Public-Key Cryptography
  3. RSA — The Best-Known Public-Key Scheme
- correct: 0
- why: Requirements, Applications & Security Basis is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Public-Key Cryptography & RSA.
- CORRECT ANSWER: Requirements, Applications & Security Basis

### 18

- q: Which chapter area includes the following principle or practice? “Easy to encrypt / decrypt when key is known: It is computationally easy to encrypt or decrypt messages when the relevant (encrypt/decrypt) key is known.”
- options: 
  0. Why Private-Key Crypto Isn't Enough
  1. Public-Key Cryptography
  2. RSA — The Best-Known Public-Key Scheme
  3. Requirements, Applications & Security Basis
- correct: 3
- why: Requirements, Applications & Security Basis is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Public-Key Cryptography & RSA.
- CORRECT ANSWER: Requirements, Applications & Security Basis

### 19

- q: Which concept best matches this statement? “Either key can play either role (for some algorithms): Either of the two related keys can be used for encryption, with the other used for decryption.”
- options: 
  0. Public-Key Cryptography
  1. RSA — The Best-Known Public-Key Scheme
  2. Requirements, Applications & Security Basis
  3. Why Private-Key Crypto Isn't Enough
- correct: 2
- why: Requirements, Applications & Security Basis is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Public-Key Cryptography & RSA.
- CORRECT ANSWER: Requirements, Applications & Security Basis

### 20

- q: During a review, the team identifies this concern: “RSA was designed by Ron Rivest, Adi Shamir, and Leonard Adleman of MIT in 1977 — the initials of their surnames give the algorithm its name. It is the best-known and most widely used public-key scheme in the world.” Which topic should guide the response?
- options: 
  0. Requirements, Applications & Security Basis
  1. RSA — The Best-Known Public-Key Scheme
  2. Why Private-Key Crypto Isn't Enough
  3. Public-Key Cryptography
- correct: 1
- why: RSA — The Best-Known Public-Key Scheme is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Public-Key Cryptography & RSA.
- CORRECT ANSWER: RSA — The Best-Known Public-Key Scheme

### 21

- q: Which chapter area includes the following principle or practice? “Easy forward, hard backward — the whole point: Multiplying two primes together (p × q = n) is fast even for huge numbers. Factoring that product n back into p and q, without already knowing them, is what's believed to be computationally infeasible for large enough n. That asymmetry in difficulty is RSA's trapdoor.”
- options: 
  0. RSA — The Best-Known Public-Key Scheme
  1. Why Private-Key Crypto Isn't Enough
  2. Public-Key Cryptography
  3. Requirements, Applications & Security Basis
- correct: 0
- why: RSA — The Best-Known Public-Key Scheme is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Public-Key Cryptography & RSA.
- CORRECT ANSWER: RSA — The Best-Known Public-Key Scheme

### 22

- q: Which concept best matches this statement? “Mathematical Basis: Exponentiation in a finite (Galois) field over integers modulo a prime.”
- options: 
  0. Why Private-Key Crypto Isn't Enough
  1. Public-Key Cryptography
  2. Requirements, Applications & Security Basis
  3. RSA — The Best-Known Public-Key Scheme
- correct: 3
- why: RSA — The Best-Known Public-Key Scheme is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Public-Key Cryptography & RSA.
- CORRECT ANSWER: RSA — The Best-Known Public-Key Scheme

### 23

- q: During a review, the team identifies this concern: “Speed of Exponentiation: Exponentiation takes O((log n)³) operations — easy / fast.” Which topic should guide the response?
- options: 
  0. Public-Key Cryptography
  1. Requirements, Applications & Security Basis
  2. RSA — The Best-Known Public-Key Scheme
  3. Why Private-Key Crypto Isn't Enough
- correct: 2
- why: RSA — The Best-Known Public-Key Scheme is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Public-Key Cryptography & RSA.
- CORRECT ANSWER: RSA — The Best-Known Public-Key Scheme

### 24

- q: Which chapter area includes the following principle or practice? “Key Size: Uses large integers, e.g. 1024 bits, in practical deployments.”
- options: 
  0. Requirements, Applications & Security Basis
  1. RSA — The Best-Known Public-Key Scheme
  2. Why Private-Key Crypto Isn't Enough
  3. Public-Key Cryptography
- correct: 1
- why: RSA — The Best-Known Public-Key Scheme is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Public-Key Cryptography & RSA.
- CORRECT ANSWER: RSA — The Best-Known Public-Key Scheme

### 25

- q: Which concept best matches this statement? “Security Basis: Cost of factoring large numbers — takes O(e^(log n · log log n)) operations, i.e. hard.”
- options: 
  0. RSA — The Best-Known Public-Key Scheme
  1. Why Private-Key Crypto Isn't Enough
  2. Public-Key Cryptography
  3. Requirements, Applications & Security Basis
- correct: 0
- why: RSA — The Best-Known Public-Key Scheme is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Public-Key Cryptography & RSA.
- CORRECT ANSWER: RSA — The Best-Known Public-Key Scheme

### 26

- q: During a review, the team identifies this concern: “Core concepts, distinctions, and defensive implications of RSA Encryption, Decryption & Key Setup.” Which topic should guide the response?
- options: 
  0. Why Private-Key Crypto Isn't Enough
  1. Public-Key Cryptography
  2. Requirements, Applications & Security Basis
  3. RSA Encryption, Decryption & Key Setup
- correct: 3
- why: RSA Encryption, Decryption & Key Setup is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Public-Key Cryptography & RSA.
- CORRECT ANSWER: RSA Encryption, Decryption & Key Setup

### 27

- q: Which chapter area includes the following principle or practice? “RSA Encryption / Decryption: To encrypt a message M, the sender:”
- options: 
  0. Public-Key Cryptography
  1. Requirements, Applications & Security Basis
  2. RSA Encryption, Decryption & Key Setup
  3. Why Private-Key Crypto Isn't Enough
- correct: 2
- why: RSA Encryption, Decryption & Key Setup is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Public-Key Cryptography & RSA.
- CORRECT ANSWER: RSA Encryption, Decryption & Key Setup

### 28

- q: Which concept best matches this statement? “RSA Key Setup — The Full Recipe: Each user generates their public/private key pair as follows:”
- options: 
  0. Requirements, Applications & Security Basis
  1. RSA Encryption, Decryption & Key Setup
  2. Why Private-Key Crypto Isn't Enough
  3. Public-Key Cryptography
- correct: 1
- why: RSA Encryption, Decryption & Key Setup is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Public-Key Cryptography & RSA.
- CORRECT ANSWER: RSA Encryption, Decryption & Key Setup

### 29

- q: During a review, the team identifies this concern: “Select two large primes at random: p, q: Kept secret — never published.” Which topic should guide the response?
- options: 
  0. RSA Encryption, Decryption & Key Setup
  1. Why Private-Key Crypto Isn't Enough
  2. Public-Key Cryptography
  3. Requirements, Applications & Security Basis
- correct: 0
- why: RSA Encryption, Decryption & Key Setup is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Public-Key Cryptography & RSA.
- CORRECT ANSWER: RSA Encryption, Decryption & Key Setup

### 30

- q: Which chapter area includes the following principle or practice? “Compute the modulus n = p · q: n becomes part of both the public and private key.”
- options: 
  0. Why Private-Key Crypto Isn't Enough
  1. Public-Key Cryptography
  2. Requirements, Applications & Security Basis
  3. RSA Encryption, Decryption & Key Setup
- correct: 3
- why: RSA Encryption, Decryption & Key Setup is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Public-Key Cryptography & RSA.
- CORRECT ANSWER: RSA Encryption, Decryption & Key Setup

### 31

- q: Which concept best matches this statement? “Compute Euler's totient φ(n) = (p − 1)(q − 1): Counts integers less than n that are coprime to n. Kept secret.”
- options: 
  0. Public-Key Cryptography
  1. Requirements, Applications & Security Basis
  2. RSA Encryption, Decryption & Key Setup
  3. Why Private-Key Crypto Isn't Enough
- correct: 2
- why: RSA Encryption, Decryption & Key Setup is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Public-Key Cryptography & RSA.
- CORRECT ANSWER: RSA Encryption, Decryption & Key Setup

### 32

- q: During a review, the team identifies this concern: “Select e at random: 1 < e < φ(n), gcd(e, φ(n)) = 1: e must share no common factors with φ(n) — this is the public encryption exponent.” Which topic should guide the response?
- options: 
  0. Requirements, Applications & Security Basis
  1. RSA Encryption, Decryption & Key Setup
  2. Why Private-Key Crypto Isn't Enough
  3. Public-Key Cryptography
- correct: 1
- why: RSA Encryption, Decryption & Key Setup is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Public-Key Cryptography & RSA.
- CORRECT ANSWER: RSA Encryption, Decryption & Key Setup

### 33

- q: Which chapter area includes the following principle or practice? “Solve for d: e · d ≡ 1 (mod φ(n)), 0 ≤ d ≤ n: d is the modular multiplicative inverse of e mod φ(n) — the private decryption exponent.”
- options: 
  0. RSA Encryption, Decryption & Key Setup
  1. Why Private-Key Crypto Isn't Enough
  2. Public-Key Cryptography
  3. Requirements, Applications & Security Basis
- correct: 0
- why: RSA Encryption, Decryption & Key Setup is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Public-Key Cryptography & RSA.
- CORRECT ANSWER: RSA Encryption, Decryption & Key Setup

### 34

- q: Which concept best matches this statement? “Publish the public key PU = {e, n}: Anyone can use this to encrypt a message to you.”
- options: 
  0. Why Private-Key Crypto Isn't Enough
  1. Public-Key Cryptography
  2. Requirements, Applications & Security Basis
  3. RSA Encryption, Decryption & Key Setup
- correct: 3
- why: RSA Encryption, Decryption & Key Setup is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Public-Key Cryptography & RSA.
- CORRECT ANSWER: RSA Encryption, Decryption & Key Setup

### 35

- q: During a review, the team identifies this concern: “This is the classic textbook toy example (Alice/Bob/Darth scenario) — small enough to compute by hand, just to see every step of the RSA machinery in action. Never use numbers this small in real life — real RSA uses 1024+ bit primes.” Which topic should guide the response?
- options: 
  0. Public-Key Cryptography
  1. Requirements, Applications & Security Basis
  2. RSA By Hand — A Small Numeric Example
  3. Why Private-Key Crypto Isn't Enough
- correct: 2
- why: RSA By Hand — A Small Numeric Example is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Public-Key Cryptography & RSA.
- CORRECT ANSWER: RSA By Hand — A Small Numeric Example

### 36

- q: Which chapter area includes the following principle or practice? “Step-by-Step Key Setup”
- options: 
  0. Requirements, Applications & Security Basis
  1. RSA By Hand — A Small Numeric Example
  2. Why Private-Key Crypto Isn't Enough
  3. Public-Key Cryptography
- correct: 1
- why: RSA By Hand — A Small Numeric Example is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Public-Key Cryptography & RSA.
- CORRECT ANSWER: RSA By Hand — A Small Numeric Example

### 37

- q: Which concept best matches this statement? “The Scenario: Alice generates the key pair above and publishes PU = {7, 187} — anyone, including an eavesdropper Darth, can see this public key. Alice keeps PR = {23, 187} secret. Bob wants to send Alice the message M = 88 (note 88 < 187, satisfying the requirement that M < n).”
- options: 
  0. RSA By Hand — A Small Numeric Example
  1. Why Private-Key Crypto Isn't Enough
  2. Public-Key Cryptography
  3. Requirements, Applications & Security Basis
- correct: 0
- why: RSA By Hand — A Small Numeric Example is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Public-Key Cryptography & RSA.
- CORRECT ANSWER: RSA By Hand — A Small Numeric Example

### 38

- q: During a review, the team identifies this concern: “Encryption (Bob → Alice): C = 88⁷ mod 187 = 11” Which topic should guide the response?
- options: 
  0. Why Private-Key Crypto Isn't Enough
  1. Public-Key Cryptography
  2. Requirements, Applications & Security Basis
  3. RSA By Hand — A Small Numeric Example
- correct: 3
- why: RSA By Hand — A Small Numeric Example is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Public-Key Cryptography & RSA.
- CORRECT ANSWER: RSA By Hand — A Small Numeric Example

### 39

- q: Which chapter area includes the following principle or practice? “Decryption (Alice recovers M): M = 11²³ mod 187 = 88”
- options: 
  0. Public-Key Cryptography
  1. Requirements, Applications & Security Basis
  2. RSA By Hand — A Small Numeric Example
  3. Why Private-Key Crypto Isn't Enough
- correct: 2
- why: RSA By Hand — A Small Numeric Example is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Public-Key Cryptography & RSA.
- CORRECT ANSWER: RSA By Hand — A Small Numeric Example

### 40

- q: Which concept best matches this statement? “Why this example is toy-sized only: n = 187 = 17 × 11 can be factored by trial division in seconds. Real RSA keys use primes hundreds of digits long specifically so factoring n back into p and q is computationally infeasible — that gap between "toy" and "real" security is entirely about the size of p and q.”
- options: 
  0. Requirements, Applications & Security Basis
  1. RSA By Hand — A Small Numeric Example
  2. Why Private-Key Crypto Isn't Enough
  3. Public-Key Cryptography
- correct: 1
- why: RSA By Hand — A Small Numeric Example is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Public-Key Cryptography & RSA.
- CORRECT ANSWER: RSA By Hand — A Small Numeric Example

### 41

- q: During a review, the team identifies this concern: “Computing something like 88²³ mod 187 by literally multiplying 88 by itself 23 times would be wasteful. RSA instead uses the Square and Multiply Algorithm — a fast, efficient method for modular exponentiation.” Which topic should guide the response?
- options: 
  0. Efficient Exponentiation — Square & Multiply
  1. Why Private-Key Crypto Isn't Enough
  2. Public-Key Cryptography
  3. Requirements, Applications & Security Basis
- correct: 0
- why: Efficient Exponentiation — Square & Multiply is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Public-Key Cryptography & RSA.
- CORRECT ANSWER: Efficient Exponentiation — Square & Multiply

### 42

- q: Which chapter area includes the following principle or practice? “The Algorithm for Computing aᵇ mod n: The integer exponent b is expressed in binary as bₖbₖ₋₁…b₀:”
- options: 
  0. Why Private-Key Crypto Isn't Enough
  1. Public-Key Cryptography
  2. Requirements, Applications & Security Basis
  3. Efficient Exponentiation — Square & Multiply
- correct: 3
- why: Efficient Exponentiation — Square & Multiply is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Public-Key Cryptography & RSA.
- CORRECT ANSWER: Efficient Exponentiation — Square & Multiply

### 43

- q: Which concept best matches this statement? “Efficient Encryption — Choosing e: Encryption uses exponentiation to the power e , so a small e makes encryption faster. Common choices:”
- options: 
  0. Public-Key Cryptography
  1. Requirements, Applications & Security Basis
  2. Efficient Exponentiation — Square & Multiply
  3. Why Private-Key Crypto Isn't Enough
- correct: 2
- why: Efficient Exponentiation — Square & Multiply is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Public-Key Cryptography & RSA.
- CORRECT ANSWER: Efficient Exponentiation — Square & Multiply

### 44

- q: During a review, the team identifies this concern: “Efficient Decryption — Using the CRT: Decryption uses exponentiation to the power d , which is typically large — this makes naive decryption slow (and, done carelessly, insecure). Instead, decryption can use the Chinese Remainder Theorem (CRT) to compute the result modulo p and modulo q separately , then combine the two partial results — this is roughly 4× faster than computing C^d mod n directly. Only the owner of the private key, who knows the values of p and q, can use this speed-up.” Which topic should guide the response?
- options: 
  0. Requirements, Applications & Security Basis
  1. Efficient Exponentiation — Square & Multiply
  2. Why Private-Key Crypto Isn't Enough
  3. Public-Key Cryptography
- correct: 1
- why: Efficient Exponentiation — Square & Multiply is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Public-Key Cryptography & RSA.
- CORRECT ANSWER: Efficient Exponentiation — Square & Multiply

### 45

- q: Which chapter area includes the following principle or practice? “RSA Key Generation — the practical checklist: Users of RSA must: (1) determine two random primes p, q that are large enough that n = p·q cannot be feasibly factored, and typically found via a probabilistic primality test (guess-and-check); (2) select either e or d and compute the other, since e and d are modular inverses of each other mod φ(n) — an inverse-computing algorithm derives whichever one wasn't chosen.”
- options: 
  0. Efficient Exponentiation — Square & Multiply
  1. Why Private-Key Crypto Isn't Enough
  2. Public-Key Cryptography
  3. Requirements, Applications & Security Basis
- correct: 0
- why: Efficient Exponentiation — Square & Multiply is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Public-Key Cryptography & RSA.
- CORRECT ANSWER: Efficient Exponentiation — Square & Multiply

### 46

- q: Which concept best matches this statement? “Core Idea: Repeatedly square the base, and multiply in the terms needed, based on the binary representation of the exponent.”
- options: 
  0. Why Private-Key Crypto Isn't Enough
  1. Public-Key Cryptography
  2. Requirements, Applications & Security Basis
  3. Efficient Exponentiation — Square & Multiply
- correct: 3
- why: Efficient Exponentiation — Square & Multiply is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Public-Key Cryptography & RSA.
- CORRECT ANSWER: Efficient Exponentiation — Square & Multiply

### 47

- q: During a review, the team identifies this concern: “Efficiency: Only takes O(log₂ n) multiplications for exponent n — dramatically faster than naive repeated multiplication.” Which topic should guide the response?
- options: 
  0. Public-Key Cryptography
  1. Requirements, Applications & Security Basis
  2. Efficient Exponentiation — Square & Multiply
  3. Why Private-Key Crypto Isn't Enough
- correct: 2
- why: Efficient Exponentiation — Square & Multiply is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Public-Key Cryptography & RSA.
- CORRECT ANSWER: Efficient Exponentiation — Square & Multiply

### 48

- q: Which chapter area includes the following principle or practice? “Often choose e = 65537 (which is 2¹⁶ + 1) — small enough to be fast, large enough to be safe”
- options: 
  0. Requirements, Applications & Security Basis
  1. Efficient Exponentiation — Square & Multiply
  2. Why Private-Key Crypto Isn't Enough
  3. Public-Key Cryptography
- correct: 1
- why: Efficient Exponentiation — Square & Multiply is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Public-Key Cryptography & RSA.
- CORRECT ANSWER: Efficient Exponentiation — Square & Multiply

### 49

- q: Which concept best matches this statement? “Also sometimes see e = 3 or e = 17”
- options: 
  0. Efficient Exponentiation — Square & Multiply
  1. Why Private-Key Crypto Isn't Enough
  2. Public-Key Cryptography
  3. Requirements, Applications & Security Basis
- correct: 0
- why: Efficient Exponentiation — Square & Multiply is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Public-Key Cryptography & RSA.
- CORRECT ANSWER: Efficient Exponentiation — Square & Multiply

### 50

- q: During a review, the team identifies this concern: “There are four broad classes of possible attack against RSA:” Which topic should guide the response?
- options: 
  0. Why Private-Key Crypto Isn't Enough
  1. Public-Key Cryptography
  2. Requirements, Applications & Security Basis
  3. RSA Security — Attacks & Countermeasures
- correct: 3
- why: RSA Security — Attacks & Countermeasures is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Public-Key Cryptography & RSA.
- CORRECT ANSWER: RSA Security — Attacks & Countermeasures

### 51

- q: Which chapter area includes the following principle or practice? “Brute Force Key Search: Infeasible given the size of the numbers involved — trying every possible private key is impractical for keys of 1024+ bits.”
- options: 
  0. Public-Key Cryptography
  1. Requirements, Applications & Security Basis
  2. RSA Security — Attacks & Countermeasures
  3. Why Private-Key Crypto Isn't Enough
- correct: 2
- why: RSA Security — Attacks & Countermeasures is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Public-Key Cryptography & RSA.
- CORRECT ANSWER: RSA Security — Attacks & Countermeasures

### 52

- q: Which concept best matches this statement? “Mathematical Attacks: Based on the difficulty of computing φ(n) by factoring the modulus n . This is the headline attack — see the Factoring Problem below.”
- options: 
  0. Requirements, Applications & Security Basis
  1. RSA Security — Attacks & Countermeasures
  2. Why Private-Key Crypto Isn't Enough
  3. Public-Key Cryptography
- correct: 1
- why: RSA Security — Attacks & Countermeasures is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Public-Key Cryptography & RSA.
- CORRECT ANSWER: RSA Security — Attacks & Countermeasures

### 53

- q: During a review, the team identifies this concern: “Timing Attacks: Attacks based on how long the decryption operation takes to run — timing can leak information about the private key.” Which topic should guide the response?
- options: 
  0. RSA Security — Attacks & Countermeasures
  1. Why Private-Key Crypto Isn't Enough
  2. Public-Key Cryptography
  3. Requirements, Applications & Security Basis
- correct: 0
- why: RSA Security — Attacks & Countermeasures is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Public-Key Cryptography & RSA.
- CORRECT ANSWER: RSA Security — Attacks & Countermeasures

### 54

- q: Which chapter area includes the following principle or practice? “Chosen Ciphertext Attacks (CCA): Exploits mathematical properties of the RSA algorithm itself, using specially chosen ciphertexts.”
- options: 
  0. Why Private-Key Crypto Isn't Enough
  1. Public-Key Cryptography
  2. Requirements, Applications & Security Basis
  3. RSA Security — Attacks & Countermeasures
- correct: 3
- why: RSA Security — Attacks & Countermeasures is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Public-Key Cryptography & RSA.
- CORRECT ANSWER: RSA Security — Attacks & Countermeasures

### 55

- q: Which concept best matches this statement? “The Factoring Problem: The mathematical approach to breaking RSA takes three equivalent forms:”
- options: 
  0. Public-Key Cryptography
  1. Requirements, Applications & Security Basis
  2. RSA Security — Attacks & Countermeasures
  3. Why Private-Key Crypto Isn't Enough
- correct: 2
- why: RSA Security — Attacks & Countermeasures is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Public-Key Cryptography & RSA.
- CORRECT ANSWER: RSA Security — Attacks & Countermeasures

### 56

- q: During a review, the team identifies this concern: “Progress in factoring: Factoring records are measured in "MIPS-years" — the number of instructions executed during one year of computing at one million instructions per second. Progress has been steady but slow, driven mostly by smarter algorithms, not just faster computers — which is why doubling key sizes (rather than waiting for hardware to catch up) keeps RSA ahead of factoring advances.” Which topic should guide the response?
- options: 
  0. Requirements, Applications & Security Basis
  1. RSA Security — Attacks & Countermeasures
  2. Why Private-Key Crypto Isn't Enough
  3. Public-Key Cryptography
- correct: 1
- why: RSA Security — Attacks & Countermeasures is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Public-Key Cryptography & RSA.
- CORRECT ANSWER: RSA Security — Attacks & Countermeasures

### 57

- q: Which chapter area includes the following principle or practice? “Timing Attacks: Developed by Paul Kocher in the mid-1990s. These exploit small timing variations in operations — e.g. multiplying by a small number vs. a large number, or conditional branches (IF statements) that execute different instructions depending on secret bits. By carefully measuring how long an operation takes, an attacker can infer operand size and, bit by bit, reconstruct the private key. RSA is vulnerable because the time taken during exponentiation can vary with the exponent's bits.”
- options: 
  0. RSA Security — Attacks & Countermeasures
  1. Why Private-Key Crypto Isn't Enough
  2. Public-Key Cryptography
  3. Requirements, Applications & Security Basis
- correct: 0
- why: RSA Security — Attacks & Countermeasures is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Public-Key Cryptography & RSA.
- CORRECT ANSWER: RSA Security — Attacks & Countermeasures

### 58

- q: Which concept best matches this statement? “Chosen Ciphertext Attacks (CCA): RSA is vulnerable to a chosen ciphertext attack: the attacker chooses ciphertexts and gets the corresponding decrypted plaintext back (e.g. tricking a system into decrypting things for them), then chooses the ciphertext specifically to exploit mathematical properties of RSA and leak information useful for cryptanalysis.”
- options: 
  0. Why Private-Key Crypto Isn't Enough
  1. Public-Key Cryptography
  2. Requirements, Applications & Security Basis
  3. RSA Security — Attacks & Countermeasures
- correct: 3
- why: RSA Security — Attacks & Countermeasures is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Public-Key Cryptography & RSA.
- CORRECT ANSWER: RSA Security — Attacks & Countermeasures

### 59

- q: In 1–2 sentences, explain Why Private-Key Crypto Isn't Enough and include one important detail.
- keywords: why private-key crypto isn't enough | traditional | private | secret
- answer: Traditional private/secret/single-key cryptography (everything in Chapter 3 — DES, AES) uses one key , shared by both the sender and the receiver. It is symmetric — both parties are equal. That equality is exactly its weak point: if the key is disclosed, all communications using it are compromised, and because both sides hold the identical key, the scheme cannot stop the receiver from forging a message and claiming it came from the sender (or vice versa).

### 60

- q: In 1–2 sentences, explain Public-Key Cryptography and include one important detail.
- keywords: public-key cryptography | public | cryptography | arguably
- answer: Public-key cryptography is arguably the most significant advance in the 3,000-year history of cryptography . It uses two keys — a public key and a private key — and is called asymmetric because the two parties are not equal: what one key does, only the other key can undo. It relies on a clever application of number-theoretic concepts , and it complements — rather than replaces — private-key cryptography (both are still used together in practice, e.g. RSA to exchange a symmetric session key, then AES to encrypt the bulk data).

### 61

- q: In 1–2 sentences, explain Requirements, Applications & Security Basis and include one important detail.
- keywords: requirements, applications & security basis | concepts | distinctions | defensive
- answer: Core concepts, distinctions, and defensive implications of Requirements, Applications & Security Basis.

### 62

- q: In 1–2 sentences, explain RSA — The Best-Known Public-Key Scheme and include one important detail.
- keywords: rsa — the best-known public-key scheme | designed | rivest | shamir
- answer: RSA was designed by Ron Rivest, Adi Shamir, and Leonard Adleman of MIT in 1977 — the initials of their surnames give the algorithm its name. It is the best-known and most widely used public-key scheme in the world.

### 63

- q: In 1–2 sentences, explain RSA Encryption, Decryption & Key Setup and include one important detail.
- keywords: rsa encryption, decryption & key setup | concepts | distinctions | defensive
- answer: Core concepts, distinctions, and defensive implications of RSA Encryption, Decryption & Key Setup.

### 64

- q: In 1–2 sentences, explain RSA By Hand — A Small Numeric Example and include one important detail.
- keywords: rsa by hand — a small numeric example | classic | textbook | example
- answer: This is the classic textbook toy example (Alice/Bob/Darth scenario) — small enough to compute by hand, just to see every step of the RSA machinery in action. Never use numbers this small in real life — real RSA uses 1024+ bit primes.

### 65

- q: In 1–2 sentences, explain Efficient Exponentiation — Square & Multiply and include one important detail.
- keywords: efficient exponentiation — square & multiply | computing | something | literally
- answer: Computing something like 88²³ mod 187 by literally multiplying 88 by itself 23 times would be wasteful. RSA instead uses the Square and Multiply Algorithm — a fast, efficient method for modular exponentiation.

### 66

- q: In 1–2 sentences, explain RSA Security — Attacks & Countermeasures and include one important detail.
- keywords: rsa security — attacks & countermeasures | there | broad | classes
- answer: There are four broad classes of possible attack against RSA:
