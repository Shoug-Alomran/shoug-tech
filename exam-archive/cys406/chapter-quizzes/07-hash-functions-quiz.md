# CYS406 · Chapter 7 Quiz — Hash Functions Digital Fingerprints

Course: CYS406  
Source: docs/academics/cybersecurity/cys406/exams/07-hash-functions-quiz/hash-functions-quiz.html

## Paper

SELF-GRADED · COMPREHENSIVE PRACTICE

### Hash Functions Digital Fingerprints

 Apply the chapter’s definitions, distinctions, techniques, and quality implications. Submit for instant grading; every item includes an explanation or model answer.

 57 questions51 MCQ + 6 short answer63 points85 minutes

### Multiple Choice — Concept Application

Q1
Which concept best matches this statement? “Encryption protects a message against passive attacks (eavesdropping), while message authentication protects against active attacks — an attacker who modifies traffic, replays it, changes its order/timing, or forges its origin. Message authentication is concerned with three things:”

( )  A. Message Authentication & MACs

( )  B. HMAC — Keyed-Hash Message Authentication

( )  C. Hash Functions — Definition & Properties

( )  D. Attacks on Hash Functions & the Birthday Paradox

Q2
During a review, the team identifies this concern: “What Message Security Must Defend Against: Traffic analysis and disclosure attacks (a passive attacker simply reading or profiling traffic) are countered by message encryption .” Which topic should guide the response?

( )  A. HMAC — Keyed-Hash Message Authentication

( )  B. Hash Functions — Definition & Properties

( )  C. Attacks on Hash Functions & the Birthday Paradox

( )  D. Message Authentication & MACs

Q3
Which chapter area includes the following principle or practice? “Three Approaches to Message Authentication”

( )  A. Hash Functions — Definition & Properties

( )  B. Attacks on Hash Functions & the Birthday Paradox

( )  C. Message Authentication & MACs

( )  D. HMAC — Keyed-Hash Message Authentication

Q4
Which concept best matches this statement? “Conventional (Symmetric) Encryption: Authentication using symmetric encryption — if the ciphertext decrypts to something sensible with the shared key, it's assumed to be authentic.”

( )  A. Attacks on Hash Functions & the Birthday Paradox

( )  B. Message Authentication & MACs

( )  C. HMAC — Keyed-Hash Message Authentication

( )  D. Hash Functions — Definition & Properties

Q5
During a review, the team identifies this concern: “Public Key Encryption: Authentication using asymmetric (public-key) encryption.” Which topic should guide the response?

( )  A. Message Authentication & MACs

( )  B. HMAC — Keyed-Hash Message Authentication

( )  C. Hash Functions — Definition & Properties

( )  D. Attacks on Hash Functions & the Birthday Paradox

Q6
Which chapter area includes the following principle or practice? “Message Authentication Without Encryption: The message itself is not always encrypted — instead an authentication tag (a MAC) is generated and appended to it. Authentication and confidentiality can also be combined into one algorithm by encrypting the message plus its authentication tag.”

( )  A. HMAC — Keyed-Hash Message Authentication

( )  B. Hash Functions — Definition & Properties

( )  C. Attacks on Hash Functions & the Birthday Paradox

( )  D. Message Authentication & MACs

Q7
Which concept best matches this statement? “Message Authentication Code (MAC): A MAC is a small, fixed-size block of data generated from the message plus a secret key: MAC = C(K, M) . It is appended to the message when sent. Unlike encryption, a MAC algorithm need not be reversible — the receiver simply re-computes the MAC over the received message using the same key and checks that it matches.”

( )  A. Hash Functions — Definition & Properties

( )  B. Attacks on Hash Functions & the Birthday Paradox

( )  C. Message Authentication & MACs

( )  D. HMAC — Keyed-Hash Message Authentication

Q8
During a review, the team identifies this concern: “A MAC can add secrecy too — but keep the keys separate: A MAC provides authentication; encryption can be layered on for secrecy. Generally use separate keys for each. The MAC can be computed before or after encryption — computing it before encryption is generally regarded as the better order.” Which topic should guide the response?

( )  A. Attacks on Hash Functions & the Birthday Paradox

( )  B. Message Authentication & MACs

( )  C. HMAC — Keyed-Hash Message Authentication

( )  D. Hash Functions — Definition & Properties

Q9
Which chapter area includes the following principle or practice? “Why Use a MAC?”

( )  A. Message Authentication & MACs

( )  B. HMAC — Keyed-Hash Message Authentication

( )  C. Hash Functions — Definition & Properties

( )  D. Attacks on Hash Functions & the Birthday Paradox

Q10
Which concept best matches this statement? “HMAC builds a MAC out of a hash function instead of a block cipher. It's specified as Internet standard RFC 2104 .”

( )  A. Message Authentication & MACs

( )  B. Hash Functions — Definition & Properties

( )  C. Attacks on Hash Functions & the Birthday Paradox

( )  D. HMAC — Keyed-Hash Message Authentication

Q11
During a review, the team identifies this concern: “HMAC Design Objectives” Which topic should guide the response?

( )  A. Hash Functions — Definition & Properties

( )  B. Attacks on Hash Functions & the Birthday Paradox

( )  C. HMAC — Keyed-Hash Message Authentication

( )  D. Message Authentication & MACs

Q12
Which chapter area includes the following principle or practice? “The HMAC Formula: Where:”

( )  A. Attacks on Hash Functions & the Birthday Paradox

( )  B. HMAC — Keyed-Hash Message Authentication

( )  C. Message Authentication & MACs

( )  D. Hash Functions — Definition & Properties

Q13
Which concept best matches this statement? “Cheap overhead, any hash function works: The overhead of HMAC is just 3 extra hash computations beyond what hashing the message alone would need. Any hash function can be plugged in — e.g. MD5, SHA-1, RIPEMD-160, Whirlpool .”

( )  A. HMAC — Keyed-Hash Message Authentication

( )  B. Message Authentication & MACs

( )  C. Hash Functions — Definition & Properties

( )  D. Attacks on Hash Functions & the Birthday Paradox

Q14
During a review, the team identifies this concern: “HMAC Security: The proven security of HMAC is tied directly to the security of its underlying hash algorithm. Attacking HMAC requires either:” Which topic should guide the response?

( )  A. Message Authentication & MACs

( )  B. Hash Functions — Definition & Properties

( )  C. Attacks on Hash Functions & the Birthday Paradox

( )  D. HMAC — Keyed-Hash Message Authentication

Q15
Which chapter area includes the following principle or practice? “Reuse Hash Functions: Use existing hash functions without modification.”

( )  A. Hash Functions — Definition & Properties

( )  B. Attacks on Hash Functions & the Birthday Paradox

( )  C. HMAC — Keyed-Hash Message Authentication

( )  D. Message Authentication & MACs

Q16
Which concept best matches this statement? “Easy Replaceability: Allow the embedded hash function to be swapped out easily.”

( )  A. Attacks on Hash Functions & the Birthday Paradox

( )  B. HMAC — Keyed-Hash Message Authentication

( )  C. Message Authentication & MACs

( )  D. Hash Functions — Definition & Properties

Q17
During a review, the team identifies this concern: “Preserve Performance: No significant performance degradation vs. the raw hash function.” Which topic should guide the response?

( )  A. HMAC — Keyed-Hash Message Authentication

( )  B. Message Authentication & MACs

( )  C. Hash Functions — Definition & Properties

( )  D. Attacks on Hash Functions & the Birthday Paradox

Q18
Which chapter area includes the following principle or practice? “Simple Key Handling: Use and handle keys in a simple way.”

( )  A. Message Authentication & MACs

( )  B. Hash Functions — Definition & Properties

( )  C. Attacks on Hash Functions & the Birthday Paradox

( )  D. HMAC — Keyed-Hash Message Authentication

Q19
Which concept best matches this statement? “A one-way hash function is an alternative to a MAC: it accepts a variable-size message M as input and produces a fixed-size message digest H(M) . Unlike a MAC, a hash function does not take a secret key as input — to authenticate a message with a hash function, the digest is simply sent alongside the message (often itself protected some other way, e.g. signed or encrypted).”

( )  A. HMAC — Keyed-Hash Message Authentication

( )  B. Attacks on Hash Functions & the Birthday Paradox

( )  C. Hash Functions — Definition & Properties

( )  D. Message Authentication & MACs

Q20
During a review, the team identifies this concern: “Hash Functions Are Versatile: Message & file integrity checks” Which topic should guide the response?

( )  A. Attacks on Hash Functions & the Birthday Paradox

( )  B. Hash Functions — Definition & Properties

( )  C. Message Authentication & MACs

( )  D. HMAC — Keyed-Hash Message Authentication

Q21
Which chapter area includes the following principle or practice? “The Two Core Security Properties: Given a hash output x, it is unfeasible to compute a value v such that H(v) = x. You can't reverse a digest back into a message.”

( )  A. Hash Functions — Definition & Properties

( )  B. Message Authentication & MACs

( )  C. HMAC — Keyed-Hash Message Authentication

( )  D. Attacks on Hash Functions & the Birthday Paradox

Q22
Which concept best matches this statement? “The Four Desirable Properties of a Hash Function”

( )  A. Message Authentication & MACs

( )  B. HMAC — Keyed-Hash Message Authentication

( )  C. Attacks on Hash Functions & the Birthday Paradox

( )  D. Hash Functions — Definition & Properties

Q23
During a review, the team identifies this concern: “Efficient to Compute: It should be possible to efficiently compute the hash value z = H(m) for any message m.” Which topic should guide the response?

( )  A. HMAC — Keyed-Hash Message Authentication

( )  B. Attacks on Hash Functions & the Birthday Paradox

( )  C. Hash Functions — Definition & Properties

( )  D. Message Authentication & MACs

Q24
Which chapter area includes the following principle or practice? “One-Way (Preimage Resistance): Given a hash value z = H(m), it should be computationally infeasible to find m. A function with this property is called a one-way function .”

( )  A. Attacks on Hash Functions & the Birthday Paradox

( )  B. Hash Functions — Definition & Properties

( )  C. Message Authentication & MACs

( )  D. HMAC — Keyed-Hash Message Authentication

Q25
Which concept best matches this statement? “Weak Collision Resistance: Given a message m, it should be infeasible to find another message m′ such that H(m) = H(m′). This is a second-preimage attack.”

( )  A. Hash Functions — Definition & Properties

( )  B. Message Authentication & MACs

( )  C. HMAC — Keyed-Hash Message Authentication

( )  D. Attacks on Hash Functions & the Birthday Paradox

Q26
During a review, the team identifies this concern: “Strong Collision Resistance: It should be infeasible to find any two messages m and m′ (attacker's choice of both) such that H(m) = H(m′).” Which topic should guide the response?

( )  A. Message Authentication & MACs

( )  B. HMAC — Keyed-Hash Message Authentication

( )  C. Attacks on Hash Functions & the Birthday Paradox

( )  D. Hash Functions — Definition & Properties

Q27
Which chapter area includes the following principle or practice? “Naming note: Property 3 (fixed message, find a second one with the same hash) is weak collision resistance . Property 4 (find any two colliding messages at all) is strong collision resistance . Strong collision resistance is the harder property to guarantee — that's exactly what the birthday attack exploits (see Section 04).”

( )  A. HMAC — Keyed-Hash Message Authentication

( )  B. Attacks on Hash Functions & the Birthday Paradox

( )  C. Hash Functions — Definition & Properties

( )  D. Message Authentication & MACs

Q28
Which concept best matches this statement? “Hash functions face two broad categories of attack: brute-force attacks (which exploit the general structure — applicable to any hash function of a given digest size) and cryptanalytic attacks (which exploit a weakness in the specific algorithm's internal design, so they succeed faster than exhaustive search).”

( )  A. Hash Functions — Definition & Properties

( )  B. Attacks on Hash Functions & the Birthday Paradox

( )  C. Message Authentication & MACs

( )  D. HMAC — Keyed-Hash Message Authentication

Q29
During a review, the team identifies this concern: “Preimage Attack: Given a hash value, find any y such that H(y) equals that given hash value. Breaks one-wayness.” Which topic should guide the response?

( )  A. Attacks on Hash Functions & the Birthday Paradox

( )  B. Message Authentication & MACs

( )  C. HMAC — Keyed-Hash Message Authentication

( )  D. Hash Functions — Definition & Properties

Q30
Which chapter area includes the following principle or practice? “Second Preimage Attack: Given a specific message x, find a different message y with H(x) = H(y). Breaks weak collision resistance.”

( )  A. Message Authentication & MACs

( )  B. HMAC — Keyed-Hash Message Authentication

( )  C. Hash Functions — Definition & Properties

( )  D. Attacks on Hash Functions & the Birthday Paradox

Q31
Which concept best matches this statement? “Collision Attack: Find any two messages x and y (attacker picks both) such that H(x) = H(y). Breaks strong collision resistance.”

( )  A. HMAC — Keyed-Hash Message Authentication

( )  B. Hash Functions — Definition & Properties

( )  C. Attacks on Hash Functions & the Birthday Paradox

( )  D. Message Authentication & MACs

Q32
During a review, the team identifies this concern: “The Birthday Paradox — Why Collisions Are "Easy": Classic worked example from the slides: suppose a hash function H produces n -bit values.” Which topic should guide the response?

( )  A. Hash Functions — Definition & Properties

( )  B. Attacks on Hash Functions & the Birthday Paradox

( )  C. Message Authentication & MACs

( )  D. HMAC — Keyed-Hash Message Authentication

Q33
Which chapter area includes the following principle or practice? “Why this matters: √ (square-root) cost, not full brute force: Because of the birthday effect, finding a collision only costs on the order of 2^(n/2) attempts rather than 2^n — this is why digest sizes need to be roughly double the security level you actually want against collisions.”

( )  A. Attacks on Hash Functions & the Birthday Paradox

( )  B. Message Authentication & MACs

( )  C. HMAC — Keyed-Hash Message Authentication

( )  D. Hash Functions — Definition & Properties

Q34
Which concept best matches this statement? “Classic UNIX systems used a modified form of DES as if it were a hash function to store passwords: encrypt a NULL string using the password itself as the DES key (rather than encrypting the password). This scheme historically truncated passwords to 8 characters , and applied an artificial slowdown by running DES 25 times in a row. Modern UNIX systems can instead be configured to use the MD5 hash function.”

( )  A. Message Authentication & MACs

( )  B. HMAC — Keyed-Hash Message Authentication

( )  C. Hash Functions — Definition & Properties

( )  D. UNIX Password Hashing & Salting

Q35
During a review, the team identifies this concern: “The core problem: passwords aren't random: With 52 upper/lowercase letters, 10 digits, and 32 punctuation symbols, there are 94⁸ ≈ 6 quadrillion possible 8-character passwords — but humans overwhelmingly reuse dictionary words, names, and pet names, shrinking the practical space to roughly 1 million common passwords.” Which topic should guide the response?

( )  A. HMAC — Keyed-Hash Message Authentication

( )  B. Hash Functions — Definition & Properties

( )  C. UNIX Password Hashing & Salting

( )  D. Message Authentication & MACs

Q36
Which chapter area includes the following principle or practice? “crypt(3) — How the Classic Scheme Works”

( )  A. Hash Functions — Definition & Properties

( )  B. UNIX Password Hashing & Salting

( )  C. Message Authentication & MACs

( )  D. HMAC — Keyed-Hash Message Authentication

Q37
Which concept best matches this statement? “Choose a Salt: A random salt is chosen when the password is first set.”

( )  A. UNIX Password Hashing & Salting

( )  B. Message Authentication & MACs

( )  C. HMAC — Keyed-Hash Message Authentication

( )  D. Hash Functions — Definition & Properties

Q38
During a review, the team identifies this concern: “Salt Disrupts the DES E-box: The salt introduces disorder into DES in one of 16,777,216 (2²⁴) or 4,096 (2¹²) possible ways — i.e. using 24 or 12 bits of salt: if bit i of the salt is set, bits i and i+24 are swapped in the DES E-box output.” Which topic should guide the response?

( )  A. Message Authentication & MACs

( )  B. HMAC — Keyed-Hash Message Authentication

( )  C. Hash Functions — Definition & Properties

( )  D. UNIX Password Hashing & Salting

Q39
Which chapter area includes the following principle or practice? “Encrypt a Constant, Repeatedly: The DES key (derived from the password) is used to encrypt a 64-bit constant, iterated count times. crypt(pwd, salt) is basically DES on a NULL plaintext .”

( )  A. HMAC — Keyed-Hash Message Authentication

( )  B. Hash Functions — Definition & Properties

( )  C. UNIX Password Hashing & Salting

( )  D. Message Authentication & MACs

Q40
Which concept best matches this statement? “Output the Encoded String: Returns a null-terminated string, 20 or 13 bytes (plus null) in length: the salt "setting" followed by the encoded 64-bit encryption.”

( )  A. Hash Functions — Definition & Properties

( )  B. UNIX Password Hashing & Salting

( )  C. Message Authentication & MACs

( )  D. HMAC — Keyed-Hash Message Authentication

Q41
During a review, the team identifies this concern: “What salting actually buys you: Users with the same password end up with different entries in the password file (since each gets a different random salt), which defeats a single precomputed lookup table covering all users at once. But a dictionary attack targeted at one salt is still fully possible.” Which topic should guide the response?

( )  A. UNIX Password Hashing & Salting

( )  B. Message Authentication & MACs

( )  C. HMAC — Keyed-Hash Message Authentication

( )  D. Hash Functions — Definition & Properties

Q42
Which chapter area includes the following principle or practice? “Handling Longer Passwords: Later modifications to crypt(3) allowed longer passwords by splitting them into groups of 8 characters: the first key is generated from the first 8-character group, then keys for subsequent groups are XOR'd into the DES encryption of the current key, using itself as the key.”

( )  A. Message Authentication & MACs

( )  B. HMAC — Keyed-Hash Message Authentication

( )  C. Hash Functions — Definition & Properties

( )  D. UNIX Password Hashing & Salting

Q43
Which concept best matches this statement? “The three named algorithm families from the slides:”

( )  A. HMAC — Keyed-Hash Message Authentication

( )  B. Hash Functions — Definition & Properties

( )  C. Hash Algorithms — MD5, SHA-1 & the SHA-2 Family

( )  D. Message Authentication & MACs

Q44
During a review, the team identifies this concern: “MD5 Message Digest Algorithm: Developed by Ron Rivest at MIT . Takes a message of arbitrary length and compresses it into a 128-bit hash, processed using 32-bit words and 512-bit blocks . It's the "son of MD2 and MD4" — direct successor in the MD line.” Which topic should guide the response?

( )  A. Hash Functions — Definition & Properties

( )  B. Hash Algorithms — MD5, SHA-1 & the SHA-2 Family

( )  C. Message Authentication & MACs

( )  D. HMAC — Keyed-Hash Message Authentication

Q45
Which chapter area includes the following principle or practice? “Append Padding Bits: Pad so the bit length ≡ 448 mod 512 (i.e. 64 bits short of a multiple of 512). Padding is always added, even if the message is already the right length. Padding bits are a single 1 followed by as many 0 s as needed.”

( )  A. Hash Algorithms — MD5, SHA-1 & the SHA-2 Family

( )  B. Message Authentication & MACs

( )  C. HMAC — Keyed-Hash Message Authentication

( )  D. Hash Functions — Definition & Properties

Q46
Which concept best matches this statement? “Append Length: A 64-bit field is appended containing the length of the original message modulo 2⁶⁴, bringing the total to an exact multiple of 512 bits. The expanded message can be viewed as N 32-bit words, N = L × 16 for L 512-bit blocks.”

( )  A. Message Authentication & MACs

( )  B. HMAC — Keyed-Hash Message Authentication

( )  C. Hash Functions — Definition & Properties

( )  D. Hash Algorithms — MD5, SHA-1 & the SHA-2 Family

Q47
During a review, the team identifies this concern: “Process Block by Block: The hashing runs block-by-block; at the end of four rounds per block, the round output is added to the running values of the buffer A, B, C, D .” Which topic should guide the response?

( )  A. HMAC — Keyed-Hash Message Authentication

( )  B. Hash Functions — Definition & Properties

( )  C. Hash Algorithms — MD5, SHA-1 & the SHA-2 Family

( )  D. Message Authentication & MACs

Q48
Which chapter area includes the following principle or practice? “MD5 is broken — don't use it for security: Full details are in RFC 1321 . Hans Dobbertin showed MD5 is not collision resistant , so it's not advisable to rely on it. It remains in legacy use in protocols like IPSec, but for new work it should be avoided.”

( )  A. Hash Functions — Definition & Properties

( )  B. Hash Algorithms — MD5, SHA-1 & the SHA-2 Family

( )  C. Message Authentication & MACs

( )  D. HMAC — Keyed-Hash Message Authentication

Q49
Which concept best matches this statement? “MD4 — MD5's Precursor: MD4's design goals — carried over into MD5 — were: security, speed, simplicity/compactness, and favoring a little-endian architecture. MD5 improved on MD4 in six specific ways:”

( )  A. Hash Algorithms — MD5, SHA-1 & the SHA-2 Family

( )  B. Message Authentication & MACs

( )  C. HMAC — Keyed-Hash Message Authentication

( )  D. Hash Functions — Definition & Properties

Q50
During a review, the team identifies this concern: “Secure Hash Algorithm (SHA / SHA-1): Originally designed by NIST & NSA in 1993 , revised in 1995 as SHA-1 . It's the US standard for use with the DSA signature scheme (standard FIPS 180-1 1995 / Internet RFC 3174 — note: the algorithm is "SHA," the standard is "SHS"). Based on the design of MD4, with key differences; produces 160-bit hash values. 2005 cryptanalysis results raised real concerns about SHA-1's future use.” Which topic should guide the response?

( )  A. Message Authentication & MACs

( )  B. HMAC — Keyed-Hash Message Authentication

( )  C. Hash Functions — Definition & Properties

( )  D. Hash Algorithms — MD5, SHA-1 & the SHA-2 Family

Q51
Which chapter area includes the following principle or practice? “SHA-1 Logic — Steps: Overall structure mirrors MD5:”

( )  A. HMAC — Keyed-Hash Message Authentication

( )  B. Hash Functions — Definition & Properties

( )  C. Hash Algorithms — MD5, SHA-1 & the SHA-2 Family

( )  D. Message Authentication & MACs

### Short Answer — Explain and Connect

Q52
In 1–2 sentences, explain Message Authentication & MACs and include one important detail.

____

Q53
In 1–2 sentences, explain HMAC — Keyed-Hash Message Authentication and include one important detail.

____

Q54
In 1–2 sentences, explain Hash Functions — Definition & Properties and include one important detail.

____

Q55
In 1–2 sentences, explain Attacks on Hash Functions & the Birthday Paradox and include one important detail.

____

Q56
In 1–2 sentences, explain UNIX Password Hashing & Salting and include one important detail.

____

Q57
In 1–2 sentences, explain Hash Algorithms — MD5, SHA-1 & the SHA-2 Family and include one important detail.

____

## Questions with answers (57)

Answer numbers count from 0, matching the numbered options.

### 1

- q: Which concept best matches this statement? “Encryption protects a message against passive attacks (eavesdropping), while message authentication protects against active attacks — an attacker who modifies traffic, replays it, changes its order/timing, or forges its origin. Message authentication is concerned with three things:”
- options: 
  0. Message Authentication & MACs
  1. HMAC — Keyed-Hash Message Authentication
  2. Hash Functions — Definition & Properties
  3. Attacks on Hash Functions & the Birthday Paradox
- correct: 0
- why: Message Authentication & MACs is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Hash Functions Digital Fingerprints.
- CORRECT ANSWER: Message Authentication & MACs

### 2

- q: During a review, the team identifies this concern: “What Message Security Must Defend Against: Traffic analysis and disclosure attacks (a passive attacker simply reading or profiling traffic) are countered by message encryption .” Which topic should guide the response?
- options: 
  0. HMAC — Keyed-Hash Message Authentication
  1. Hash Functions — Definition & Properties
  2. Attacks on Hash Functions & the Birthday Paradox
  3. Message Authentication & MACs
- correct: 3
- why: Message Authentication & MACs is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Hash Functions Digital Fingerprints.
- CORRECT ANSWER: Message Authentication & MACs

### 3

- q: Which chapter area includes the following principle or practice? “Three Approaches to Message Authentication”
- options: 
  0. Hash Functions — Definition & Properties
  1. Attacks on Hash Functions & the Birthday Paradox
  2. Message Authentication & MACs
  3. HMAC — Keyed-Hash Message Authentication
- correct: 2
- why: Message Authentication & MACs is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Hash Functions Digital Fingerprints.
- CORRECT ANSWER: Message Authentication & MACs

### 4

- q: Which concept best matches this statement? “Conventional (Symmetric) Encryption: Authentication using symmetric encryption — if the ciphertext decrypts to something sensible with the shared key, it's assumed to be authentic.”
- options: 
  0. Attacks on Hash Functions & the Birthday Paradox
  1. Message Authentication & MACs
  2. HMAC — Keyed-Hash Message Authentication
  3. Hash Functions — Definition & Properties
- correct: 1
- why: Message Authentication & MACs is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Hash Functions Digital Fingerprints.
- CORRECT ANSWER: Message Authentication & MACs

### 5

- q: During a review, the team identifies this concern: “Public Key Encryption: Authentication using asymmetric (public-key) encryption.” Which topic should guide the response?
- options: 
  0. Message Authentication & MACs
  1. HMAC — Keyed-Hash Message Authentication
  2. Hash Functions — Definition & Properties
  3. Attacks on Hash Functions & the Birthday Paradox
- correct: 0
- why: Message Authentication & MACs is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Hash Functions Digital Fingerprints.
- CORRECT ANSWER: Message Authentication & MACs

### 6

- q: Which chapter area includes the following principle or practice? “Message Authentication Without Encryption: The message itself is not always encrypted — instead an authentication tag (a MAC) is generated and appended to it. Authentication and confidentiality can also be combined into one algorithm by encrypting the message plus its authentication tag.”
- options: 
  0. HMAC — Keyed-Hash Message Authentication
  1. Hash Functions — Definition & Properties
  2. Attacks on Hash Functions & the Birthday Paradox
  3. Message Authentication & MACs
- correct: 3
- why: Message Authentication & MACs is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Hash Functions Digital Fingerprints.
- CORRECT ANSWER: Message Authentication & MACs

### 7

- q: Which concept best matches this statement? “Message Authentication Code (MAC): A MAC is a small, fixed-size block of data generated from the message plus a secret key: MAC = C(K, M) . It is appended to the message when sent. Unlike encryption, a MAC algorithm need not be reversible — the receiver simply re-computes the MAC over the received message using the same key and checks that it matches.”
- options: 
  0. Hash Functions — Definition & Properties
  1. Attacks on Hash Functions & the Birthday Paradox
  2. Message Authentication & MACs
  3. HMAC — Keyed-Hash Message Authentication
- correct: 2
- why: Message Authentication & MACs is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Hash Functions Digital Fingerprints.
- CORRECT ANSWER: Message Authentication & MACs

### 8

- q: During a review, the team identifies this concern: “A MAC can add secrecy too — but keep the keys separate: A MAC provides authentication; encryption can be layered on for secrecy. Generally use separate keys for each. The MAC can be computed before or after encryption — computing it before encryption is generally regarded as the better order.” Which topic should guide the response?
- options: 
  0. Attacks on Hash Functions & the Birthday Paradox
  1. Message Authentication & MACs
  2. HMAC — Keyed-Hash Message Authentication
  3. Hash Functions — Definition & Properties
- correct: 1
- why: Message Authentication & MACs is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Hash Functions Digital Fingerprints.
- CORRECT ANSWER: Message Authentication & MACs

### 9

- q: Which chapter area includes the following principle or practice? “Why Use a MAC?”
- options: 
  0. Message Authentication & MACs
  1. HMAC — Keyed-Hash Message Authentication
  2. Hash Functions — Definition & Properties
  3. Attacks on Hash Functions & the Birthday Paradox
- correct: 0
- why: Message Authentication & MACs is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Hash Functions Digital Fingerprints.
- CORRECT ANSWER: Message Authentication & MACs

### 10

- q: Which concept best matches this statement? “HMAC builds a MAC out of a hash function instead of a block cipher. It's specified as Internet standard RFC 2104 .”
- options: 
  0. Message Authentication & MACs
  1. Hash Functions — Definition & Properties
  2. Attacks on Hash Functions & the Birthday Paradox
  3. HMAC — Keyed-Hash Message Authentication
- correct: 3
- why: HMAC — Keyed-Hash Message Authentication is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Hash Functions Digital Fingerprints.
- CORRECT ANSWER: HMAC — Keyed-Hash Message Authentication

### 11

- q: During a review, the team identifies this concern: “HMAC Design Objectives” Which topic should guide the response?
- options: 
  0. Hash Functions — Definition & Properties
  1. Attacks on Hash Functions & the Birthday Paradox
  2. HMAC — Keyed-Hash Message Authentication
  3. Message Authentication & MACs
- correct: 2
- why: HMAC — Keyed-Hash Message Authentication is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Hash Functions Digital Fingerprints.
- CORRECT ANSWER: HMAC — Keyed-Hash Message Authentication

### 12

- q: Which chapter area includes the following principle or practice? “The HMAC Formula: Where:”
- options: 
  0. Attacks on Hash Functions & the Birthday Paradox
  1. HMAC — Keyed-Hash Message Authentication
  2. Message Authentication & MACs
  3. Hash Functions — Definition & Properties
- correct: 1
- why: HMAC — Keyed-Hash Message Authentication is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Hash Functions Digital Fingerprints.
- CORRECT ANSWER: HMAC — Keyed-Hash Message Authentication

### 13

- q: Which concept best matches this statement? “Cheap overhead, any hash function works: The overhead of HMAC is just 3 extra hash computations beyond what hashing the message alone would need. Any hash function can be plugged in — e.g. MD5, SHA-1, RIPEMD-160, Whirlpool .”
- options: 
  0. HMAC — Keyed-Hash Message Authentication
  1. Message Authentication & MACs
  2. Hash Functions — Definition & Properties
  3. Attacks on Hash Functions & the Birthday Paradox
- correct: 0
- why: HMAC — Keyed-Hash Message Authentication is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Hash Functions Digital Fingerprints.
- CORRECT ANSWER: HMAC — Keyed-Hash Message Authentication

### 14

- q: During a review, the team identifies this concern: “HMAC Security: The proven security of HMAC is tied directly to the security of its underlying hash algorithm. Attacking HMAC requires either:” Which topic should guide the response?
- options: 
  0. Message Authentication & MACs
  1. Hash Functions — Definition & Properties
  2. Attacks on Hash Functions & the Birthday Paradox
  3. HMAC — Keyed-Hash Message Authentication
- correct: 3
- why: HMAC — Keyed-Hash Message Authentication is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Hash Functions Digital Fingerprints.
- CORRECT ANSWER: HMAC — Keyed-Hash Message Authentication

### 15

- q: Which chapter area includes the following principle or practice? “Reuse Hash Functions: Use existing hash functions without modification.”
- options: 
  0. Hash Functions — Definition & Properties
  1. Attacks on Hash Functions & the Birthday Paradox
  2. HMAC — Keyed-Hash Message Authentication
  3. Message Authentication & MACs
- correct: 2
- why: HMAC — Keyed-Hash Message Authentication is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Hash Functions Digital Fingerprints.
- CORRECT ANSWER: HMAC — Keyed-Hash Message Authentication

### 16

- q: Which concept best matches this statement? “Easy Replaceability: Allow the embedded hash function to be swapped out easily.”
- options: 
  0. Attacks on Hash Functions & the Birthday Paradox
  1. HMAC — Keyed-Hash Message Authentication
  2. Message Authentication & MACs
  3. Hash Functions — Definition & Properties
- correct: 1
- why: HMAC — Keyed-Hash Message Authentication is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Hash Functions Digital Fingerprints.
- CORRECT ANSWER: HMAC — Keyed-Hash Message Authentication

### 17

- q: During a review, the team identifies this concern: “Preserve Performance: No significant performance degradation vs. the raw hash function.” Which topic should guide the response?
- options: 
  0. HMAC — Keyed-Hash Message Authentication
  1. Message Authentication & MACs
  2. Hash Functions — Definition & Properties
  3. Attacks on Hash Functions & the Birthday Paradox
- correct: 0
- why: HMAC — Keyed-Hash Message Authentication is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Hash Functions Digital Fingerprints.
- CORRECT ANSWER: HMAC — Keyed-Hash Message Authentication

### 18

- q: Which chapter area includes the following principle or practice? “Simple Key Handling: Use and handle keys in a simple way.”
- options: 
  0. Message Authentication & MACs
  1. Hash Functions — Definition & Properties
  2. Attacks on Hash Functions & the Birthday Paradox
  3. HMAC — Keyed-Hash Message Authentication
- correct: 3
- why: HMAC — Keyed-Hash Message Authentication is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Hash Functions Digital Fingerprints.
- CORRECT ANSWER: HMAC — Keyed-Hash Message Authentication

### 19

- q: Which concept best matches this statement? “A one-way hash function is an alternative to a MAC: it accepts a variable-size message M as input and produces a fixed-size message digest H(M) . Unlike a MAC, a hash function does not take a secret key as input — to authenticate a message with a hash function, the digest is simply sent alongside the message (often itself protected some other way, e.g. signed or encrypted).”
- options: 
  0. HMAC — Keyed-Hash Message Authentication
  1. Attacks on Hash Functions & the Birthday Paradox
  2. Hash Functions — Definition & Properties
  3. Message Authentication & MACs
- correct: 2
- why: Hash Functions — Definition & Properties is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Hash Functions Digital Fingerprints.
- CORRECT ANSWER: Hash Functions — Definition & Properties

### 20

- q: During a review, the team identifies this concern: “Hash Functions Are Versatile: Message & file integrity checks” Which topic should guide the response?
- options: 
  0. Attacks on Hash Functions & the Birthday Paradox
  1. Hash Functions — Definition & Properties
  2. Message Authentication & MACs
  3. HMAC — Keyed-Hash Message Authentication
- correct: 1
- why: Hash Functions — Definition & Properties is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Hash Functions Digital Fingerprints.
- CORRECT ANSWER: Hash Functions — Definition & Properties

### 21

- q: Which chapter area includes the following principle or practice? “The Two Core Security Properties: Given a hash output x, it is unfeasible to compute a value v such that H(v) = x. You can't reverse a digest back into a message.”
- options: 
  0. Hash Functions — Definition & Properties
  1. Message Authentication & MACs
  2. HMAC — Keyed-Hash Message Authentication
  3. Attacks on Hash Functions & the Birthday Paradox
- correct: 0
- why: Hash Functions — Definition & Properties is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Hash Functions Digital Fingerprints.
- CORRECT ANSWER: Hash Functions — Definition & Properties

### 22

- q: Which concept best matches this statement? “The Four Desirable Properties of a Hash Function”
- options: 
  0. Message Authentication & MACs
  1. HMAC — Keyed-Hash Message Authentication
  2. Attacks on Hash Functions & the Birthday Paradox
  3. Hash Functions — Definition & Properties
- correct: 3
- why: Hash Functions — Definition & Properties is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Hash Functions Digital Fingerprints.
- CORRECT ANSWER: Hash Functions — Definition & Properties

### 23

- q: During a review, the team identifies this concern: “Efficient to Compute: It should be possible to efficiently compute the hash value z = H(m) for any message m.” Which topic should guide the response?
- options: 
  0. HMAC — Keyed-Hash Message Authentication
  1. Attacks on Hash Functions & the Birthday Paradox
  2. Hash Functions — Definition & Properties
  3. Message Authentication & MACs
- correct: 2
- why: Hash Functions — Definition & Properties is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Hash Functions Digital Fingerprints.
- CORRECT ANSWER: Hash Functions — Definition & Properties

### 24

- q: Which chapter area includes the following principle or practice? “One-Way (Preimage Resistance): Given a hash value z = H(m), it should be computationally infeasible to find m. A function with this property is called a one-way function .”
- options: 
  0. Attacks on Hash Functions & the Birthday Paradox
  1. Hash Functions — Definition & Properties
  2. Message Authentication & MACs
  3. HMAC — Keyed-Hash Message Authentication
- correct: 1
- why: Hash Functions — Definition & Properties is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Hash Functions Digital Fingerprints.
- CORRECT ANSWER: Hash Functions — Definition & Properties

### 25

- q: Which concept best matches this statement? “Weak Collision Resistance: Given a message m, it should be infeasible to find another message m′ such that H(m) = H(m′). This is a second-preimage attack.”
- options: 
  0. Hash Functions — Definition & Properties
  1. Message Authentication & MACs
  2. HMAC — Keyed-Hash Message Authentication
  3. Attacks on Hash Functions & the Birthday Paradox
- correct: 0
- why: Hash Functions — Definition & Properties is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Hash Functions Digital Fingerprints.
- CORRECT ANSWER: Hash Functions — Definition & Properties

### 26

- q: During a review, the team identifies this concern: “Strong Collision Resistance: It should be infeasible to find any two messages m and m′ (attacker's choice of both) such that H(m) = H(m′).” Which topic should guide the response?
- options: 
  0. Message Authentication & MACs
  1. HMAC — Keyed-Hash Message Authentication
  2. Attacks on Hash Functions & the Birthday Paradox
  3. Hash Functions — Definition & Properties
- correct: 3
- why: Hash Functions — Definition & Properties is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Hash Functions Digital Fingerprints.
- CORRECT ANSWER: Hash Functions — Definition & Properties

### 27

- q: Which chapter area includes the following principle or practice? “Naming note: Property 3 (fixed message, find a second one with the same hash) is weak collision resistance . Property 4 (find any two colliding messages at all) is strong collision resistance . Strong collision resistance is the harder property to guarantee — that's exactly what the birthday attack exploits (see Section 04).”
- options: 
  0. HMAC — Keyed-Hash Message Authentication
  1. Attacks on Hash Functions & the Birthday Paradox
  2. Hash Functions — Definition & Properties
  3. Message Authentication & MACs
- correct: 2
- why: Hash Functions — Definition & Properties is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Hash Functions Digital Fingerprints.
- CORRECT ANSWER: Hash Functions — Definition & Properties

### 28

- q: Which concept best matches this statement? “Hash functions face two broad categories of attack: brute-force attacks (which exploit the general structure — applicable to any hash function of a given digest size) and cryptanalytic attacks (which exploit a weakness in the specific algorithm's internal design, so they succeed faster than exhaustive search).”
- options: 
  0. Hash Functions — Definition & Properties
  1. Attacks on Hash Functions & the Birthday Paradox
  2. Message Authentication & MACs
  3. HMAC — Keyed-Hash Message Authentication
- correct: 1
- why: Attacks on Hash Functions & the Birthday Paradox is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Hash Functions Digital Fingerprints.
- CORRECT ANSWER: Attacks on Hash Functions & the Birthday Paradox

### 29

- q: During a review, the team identifies this concern: “Preimage Attack: Given a hash value, find any y such that H(y) equals that given hash value. Breaks one-wayness.” Which topic should guide the response?
- options: 
  0. Attacks on Hash Functions & the Birthday Paradox
  1. Message Authentication & MACs
  2. HMAC — Keyed-Hash Message Authentication
  3. Hash Functions — Definition & Properties
- correct: 0
- why: Attacks on Hash Functions & the Birthday Paradox is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Hash Functions Digital Fingerprints.
- CORRECT ANSWER: Attacks on Hash Functions & the Birthday Paradox

### 30

- q: Which chapter area includes the following principle or practice? “Second Preimage Attack: Given a specific message x, find a different message y with H(x) = H(y). Breaks weak collision resistance.”
- options: 
  0. Message Authentication & MACs
  1. HMAC — Keyed-Hash Message Authentication
  2. Hash Functions — Definition & Properties
  3. Attacks on Hash Functions & the Birthday Paradox
- correct: 3
- why: Attacks on Hash Functions & the Birthday Paradox is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Hash Functions Digital Fingerprints.
- CORRECT ANSWER: Attacks on Hash Functions & the Birthday Paradox

### 31

- q: Which concept best matches this statement? “Collision Attack: Find any two messages x and y (attacker picks both) such that H(x) = H(y). Breaks strong collision resistance.”
- options: 
  0. HMAC — Keyed-Hash Message Authentication
  1. Hash Functions — Definition & Properties
  2. Attacks on Hash Functions & the Birthday Paradox
  3. Message Authentication & MACs
- correct: 2
- why: Attacks on Hash Functions & the Birthday Paradox is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Hash Functions Digital Fingerprints.
- CORRECT ANSWER: Attacks on Hash Functions & the Birthday Paradox

### 32

- q: During a review, the team identifies this concern: “The Birthday Paradox — Why Collisions Are "Easy": Classic worked example from the slides: suppose a hash function H produces n -bit values.” Which topic should guide the response?
- options: 
  0. Hash Functions — Definition & Properties
  1. Attacks on Hash Functions & the Birthday Paradox
  2. Message Authentication & MACs
  3. HMAC — Keyed-Hash Message Authentication
- correct: 1
- why: Attacks on Hash Functions & the Birthday Paradox is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Hash Functions Digital Fingerprints.
- CORRECT ANSWER: Attacks on Hash Functions & the Birthday Paradox

### 33

- q: Which chapter area includes the following principle or practice? “Why this matters: √ (square-root) cost, not full brute force: Because of the birthday effect, finding a collision only costs on the order of 2^(n/2) attempts rather than 2^n — this is why digest sizes need to be roughly double the security level you actually want against collisions.”
- options: 
  0. Attacks on Hash Functions & the Birthday Paradox
  1. Message Authentication & MACs
  2. HMAC — Keyed-Hash Message Authentication
  3. Hash Functions — Definition & Properties
- correct: 0
- why: Attacks on Hash Functions & the Birthday Paradox is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Hash Functions Digital Fingerprints.
- CORRECT ANSWER: Attacks on Hash Functions & the Birthday Paradox

### 34

- q: Which concept best matches this statement? “Classic UNIX systems used a modified form of DES as if it were a hash function to store passwords: encrypt a NULL string using the password itself as the DES key (rather than encrypting the password). This scheme historically truncated passwords to 8 characters , and applied an artificial slowdown by running DES 25 times in a row. Modern UNIX systems can instead be configured to use the MD5 hash function.”
- options: 
  0. Message Authentication & MACs
  1. HMAC — Keyed-Hash Message Authentication
  2. Hash Functions — Definition & Properties
  3. UNIX Password Hashing & Salting
- correct: 3
- why: UNIX Password Hashing & Salting is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Hash Functions Digital Fingerprints.
- CORRECT ANSWER: UNIX Password Hashing & Salting

### 35

- q: During a review, the team identifies this concern: “The core problem: passwords aren't random: With 52 upper/lowercase letters, 10 digits, and 32 punctuation symbols, there are 94⁸ ≈ 6 quadrillion possible 8-character passwords — but humans overwhelmingly reuse dictionary words, names, and pet names, shrinking the practical space to roughly 1 million common passwords.” Which topic should guide the response?
- options: 
  0. HMAC — Keyed-Hash Message Authentication
  1. Hash Functions — Definition & Properties
  2. UNIX Password Hashing & Salting
  3. Message Authentication & MACs
- correct: 2
- why: UNIX Password Hashing & Salting is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Hash Functions Digital Fingerprints.
- CORRECT ANSWER: UNIX Password Hashing & Salting

### 36

- q: Which chapter area includes the following principle or practice? “crypt(3) — How the Classic Scheme Works”
- options: 
  0. Hash Functions — Definition & Properties
  1. UNIX Password Hashing & Salting
  2. Message Authentication & MACs
  3. HMAC — Keyed-Hash Message Authentication
- correct: 1
- why: UNIX Password Hashing & Salting is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Hash Functions Digital Fingerprints.
- CORRECT ANSWER: UNIX Password Hashing & Salting

### 37

- q: Which concept best matches this statement? “Choose a Salt: A random salt is chosen when the password is first set.”
- options: 
  0. UNIX Password Hashing & Salting
  1. Message Authentication & MACs
  2. HMAC — Keyed-Hash Message Authentication
  3. Hash Functions — Definition & Properties
- correct: 0
- why: UNIX Password Hashing & Salting is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Hash Functions Digital Fingerprints.
- CORRECT ANSWER: UNIX Password Hashing & Salting

### 38

- q: During a review, the team identifies this concern: “Salt Disrupts the DES E-box: The salt introduces disorder into DES in one of 16,777,216 (2²⁴) or 4,096 (2¹²) possible ways — i.e. using 24 or 12 bits of salt: if bit i of the salt is set, bits i and i+24 are swapped in the DES E-box output.” Which topic should guide the response?
- options: 
  0. Message Authentication & MACs
  1. HMAC — Keyed-Hash Message Authentication
  2. Hash Functions — Definition & Properties
  3. UNIX Password Hashing & Salting
- correct: 3
- why: UNIX Password Hashing & Salting is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Hash Functions Digital Fingerprints.
- CORRECT ANSWER: UNIX Password Hashing & Salting

### 39

- q: Which chapter area includes the following principle or practice? “Encrypt a Constant, Repeatedly: The DES key (derived from the password) is used to encrypt a 64-bit constant, iterated count times. crypt(pwd, salt) is basically DES on a NULL plaintext .”
- options: 
  0. HMAC — Keyed-Hash Message Authentication
  1. Hash Functions — Definition & Properties
  2. UNIX Password Hashing & Salting
  3. Message Authentication & MACs
- correct: 2
- why: UNIX Password Hashing & Salting is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Hash Functions Digital Fingerprints.
- CORRECT ANSWER: UNIX Password Hashing & Salting

### 40

- q: Which concept best matches this statement? “Output the Encoded String: Returns a null-terminated string, 20 or 13 bytes (plus null) in length: the salt "setting" followed by the encoded 64-bit encryption.”
- options: 
  0. Hash Functions — Definition & Properties
  1. UNIX Password Hashing & Salting
  2. Message Authentication & MACs
  3. HMAC — Keyed-Hash Message Authentication
- correct: 1
- why: UNIX Password Hashing & Salting is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Hash Functions Digital Fingerprints.
- CORRECT ANSWER: UNIX Password Hashing & Salting

### 41

- q: During a review, the team identifies this concern: “What salting actually buys you: Users with the same password end up with different entries in the password file (since each gets a different random salt), which defeats a single precomputed lookup table covering all users at once. But a dictionary attack targeted at one salt is still fully possible.” Which topic should guide the response?
- options: 
  0. UNIX Password Hashing & Salting
  1. Message Authentication & MACs
  2. HMAC — Keyed-Hash Message Authentication
  3. Hash Functions — Definition & Properties
- correct: 0
- why: UNIX Password Hashing & Salting is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Hash Functions Digital Fingerprints.
- CORRECT ANSWER: UNIX Password Hashing & Salting

### 42

- q: Which chapter area includes the following principle or practice? “Handling Longer Passwords: Later modifications to crypt(3) allowed longer passwords by splitting them into groups of 8 characters: the first key is generated from the first 8-character group, then keys for subsequent groups are XOR'd into the DES encryption of the current key, using itself as the key.”
- options: 
  0. Message Authentication & MACs
  1. HMAC — Keyed-Hash Message Authentication
  2. Hash Functions — Definition & Properties
  3. UNIX Password Hashing & Salting
- correct: 3
- why: UNIX Password Hashing & Salting is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Hash Functions Digital Fingerprints.
- CORRECT ANSWER: UNIX Password Hashing & Salting

### 43

- q: Which concept best matches this statement? “The three named algorithm families from the slides:”
- options: 
  0. HMAC — Keyed-Hash Message Authentication
  1. Hash Functions — Definition & Properties
  2. Hash Algorithms — MD5, SHA-1 & the SHA-2 Family
  3. Message Authentication & MACs
- correct: 2
- why: Hash Algorithms — MD5, SHA-1 & the SHA-2 Family is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Hash Functions Digital Fingerprints.
- CORRECT ANSWER: Hash Algorithms — MD5, SHA-1 & the SHA-2 Family

### 44

- q: During a review, the team identifies this concern: “MD5 Message Digest Algorithm: Developed by Ron Rivest at MIT . Takes a message of arbitrary length and compresses it into a 128-bit hash, processed using 32-bit words and 512-bit blocks . It's the "son of MD2 and MD4" — direct successor in the MD line.” Which topic should guide the response?
- options: 
  0. Hash Functions — Definition & Properties
  1. Hash Algorithms — MD5, SHA-1 & the SHA-2 Family
  2. Message Authentication & MACs
  3. HMAC — Keyed-Hash Message Authentication
- correct: 1
- why: Hash Algorithms — MD5, SHA-1 & the SHA-2 Family is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Hash Functions Digital Fingerprints.
- CORRECT ANSWER: Hash Algorithms — MD5, SHA-1 & the SHA-2 Family

### 45

- q: Which chapter area includes the following principle or practice? “Append Padding Bits: Pad so the bit length ≡ 448 mod 512 (i.e. 64 bits short of a multiple of 512). Padding is always added, even if the message is already the right length. Padding bits are a single 1 followed by as many 0 s as needed.”
- options: 
  0. Hash Algorithms — MD5, SHA-1 & the SHA-2 Family
  1. Message Authentication & MACs
  2. HMAC — Keyed-Hash Message Authentication
  3. Hash Functions — Definition & Properties
- correct: 0
- why: Hash Algorithms — MD5, SHA-1 & the SHA-2 Family is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Hash Functions Digital Fingerprints.
- CORRECT ANSWER: Hash Algorithms — MD5, SHA-1 & the SHA-2 Family

### 46

- q: Which concept best matches this statement? “Append Length: A 64-bit field is appended containing the length of the original message modulo 2⁶⁴, bringing the total to an exact multiple of 512 bits. The expanded message can be viewed as N 32-bit words, N = L × 16 for L 512-bit blocks.”
- options: 
  0. Message Authentication & MACs
  1. HMAC — Keyed-Hash Message Authentication
  2. Hash Functions — Definition & Properties
  3. Hash Algorithms — MD5, SHA-1 & the SHA-2 Family
- correct: 3
- why: Hash Algorithms — MD5, SHA-1 & the SHA-2 Family is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Hash Functions Digital Fingerprints.
- CORRECT ANSWER: Hash Algorithms — MD5, SHA-1 & the SHA-2 Family

### 47

- q: During a review, the team identifies this concern: “Process Block by Block: The hashing runs block-by-block; at the end of four rounds per block, the round output is added to the running values of the buffer A, B, C, D .” Which topic should guide the response?
- options: 
  0. HMAC — Keyed-Hash Message Authentication
  1. Hash Functions — Definition & Properties
  2. Hash Algorithms — MD5, SHA-1 & the SHA-2 Family
  3. Message Authentication & MACs
- correct: 2
- why: Hash Algorithms — MD5, SHA-1 & the SHA-2 Family is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Hash Functions Digital Fingerprints.
- CORRECT ANSWER: Hash Algorithms — MD5, SHA-1 & the SHA-2 Family

### 48

- q: Which chapter area includes the following principle or practice? “MD5 is broken — don't use it for security: Full details are in RFC 1321 . Hans Dobbertin showed MD5 is not collision resistant , so it's not advisable to rely on it. It remains in legacy use in protocols like IPSec, but for new work it should be avoided.”
- options: 
  0. Hash Functions — Definition & Properties
  1. Hash Algorithms — MD5, SHA-1 & the SHA-2 Family
  2. Message Authentication & MACs
  3. HMAC — Keyed-Hash Message Authentication
- correct: 1
- why: Hash Algorithms — MD5, SHA-1 & the SHA-2 Family is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Hash Functions Digital Fingerprints.
- CORRECT ANSWER: Hash Algorithms — MD5, SHA-1 & the SHA-2 Family

### 49

- q: Which concept best matches this statement? “MD4 — MD5's Precursor: MD4's design goals — carried over into MD5 — were: security, speed, simplicity/compactness, and favoring a little-endian architecture. MD5 improved on MD4 in six specific ways:”
- options: 
  0. Hash Algorithms — MD5, SHA-1 & the SHA-2 Family
  1. Message Authentication & MACs
  2. HMAC — Keyed-Hash Message Authentication
  3. Hash Functions — Definition & Properties
- correct: 0
- why: Hash Algorithms — MD5, SHA-1 & the SHA-2 Family is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Hash Functions Digital Fingerprints.
- CORRECT ANSWER: Hash Algorithms — MD5, SHA-1 & the SHA-2 Family

### 50

- q: During a review, the team identifies this concern: “Secure Hash Algorithm (SHA / SHA-1): Originally designed by NIST & NSA in 1993 , revised in 1995 as SHA-1 . It's the US standard for use with the DSA signature scheme (standard FIPS 180-1 1995 / Internet RFC 3174 — note: the algorithm is "SHA," the standard is "SHS"). Based on the design of MD4, with key differences; produces 160-bit hash values. 2005 cryptanalysis results raised real concerns about SHA-1's future use.” Which topic should guide the response?
- options: 
  0. Message Authentication & MACs
  1. HMAC — Keyed-Hash Message Authentication
  2. Hash Functions — Definition & Properties
  3. Hash Algorithms — MD5, SHA-1 & the SHA-2 Family
- correct: 3
- why: Hash Algorithms — MD5, SHA-1 & the SHA-2 Family is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Hash Functions Digital Fingerprints.
- CORRECT ANSWER: Hash Algorithms — MD5, SHA-1 & the SHA-2 Family

### 51

- q: Which chapter area includes the following principle or practice? “SHA-1 Logic — Steps: Overall structure mirrors MD5:”
- options: 
  0. HMAC — Keyed-Hash Message Authentication
  1. Hash Functions — Definition & Properties
  2. Hash Algorithms — MD5, SHA-1 & the SHA-2 Family
  3. Message Authentication & MACs
- correct: 2
- why: Hash Algorithms — MD5, SHA-1 & the SHA-2 Family is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Hash Functions Digital Fingerprints.
- CORRECT ANSWER: Hash Algorithms — MD5, SHA-1 & the SHA-2 Family

### 52

- q: In 1–2 sentences, explain Message Authentication & MACs and include one important detail.
- keywords: message authentication & macs | encryption | protects | message
- answer: Encryption protects a message against passive attacks (eavesdropping), while message authentication protects against active attacks — an attacker who modifies traffic, replays it, changes its order/timing, or forges its origin. Message authentication is concerned with three things:

### 53

- q: In 1–2 sentences, explain HMAC — Keyed-Hash Message Authentication and include one important detail.
- keywords: hmac — keyed-hash message authentication | builds | function | instead
- answer: HMAC builds a MAC out of a hash function instead of a block cipher. It's specified as Internet standard RFC 2104 .

### 54

- q: In 1–2 sentences, explain Hash Functions — Definition & Properties and include one important detail.
- keywords: hash functions — definition & properties | function | alternative | accepts
- answer: A one-way hash function is an alternative to a MAC: it accepts a variable-size message M as input and produces a fixed-size message digest H(M) . Unlike a MAC, a hash function does not take a secret key as input — to authenticate a message with a hash function, the digest is simply sent alongside the message (often itself protected some other way, e.g. signed or encrypted).

### 55

- q: In 1–2 sentences, explain Attacks on Hash Functions & the Birthday Paradox and include one important detail.
- keywords: attacks on hash functions & the birthday paradox | functions | broad | categories
- answer: Hash functions face two broad categories of attack: brute-force attacks (which exploit the general structure — applicable to any hash function of a given digest size) and cryptanalytic attacks (which exploit a weakness in the specific algorithm's internal design, so they succeed faster than exhaustive search).

### 56

- q: In 1–2 sentences, explain UNIX Password Hashing & Salting and include one important detail.
- keywords: unix password hashing & salting | classic | systems | modified
- answer: Classic UNIX systems used a modified form of DES as if it were a hash function to store passwords: encrypt a NULL string using the password itself as the DES key (rather than encrypting the password). This scheme historically truncated passwords to 8 characters , and applied an artificial slowdown by running DES 25 times in a row. Modern UNIX systems can instead be configured to use the MD5 hash function.

### 57

- q: In 1–2 sentences, explain Hash Algorithms — MD5, SHA-1 & the SHA-2 Family and include one important detail.
- keywords: hash algorithms — md5, sha-1 & the sha-2 family | three | named | algorithm
- answer: The three named algorithm families from the slides:
