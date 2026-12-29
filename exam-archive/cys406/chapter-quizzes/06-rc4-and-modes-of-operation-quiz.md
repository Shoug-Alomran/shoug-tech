# CYS406 · Chapter 6 Quiz — RC4 & Modes of Operation

Course: CYS406  
Source: docs/academics/cybersecurity/cys406/exams/06-rc4-and-modes-of-operation-quiz/rc4-and-modes-of-operation-quiz.html

## Paper

SELF-GRADED · COMPREHENSIVE PRACTICE

### RC4 & Modes of Operation

 Apply the chapter’s definitions, distinctions, techniques, and quality implications. Submit for instant grading; every item includes an explanation or model answer.

 65 questions50 MCQ + 15 short answer80 points95 minutes

### Multiple Choice — Concept Application

Q1
Which concept best matches this statement? “Cryptography leans on random numbers everywhere: authentication protocols (to stop replay attacks), temporary session keys, public-key generation, and stream-cipher keys. For all of these uses, the numbers must be:”

( )  A. Random Numbers & PRNGs

( )  B. Stream Cipher Structure & Properties

( )  C. RC4 — Overview

( )  D. RC4 Key Schedule Algorithm (KSA)

Q2
During a review, the team identifies this concern: “Statistically random: Uniform distribution across the possible values, with no dependency between successive values.” Which topic should guide the response?

( )  A. Stream Cipher Structure & Properties

( )  B. RC4 — Overview

( )  C. RC4 Key Schedule Algorithm (KSA)

( )  D. Random Numbers & PRNGs

Q3
Which chapter area includes the following principle or practice? “Unpredictable: You cannot predict future values even if you know all previous values in the sequence.”

( )  A. RC4 — Overview

( )  B. RC4 Key Schedule Algorithm (KSA)

( )  C. Random Numbers & PRNGs

( )  D. Stream Cipher Structure & Properties

Q4
Which concept best matches this statement? “True random vs pseudorandom: True random numbers come from unpredictable physical processes (thermal noise, radioactive decay). Pseudorandom numbers come from an algorithm + a seed — reproducible if you know the seed, which is exactly why the seed/key must stay secret.”

( )  A. RC4 Key Schedule Algorithm (KSA)

( )  B. Random Numbers & PRNGs

( )  C. Stream Cipher Structure & Properties

( )  D. RC4 — Overview

Q5
During a review, the team identifies this concern: “Core concepts, distinctions, and defensive implications of Stream Cipher Structure & Properties.” Which topic should guide the response?

( )  A. Stream Cipher Structure & Properties

( )  B. Random Numbers & PRNGs

( )  C. RC4 — Overview

( )  D. RC4 Key Schedule Algorithm (KSA)

Q6
Which chapter area includes the following principle or practice? “Why key reuse breaks everything: If C1 = P1 ⊕ K and C2 = P2 ⊕ K, then C1 ⊕ C2 = P1 ⊕ P2 — the keystream cancels out entirely, leaking a relationship between the two plaintexts that statistical/language analysis can crack.”

( )  A. Random Numbers & PRNGs

( )  B. RC4 — Overview

( )  C. RC4 Key Schedule Algorithm (KSA)

( )  D. Stream Cipher Structure & Properties

Q7
Which concept best matches this statement? “Security: Properly designed, can be as secure as a block cipher of the same key length.”

( )  A. RC4 — Overview

( )  B. RC4 Key Schedule Algorithm (KSA)

( )  C. Stream Cipher Structure & Properties

( )  D. Random Numbers & PRNGs

Q8
During a review, the team identifies this concern: “Speed: Usually simpler and faster than block ciphers.” Which topic should guide the response?

( )  A. RC4 Key Schedule Algorithm (KSA)

( )  B. Stream Cipher Structure & Properties

( )  C. Random Numbers & PRNGs

( )  D. RC4 — Overview

Q9
Which chapter area includes the following principle or practice? “Golden Rule: Must NEVER reuse the same key — otherwise cryptanalysis becomes trivially easy (two ciphertexts XORed together cancel the keystream, exposing the XOR of the two plaintexts).”

( )  A. Stream Cipher Structure & Properties

( )  B. Random Numbers & PRNGs

( )  C. RC4 — Overview

( )  D. RC4 Key Schedule Algorithm (KSA)

Q10
Which concept best matches this statement? “RC4 is the classic example of a stream cipher covered in this chapter.”

( )  A. Random Numbers & PRNGs

( )  B. Stream Cipher Structure & Properties

( )  C. RC4 Key Schedule Algorithm (KSA)

( )  D. RC4 — Overview

Q11
During a review, the team identifies this concern: “Origin: A proprietary cipher owned by RSA Data Security Inc. Designed by Ron Rivest — simple but effective.” Which topic should guide the response?

( )  A. Stream Cipher Structure & Properties

( )  B. RC4 Key Schedule Algorithm (KSA)

( )  C. RC4 — Overview

( )  D. Random Numbers & PRNGs

Q12
Which chapter area includes the following principle or practice? “Structure: Variable key size, byte-oriented stream cipher.”

( )  A. RC4 Key Schedule Algorithm (KSA)

( )  B. RC4 — Overview

( )  C. Random Numbers & PRNGs

( )  D. Stream Cipher Structure & Properties

Q13
Which concept best matches this statement? “Adoption: Widely used historically — web SSL/TLS, wireless WEP/WPA.”

( )  A. RC4 — Overview

( )  B. Random Numbers & PRNGs

( )  C. Stream Cipher Structure & Properties

( )  D. RC4 Key Schedule Algorithm (KSA)

Q14
During a review, the team identifies this concern: “Core idea: The key forms a random permutation of all 256 possible byte values; that permutation is then used to scramble the input, one byte at a time.” Which topic should guide the response?

( )  A. Random Numbers & PRNGs

( )  B. Stream Cipher Structure & Properties

( )  C. RC4 Key Schedule Algorithm (KSA)

( )  D. RC4 — Overview

Q15
Which chapter area includes the following principle or practice? “RC4 keeps an internal state array S of 256 numbers (0…255). The KSA scrambles S using the key before any encryption happens.”

( )  A. Stream Cipher Structure & Properties

( )  B. RC4 — Overview

( )  C. RC4 Key Schedule Algorithm (KSA)

( )  D. Random Numbers & PRNGs

Q16
Which concept best matches this statement? “Initialize S: S[i] = i for i = 0…255 (identity permutation to start).”

( )  A. RC4 — Overview

( )  B. RC4 Key Schedule Algorithm (KSA)

( )  C. Random Numbers & PRNGs

( )  D. Stream Cipher Structure & Properties

Q17
During a review, the team identifies this concern: “Build T from the key: T[i] = K[i mod keylen] — the key is repeated cyclically to fill all 256 slots.” Which topic should guide the response?

( )  A. RC4 Key Schedule Algorithm (KSA)

( )  B. Random Numbers & PRNGs

( )  C. Stream Cipher Structure & Properties

( )  D. RC4 — Overview

Q18
Which chapter area includes the following principle or practice? “Scramble S with j: For each i, update j using S[i] and T[i], then swap S[i] and S[j]. After all 256 iterations, S is a key-dependent random permutation.”

( )  A. Random Numbers & PRNGs

( )  B. Stream Cipher Structure & Properties

( )  C. RC4 — Overview

( )  D. RC4 Key Schedule Algorithm (KSA)

Q19
Which concept best matches this statement? “Once S is scrambled, encryption continues shuffling the array to generate a fresh keystream byte for every message byte.”

( )  A. Stream Cipher Structure & Properties

( )  B. RC4 — Overview

( )  C. RC4 Encryption — The PRGA

( )  D. Random Numbers & PRNGs

Q20
During a review, the team identifies this concern: “Once S is scrambled, encryption continues shuffling the array to generate a fresh keystream byte for every message byte.” Which topic should guide the response?

( )  A. RC4 — Overview

( )  B. RC4 Encryption — The PRGA

( )  C. Random Numbers & PRNGs

( )  D. Stream Cipher Structure & Properties

Q21
Which chapter area includes the following principle or practice? “To make the algorithm tractable by hand, the slides shrink RC4 down: instead of a 256-byte state, use 8 × 3-bit values (S can hold 0–7).”

( )  A. RC4 Example — Simplified 3-bit Version

( )  B. Random Numbers & PRNGs

( )  C. Stream Cipher Structure & Properties

( )  D. RC4 — Overview

Q22
Which concept best matches this statement? “The point of the shrunk example: The 8×3-bit toy version exists purely so you can trace the KSA and PRGA by hand on an exam without doing 256 iterations. The logic is identical to real RC4 — only N (256 → 8) and the byte width (8 bits → 3 bits) change.”

( )  A. Random Numbers & PRNGs

( )  B. Stream Cipher Structure & Properties

( )  C. RC4 — Overview

( )  D. RC4 Example — Simplified 3-bit Version

Q23
During a review, the team identifies this concern: “Core concepts, distinctions, and defensive implications of RC4 Security.” Which topic should guide the response?

( )  A. Stream Cipher Structure & Properties

( )  B. RC4 — Overview

( )  C. RC4 Security

( )  D. Random Numbers & PRNGs

Q24
Which chapter area includes the following principle or practice? “Claimed secure: RC4 is claimed secure against known attacks — there has been analysis, but nothing considered practically exploitable against the core algorithm itself.”

( )  A. RC4 — Overview

( )  B. RC4 Security

( )  C. Random Numbers & PRNGs

( )  D. Stream Cipher Structure & Properties

Q25
Which concept best matches this statement? “Never reuse a key: As a stream cipher, RC4 must never reuse the same key (see Section 02's golden rule).”

( )  A. RC4 Security

( )  B. Random Numbers & PRNGs

( )  C. Stream Cipher Structure & Properties

( )  D. RC4 — Overview

Q26
During a review, the team identifies this concern: “The WEP lesson: WEP's real-world weakness was not a flaw in RC4 the algorithm — it was in how WEP generated the per-packet keys fed into RC4 (short, reused/predictable IVs). The lesson: a cipher can be sound while its surrounding key-management protocol is broken.” Which topic should guide the response?

( )  A. Random Numbers & PRNGs

( )  B. Stream Cipher Structure & Properties

( )  C. RC4 — Overview

( )  D. RC4 Security

Q27
Which chapter area includes the following principle or practice? “Block ciphers (like DES: 64-bit blocks, 56-bit key) only know how to encrypt one fixed-size block at a time. Real messages are arbitrary length — e.g. 1000 bytes — so we need a systematic way to chain many block encryptions together. NIST SP 800-38A defines 5 standard modes, covering both block-oriented and stream-oriented use cases, and any of them can be used with any block cipher.”

( )  A. Stream Cipher Structure & Properties

( )  B. RC4 — Overview

( )  C. Modes of Operation — Why We Need Them

( )  D. Random Numbers & PRNGs

Q28
Which concept best matches this statement? “Message padding: The last block of a message is often shorter than the cipher's block size. Options: pad with a known non-data value (e.g. nulls), or pad the last block plus a count of the pad size (e.g. [b1 b2 b3 0 0 0 0 5] means 3 real data bytes + 5 bytes of pad+count). Padding may require an entire extra block. Some modes (the stream modes below) avoid this problem entirely.”

( )  A. RC4 — Overview

( )  B. Modes of Operation — Why We Need Them

( )  C. Random Numbers & PRNGs

( )  D. Stream Cipher Structure & Properties

Q29
During a review, the team identifies this concern: “The message is broken into independent blocks, each encrypted with the same key: Ci = E K (Pi) . Each block is essentially "looked up" like a codebook entry — hence the name — and each block is encoded completely independently of every other block.” Which topic should guide the response?

( )  A. Electronic Codebook (ECB)

( )  B. Random Numbers & PRNGs

( )  C. Stream Cipher Structure & Properties

( )  D. RC4 — Overview

Q30
Which chapter area includes the following principle or practice? “ECB's big weakness: Repeated plaintext blocks produce identical ciphertext blocks (if aligned to block boundaries) — a serious problem for data like graphics or messages that barely change, since patterns leak straight through ("codebook analysis"). ECB is really only suitable for encrypting a few independent values, e.g. a session key.”

( )  A. Random Numbers & PRNGs

( )  B. Stream Cipher Structure & Properties

( )  C. RC4 — Overview

( )  D. Electronic Codebook (ECB)

Q31
Which concept best matches this statement? “Each ciphertext block is chained into the next plaintext block before encryption, so blocks are no longer independent:”

( )  A. Stream Cipher Structure & Properties

( )  B. RC4 — Overview

( )  C. Cipher Block Chaining (CBC)

( )  D. Random Numbers & PRNGs

Q32
During a review, the team identifies this concern: “Strength: Because each ciphertext block depends on every block before it, any change to a block affects all following ciphertext blocks — a useful integrity side-effect.” Which topic should guide the response?

( )  A. RC4 — Overview

( )  B. Cipher Block Chaining (CBC)

( )  C. Random Numbers & PRNGs

( )  D. Stream Cipher Structure & Properties

Q33
Which chapter area includes the following principle or practice? “IV handling matters: The IV must be known to both sender and receiver. If sent in the clear, an attacker can flip bits of the first plaintext block and adjust the IV to compensate. Fix: either use a fixed IV (as in EFTPOS) or send the IV encrypted in ECB mode before the rest of the message.”

( )  A. Cipher Block Chaining (CBC)

( )  B. Random Numbers & PRNGs

( )  C. Stream Cipher Structure & Properties

( )  D. RC4 — Overview

Q34
Which concept best matches this statement? “Sometimes we need to operate on units smaller than a full block (e.g. real-time data). The stream modes convert a block cipher into a stream cipher by using it as a pseudorandom number generator:”

( )  A. Random Numbers & PRNGs

( )  B. Stream Cipher Structure & Properties

( )  C. RC4 — Overview

( )  D. Stream Modes of Operation — Turning a Block Cipher into a PRNG

Q35
During a review, the team identifies this concern: “CTR as PRNG: X i = E K [V i ] — encrypts a counter value.” Which topic should guide the response?

( )  A. Stream Cipher Structure & Properties

( )  B. RC4 — Overview

( )  C. Stream Modes of Operation — Turning a Block Cipher into a PRNG

( )  D. Random Numbers & PRNGs

Q36
Which chapter area includes the following principle or practice? “OFB as PRNG: X i = E K [X i-1 ] — encrypts the previous output.”

( )  A. RC4 — Overview

( )  B. Stream Modes of Operation — Turning a Block Cipher into a PRNG

( )  C. Random Numbers & PRNGs

( )  D. Stream Cipher Structure & Properties

Q37
Which concept best matches this statement? “Cipher Feedback (CFB)”

( )  A. Stream Modes of Operation — Turning a Block Cipher into a PRNG

( )  B. Random Numbers & PRNGs

( )  C. Stream Cipher Structure & Properties

( )  D. RC4 — Overview

Q38
During a review, the team identifies this concern: “Output Feedback (OFB)” Which topic should guide the response?

( )  A. Random Numbers & PRNGs

( )  B. Stream Cipher Structure & Properties

( )  C. RC4 — Overview

( )  D. Stream Modes of Operation — Turning a Block Cipher into a PRNG

Q39
Which chapter area includes the following principle or practice? “The message is treated as a stream of bits added to the output of the block cipher; the result is fed back for the next stage (hence "feedback").”

( )  A. Stream Cipher Structure & Properties

( )  B. RC4 — Overview

( )  C. Cipher Feedback (CFB)

( )  D. Random Numbers & PRNGs

Q40
Which concept best matches this statement? “Error propagation: CFB is appropriate when data arrives in bits/bytes and is the most common stream mode, but errors propagate for several blocks after the point of error.”

( )  A. RC4 — Overview

( )  B. Cipher Feedback (CFB)

( )  C. Random Numbers & PRNGs

( )  D. Stream Cipher Structure & Properties

Q41
During a review, the team identifies this concern: “The message is treated as a stream of bits; the output of the cipher is XORed with the message, and that output is then fed back for the next stage — but the feedback path is independent of the message, so it can be computed in advance.” Which topic should guide the response?

( )  A. Output Feedback (OFB)

( )  B. Random Numbers & PRNGs

( )  C. Stream Cipher Structure & Properties

( )  D. RC4 — Overview

Q42
Which chapter area includes the following principle or practice? “Used for: stream encryption on noisy channels.”

( )  A. Random Numbers & PRNGs

( )  B. Stream Cipher Structure & Properties

( )  C. RC4 — Overview

( )  D. Output Feedback (OFB)

Q43
Which concept best matches this statement? “Bit errors in transmission do not propagate — a corrupted ciphertext bit only corrupts the corresponding plaintext bit.”

( )  A. Stream Cipher Structure & Properties

( )  B. RC4 — Overview

( )  C. Output Feedback (OFB)

( )  D. Random Numbers & PRNGs

Q44
During a review, the team identifies this concern: “A "new" mode (though proposed early on), similar to OFB but it encrypts a counter value rather than a feedback chain:” Which topic should guide the response?

( )  A. RC4 — Overview

( )  B. Counter (CTR)

( )  C. Random Numbers & PRNGs

( )  D. Stream Cipher Structure & Properties

Q45
Which chapter area includes the following principle or practice? “Efficiency”

( )  A. Counter (CTR)

( )  B. Random Numbers & PRNGs

( )  C. Stream Cipher Structure & Properties

( )  D. RC4 — Overview

Q46
Which concept best matches this statement? “Caveats: Provably as secure as the other modes, but you must never reuse a key/counter combination, or security can break down (same failure mode as OFB key/IV reuse).”

( )  A. Random Numbers & PRNGs

( )  B. Stream Cipher Structure & Properties

( )  C. RC4 — Overview

( )  D. Counter (CTR)

Q47
During a review, the team identifies this concern: “Can do parallel encryption in hardware or software” Which topic should guide the response?

( )  A. Stream Cipher Structure & Properties

( )  B. RC4 — Overview

( )  C. Counter (CTR)

( )  D. Random Numbers & PRNGs

Q48
Which chapter area includes the following principle or practice? “Can pre-process keystream in advance”

( )  A. RC4 — Overview

( )  B. Counter (CTR)

( )  C. Random Numbers & PRNGs

( )  D. Stream Cipher Structure & Properties

Q49
Which concept best matches this statement? “Supports random-access processing of blocks”

( )  A. Counter (CTR)

( )  B. Random Numbers & PRNGs

( )  C. Stream Cipher Structure & Properties

( )  D. RC4 — Overview

Q50
During a review, the team identifies this concern: “Core concepts, distinctions, and defensive implications of Modes Side-by-Side.” Which topic should guide the response?

( )  A. Random Numbers & PRNGs

( )  B. Stream Cipher Structure & Properties

( )  C. RC4 — Overview

( )  D. Modes Side-by-Side

### Short Answer — Explain and Connect

Q51
In 1–2 sentences, explain Random Numbers & PRNGs and include one important detail.

____

Q52
In 1–2 sentences, explain Stream Cipher Structure & Properties and include one important detail.

____

Q53
In 1–2 sentences, explain RC4 — Overview and include one important detail.

____

Q54
In 1–2 sentences, explain RC4 Key Schedule Algorithm (KSA) and include one important detail.

____

Q55
In 1–2 sentences, explain RC4 Encryption — The PRGA and include one important detail.

____

Q56
In 1–2 sentences, explain RC4 Example — Simplified 3-bit Version and include one important detail.

____

Q57
In 1–2 sentences, explain RC4 Security and include one important detail.

____

Q58
In 1–2 sentences, explain Modes of Operation — Why We Need Them and include one important detail.

____

Q59
In 1–2 sentences, explain Electronic Codebook (ECB) and include one important detail.

____

Q60
In 1–2 sentences, explain Cipher Block Chaining (CBC) and include one important detail.

____

Q61
In 1–2 sentences, explain Stream Modes of Operation — Turning a Block Cipher into a PRNG and include one important detail.

____

Q62
In 1–2 sentences, explain Cipher Feedback (CFB) and include one important detail.

____

Q63
In 1–2 sentences, explain Output Feedback (OFB) and include one important detail.

____

Q64
In 1–2 sentences, explain Counter (CTR) and include one important detail.

____

Q65
In 1–2 sentences, explain Modes Side-by-Side and include one important detail.

____

## Questions with answers (65)

Answer numbers count from 0, matching the numbered options.

### 1

- q: Which concept best matches this statement? “Cryptography leans on random numbers everywhere: authentication protocols (to stop replay attacks), temporary session keys, public-key generation, and stream-cipher keys. For all of these uses, the numbers must be:”
- options: 
  0. Random Numbers & PRNGs
  1. Stream Cipher Structure & Properties
  2. RC4 — Overview
  3. RC4 Key Schedule Algorithm (KSA)
- correct: 0
- why: Random Numbers & PRNGs is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within RC4 & Modes of Operation.
- CORRECT ANSWER: Random Numbers & PRNGs

### 2

- q: During a review, the team identifies this concern: “Statistically random: Uniform distribution across the possible values, with no dependency between successive values.” Which topic should guide the response?
- options: 
  0. Stream Cipher Structure & Properties
  1. RC4 — Overview
  2. RC4 Key Schedule Algorithm (KSA)
  3. Random Numbers & PRNGs
- correct: 3
- why: Random Numbers & PRNGs is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within RC4 & Modes of Operation.
- CORRECT ANSWER: Random Numbers & PRNGs

### 3

- q: Which chapter area includes the following principle or practice? “Unpredictable: You cannot predict future values even if you know all previous values in the sequence.”
- options: 
  0. RC4 — Overview
  1. RC4 Key Schedule Algorithm (KSA)
  2. Random Numbers & PRNGs
  3. Stream Cipher Structure & Properties
- correct: 2
- why: Random Numbers & PRNGs is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within RC4 & Modes of Operation.
- CORRECT ANSWER: Random Numbers & PRNGs

### 4

- q: Which concept best matches this statement? “True random vs pseudorandom: True random numbers come from unpredictable physical processes (thermal noise, radioactive decay). Pseudorandom numbers come from an algorithm + a seed — reproducible if you know the seed, which is exactly why the seed/key must stay secret.”
- options: 
  0. RC4 Key Schedule Algorithm (KSA)
  1. Random Numbers & PRNGs
  2. Stream Cipher Structure & Properties
  3. RC4 — Overview
- correct: 1
- why: Random Numbers & PRNGs is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within RC4 & Modes of Operation.
- CORRECT ANSWER: Random Numbers & PRNGs

### 5

- q: During a review, the team identifies this concern: “Core concepts, distinctions, and defensive implications of Stream Cipher Structure & Properties.” Which topic should guide the response?
- options: 
  0. Stream Cipher Structure & Properties
  1. Random Numbers & PRNGs
  2. RC4 — Overview
  3. RC4 Key Schedule Algorithm (KSA)
- correct: 0
- why: Stream Cipher Structure & Properties is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within RC4 & Modes of Operation.
- CORRECT ANSWER: Stream Cipher Structure & Properties

### 6

- q: Which chapter area includes the following principle or practice? “Why key reuse breaks everything: If C1 = P1 ⊕ K and C2 = P2 ⊕ K, then C1 ⊕ C2 = P1 ⊕ P2 — the keystream cancels out entirely, leaking a relationship between the two plaintexts that statistical/language analysis can crack.”
- options: 
  0. Random Numbers & PRNGs
  1. RC4 — Overview
  2. RC4 Key Schedule Algorithm (KSA)
  3. Stream Cipher Structure & Properties
- correct: 3
- why: Stream Cipher Structure & Properties is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within RC4 & Modes of Operation.
- CORRECT ANSWER: Stream Cipher Structure & Properties

### 7

- q: Which concept best matches this statement? “Security: Properly designed, can be as secure as a block cipher of the same key length.”
- options: 
  0. RC4 — Overview
  1. RC4 Key Schedule Algorithm (KSA)
  2. Stream Cipher Structure & Properties
  3. Random Numbers & PRNGs
- correct: 2
- why: Stream Cipher Structure & Properties is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within RC4 & Modes of Operation.
- CORRECT ANSWER: Stream Cipher Structure & Properties

### 8

- q: During a review, the team identifies this concern: “Speed: Usually simpler and faster than block ciphers.” Which topic should guide the response?
- options: 
  0. RC4 Key Schedule Algorithm (KSA)
  1. Stream Cipher Structure & Properties
  2. Random Numbers & PRNGs
  3. RC4 — Overview
- correct: 1
- why: Stream Cipher Structure & Properties is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within RC4 & Modes of Operation.
- CORRECT ANSWER: Stream Cipher Structure & Properties

### 9

- q: Which chapter area includes the following principle or practice? “Golden Rule: Must NEVER reuse the same key — otherwise cryptanalysis becomes trivially easy (two ciphertexts XORed together cancel the keystream, exposing the XOR of the two plaintexts).”
- options: 
  0. Stream Cipher Structure & Properties
  1. Random Numbers & PRNGs
  2. RC4 — Overview
  3. RC4 Key Schedule Algorithm (KSA)
- correct: 0
- why: Stream Cipher Structure & Properties is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within RC4 & Modes of Operation.
- CORRECT ANSWER: Stream Cipher Structure & Properties

### 10

- q: Which concept best matches this statement? “RC4 is the classic example of a stream cipher covered in this chapter.”
- options: 
  0. Random Numbers & PRNGs
  1. Stream Cipher Structure & Properties
  2. RC4 Key Schedule Algorithm (KSA)
  3. RC4 — Overview
- correct: 3
- why: RC4 — Overview is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within RC4 & Modes of Operation.
- CORRECT ANSWER: RC4 — Overview

### 11

- q: During a review, the team identifies this concern: “Origin: A proprietary cipher owned by RSA Data Security Inc. Designed by Ron Rivest — simple but effective.” Which topic should guide the response?
- options: 
  0. Stream Cipher Structure & Properties
  1. RC4 Key Schedule Algorithm (KSA)
  2. RC4 — Overview
  3. Random Numbers & PRNGs
- correct: 2
- why: RC4 — Overview is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within RC4 & Modes of Operation.
- CORRECT ANSWER: RC4 — Overview

### 12

- q: Which chapter area includes the following principle or practice? “Structure: Variable key size, byte-oriented stream cipher.”
- options: 
  0. RC4 Key Schedule Algorithm (KSA)
  1. RC4 — Overview
  2. Random Numbers & PRNGs
  3. Stream Cipher Structure & Properties
- correct: 1
- why: RC4 — Overview is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within RC4 & Modes of Operation.
- CORRECT ANSWER: RC4 — Overview

### 13

- q: Which concept best matches this statement? “Adoption: Widely used historically — web SSL/TLS, wireless WEP/WPA.”
- options: 
  0. RC4 — Overview
  1. Random Numbers & PRNGs
  2. Stream Cipher Structure & Properties
  3. RC4 Key Schedule Algorithm (KSA)
- correct: 0
- why: RC4 — Overview is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within RC4 & Modes of Operation.
- CORRECT ANSWER: RC4 — Overview

### 14

- q: During a review, the team identifies this concern: “Core idea: The key forms a random permutation of all 256 possible byte values; that permutation is then used to scramble the input, one byte at a time.” Which topic should guide the response?
- options: 
  0. Random Numbers & PRNGs
  1. Stream Cipher Structure & Properties
  2. RC4 Key Schedule Algorithm (KSA)
  3. RC4 — Overview
- correct: 3
- why: RC4 — Overview is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within RC4 & Modes of Operation.
- CORRECT ANSWER: RC4 — Overview

### 15

- q: Which chapter area includes the following principle or practice? “RC4 keeps an internal state array S of 256 numbers (0…255). The KSA scrambles S using the key before any encryption happens.”
- options: 
  0. Stream Cipher Structure & Properties
  1. RC4 — Overview
  2. RC4 Key Schedule Algorithm (KSA)
  3. Random Numbers & PRNGs
- correct: 2
- why: RC4 Key Schedule Algorithm (KSA) is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within RC4 & Modes of Operation.
- CORRECT ANSWER: RC4 Key Schedule Algorithm (KSA)

### 16

- q: Which concept best matches this statement? “Initialize S: S[i] = i for i = 0…255 (identity permutation to start).”
- options: 
  0. RC4 — Overview
  1. RC4 Key Schedule Algorithm (KSA)
  2. Random Numbers & PRNGs
  3. Stream Cipher Structure & Properties
- correct: 1
- why: RC4 Key Schedule Algorithm (KSA) is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within RC4 & Modes of Operation.
- CORRECT ANSWER: RC4 Key Schedule Algorithm (KSA)

### 17

- q: During a review, the team identifies this concern: “Build T from the key: T[i] = K[i mod keylen] — the key is repeated cyclically to fill all 256 slots.” Which topic should guide the response?
- options: 
  0. RC4 Key Schedule Algorithm (KSA)
  1. Random Numbers & PRNGs
  2. Stream Cipher Structure & Properties
  3. RC4 — Overview
- correct: 0
- why: RC4 Key Schedule Algorithm (KSA) is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within RC4 & Modes of Operation.
- CORRECT ANSWER: RC4 Key Schedule Algorithm (KSA)

### 18

- q: Which chapter area includes the following principle or practice? “Scramble S with j: For each i, update j using S[i] and T[i], then swap S[i] and S[j]. After all 256 iterations, S is a key-dependent random permutation.”
- options: 
  0. Random Numbers & PRNGs
  1. Stream Cipher Structure & Properties
  2. RC4 — Overview
  3. RC4 Key Schedule Algorithm (KSA)
- correct: 3
- why: RC4 Key Schedule Algorithm (KSA) is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within RC4 & Modes of Operation.
- CORRECT ANSWER: RC4 Key Schedule Algorithm (KSA)

### 19

- q: Which concept best matches this statement? “Once S is scrambled, encryption continues shuffling the array to generate a fresh keystream byte for every message byte.”
- options: 
  0. Stream Cipher Structure & Properties
  1. RC4 — Overview
  2. RC4 Encryption — The PRGA
  3. Random Numbers & PRNGs
- correct: 2
- why: RC4 Encryption — The PRGA is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within RC4 & Modes of Operation.
- CORRECT ANSWER: RC4 Encryption — The PRGA

### 20

- q: During a review, the team identifies this concern: “Once S is scrambled, encryption continues shuffling the array to generate a fresh keystream byte for every message byte.” Which topic should guide the response?
- options: 
  0. RC4 — Overview
  1. RC4 Encryption — The PRGA
  2. Random Numbers & PRNGs
  3. Stream Cipher Structure & Properties
- correct: 1
- why: RC4 Encryption — The PRGA is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within RC4 & Modes of Operation.
- CORRECT ANSWER: RC4 Encryption — The PRGA

### 21

- q: Which chapter area includes the following principle or practice? “To make the algorithm tractable by hand, the slides shrink RC4 down: instead of a 256-byte state, use 8 × 3-bit values (S can hold 0–7).”
- options: 
  0. RC4 Example — Simplified 3-bit Version
  1. Random Numbers & PRNGs
  2. Stream Cipher Structure & Properties
  3. RC4 — Overview
- correct: 0
- why: RC4 Example — Simplified 3-bit Version is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within RC4 & Modes of Operation.
- CORRECT ANSWER: RC4 Example — Simplified 3-bit Version

### 22

- q: Which concept best matches this statement? “The point of the shrunk example: The 8×3-bit toy version exists purely so you can trace the KSA and PRGA by hand on an exam without doing 256 iterations. The logic is identical to real RC4 — only N (256 → 8) and the byte width (8 bits → 3 bits) change.”
- options: 
  0. Random Numbers & PRNGs
  1. Stream Cipher Structure & Properties
  2. RC4 — Overview
  3. RC4 Example — Simplified 3-bit Version
- correct: 3
- why: RC4 Example — Simplified 3-bit Version is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within RC4 & Modes of Operation.
- CORRECT ANSWER: RC4 Example — Simplified 3-bit Version

### 23

- q: During a review, the team identifies this concern: “Core concepts, distinctions, and defensive implications of RC4 Security.” Which topic should guide the response?
- options: Stream Cipher Structure & Properties | RC4 — Overview | RC4 Security | Random Numbers & PRNGs
- correct: 2
- why: RC4 Security is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within RC4 & Modes of Operation.
- CORRECT ANSWER: RC4 Security

### 24

- q: Which chapter area includes the following principle or practice? “Claimed secure: RC4 is claimed secure against known attacks — there has been analysis, but nothing considered practically exploitable against the core algorithm itself.”
- options: RC4 — Overview | RC4 Security | Random Numbers & PRNGs | Stream Cipher Structure & Properties
- correct: 1
- why: RC4 Security is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within RC4 & Modes of Operation.
- CORRECT ANSWER: RC4 Security

### 25

- q: Which concept best matches this statement? “Never reuse a key: As a stream cipher, RC4 must never reuse the same key (see Section 02's golden rule).”
- options: RC4 Security | Random Numbers & PRNGs | Stream Cipher Structure & Properties | RC4 — Overview
- correct: 0
- why: RC4 Security is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within RC4 & Modes of Operation.
- CORRECT ANSWER: RC4 Security

### 26

- q: During a review, the team identifies this concern: “The WEP lesson: WEP's real-world weakness was not a flaw in RC4 the algorithm — it was in how WEP generated the per-packet keys fed into RC4 (short, reused/predictable IVs). The lesson: a cipher can be sound while its surrounding key-management protocol is broken.” Which topic should guide the response?
- options: Random Numbers & PRNGs | Stream Cipher Structure & Properties | RC4 — Overview | RC4 Security
- correct: 3
- why: RC4 Security is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within RC4 & Modes of Operation.
- CORRECT ANSWER: RC4 Security

### 27

- q: Which chapter area includes the following principle or practice? “Block ciphers (like DES: 64-bit blocks, 56-bit key) only know how to encrypt one fixed-size block at a time. Real messages are arbitrary length — e.g. 1000 bytes — so we need a systematic way to chain many block encryptions together. NIST SP 800-38A defines 5 standard modes, covering both block-oriented and stream-oriented use cases, and any of them can be used with any block cipher.”
- options: 
  0. Stream Cipher Structure & Properties
  1. RC4 — Overview
  2. Modes of Operation — Why We Need Them
  3. Random Numbers & PRNGs
- correct: 2
- why: Modes of Operation — Why We Need Them is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within RC4 & Modes of Operation.
- CORRECT ANSWER: Modes of Operation — Why We Need Them

### 28

- q: Which concept best matches this statement? “Message padding: The last block of a message is often shorter than the cipher's block size. Options: pad with a known non-data value (e.g. nulls), or pad the last block plus a count of the pad size (e.g. [b1 b2 b3 0 0 0 0 5] means 3 real data bytes + 5 bytes of pad+count). Padding may require an entire extra block. Some modes (the stream modes below) avoid this problem entirely.”
- options: 
  0. RC4 — Overview
  1. Modes of Operation — Why We Need Them
  2. Random Numbers & PRNGs
  3. Stream Cipher Structure & Properties
- correct: 1
- why: Modes of Operation — Why We Need Them is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within RC4 & Modes of Operation.
- CORRECT ANSWER: Modes of Operation — Why We Need Them

### 29

- q: During a review, the team identifies this concern: “The message is broken into independent blocks, each encrypted with the same key: Ci = E K (Pi) . Each block is essentially "looked up" like a codebook entry — hence the name — and each block is encoded completely independently of every other block.” Which topic should guide the response?
- options: 
  0. Electronic Codebook (ECB)
  1. Random Numbers & PRNGs
  2. Stream Cipher Structure & Properties
  3. RC4 — Overview
- correct: 0
- why: Electronic Codebook (ECB) is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within RC4 & Modes of Operation.
- CORRECT ANSWER: Electronic Codebook (ECB)

### 30

- q: Which chapter area includes the following principle or practice? “ECB's big weakness: Repeated plaintext blocks produce identical ciphertext blocks (if aligned to block boundaries) — a serious problem for data like graphics or messages that barely change, since patterns leak straight through ("codebook analysis"). ECB is really only suitable for encrypting a few independent values, e.g. a session key.”
- options: 
  0. Random Numbers & PRNGs
  1. Stream Cipher Structure & Properties
  2. RC4 — Overview
  3. Electronic Codebook (ECB)
- correct: 3
- why: Electronic Codebook (ECB) is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within RC4 & Modes of Operation.
- CORRECT ANSWER: Electronic Codebook (ECB)

### 31

- q: Which concept best matches this statement? “Each ciphertext block is chained into the next plaintext block before encryption, so blocks are no longer independent:”
- options: 
  0. Stream Cipher Structure & Properties
  1. RC4 — Overview
  2. Cipher Block Chaining (CBC)
  3. Random Numbers & PRNGs
- correct: 2
- why: Cipher Block Chaining (CBC) is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within RC4 & Modes of Operation.
- CORRECT ANSWER: Cipher Block Chaining (CBC)

### 32

- q: During a review, the team identifies this concern: “Strength: Because each ciphertext block depends on every block before it, any change to a block affects all following ciphertext blocks — a useful integrity side-effect.” Which topic should guide the response?
- options: 
  0. RC4 — Overview
  1. Cipher Block Chaining (CBC)
  2. Random Numbers & PRNGs
  3. Stream Cipher Structure & Properties
- correct: 1
- why: Cipher Block Chaining (CBC) is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within RC4 & Modes of Operation.
- CORRECT ANSWER: Cipher Block Chaining (CBC)

### 33

- q: Which chapter area includes the following principle or practice? “IV handling matters: The IV must be known to both sender and receiver. If sent in the clear, an attacker can flip bits of the first plaintext block and adjust the IV to compensate. Fix: either use a fixed IV (as in EFTPOS) or send the IV encrypted in ECB mode before the rest of the message.”
- options: 
  0. Cipher Block Chaining (CBC)
  1. Random Numbers & PRNGs
  2. Stream Cipher Structure & Properties
  3. RC4 — Overview
- correct: 0
- why: Cipher Block Chaining (CBC) is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within RC4 & Modes of Operation.
- CORRECT ANSWER: Cipher Block Chaining (CBC)

### 34

- q: Which concept best matches this statement? “Sometimes we need to operate on units smaller than a full block (e.g. real-time data). The stream modes convert a block cipher into a stream cipher by using it as a pseudorandom number generator:”
- options: 
  0. Random Numbers & PRNGs
  1. Stream Cipher Structure & Properties
  2. RC4 — Overview
  3. Stream Modes of Operation — Turning a Block Cipher into a PRNG
- correct: 3
- why: Stream Modes of Operation — Turning a Block Cipher into a PRNG is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within RC4 & Modes of Operation.
- CORRECT ANSWER: Stream Modes of Operation — Turning a Block Cipher into a PRNG

### 35

- q: During a review, the team identifies this concern: “CTR as PRNG: X i = E K [V i ] — encrypts a counter value.” Which topic should guide the response?
- options: 
  0. Stream Cipher Structure & Properties
  1. RC4 — Overview
  2. Stream Modes of Operation — Turning a Block Cipher into a PRNG
  3. Random Numbers & PRNGs
- correct: 2
- why: Stream Modes of Operation — Turning a Block Cipher into a PRNG is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within RC4 & Modes of Operation.
- CORRECT ANSWER: Stream Modes of Operation — Turning a Block Cipher into a PRNG

### 36

- q: Which chapter area includes the following principle or practice? “OFB as PRNG: X i = E K [X i-1 ] — encrypts the previous output.”
- options: 
  0. RC4 — Overview
  1. Stream Modes of Operation — Turning a Block Cipher into a PRNG
  2. Random Numbers & PRNGs
  3. Stream Cipher Structure & Properties
- correct: 1
- why: Stream Modes of Operation — Turning a Block Cipher into a PRNG is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within RC4 & Modes of Operation.
- CORRECT ANSWER: Stream Modes of Operation — Turning a Block Cipher into a PRNG

### 37

- q: Which concept best matches this statement? “Cipher Feedback (CFB)”
- options: 
  0. Stream Modes of Operation — Turning a Block Cipher into a PRNG
  1. Random Numbers & PRNGs
  2. Stream Cipher Structure & Properties
  3. RC4 — Overview
- correct: 0
- why: Stream Modes of Operation — Turning a Block Cipher into a PRNG is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within RC4 & Modes of Operation.
- CORRECT ANSWER: Stream Modes of Operation — Turning a Block Cipher into a PRNG

### 38

- q: During a review, the team identifies this concern: “Output Feedback (OFB)” Which topic should guide the response?
- options: 
  0. Random Numbers & PRNGs
  1. Stream Cipher Structure & Properties
  2. RC4 — Overview
  3. Stream Modes of Operation — Turning a Block Cipher into a PRNG
- correct: 3
- why: Stream Modes of Operation — Turning a Block Cipher into a PRNG is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within RC4 & Modes of Operation.
- CORRECT ANSWER: Stream Modes of Operation — Turning a Block Cipher into a PRNG

### 39

- q: Which chapter area includes the following principle or practice? “The message is treated as a stream of bits added to the output of the block cipher; the result is fed back for the next stage (hence "feedback").”
- options: 
  0. Stream Cipher Structure & Properties
  1. RC4 — Overview
  2. Cipher Feedback (CFB)
  3. Random Numbers & PRNGs
- correct: 2
- why: Cipher Feedback (CFB) is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within RC4 & Modes of Operation.
- CORRECT ANSWER: Cipher Feedback (CFB)

### 40

- q: Which concept best matches this statement? “Error propagation: CFB is appropriate when data arrives in bits/bytes and is the most common stream mode, but errors propagate for several blocks after the point of error.”
- options: 
  0. RC4 — Overview
  1. Cipher Feedback (CFB)
  2. Random Numbers & PRNGs
  3. Stream Cipher Structure & Properties
- correct: 1
- why: Cipher Feedback (CFB) is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within RC4 & Modes of Operation.
- CORRECT ANSWER: Cipher Feedback (CFB)

### 41

- q: During a review, the team identifies this concern: “The message is treated as a stream of bits; the output of the cipher is XORed with the message, and that output is then fed back for the next stage — but the feedback path is independent of the message, so it can be computed in advance.” Which topic should guide the response?
- options: 
  0. Output Feedback (OFB)
  1. Random Numbers & PRNGs
  2. Stream Cipher Structure & Properties
  3. RC4 — Overview
- correct: 0
- why: Output Feedback (OFB) is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within RC4 & Modes of Operation.
- CORRECT ANSWER: Output Feedback (OFB)

### 42

- q: Which chapter area includes the following principle or practice? “Used for: stream encryption on noisy channels.”
- options: 
  0. Random Numbers & PRNGs
  1. Stream Cipher Structure & Properties
  2. RC4 — Overview
  3. Output Feedback (OFB)
- correct: 3
- why: Output Feedback (OFB) is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within RC4 & Modes of Operation.
- CORRECT ANSWER: Output Feedback (OFB)

### 43

- q: Which concept best matches this statement? “Bit errors in transmission do not propagate — a corrupted ciphertext bit only corrupts the corresponding plaintext bit.”
- options: 
  0. Stream Cipher Structure & Properties
  1. RC4 — Overview
  2. Output Feedback (OFB)
  3. Random Numbers & PRNGs
- correct: 2
- why: Output Feedback (OFB) is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within RC4 & Modes of Operation.
- CORRECT ANSWER: Output Feedback (OFB)

### 44

- q: During a review, the team identifies this concern: “A "new" mode (though proposed early on), similar to OFB but it encrypts a counter value rather than a feedback chain:” Which topic should guide the response?
- options: RC4 — Overview | Counter (CTR) | Random Numbers & PRNGs | Stream Cipher Structure & Properties
- correct: 1
- why: Counter (CTR) is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within RC4 & Modes of Operation.
- CORRECT ANSWER: Counter (CTR)

### 45

- q: Which chapter area includes the following principle or practice? “Efficiency”
- options: Counter (CTR) | Random Numbers & PRNGs | Stream Cipher Structure & Properties | RC4 — Overview
- correct: 0
- why: Counter (CTR) is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within RC4 & Modes of Operation.
- CORRECT ANSWER: Counter (CTR)

### 46

- q: Which concept best matches this statement? “Caveats: Provably as secure as the other modes, but you must never reuse a key/counter combination, or security can break down (same failure mode as OFB key/IV reuse).”
- options: Random Numbers & PRNGs | Stream Cipher Structure & Properties | RC4 — Overview | Counter (CTR)
- correct: 3
- why: Counter (CTR) is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within RC4 & Modes of Operation.
- CORRECT ANSWER: Counter (CTR)

### 47

- q: During a review, the team identifies this concern: “Can do parallel encryption in hardware or software” Which topic should guide the response?
- options: Stream Cipher Structure & Properties | RC4 — Overview | Counter (CTR) | Random Numbers & PRNGs
- correct: 2
- why: Counter (CTR) is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within RC4 & Modes of Operation.
- CORRECT ANSWER: Counter (CTR)

### 48

- q: Which chapter area includes the following principle or practice? “Can pre-process keystream in advance”
- options: RC4 — Overview | Counter (CTR) | Random Numbers & PRNGs | Stream Cipher Structure & Properties
- correct: 1
- why: Counter (CTR) is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within RC4 & Modes of Operation.
- CORRECT ANSWER: Counter (CTR)

### 49

- q: Which concept best matches this statement? “Supports random-access processing of blocks”
- options: Counter (CTR) | Random Numbers & PRNGs | Stream Cipher Structure & Properties | RC4 — Overview
- correct: 0
- why: Counter (CTR) is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within RC4 & Modes of Operation.
- CORRECT ANSWER: Counter (CTR)

### 50

- q: During a review, the team identifies this concern: “Core concepts, distinctions, and defensive implications of Modes Side-by-Side.” Which topic should guide the response?
- options: 
  0. Random Numbers & PRNGs
  1. Stream Cipher Structure & Properties
  2. RC4 — Overview
  3. Modes Side-by-Side
- correct: 3
- why: Modes Side-by-Side is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within RC4 & Modes of Operation.
- CORRECT ANSWER: Modes Side-by-Side

### 51

- q: In 1–2 sentences, explain Random Numbers & PRNGs and include one important detail.
- keywords: random numbers & prngs | cryptography | leans | random
- answer: Cryptography leans on random numbers everywhere: authentication protocols (to stop replay attacks), temporary session keys, public-key generation, and stream-cipher keys. For all of these uses, the numbers must be:

### 52

- q: In 1–2 sentences, explain Stream Cipher Structure & Properties and include one important detail.
- keywords: stream cipher structure & properties | concepts | distinctions | defensive
- answer: Core concepts, distinctions, and defensive implications of Stream Cipher Structure & Properties.

### 53

- q: In 1–2 sentences, explain RC4 — Overview and include one important detail.
- keywords: rc4 — overview | classic | example | stream
- answer: RC4 is the classic example of a stream cipher covered in this chapter.

### 54

- q: In 1–2 sentences, explain RC4 Key Schedule Algorithm (KSA) and include one important detail.
- keywords: rc4 key schedule algorithm (ksa) | keeps | internal | state
- answer: RC4 keeps an internal state array S of 256 numbers (0…255). The KSA scrambles S using the key before any encryption happens.

### 55

- q: In 1–2 sentences, explain RC4 Encryption — The PRGA and include one important detail.
- keywords: rc4 encryption — the prga | scrambled | encryption | continues
- answer: Once S is scrambled, encryption continues shuffling the array to generate a fresh keystream byte for every message byte.

### 56

- q: In 1–2 sentences, explain RC4 Example — Simplified 3-bit Version and include one important detail.
- keywords: rc4 example — simplified 3-bit version | algorithm | tractable | slides
- answer: To make the algorithm tractable by hand, the slides shrink RC4 down: instead of a 256-byte state, use 8 × 3-bit values (S can hold 0–7).

### 57

- q: In 1–2 sentences, explain RC4 Security and include one important detail.
- keywords: rc4 security | concepts | distinctions | defensive
- answer: Core concepts, distinctions, and defensive implications of RC4 Security.

### 58

- q: In 1–2 sentences, explain Modes of Operation — Why We Need Them and include one important detail.
- keywords: modes of operation — why we need them | block | ciphers | blocks
- answer: Block ciphers (like DES: 64-bit blocks, 56-bit key) only know how to encrypt one fixed-size block at a time. Real messages are arbitrary length — e.g. 1000 bytes — so we need a systematic way to chain many block encryptions together. NIST SP 800-38A defines 5 standard modes, covering both block-oriented and stream-oriented use cases, and any of them can be used with any block cipher.

### 59

- q: In 1–2 sentences, explain Electronic Codebook (ECB) and include one important detail.
- keywords: electronic codebook (ecb) | message | broken | independent
- answer: The message is broken into independent blocks, each encrypted with the same key: Ci = E K (Pi) . Each block is essentially "looked up" like a codebook entry — hence the name — and each block is encoded completely independently of every other block.

### 60

- q: In 1–2 sentences, explain Cipher Block Chaining (CBC) and include one important detail.
- keywords: cipher block chaining (cbc) | ciphertext | block | chained
- answer: Each ciphertext block is chained into the next plaintext block before encryption, so blocks are no longer independent:

### 61

- q: In 1–2 sentences, explain Stream Modes of Operation — Turning a Block Cipher into a PRNG and include one important detail.
- keywords: stream modes of operation — turning a block cipher into a prng | sometimes | operate | units
- answer: Sometimes we need to operate on units smaller than a full block (e.g. real-time data). The stream modes convert a block cipher into a stream cipher by using it as a pseudorandom number generator:

### 62

- q: In 1–2 sentences, explain Cipher Feedback (CFB) and include one important detail.
- keywords: cipher feedback (cfb) | message | treated | stream
- answer: The message is treated as a stream of bits added to the output of the block cipher; the result is fed back for the next stage (hence "feedback").

### 63

- q: In 1–2 sentences, explain Output Feedback (OFB) and include one important detail.
- keywords: output feedback (ofb) | message | treated | stream
- answer: The message is treated as a stream of bits; the output of the cipher is XORed with the message, and that output is then fed back for the next stage — but the feedback path is independent of the message, so it can be computed in advance.

### 64

- q: In 1–2 sentences, explain Counter (CTR) and include one important detail.
- keywords: counter (ctr) | though | proposed | early
- answer: A "new" mode (though proposed early on), similar to OFB but it encrypts a counter value rather than a feedback chain:

### 65

- q: In 1–2 sentences, explain Modes Side-by-Side and include one important detail.
- keywords: modes side-by-side | concepts | distinctions | defensive
- answer: Core concepts, distinctions, and defensive implications of Modes Side-by-Side.
