# CYS406 · Chapter 8 Quiz — Diffie-Hellman Key Exchange

Course: CYS406  
Source: docs/academics/cybersecurity/cys406/exams/08-diffie-hellman-key-exchange-quiz/diffie-hellman-key-exchange-quiz.html

## Paper

SELF-GRADED · COMPREHENSIVE PRACTICE

### Diffie-Hellman Key Exchange

 Apply the chapter’s definitions, distinctions, techniques, and quality implications. Submit for instant grading; every item includes an explanation or model answer.

 48 questions40 MCQ + 8 short answer56 points70 minutes

### Multiple Choice — Concept Application

Q1
Which concept best matches this statement? “Symmetric encryption (Chapter 3's DES/AES) needs both parties to share the same secret key before they can talk securely. But how do you agree on a secret number with someone over a line that anyone can listen to — without ever meeting them in person to hand over a key? That is the problem Diffie-Hellman solves.”

( )  A. The Key Exchange Problem

( )  B. A Key-Distribution Scheme, Not a Cipher

( )  C. Primitive Roots

( )  D. Diffie-Hellman Setup

Q2
During a review, the team identifies this concern: “Who: Proposed by Whitfield Diffie & Martin Hellman in 1976, alongside the first public exposition of public-key concepts.” Which topic should guide the response?

( )  A. A Key-Distribution Scheme, Not a Cipher

( )  B. Primitive Roots

( )  C. Diffie-Hellman Setup

( )  D. The Key Exchange Problem

Q3
Which chapter area includes the following principle or practice? “First of Its Kind: The first public-key type scheme ever proposed publicly.”

( )  A. Primitive Roots

( )  B. Diffie-Hellman Setup

( )  C. The Key Exchange Problem

( )  D. A Key-Distribution Scheme, Not a Cipher

Q4
Which concept best matches this statement? “Secret Prior Art: Malcolm Williamson of the UK's CESG secretly proposed the same concept back in 1970 — but it stayed classified, so Diffie & Hellman get public credit.”

( )  A. Diffie-Hellman Setup

( )  B. The Key Exchange Problem

( )  C. A Key-Distribution Scheme, Not a Cipher

( )  D. Primitive Roots

Q5
During a review, the team identifies this concern: “Purpose: A practical method for the public exchange of a secret key, now used in numerous commercial products.” Which topic should guide the response?

( )  A. The Key Exchange Problem

( )  B. A Key-Distribution Scheme, Not a Cipher

( )  C. Primitive Roots

( )  D. Diffie-Hellman Setup

Q6
Which chapter area includes the following principle or practice? “It is critical to understand what Diffie-Hellman is for . It does not encrypt or send messages at all — it only helps two parties land on the same shared number.”

( )  A. The Key Exchange Problem

( )  B. Primitive Roots

( )  C. Diffie-Hellman Setup

( )  D. A Key-Distribution Scheme, Not a Cipher

Q7
Which concept best matches this statement? “Easy one way, hard the other: DH is based on exponentiation in a finite (Galois) field — modulo a prime, or a polynomial — which is computationally easy . Its security instead relies on the difficulty of computing discrete logarithms (a problem similar in spirit to factoring), which is hard . The whole scheme is a "one-way street": easy forward, hard in reverse.”

( )  A. Primitive Roots

( )  B. Diffie-Hellman Setup

( )  C. A Key-Distribution Scheme, Not a Cipher

( )  D. The Key Exchange Problem

Q8
During a review, the team identifies this concern: “Before the exchange can happen, everyone must agree on two public numbers: a prime q and a primitive root of that prime, called a .” Which topic should guide the response?

( )  A. Diffie-Hellman Setup

( )  B. Primitive Roots

( )  C. The Key Exchange Problem

( )  D. A Key-Distribution Scheme, Not a Cipher

Q9
Which chapter area includes the following principle or practice? “Why it matters: Using a primitive root as the generator guarantees the public values yA and yB can take on the full range of possible outputs, which is what makes brute-forcing or guessing the private exponent hard — the output space is as large and unpredictable as possible.”

( )  A. Primitive Roots

( )  B. The Key Exchange Problem

( )  C. A Key-Distribution Scheme, Not a Cipher

( )  D. Diffie-Hellman Setup

Q10
Which concept best matches this statement? “The protocol has two phases: agreeing on public global parameters, then each user privately generating their own key pair.”

( )  A. The Key Exchange Problem

( )  B. A Key-Distribution Scheme, Not a Cipher

( )  C. Primitive Roots

( )  D. Diffie-Hellman Setup

Q11
During a review, the team identifies this concern: “Step 1 — Agree on Global (Public) Parameters” Which topic should guide the response?

( )  A. A Key-Distribution Scheme, Not a Cipher

( )  B. Primitive Roots

( )  C. Diffie-Hellman Setup

( )  D. The Key Exchange Problem

Q12
Which chapter area includes the following principle or practice? “Step 2 — Each User Generates Their Own Key”

( )  A. Primitive Roots

( )  B. Diffie-Hellman Setup

( )  C. The Key Exchange Problem

( )  D. A Key-Distribution Scheme, Not a Cipher

Q13
Which concept best matches this statement? “Choose a secret key: User A picks a secret number xA where xA < q. This exponent is never transmitted — it stays private forever.”

( )  A. Diffie-Hellman Setup

( )  B. The Key Exchange Problem

( )  C. A Key-Distribution Scheme, Not a Cipher

( )  D. Primitive Roots

Q14
During a review, the team identifies this concern: “Compute the public key: User A computes yA = a xA mod q. This result is sent out publicly.” Which topic should guide the response?

( )  A. The Key Exchange Problem

( )  B. A Key-Distribution Scheme, Not a Cipher

( )  C. Primitive Roots

( )  D. Diffie-Hellman Setup

Q15
Which chapter area includes the following principle or practice? “Publish it: Each user makes their public key yA available to the other party (and, implicitly, to anyone listening on the wire).”

( )  A. A Key-Distribution Scheme, Not a Cipher

( )  B. Primitive Roots

( )  C. Diffie-Hellman Setup

( )  D. The Key Exchange Problem

Q16
Which concept best matches this statement? “q: A large prime integer (or, in the polynomial variant, an irreducible polynomial) — public , known to everyone including attackers.”

( )  A. Primitive Roots

( )  B. Diffie-Hellman Setup

( )  C. The Key Exchange Problem

( )  D. A Key-Distribution Scheme, Not a Cipher

Q17
During a review, the team identifies this concern: “a: A primitive root mod q — also public , agreed on by all users ahead of time.” Which topic should guide the response?

( )  A. Diffie-Hellman Setup

( )  B. The Key Exchange Problem

( )  C. A Key-Distribution Scheme, Not a Cipher

( )  D. Primitive Roots

Q18
Which chapter area includes the following principle or practice? “Once A and B have swapped their public values yA and yB, each side can independently compute the same shared session key KAB — without ever transmitting their private exponent, and without the other side's private exponent either.”

( )  A. The Key Exchange Problem

( )  B. A Key-Distribution Scheme, Not a Cipher

( )  C. Primitive Roots

( )  D. Computing the Shared Secret

Q19
Which concept best matches this statement? “Session key use: K AB becomes the shared session key used inside a symmetric-key encryption scheme (like AES) between Alice and Bob — DH itself doesn't encrypt anything.”

( )  A. A Key-Distribution Scheme, Not a Cipher

( )  B. Primitive Roots

( )  C. Computing the Shared Secret

( )  D. The Key Exchange Problem

Q20
During a review, the team identifies this concern: “Consistency across sessions: If Alice and Bob communicate again later, they'll re-derive the same key — unless one of them chooses new public keys, which produces a fresh shared secret.” Which topic should guide the response?

( )  A. Primitive Roots

( )  B. Computing the Shared Secret

( )  C. The Key Exchange Problem

( )  D. A Key-Distribution Scheme, Not a Cipher

Q21
Which chapter area includes the following principle or practice? “Why an attacker is stuck: An eavesdropper sees q, a, yA, and yB — all public. To recover xA (or xB) and thus compute KAB, the attacker must solve yA = a xA mod q for xA. That's the discrete logarithm problem — computationally hard for large q, which is exactly what keeps DH secure.”

( )  A. Computing the Shared Secret

( )  B. The Key Exchange Problem

( )  C. A Key-Distribution Scheme, Not a Cipher

( )  D. Primitive Roots

Q22
Which concept best matches this statement? “This is the exact numeric example from the slides — small numbers, so it's easy to follow the arithmetic by hand (or on a calculator with modular exponentiation).”

( )  A. The Key Exchange Problem

( )  B. A Key-Distribution Scheme, Not a Cipher

( )  C. Primitive Roots

( )  D. Diffie-Hellman Example — Full Walkthrough

Q23
During a review, the team identifies this concern: “Step 1 — Agree on Public Parameters: Alice & Bob agree on prime q = 353 and primitive root a = 3 .” Which topic should guide the response?

( )  A. A Key-Distribution Scheme, Not a Cipher

( )  B. Primitive Roots

( )  C. Diffie-Hellman Example — Full Walkthrough

( )  D. The Key Exchange Problem

Q24
Which chapter area includes the following principle or practice? “Step 2 — Each Selects a Secret Key: x A = 97”

( )  A. Primitive Roots

( )  B. Diffie-Hellman Example — Full Walkthrough

( )  C. The Key Exchange Problem

( )  D. A Key-Distribution Scheme, Not a Cipher

Q25
Which concept best matches this statement? “Step 3 — Compute Public Keys: y A = 3 97 mod 353 = 40”

( )  A. Diffie-Hellman Example — Full Walkthrough

( )  B. The Key Exchange Problem

( )  C. A Key-Distribution Scheme, Not a Cipher

( )  D. Primitive Roots

Q26
During a review, the team identifies this concern: “Step 4 — Compute the Shared Session Key: K AB = y B xA mod 353 = 248 97 mod 353 = 160” Which topic should guide the response?

( )  A. The Key Exchange Problem

( )  B. A Key-Distribution Scheme, Not a Cipher

( )  C. Primitive Roots

( )  D. Diffie-Hellman Example — Full Walkthrough

Q27
Which chapter area includes the following principle or practice? “Both land on 160: Alice and Bob independently arrive at the same shared secret, K AB = 160 , without either one ever transmitting their private exponent (97 or 233) over the wire. Only q, a, yA (40), and yB (248) ever crossed the insecure channel.”

( )  A. A Key-Distribution Scheme, Not a Cipher

( )  B. Primitive Roots

( )  C. Diffie-Hellman Example — Full Walkthrough

( )  D. The Key Exchange Problem

Q28
Which concept best matches this statement? “Two common ways to use DH in practice, and why both are vulnerable without extra protection:”

( )  A. Primitive Roots

( )  B. Key Exchange Protocols & the Man-in-the-Middle Attack

( )  C. The Key Exchange Problem

( )  D. A Key-Distribution Scheme, Not a Cipher

Q29
During a review, the team identifies this concern: “The core weakness: Both approaches are vulnerable to a Man-in-the-Middle (MITM) attack. Plain DH provides secrecy of the resulting key, but it provides no authentication of who you're exchanging keys with — nothing proves that the public value you received really came from Alice or Bob and not an impostor.” Which topic should guide the response?

( )  A. Key Exchange Protocols & the Man-in-the-Middle Attack

( )  B. The Key Exchange Problem

( )  C. A Key-Distribution Scheme, Not a Cipher

( )  D. Primitive Roots

Q30
Which chapter area includes the following principle or practice? “Man-in-the-Middle — Step by Step (Darth intercepts Alice & Bob)”

( )  A. The Key Exchange Problem

( )  B. A Key-Distribution Scheme, Not a Cipher

( )  C. Primitive Roots

( )  D. Key Exchange Protocols & the Man-in-the-Middle Attack

Q31
Which concept best matches this statement? “Darth prepares: Darth creates two separate private/public DH key pairs ahead of time — one to use toward Alice, one to use toward Bob.”

( )  A. A Key-Distribution Scheme, Not a Cipher

( )  B. Primitive Roots

( )  C. Key Exchange Protocols & the Man-in-the-Middle Attack

( )  D. The Key Exchange Problem

Q32
During a review, the team identifies this concern: “Alice transmits her public key: Alice sends her public key, intending it for Bob.” Which topic should guide the response?

( )  A. Primitive Roots

( )  B. Key Exchange Protocols & the Man-in-the-Middle Attack

( )  C. The Key Exchange Problem

( )  D. A Key-Distribution Scheme, Not a Cipher

Q33
Which chapter area includes the following principle or practice? “Darth intercepts and substitutes: Darth intercepts Alice's public key. He transmits his own first public key to Bob instead, and calculates a shared key with Alice using her real public key.”

( )  A. Key Exchange Protocols & the Man-in-the-Middle Attack

( )  B. The Key Exchange Problem

( )  C. A Key-Distribution Scheme, Not a Cipher

( )  D. Primitive Roots

Q34
Which concept best matches this statement? “Bob unknowingly shares a key with Darth: Bob receives what he thinks is Alice's public key (really Darth's) and computes a shared key — but it's shared with Darth, not Alice.”

( )  A. The Key Exchange Problem

( )  B. A Key-Distribution Scheme, Not a Cipher

( )  C. Primitive Roots

( )  D. Key Exchange Protocols & the Man-in-the-Middle Attack

Q35
During a review, the team identifies this concern: “Bob transmits his public key: Bob sends his public key back, intending it for Alice.” Which topic should guide the response?

( )  A. A Key-Distribution Scheme, Not a Cipher

( )  B. Primitive Roots

( )  C. Key Exchange Protocols & the Man-in-the-Middle Attack

( )  D. The Key Exchange Problem

Q36
Which chapter area includes the following principle or practice? “Darth intercepts again: Darth intercepts Bob's public key, transmits his second public key to Alice instead, and calculates a shared key with Bob using Bob's real public key.”

( )  A. Primitive Roots

( )  B. Key Exchange Protocols & the Man-in-the-Middle Attack

( )  C. The Key Exchange Problem

( )  D. A Key-Distribution Scheme, Not a Cipher

Q37
Which concept best matches this statement? “Because plain DH has no authentication, real-world protocols pair it with a separate authentication mechanism (certificates, signatures, or a pre-shared secret) rather than using it naked.”

( )  A. Where Diffie-Hellman Shows Up Today

( )  B. The Key Exchange Problem

( )  C. A Key-Distribution Scheme, Not a Cipher

( )  D. Primitive Roots

Q38
During a review, the team identifies this concern: “TLS / HTTPS: Modern TLS handshakes commonly use Ephemeral Diffie-Hellman (DHE / ECDHE) to establish a fresh session key for every connection, then rely on the server's certificate (signed by a trusted CA) to authenticate the exchange and defeat MITM.” Which topic should guide the response?

( )  A. The Key Exchange Problem

( )  B. A Key-Distribution Scheme, Not a Cipher

( )  C. Primitive Roots

( )  D. Where Diffie-Hellman Shows Up Today

Q39
Which chapter area includes the following principle or practice? “IPsec: The IKE (Internet Key Exchange) protocol inside IPsec uses DH to negotiate shared keying material between two endpoints, combined with authentication (pre-shared keys or certificates).”

( )  A. A Key-Distribution Scheme, Not a Cipher

( )  B. Primitive Roots

( )  C. Where Diffie-Hellman Shows Up Today

( )  D. The Key Exchange Problem

Q40
Which concept best matches this statement? “Ephemeral DH (Forward Secrecy): Generating a brand-new DH key pair for every session means that even if a long-term key is later compromised, past session keys can't be recovered — this property is called forward secrecy .”

( )  A. Primitive Roots

( )  B. Where Diffie-Hellman Shows Up Today

( )  C. The Key Exchange Problem

( )  D. A Key-Distribution Scheme, Not a Cipher

### Short Answer — Explain and Connect

Q41
In 1–2 sentences, explain The Key Exchange Problem and include one important detail.

____

Q42
In 1–2 sentences, explain A Key-Distribution Scheme, Not a Cipher and include one important detail.

____

Q43
In 1–2 sentences, explain Primitive Roots and include one important detail.

____

Q44
In 1–2 sentences, explain Diffie-Hellman Setup and include one important detail.

____

Q45
In 1–2 sentences, explain Computing the Shared Secret and include one important detail.

____

Q46
In 1–2 sentences, explain Diffie-Hellman Example — Full Walkthrough and include one important detail.

____

Q47
In 1–2 sentences, explain Key Exchange Protocols & the Man-in-the-Middle Attack and include one important detail.

____

Q48
In 1–2 sentences, explain Where Diffie-Hellman Shows Up Today and include one important detail.

____

## Questions with answers (48)

Answer numbers count from 0, matching the numbered options.

### 1

- q: Which concept best matches this statement? “Symmetric encryption (Chapter 3's DES/AES) needs both parties to share the same secret key before they can talk securely. But how do you agree on a secret number with someone over a line that anyone can listen to — without ever meeting them in person to hand over a key? That is the problem Diffie-Hellman solves.”
- options: 
  0. The Key Exchange Problem
  1. A Key-Distribution Scheme, Not a Cipher
  2. Primitive Roots
  3. Diffie-Hellman Setup
- correct: 0
- why: The Key Exchange Problem is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Diffie-Hellman Key Exchange.
- CORRECT ANSWER: The Key Exchange Problem

### 2

- q: During a review, the team identifies this concern: “Who: Proposed by Whitfield Diffie & Martin Hellman in 1976, alongside the first public exposition of public-key concepts.” Which topic should guide the response?
- options: 
  0. A Key-Distribution Scheme, Not a Cipher
  1. Primitive Roots
  2. Diffie-Hellman Setup
  3. The Key Exchange Problem
- correct: 3
- why: The Key Exchange Problem is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Diffie-Hellman Key Exchange.
- CORRECT ANSWER: The Key Exchange Problem

### 3

- q: Which chapter area includes the following principle or practice? “First of Its Kind: The first public-key type scheme ever proposed publicly.”
- options: 
  0. Primitive Roots
  1. Diffie-Hellman Setup
  2. The Key Exchange Problem
  3. A Key-Distribution Scheme, Not a Cipher
- correct: 2
- why: The Key Exchange Problem is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Diffie-Hellman Key Exchange.
- CORRECT ANSWER: The Key Exchange Problem

### 4

- q: Which concept best matches this statement? “Secret Prior Art: Malcolm Williamson of the UK's CESG secretly proposed the same concept back in 1970 — but it stayed classified, so Diffie & Hellman get public credit.”
- options: 
  0. Diffie-Hellman Setup
  1. The Key Exchange Problem
  2. A Key-Distribution Scheme, Not a Cipher
  3. Primitive Roots
- correct: 1
- why: The Key Exchange Problem is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Diffie-Hellman Key Exchange.
- CORRECT ANSWER: The Key Exchange Problem

### 5

- q: During a review, the team identifies this concern: “Purpose: A practical method for the public exchange of a secret key, now used in numerous commercial products.” Which topic should guide the response?
- options: 
  0. The Key Exchange Problem
  1. A Key-Distribution Scheme, Not a Cipher
  2. Primitive Roots
  3. Diffie-Hellman Setup
- correct: 0
- why: The Key Exchange Problem is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Diffie-Hellman Key Exchange.
- CORRECT ANSWER: The Key Exchange Problem

### 6

- q: Which chapter area includes the following principle or practice? “It is critical to understand what Diffie-Hellman is for . It does not encrypt or send messages at all — it only helps two parties land on the same shared number.”
- options: 
  0. The Key Exchange Problem
  1. Primitive Roots
  2. Diffie-Hellman Setup
  3. A Key-Distribution Scheme, Not a Cipher
- correct: 3
- why: A Key-Distribution Scheme, Not a Cipher is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Diffie-Hellman Key Exchange.
- CORRECT ANSWER: A Key-Distribution Scheme, Not a Cipher

### 7

- q: Which concept best matches this statement? “Easy one way, hard the other: DH is based on exponentiation in a finite (Galois) field — modulo a prime, or a polynomial — which is computationally easy . Its security instead relies on the difficulty of computing discrete logarithms (a problem similar in spirit to factoring), which is hard . The whole scheme is a "one-way street": easy forward, hard in reverse.”
- options: 
  0. Primitive Roots
  1. Diffie-Hellman Setup
  2. A Key-Distribution Scheme, Not a Cipher
  3. The Key Exchange Problem
- correct: 2
- why: A Key-Distribution Scheme, Not a Cipher is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Diffie-Hellman Key Exchange.
- CORRECT ANSWER: A Key-Distribution Scheme, Not a Cipher

### 8

- q: During a review, the team identifies this concern: “Before the exchange can happen, everyone must agree on two public numbers: a prime q and a primitive root of that prime, called a .” Which topic should guide the response?
- options: 
  0. Diffie-Hellman Setup
  1. Primitive Roots
  2. The Key Exchange Problem
  3. A Key-Distribution Scheme, Not a Cipher
- correct: 1
- why: Primitive Roots is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Diffie-Hellman Key Exchange.
- CORRECT ANSWER: Primitive Roots

### 9

- q: Which chapter area includes the following principle or practice? “Why it matters: Using a primitive root as the generator guarantees the public values yA and yB can take on the full range of possible outputs, which is what makes brute-forcing or guessing the private exponent hard — the output space is as large and unpredictable as possible.”
- options: 
  0. Primitive Roots
  1. The Key Exchange Problem
  2. A Key-Distribution Scheme, Not a Cipher
  3. Diffie-Hellman Setup
- correct: 0
- why: Primitive Roots is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Diffie-Hellman Key Exchange.
- CORRECT ANSWER: Primitive Roots

### 10

- q: Which concept best matches this statement? “The protocol has two phases: agreeing on public global parameters, then each user privately generating their own key pair.”
- options: 
  0. The Key Exchange Problem
  1. A Key-Distribution Scheme, Not a Cipher
  2. Primitive Roots
  3. Diffie-Hellman Setup
- correct: 3
- why: Diffie-Hellman Setup is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Diffie-Hellman Key Exchange.
- CORRECT ANSWER: Diffie-Hellman Setup

### 11

- q: During a review, the team identifies this concern: “Step 1 — Agree on Global (Public) Parameters” Which topic should guide the response?
- options: 
  0. A Key-Distribution Scheme, Not a Cipher
  1. Primitive Roots
  2. Diffie-Hellman Setup
  3. The Key Exchange Problem
- correct: 2
- why: Diffie-Hellman Setup is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Diffie-Hellman Key Exchange.
- CORRECT ANSWER: Diffie-Hellman Setup

### 12

- q: Which chapter area includes the following principle or practice? “Step 2 — Each User Generates Their Own Key”
- options: 
  0. Primitive Roots
  1. Diffie-Hellman Setup
  2. The Key Exchange Problem
  3. A Key-Distribution Scheme, Not a Cipher
- correct: 1
- why: Diffie-Hellman Setup is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Diffie-Hellman Key Exchange.
- CORRECT ANSWER: Diffie-Hellman Setup

### 13

- q: Which concept best matches this statement? “Choose a secret key: User A picks a secret number xA where xA < q. This exponent is never transmitted — it stays private forever.”
- options: 
  0. Diffie-Hellman Setup
  1. The Key Exchange Problem
  2. A Key-Distribution Scheme, Not a Cipher
  3. Primitive Roots
- correct: 0
- why: Diffie-Hellman Setup is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Diffie-Hellman Key Exchange.
- CORRECT ANSWER: Diffie-Hellman Setup

### 14

- q: During a review, the team identifies this concern: “Compute the public key: User A computes yA = a xA mod q. This result is sent out publicly.” Which topic should guide the response?
- options: 
  0. The Key Exchange Problem
  1. A Key-Distribution Scheme, Not a Cipher
  2. Primitive Roots
  3. Diffie-Hellman Setup
- correct: 3
- why: Diffie-Hellman Setup is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Diffie-Hellman Key Exchange.
- CORRECT ANSWER: Diffie-Hellman Setup

### 15

- q: Which chapter area includes the following principle or practice? “Publish it: Each user makes their public key yA available to the other party (and, implicitly, to anyone listening on the wire).”
- options: 
  0. A Key-Distribution Scheme, Not a Cipher
  1. Primitive Roots
  2. Diffie-Hellman Setup
  3. The Key Exchange Problem
- correct: 2
- why: Diffie-Hellman Setup is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Diffie-Hellman Key Exchange.
- CORRECT ANSWER: Diffie-Hellman Setup

### 16

- q: Which concept best matches this statement? “q: A large prime integer (or, in the polynomial variant, an irreducible polynomial) — public , known to everyone including attackers.”
- options: 
  0. Primitive Roots
  1. Diffie-Hellman Setup
  2. The Key Exchange Problem
  3. A Key-Distribution Scheme, Not a Cipher
- correct: 1
- why: Diffie-Hellman Setup is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Diffie-Hellman Key Exchange.
- CORRECT ANSWER: Diffie-Hellman Setup

### 17

- q: During a review, the team identifies this concern: “a: A primitive root mod q — also public , agreed on by all users ahead of time.” Which topic should guide the response?
- options: 
  0. Diffie-Hellman Setup
  1. The Key Exchange Problem
  2. A Key-Distribution Scheme, Not a Cipher
  3. Primitive Roots
- correct: 0
- why: Diffie-Hellman Setup is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Diffie-Hellman Key Exchange.
- CORRECT ANSWER: Diffie-Hellman Setup

### 18

- q: Which chapter area includes the following principle or practice? “Once A and B have swapped their public values yA and yB, each side can independently compute the same shared session key KAB — without ever transmitting their private exponent, and without the other side's private exponent either.”
- options: 
  0. The Key Exchange Problem
  1. A Key-Distribution Scheme, Not a Cipher
  2. Primitive Roots
  3. Computing the Shared Secret
- correct: 3
- why: Computing the Shared Secret is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Diffie-Hellman Key Exchange.
- CORRECT ANSWER: Computing the Shared Secret

### 19

- q: Which concept best matches this statement? “Session key use: K AB becomes the shared session key used inside a symmetric-key encryption scheme (like AES) between Alice and Bob — DH itself doesn't encrypt anything.”
- options: 
  0. A Key-Distribution Scheme, Not a Cipher
  1. Primitive Roots
  2. Computing the Shared Secret
  3. The Key Exchange Problem
- correct: 2
- why: Computing the Shared Secret is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Diffie-Hellman Key Exchange.
- CORRECT ANSWER: Computing the Shared Secret

### 20

- q: During a review, the team identifies this concern: “Consistency across sessions: If Alice and Bob communicate again later, they'll re-derive the same key — unless one of them chooses new public keys, which produces a fresh shared secret.” Which topic should guide the response?
- options: 
  0. Primitive Roots
  1. Computing the Shared Secret
  2. The Key Exchange Problem
  3. A Key-Distribution Scheme, Not a Cipher
- correct: 1
- why: Computing the Shared Secret is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Diffie-Hellman Key Exchange.
- CORRECT ANSWER: Computing the Shared Secret

### 21

- q: Which chapter area includes the following principle or practice? “Why an attacker is stuck: An eavesdropper sees q, a, yA, and yB — all public. To recover xA (or xB) and thus compute KAB, the attacker must solve yA = a xA mod q for xA. That's the discrete logarithm problem — computationally hard for large q, which is exactly what keeps DH secure.”
- options: 
  0. Computing the Shared Secret
  1. The Key Exchange Problem
  2. A Key-Distribution Scheme, Not a Cipher
  3. Primitive Roots
- correct: 0
- why: Computing the Shared Secret is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Diffie-Hellman Key Exchange.
- CORRECT ANSWER: Computing the Shared Secret

### 22

- q: Which concept best matches this statement? “This is the exact numeric example from the slides — small numbers, so it's easy to follow the arithmetic by hand (or on a calculator with modular exponentiation).”
- options: 
  0. The Key Exchange Problem
  1. A Key-Distribution Scheme, Not a Cipher
  2. Primitive Roots
  3. Diffie-Hellman Example — Full Walkthrough
- correct: 3
- why: Diffie-Hellman Example — Full Walkthrough is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Diffie-Hellman Key Exchange.
- CORRECT ANSWER: Diffie-Hellman Example — Full Walkthrough

### 23

- q: During a review, the team identifies this concern: “Step 1 — Agree on Public Parameters: Alice & Bob agree on prime q = 353 and primitive root a = 3 .” Which topic should guide the response?
- options: 
  0. A Key-Distribution Scheme, Not a Cipher
  1. Primitive Roots
  2. Diffie-Hellman Example — Full Walkthrough
  3. The Key Exchange Problem
- correct: 2
- why: Diffie-Hellman Example — Full Walkthrough is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Diffie-Hellman Key Exchange.
- CORRECT ANSWER: Diffie-Hellman Example — Full Walkthrough

### 24

- q: Which chapter area includes the following principle or practice? “Step 2 — Each Selects a Secret Key: x A = 97”
- options: 
  0. Primitive Roots
  1. Diffie-Hellman Example — Full Walkthrough
  2. The Key Exchange Problem
  3. A Key-Distribution Scheme, Not a Cipher
- correct: 1
- why: Diffie-Hellman Example — Full Walkthrough is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Diffie-Hellman Key Exchange.
- CORRECT ANSWER: Diffie-Hellman Example — Full Walkthrough

### 25

- q: Which concept best matches this statement? “Step 3 — Compute Public Keys: y A = 3 97 mod 353 = 40”
- options: 
  0. Diffie-Hellman Example — Full Walkthrough
  1. The Key Exchange Problem
  2. A Key-Distribution Scheme, Not a Cipher
  3. Primitive Roots
- correct: 0
- why: Diffie-Hellman Example — Full Walkthrough is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Diffie-Hellman Key Exchange.
- CORRECT ANSWER: Diffie-Hellman Example — Full Walkthrough

### 26

- q: During a review, the team identifies this concern: “Step 4 — Compute the Shared Session Key: K AB = y B xA mod 353 = 248 97 mod 353 = 160” Which topic should guide the response?
- options: 
  0. The Key Exchange Problem
  1. A Key-Distribution Scheme, Not a Cipher
  2. Primitive Roots
  3. Diffie-Hellman Example — Full Walkthrough
- correct: 3
- why: Diffie-Hellman Example — Full Walkthrough is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Diffie-Hellman Key Exchange.
- CORRECT ANSWER: Diffie-Hellman Example — Full Walkthrough

### 27

- q: Which chapter area includes the following principle or practice? “Both land on 160: Alice and Bob independently arrive at the same shared secret, K AB = 160 , without either one ever transmitting their private exponent (97 or 233) over the wire. Only q, a, yA (40), and yB (248) ever crossed the insecure channel.”
- options: 
  0. A Key-Distribution Scheme, Not a Cipher
  1. Primitive Roots
  2. Diffie-Hellman Example — Full Walkthrough
  3. The Key Exchange Problem
- correct: 2
- why: Diffie-Hellman Example — Full Walkthrough is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Diffie-Hellman Key Exchange.
- CORRECT ANSWER: Diffie-Hellman Example — Full Walkthrough

### 28

- q: Which concept best matches this statement? “Two common ways to use DH in practice, and why both are vulnerable without extra protection:”
- options: 
  0. Primitive Roots
  1. Key Exchange Protocols & the Man-in-the-Middle Attack
  2. The Key Exchange Problem
  3. A Key-Distribution Scheme, Not a Cipher
- correct: 1
- why: Key Exchange Protocols & the Man-in-the-Middle Attack is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Diffie-Hellman Key Exchange.
- CORRECT ANSWER: Key Exchange Protocols & the Man-in-the-Middle Attack

### 29

- q: During a review, the team identifies this concern: “The core weakness: Both approaches are vulnerable to a Man-in-the-Middle (MITM) attack. Plain DH provides secrecy of the resulting key, but it provides no authentication of who you're exchanging keys with — nothing proves that the public value you received really came from Alice or Bob and not an impostor.” Which topic should guide the response?
- options: 
  0. Key Exchange Protocols & the Man-in-the-Middle Attack
  1. The Key Exchange Problem
  2. A Key-Distribution Scheme, Not a Cipher
  3. Primitive Roots
- correct: 0
- why: Key Exchange Protocols & the Man-in-the-Middle Attack is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Diffie-Hellman Key Exchange.
- CORRECT ANSWER: Key Exchange Protocols & the Man-in-the-Middle Attack

### 30

- q: Which chapter area includes the following principle or practice? “Man-in-the-Middle — Step by Step (Darth intercepts Alice & Bob)”
- options: 
  0. The Key Exchange Problem
  1. A Key-Distribution Scheme, Not a Cipher
  2. Primitive Roots
  3. Key Exchange Protocols & the Man-in-the-Middle Attack
- correct: 3
- why: Key Exchange Protocols & the Man-in-the-Middle Attack is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Diffie-Hellman Key Exchange.
- CORRECT ANSWER: Key Exchange Protocols & the Man-in-the-Middle Attack

### 31

- q: Which concept best matches this statement? “Darth prepares: Darth creates two separate private/public DH key pairs ahead of time — one to use toward Alice, one to use toward Bob.”
- options: 
  0. A Key-Distribution Scheme, Not a Cipher
  1. Primitive Roots
  2. Key Exchange Protocols & the Man-in-the-Middle Attack
  3. The Key Exchange Problem
- correct: 2
- why: Key Exchange Protocols & the Man-in-the-Middle Attack is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Diffie-Hellman Key Exchange.
- CORRECT ANSWER: Key Exchange Protocols & the Man-in-the-Middle Attack

### 32

- q: During a review, the team identifies this concern: “Alice transmits her public key: Alice sends her public key, intending it for Bob.” Which topic should guide the response?
- options: 
  0. Primitive Roots
  1. Key Exchange Protocols & the Man-in-the-Middle Attack
  2. The Key Exchange Problem
  3. A Key-Distribution Scheme, Not a Cipher
- correct: 1
- why: Key Exchange Protocols & the Man-in-the-Middle Attack is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Diffie-Hellman Key Exchange.
- CORRECT ANSWER: Key Exchange Protocols & the Man-in-the-Middle Attack

### 33

- q: Which chapter area includes the following principle or practice? “Darth intercepts and substitutes: Darth intercepts Alice's public key. He transmits his own first public key to Bob instead, and calculates a shared key with Alice using her real public key.”
- options: 
  0. Key Exchange Protocols & the Man-in-the-Middle Attack
  1. The Key Exchange Problem
  2. A Key-Distribution Scheme, Not a Cipher
  3. Primitive Roots
- correct: 0
- why: Key Exchange Protocols & the Man-in-the-Middle Attack is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Diffie-Hellman Key Exchange.
- CORRECT ANSWER: Key Exchange Protocols & the Man-in-the-Middle Attack

### 34

- q: Which concept best matches this statement? “Bob unknowingly shares a key with Darth: Bob receives what he thinks is Alice's public key (really Darth's) and computes a shared key — but it's shared with Darth, not Alice.”
- options: 
  0. The Key Exchange Problem
  1. A Key-Distribution Scheme, Not a Cipher
  2. Primitive Roots
  3. Key Exchange Protocols & the Man-in-the-Middle Attack
- correct: 3
- why: Key Exchange Protocols & the Man-in-the-Middle Attack is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Diffie-Hellman Key Exchange.
- CORRECT ANSWER: Key Exchange Protocols & the Man-in-the-Middle Attack

### 35

- q: During a review, the team identifies this concern: “Bob transmits his public key: Bob sends his public key back, intending it for Alice.” Which topic should guide the response?
- options: 
  0. A Key-Distribution Scheme, Not a Cipher
  1. Primitive Roots
  2. Key Exchange Protocols & the Man-in-the-Middle Attack
  3. The Key Exchange Problem
- correct: 2
- why: Key Exchange Protocols & the Man-in-the-Middle Attack is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Diffie-Hellman Key Exchange.
- CORRECT ANSWER: Key Exchange Protocols & the Man-in-the-Middle Attack

### 36

- q: Which chapter area includes the following principle or practice? “Darth intercepts again: Darth intercepts Bob's public key, transmits his second public key to Alice instead, and calculates a shared key with Bob using Bob's real public key.”
- options: 
  0. Primitive Roots
  1. Key Exchange Protocols & the Man-in-the-Middle Attack
  2. The Key Exchange Problem
  3. A Key-Distribution Scheme, Not a Cipher
- correct: 1
- why: Key Exchange Protocols & the Man-in-the-Middle Attack is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Diffie-Hellman Key Exchange.
- CORRECT ANSWER: Key Exchange Protocols & the Man-in-the-Middle Attack

### 37

- q: Which concept best matches this statement? “Because plain DH has no authentication, real-world protocols pair it with a separate authentication mechanism (certificates, signatures, or a pre-shared secret) rather than using it naked.”
- options: 
  0. Where Diffie-Hellman Shows Up Today
  1. The Key Exchange Problem
  2. A Key-Distribution Scheme, Not a Cipher
  3. Primitive Roots
- correct: 0
- why: Where Diffie-Hellman Shows Up Today is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Diffie-Hellman Key Exchange.
- CORRECT ANSWER: Where Diffie-Hellman Shows Up Today

### 38

- q: During a review, the team identifies this concern: “TLS / HTTPS: Modern TLS handshakes commonly use Ephemeral Diffie-Hellman (DHE / ECDHE) to establish a fresh session key for every connection, then rely on the server's certificate (signed by a trusted CA) to authenticate the exchange and defeat MITM.” Which topic should guide the response?
- options: 
  0. The Key Exchange Problem
  1. A Key-Distribution Scheme, Not a Cipher
  2. Primitive Roots
  3. Where Diffie-Hellman Shows Up Today
- correct: 3
- why: Where Diffie-Hellman Shows Up Today is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Diffie-Hellman Key Exchange.
- CORRECT ANSWER: Where Diffie-Hellman Shows Up Today

### 39

- q: Which chapter area includes the following principle or practice? “IPsec: The IKE (Internet Key Exchange) protocol inside IPsec uses DH to negotiate shared keying material between two endpoints, combined with authentication (pre-shared keys or certificates).”
- options: 
  0. A Key-Distribution Scheme, Not a Cipher
  1. Primitive Roots
  2. Where Diffie-Hellman Shows Up Today
  3. The Key Exchange Problem
- correct: 2
- why: Where Diffie-Hellman Shows Up Today is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Diffie-Hellman Key Exchange.
- CORRECT ANSWER: Where Diffie-Hellman Shows Up Today

### 40

- q: Which concept best matches this statement? “Ephemeral DH (Forward Secrecy): Generating a brand-new DH key pair for every session means that even if a long-term key is later compromised, past session keys can't be recovered — this property is called forward secrecy .”
- options: 
  0. Primitive Roots
  1. Where Diffie-Hellman Shows Up Today
  2. The Key Exchange Problem
  3. A Key-Distribution Scheme, Not a Cipher
- correct: 1
- why: Where Diffie-Hellman Shows Up Today is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Diffie-Hellman Key Exchange.
- CORRECT ANSWER: Where Diffie-Hellman Shows Up Today

### 41

- q: In 1–2 sentences, explain The Key Exchange Problem and include one important detail.
- keywords: the key exchange problem | symmetric | encryption | chapter
- answer: Symmetric encryption (Chapter 3's DES/AES) needs both parties to share the same secret key before they can talk securely. But how do you agree on a secret number with someone over a line that anyone can listen to — without ever meeting them in person to hand over a key? That is the problem Diffie-Hellman solves.

### 42

- q: In 1–2 sentences, explain A Key-Distribution Scheme, Not a Cipher and include one important detail.
- keywords: a key-distribution scheme, not a cipher | critical | understand | diffie
- answer: It is critical to understand what Diffie-Hellman is for . It does not encrypt or send messages at all — it only helps two parties land on the same shared number.

### 43

- q: In 1–2 sentences, explain Primitive Roots and include one important detail.
- keywords: primitive roots | before | exchange | happen
- answer: Before the exchange can happen, everyone must agree on two public numbers: a prime q and a primitive root of that prime, called a .

### 44

- q: In 1–2 sentences, explain Diffie-Hellman Setup and include one important detail.
- keywords: diffie-hellman setup | protocol | phases | agreeing
- answer: The protocol has two phases: agreeing on public global parameters, then each user privately generating their own key pair.

### 45

- q: In 1–2 sentences, explain Computing the Shared Secret and include one important detail.
- keywords: computing the shared secret | swapped | public | values
- answer: Once A and B have swapped their public values yA and yB, each side can independently compute the same shared session key KAB — without ever transmitting their private exponent, and without the other side's private exponent either.

### 46

- q: In 1–2 sentences, explain Diffie-Hellman Example — Full Walkthrough and include one important detail.
- keywords: diffie-hellman example — full walkthrough | exact | numeric | example
- answer: This is the exact numeric example from the slides — small numbers, so it's easy to follow the arithmetic by hand (or on a calculator with modular exponentiation).

### 47

- q: In 1–2 sentences, explain Key Exchange Protocols & the Man-in-the-Middle Attack and include one important detail.
- keywords: key exchange protocols & the man-in-the-middle attack | common | practice | vulnerable
- answer: Two common ways to use DH in practice, and why both are vulnerable without extra protection:

### 48

- q: In 1–2 sentences, explain Where Diffie-Hellman Shows Up Today and include one important detail.
- keywords: where diffie-hellman shows up today | because | plain | authentication
- answer: Because plain DH has no authentication, real-world protocols pair it with a separate authentication mechanism (certificates, signatures, or a pre-shared secret) rather than using it naked.
