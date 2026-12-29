# CYS401 | Final Practice Sheet: Calculations (Term 261)

Course: CYS401  
Source: docs/academics/cybersecurity/cys401/exams/20-final-practice-sheet-term-261/final-practice-sheet-term-261.html

## Paper

### Multiple choice
8 points

Pick the best answer.

Q11 ptRSA

When φ(n) = 60, which of these is NOT a valid RSA public exponent e?

( ) A) e = 7

( ) B) e = 11

( ) C) e = 13

( ) D) e = 9

Q21 ptHill cipher

Which 2×2 matrix cannot be used as a Hill cipher key?

( ) A) [3 3; 2 5]

( ) B) [5 8; 17 3]

( ) C) [11 8; 3 7]

( ) D) [2 4; 1 3]

Q31 ptHill cipher

In the slide method (row vector × K), the first ciphertext number of the pair (p1, p2) is:

( ) A) p1·k11 + p2·k12

( ) B) p1·k12 + p2·k22

( ) C) p1·k21 + p2·k22

( ) D) p1·k11 + p2·k21

Q41 ptRSA

Alice's public key is {e = 7, n = 77}. To send her M = 9 secretly, Bob computes:

( ) A) 9^43 mod 77

( ) B) 9^7 mod 77

( ) C) 7^9 mod 77

( ) D) 9^7 mod 60

Q51 ptPublic/private keys

Alice receives a message M with Bob's RSA signature S. How does she check it?

( ) A) S^d mod n with Bob's d

( ) B) S^d mod n with Alice's d

( ) C) S^e mod n with Bob's e

( ) D) S^e mod n with Alice's e

Q61 ptHill cipher

A 2×2 Hill cipher must encrypt the plaintext CAT. What do you do first?

( ) A) Pad with X: CA TX

( ) B) Encrypt T alone

( ) C) Pad with A: CA TA

( ) D) Drop T: CA only

Q71 ptRSA

The RSA private exponent d is the number that satisfies:

( ) A) e + d = φ(n)

( ) B) d·n mod e = 1

( ) C) e·d mod φ(n) = 1

( ) D) e·d mod n = 1

Q81 ptRSA

In the slide's Extended Euclidean table for finding d, the two columns start with:

( ) A) φ(n), e and φ(n), 1

( ) B) n, e and n, 1

( ) C) p, q and n, 1

( ) D) φ(n), d and φ(n), 1

### True or false
6 points

Decide whether each statement is true or false.

Q91 ptRSA

e = 2 can never be a valid RSA public exponent.

( ) True

( ) False

Q101 ptRSA

In RSA, d is calculated modulo n.

( ) True

( ) False

Q111 ptRSA

e and d can be the same number: with p = 5 and q = 7, e = 5 gives d = 5.

( ) True

( ) False

Q121 ptHill cipher

A 2×2 Hill key can be used only if its determinant has an inverse mod 26.

( ) True

( ) False

Q131 ptHill cipher

To decrypt a Hill ciphertext, you multiply it by the transpose of K.

( ) True

( ) False

Q141 ptPublic/private keys

To sign a message, Bob raises it to the power of his public exponent e.

( ) True

( ) False

### Matching
3 points

Choose the matching item for each row.

Q153 ptsRSA

Match each RSA value to how it is calculated.

n
 [choose: Choose… / p × q / (p − 1)(q − 1) / e⁻¹ mod φ(n) / M^d mod n / C^d mod n / e · d mod n / M^e mod n]

φ(n)
 [choose: Choose… / p × q / (p − 1)(q − 1) / e⁻¹ mod φ(n) / M^d mod n / C^d mod n / e · d mod n / M^e mod n]

Ciphertext C
 [choose: Choose… / p × q / (p − 1)(q − 1) / e⁻¹ mod φ(n) / M^d mod n / C^d mod n / e · d mod n / M^e mod n]

Decrypted M
 [choose: Choose… / p × q / (p − 1)(q − 1) / e⁻¹ mod φ(n) / M^d mod n / C^d mod n / e · d mod n / M^e mod n]

Signature S
 [choose: Choose… / p × q / (p − 1)(q − 1) / e⁻¹ mod φ(n) / M^d mod n / C^d mod n / e · d mod n / M^e mod n]

d
 [choose: Choose… / p × q / (p − 1)(q − 1) / e⁻¹ mod φ(n) / M^d mod n / C^d mod n / e · d mod n / M^e mod n]

One option on the right is not used.

### Ordering
2 points

Q162 ptsRSA

Put the RSA key generation steps in order.

 [choose: # / 1 / 2 / 3 / 4 / 5 / 6]
Publish {e, n} and keep {d, n} private

 [choose: # / 1 / 2 / 3 / 4 / 5 / 6]
Choose two different primes p and q

 [choose: # / 1 / 2 / 3 / 4 / 5 / 6]
Find d = e⁻¹ mod φ(n) with the Euclid table

 [choose: # / 1 / 2 / 3 / 4 / 5 / 6]
Pick a prime e with gcd(e, φ(n)) = 1

 [choose: # / 1 / 2 / 3 / 4 / 5 / 6]
Calculate φ(n) = (p − 1)(q − 1)

 [choose: # / 1 / 2 / 3 / 4 / 5 / 6]
Calculate n = p × q

Number the steps 1 to 6.

### Calculations
24 points

Type the number, or the calculation itself.

Q171 ptMod arithmetic

Warm-up: what is 212 mod 26?

 ____

A number or the calculation itself (like 100/10). Small rounding differences are accepted.

Q181 ptMod arithmetic

Warm-up: what is −51 mod 60? (A negative value in the Euclid table.)

 ____

A number or the calculation itself (like 100/10). Small rounding differences are accepted.

Q191 ptHill cipher

Hill, K = [11 8; 3 7] (the slide key). The plaintext pair GO = (6, 14). What is the FIRST ciphertext number after mod 26?

 ____

A number or the calculation itself (like 100/10). Small rounding differences are accepted.

Q201 ptHill cipher

Same pair GO with K = [11 8; 3 7] (the slide key). What is the SECOND ciphertext number after mod 26?

 ____

A number or the calculation itself (like 100/10). Small rounding differences are accepted.

Q211 ptHill cipher

Hill: what is det K mod 26 for K = [3 3; 2 5]?

 ____

A number or the calculation itself (like 100/10). Small rounding differences are accepted.

Q221 ptHill cipher

What is the inverse of 9 mod 26? (The number x with 9x mod 26 = 1.)

 ____

A number or the calculation itself (like 100/10). Small rounding differences are accepted.

Q231 ptHill cipher

What is the inverse of 7 mod 26?

 ____

A number or the calculation itself (like 100/10). Small rounding differences are accepted.

Q242 ptsHill cipher

Hill: K = [5 8; 17 3]. What is the TOP-RIGHT entry of K⁻¹ (mod 26)?

 ____

A number or the calculation itself (like 100/10). Small rounding differences are accepted.

Q251 ptRSA

RSA with p = 5, q = 11: what is the smallest valid prime e?

 ____

A number or the calculation itself (like 100/10). Small rounding differences are accepted.

Q262 ptsRSA

RSA with p = 5, q = 11 and e = 3: find d.

 ____

A number or the calculation itself (like 100/10). Small rounding differences are accepted.

Q271 ptRSA

RSA with φ(n) = 72 (p = 7, q = 13): what is the smallest valid prime e?

 ____

A number or the calculation itself (like 100/10). Small rounding differences are accepted.

Q282 ptsRSA

Alice's private exponent is d = 103 with p = 11 and q = 13. Calculate her public exponent e.

 ____

A number or the calculation itself (like 100/10). Small rounding differences are accepted.

Q291 ptRSA

Slide Example 2: PR = {d = 3, n = 33}. Decrypt C = 29.

 ____

A number or the calculation itself (like 100/10). Small rounding differences are accepted.

Q302 ptsRSA

RSA with p = 5, q = 13, e = 5. Encrypt M = 6.

 ____

A number or the calculation itself (like 100/10). Small rounding differences are accepted.

Q312 ptsRSA

Past final (221 B): p = 5, q = 7, e = 5. Sign M = 2. What is S?

 ____

A number or the calculation itself (like 100/10). Small rounding differences are accepted.

Q322 ptsPublic/private keys

Bob signs M = 4 with p = 3, q = 11, e = 3. What is the signature S?

 ____

A number or the calculation itself (like 100/10). Small rounding differences are accepted.

Q332 ptsPublic/private keys

Slide signature example: Bob's public key is {e = 5, n = 91}. Alice receives S = 33. What message does verification give?

 ____

A number or the calculation itself (like 100/10). Small rounding differences are accepted.

### Scenarios
22 points

Read each case, then answer its parts.

Q34 · Scenario · RSA

RSA from scratch

Bob builds an RSA key pair with p = 7 and q = 11, then Alice sends him M = 9.

Q34a1 ptRSA

n = ?

 ____

A number or the calculation itself (like 100/10). Small rounding differences are accepted.

Q34b1 ptRSA

φ(n) = ?

 ____

A number or the calculation itself (like 100/10). Small rounding differences are accepted.

Q34c1 ptRSA

Smallest valid prime e = ?

 ____

A number or the calculation itself (like 100/10). Small rounding differences are accepted.

Q34d2 ptsRSA

d = ? (use the Euclid table)

 ____

A number or the calculation itself (like 100/10). Small rounding differences are accepted.

Q34e2 ptsRSA

Ciphertext C for M = 9?

 ____

A number or the calculation itself (like 100/10). Small rounding differences are accepted.

Q35 · Scenario · Hill cipher

Hill decryption with K⁻¹ given

K = [5 8; 17 3] and K⁻¹ = [9 2; 1 15] are given. Decrypt the ciphertext XQGQ using row × K⁻¹, mod 26.

Q35a1 ptHill cipher

Check the inverse: top-left entry of K × K⁻¹, mod 26?

 ____

A number or the calculation itself (like 100/10). Small rounding differences are accepted.

Q35b1 ptHill cipher

XQ = (23, 16). First number of (23, 16) × K⁻¹ BEFORE mod 26?

 ____

A number or the calculation itself (like 100/10). Small rounding differences are accepted.

Q35c1 ptHill cipher

That number after mod 26?

 ____

A number or the calculation itself (like 100/10). Small rounding differences are accepted.

Q35d · Hill cipher · 2 pts

Write the full plaintext.

____

Model answer
PASS. XQ: (223, 286) → (15, 0) = PA. GQ: (6·9 + 16·1, 6·2 + 16·15) = (70, 252) → (18, 18) = SS.

Q36 · Scenario · Public/private keys

Bob's tender offer

Bob sends Alice a tender offer. Competitors must not read it, and Alice must be able to prove Bob sent it.

Q36a1 ptPublic/private keys

Bob signs the offer with:

( ) A) Alice's private key

( ) B) Bob's private key

( ) C) Alice's public key

( ) D) Bob's public key

Q36b1 ptPublic/private keys

Bob then encrypts it with:

( ) A) Bob's private key

( ) B) Bob's public key

( ) C) Alice's public key

( ) D) Alice's private key

Q36c1 ptPublic/private keys

Alice decrypts it with:

( ) A) Alice's public key

( ) B) Bob's public key

( ) C) Alice's private key

( ) D) Bob's private key

Q36d1 ptPublic/private keys

Alice verifies the signature with:

( ) A) Bob's private key

( ) B) Bob's public key

( ) C) Alice's public key

( ) D) Alice's private key

Q37 · Scenario · Public/private keys

A stolen private key

An attacker steals Alice's RSA private key.

Q37a1 ptPublic/private keys

Which messages can the attacker now read?

( ) A) Those encrypted with Bob's public key

( ) B) Only messages Alice wrote herself

( ) C) Those signed with Bob's private key

( ) D) Those encrypted with Alice's public key

Q37b1 ptPublic/private keys

What else can the attacker do?

( ) A) Forge Bob's digital signature

( ) B) Forge Alice's digital signature

( ) C) Change the CA's root key

( ) D) Read Bob's private messages

Q37c1 ptPublic/private keys

What should the CA do with Alice's certificate?

( ) A) Revoke it and list it on the CRL

( ) B) Let it run until it expires

( ) C) Send it again to the RA

( ) D) Renew it with the same keys

Q38 · Scenario · Past papers

Diffie-Hellman (past finals, not in the current slides)

The 221 finals asked Diffie-Hellman. Public values p = 23 and g = 5. Alice's secret a = 6, Bob's secret b = 15.

Q38a1 ptPast papers

Alice's public value A = g^a mod p?

 ____

A number or the calculation itself (like 100/10). Small rounding differences are accepted.

Q38b1 ptPast papers

Bob's public value B = g^b mod p?

 ____

A number or the calculation itself (like 100/10). Small rounding differences are accepted.

Q38c1 ptPast papers

Shared key K = B^a mod p (Bob gets the same with A^b)?

 ____

A number or the calculation itself (like 100/10). Small rounding differences are accepted.

### Short answer
14 points

Type the letters (or matrix). Show your pairs on paper first, then compare with the working.

Q39 · Hill cipher · 2 pts

Hill: encrypt HELP with K = [11 8; 3 7] (the slide key), using P × K mod 26.

____

Model answer
LGKL. HE = (7, 4) → (89, 84) → (11, 6) = LG. LP = (11, 15) → (166, 193) → (10, 11) = KL.

Q40 · Hill cipher · 2 pts

Hill: decrypt GXYI. K = [3 3; 2 5] and K⁻¹ = [15 17; 20 9] are given.

____

Model answer
EXAM. GX = (6, 23) → (550, 309) → (4, 23) = EX. YI = (24, 8) → (520, 480) → (0, 12) = AM.

Q41 · Hill cipher · 2 pts

Hill: encrypt CYBER with K = [11 8; 3 7] (the slide key). (Odd length.)

____

Model answer
QCXKWL. Pad to CYBERX. CY → (94, 184) → QC. BE → (23, 36) → XK. RX → (256, 297) → WL.

Q42 · Hill cipher · 2 pts

Hill: decrypt SEGG with the slide key's inverse K⁻¹ = [7 18; 23 11].

____

Model answer
KEYS. SE = (18, 4) → (218, 368) → (10, 4) = KE. GG = (6, 6) → (180, 174) → (24, 18) = YS.

Q43 · Hill cipher · 2 pts

Hill: encrypt TEST with K = [5 8; 17 3].

____

Model answer
HIXT. TE = (19, 4) → (163, 164) → (7, 8) = HI. ST = (18, 19) → (413, 201) → (23, 19) = XT.

Q44 · Hill cipher · 2 pts

Hill: find K⁻¹ for K = [3 3; 2 5]. Write it row by row.

____

Model answer
det = 9, det⁻¹ = 3. adj = [5 −3; −2 3]. K⁻¹ = 3 × adj = [15 −9; −6 9] ≡ [15 17; 20 9] (mod 26).

Q45 · Other ciphers · 1 pt

Caesar cipher: encrypt PSU with a shift of 3.

____

Model answer
SVX. P(15)+3 = 18 S, S(18)+3 = 21 V, U(20)+3 = 23 X.

Q46 · Other ciphers · 1 pt

One-time pad as shifts: encrypt HI with the key shifts (3, 7).

____

Model answer
KP. H(7)+3 = 10 K, I(8)+7 = 15 P.

0

## Questions with answers (7)

Answer numbers count from 0, matching the numbered options.

### 1

- title: Multiple choice
- short: MCQ
- note: Pick the best answer.
- items: 
  0. - type: mcq
     - q: When φ(n) = 60, which of these is NOT a valid RSA public exponent e?
     - options: e = 9 | e = 7 | e = 11 | e = 13
     - why: gcd(9, 60) = 3, so 9 shares a factor with φ(n). 7, 11 and 13 all have gcd 1 with 60.
     - tag: RSA
     - wrong: 
     - CORRECT ANSWER: e = 9
  1. - type: mcq
     - q: Which 2×2 matrix cannot be used as a Hill cipher key?
     - options: [2 4; 1 3] | [3 3; 2 5] | [11 8; 3 7] | [5 8; 17 3]
     - why: det [2 4; 1 3] = 6 − 4 = 2, which is even, so it has no inverse mod 26. The others have det 9, 1 and 9.
     - tag: Hill cipher
     - wrong: 
     - CORRECT ANSWER: [2 4; 1 3]
  2. - type: mcq
     - q: In the slide method (row vector × K), the first ciphertext number of the pair (p1, p2) is:
     - options: p1·k11 + p2·k21 | p1·k11 + p2·k12 | p1·k21 + p2·k22 | p1·k12 + p2·k22
     - why: Row × matrix: the pair multiplies the FIRST COLUMN of K, i.e. k11 and k21. Slide 37: (9, 20) gives 9·11 + 20·3.
     - tag: Hill cipher
     - wrong: 
     - CORRECT ANSWER: p1·k11 + p2·k21
  3. - type: mcq
     - q: Alice's public key is {e = 7, n = 77}. To send her M = 9 secretly, Bob computes:
     - options: 9^7 mod 77 | 9^43 mod 77 | 7^9 mod 77 | 9^7 mod 60
     - why: C = M^e mod n with the RECEIVER's public key: 9^7 mod 77 = 37.
     - tag: RSA
     - wrong: 
     - CORRECT ANSWER: 9^7 mod 77
  4. - type: mcq
     - q: Alice receives a message M with Bob's RSA signature S. How does she check it?
     - options: 
       0. S^e mod n with Bob's e
       1. S^d mod n with Bob's d
       2. S^e mod n with Alice's e
       3. S^d mod n with Alice's d
     - why: A signature is made with the signer's private d and checked with the signer's public e. She compares S^e mod n with M.
     - tag: Public/private keys
     - wrong: 
     - CORRECT ANSWER: S^e mod n with Bob's e
  5. - type: mcq
     - q: A 2×2 Hill cipher must encrypt the plaintext CAT. What do you do first?
     - options: Pad with X: CA TX | Drop T: CA only | Pad with A: CA TA | Encrypt T alone
     - why: Blocks must be full pairs, so a filler letter (X on the slides) is added: CA TX.
     - tag: Hill cipher
     - wrong: 
     - CORRECT ANSWER: Pad with X: CA TX
  6. - type: mcq
     - q: The RSA private exponent d is the number that satisfies:
     - options: e·d mod φ(n) = 1 | e·d mod n = 1 | e + d = φ(n) | d·n mod e = 1
     - why: d = e⁻¹ mod φ(n). Working mod n instead of φ(n) is the classic slip.
     - tag: RSA
     - wrong: 
     - CORRECT ANSWER: e·d mod φ(n) = 1
  7. - type: mcq
     - q: In the slide's Extended Euclidean table for finding d, the two columns start with:
     - options: φ(n), e and φ(n), 1 | n, e and n, 1 | φ(n), d and φ(n), 1 | p, q and n, 1
     - why: Left column φ(n) and e, right column φ(n) and 1. When the left reaches 1, the right holds d.
     - tag: RSA
     - wrong: 
     - CORRECT ANSWER: φ(n), e and φ(n), 1

### 2

- title: True or false
- short: True/false
- note: Decide whether each statement is true or false.
- items: 
  0. - type: tf
     - q: e = 2 can never be a valid RSA public exponent.
     - a: true
     - why: φ(n) = (p − 1)(q − 1) is always even, so gcd(2, φ(n)) is at least 2.
     - tag: RSA
  1. - type: tf
     - q: In RSA, d is calculated modulo n.
     - a: false
     - why: d is calculated modulo φ(n), not n.
     - tag: RSA
  2. - type: tf
     - q: e and d can be the same number: with p = 5 and q = 7, e = 5 gives d = 5.
     - a: true
     - why: φ = 24 and 5 × 5 = 25 = 24 + 1, so d = 5.
     - tag: RSA
  3. - type: tf
     - q: A 2×2 Hill key can be used only if its determinant has an inverse mod 26.
     - a: true
     - why: K⁻¹ = det⁻¹ × adj(K), so det must be odd and not 13.
     - tag: Hill cipher
  4. - type: tf
     - q: To decrypt a Hill ciphertext, you multiply it by the transpose of K.
     - a: false
     - why: You multiply by the INVERSE K⁻¹ (mod 26), not the transpose.
     - tag: Hill cipher
  5. - type: tf
     - q: To sign a message, Bob raises it to the power of his public exponent e.
     - a: false
     - why: Signing uses the private exponent: S = M^d mod n. Anyone verifies with e.
     - tag: Public/private keys

### 3

- title: Matching
- short: Matching
- note: Choose the matching item for each row.
- items: 
  0. - type: match
     - q: Match each RSA value to how it is calculated.
     - pairs: 
       0. n | p × q
       1. φ(n) | (p − 1)(q − 1)
       2. Ciphertext C | M^e mod n
       3. Decrypted M | C^d mod n
       4. Signature S | M^d mod n
       5. d | e⁻¹ mod φ(n)
     - extra: e · d mod n
     - tag: RSA
     - each: 0.5

### 4

- title: Ordering
- short: Ordering
- items: 
  0. - type: order
     - q: Put the RSA key generation steps in order.
     - items: 
       0. Choose two different primes p and q
       1. Calculate n = p × q
       2. Calculate φ(n) = (p − 1)(q − 1)
       3. Pick a prime e with gcd(e, φ(n)) = 1
       4. Find d = e⁻¹ mod φ(n) with the Euclid table
       5. Publish {e, n} and keep {d, n} private
     - tag: RSA
     - pts: 2

### 5

- title: Calculations
- short: Calculations
- note: Type the number, or the calculation itself.
- items: 
  0. - type: num
     - q: Warm-up: what is 212 mod 26?
     - answer: 4
     - work: 212 − 8 × 26 = 212 − 208 = 4.
     - tol: 0
     - tag: Mod arithmetic
     - pts: 1
  1. - type: num
     - q: Warm-up: what is −51 mod 60? (A negative value in the Euclid table.)
     - answer: 9
     - work: −51 + 60 = 9.
     - tol: 0
     - tag: Mod arithmetic
     - pts: 1
  2. - type: num
     - q: Hill, K = [11 8; 3 7] (the slide key). The plaintext pair GO = (6, 14). What is the FIRST ciphertext number after mod 26?
     - answer: 4
     - work: 6·11 + 14·3 = 66 + 42 = 108, and 108 − 4·26 = 4 (E).
     - tol: 0
     - tag: Hill cipher
     - pts: 1
  3. - type: num
     - q: Same pair GO with K = [11 8; 3 7] (the slide key). What is the SECOND ciphertext number after mod 26?
     - answer: 16
     - work: 6·8 + 14·7 = 48 + 98 = 146, and 146 − 5·26 = 16 (Q). So GO → EQ.
     - tol: 0
     - tag: Hill cipher
     - pts: 1
  4. - type: num
     - q: Hill: what is det K mod 26 for K = [3 3; 2 5]?
     - answer: 9
     - work: 3·5 − 3·2 = 15 − 6 = 9.
     - tol: 0
     - tag: Hill cipher
     - pts: 1
  5. - type: num
     - q: What is the inverse of 9 mod 26? (The number x with 9x mod 26 = 1.)
     - answer: 3
     - work: 9 × 3 = 27 = 26 + 1.
     - tol: 0
     - tag: Hill cipher
     - pts: 1
  6. - type: num
     - q: What is the inverse of 7 mod 26?
     - answer: 15
     - work: 7 × 15 = 105 = 4·26 + 1.
     - tol: 0
     - tag: Hill cipher
     - pts: 1
  7. - type: num
     - q: Hill: K = [5 8; 17 3]. What is the TOP-RIGHT entry of K⁻¹ (mod 26)?
     - answer: 2
     - work: det = 15 − 136 = −121 ≡ 9, det⁻¹ = 3. adj = [3 −8; −17 5], so top-right = 3 × (−8) = −24 ≡ 2. K⁻¹ = [9 2; 1 15].
     - tol: 0
     - tag: Hill cipher
     - pts: 2
  8. - type: num
     - q: RSA with p = 5, q = 11: what is the smallest valid prime e?
     - answer: 3
     - work: φ = 4 × 10 = 40 = 2³ · 5. 2 ✗, 3 ✓ (gcd(3, 40) = 1).
     - tol: 0
     - tag: RSA
     - pts: 1
  9. - type: num
     - q: RSA with p = 5, q = 11 and e = 3: find d.
     - answer: 27
     - work: Euclid: (40,3 | 40,1) q=13 → 1 | 40 − 13 = 27. Check 3 × 27 = 81 = 2·40 + 1.
     - tol: 0
     - tag: RSA
     - pts: 2
  10. - type: num
     - q: RSA with φ(n) = 72 (p = 7, q = 13): what is the smallest valid prime e?
     - answer: 5
     - work: 72 = 2³ · 3². 2 ✗ 3 ✗ 5 ✓.
     - tol: 0
     - tag: RSA
     - pts: 1
  11. - type: num
     - q: Alice's private exponent is d = 103 with p = 11 and q = 13. Calculate her public exponent e.
     - answer: 7
     - work: φ = 120. Euclid with 103: (120,103 | 120,1) q=1 → 17 | 119; (103,17 | 1,119) q=6 → 1 | 1 − 714 = −713 → 7. Check 7 × 103 = 721 = 6·120 + 1.
     - tol: 0
     - tag: RSA
     - pts: 2
  12. - type: num
     - q: Slide Example 2: PR = {d = 3, n = 33}. Decrypt C = 29.
     - answer: 2
     - work: 29 ≡ −4 (mod 33). (−4)³ = −64 ≡ −64 + 66 = 2.
     - tol: 0
     - tag: RSA
     - pts: 1
  13. - type: num
     - q: RSA with p = 5, q = 13, e = 5. Encrypt M = 6.
     - answer: 41
     - work: n = 65. 6² = 36, 6⁴ = 36² = 1296 ≡ 61, 6⁵ = 61 · 6 = 366 ≡ 366 − 325 = 41.
     - tol: 0
     - tag: RSA
     - pts: 2
  14. - type: num
     - q: Past final (221 B): p = 5, q = 7, e = 5. Sign M = 2. What is S?
     - answer: 32
     - work: n = 35, φ = 24, d = 5 (25 = 24 + 1). S = 2⁵ mod 35 = 32.
     - tol: 0
     - tag: RSA
     - pts: 2
  15. - type: num
     - q: Bob signs M = 4 with p = 3, q = 11, e = 3. What is the signature S?
     - answer: 16
     - work: n = 33, φ = 20, d = 7 (21 = 20 + 1). 4² = 16, 4⁴ = 256 ≡ 25, 4⁷ = 25·16·4 = 1600 ≡ 16. Verify 16³ = 4096 ≡ 4.
     - tol: 0
     - tag: Public/private keys
     - pts: 2
  16. - type: num
     - q: Slide signature example: Bob's public key is {e = 5, n = 91}. Alice receives S = 33. What message does verification give?
     - answer: 24
     - work: 33² = 1089 ≡ 88 ≡ −3. 33⁴ ≡ 9. 33⁵ ≡ 9 · 33 = 297 ≡ 297 − 273 = 24.
     - tol: 0
     - tag: Public/private keys
     - pts: 2

### 6

- title: Scenarios
- short: Scenarios
- note: Read each case, then answer its parts.
- items: 
  0. - type: scenario
     - title: RSA from scratch
     - tag: RSA
     - text: Bob builds an RSA key pair with p = 7 and q = 11, then Alice sends him M = 9.
     - parts: 
       0. - type: num
          - q: n = ?
          - answer: 77
          - work: 7 × 11 = 77.
          - tol: 0
          - tag: RSA
          - pts: 1
       1. - type: num
          - q: φ(n) = ?
          - answer: 60
          - work: 6 × 10 = 60.
          - tol: 0
          - tag: RSA
          - pts: 1
       2. - type: num
          - q: Smallest valid prime e = ?
          - answer: 7
          - work: 60 = 2² · 3 · 5, so 2, 3, 5 fail and 7 is the first prime that works.
          - tol: 0
          - tag: RSA
          - pts: 1
       3. - type: num
          - q: d = ? (use the Euclid table)
          - answer: 43
          - work: (60,7 | 60,1) q=8 → 4 | 52; (7,4 | 1,52) q=1 → 3 | −51 → 9; (4,3 | 52,9) q=1 → 1 | 43.
          - tol: 0
          - tag: RSA
          - pts: 2
       4. - type: num
          - q: Ciphertext C for M = 9?
          - answer: 37
          - work: 9² ≡ 4, 9⁴ ≡ 16, 9⁷ = 16 · 4 · 9 = 576 ≡ 576 − 539 = 37.
          - tol: 0
          - tag: RSA
          - pts: 2
  1. - type: scenario
     - title: Hill decryption with K⁻¹ given
     - tag: Hill cipher
     - text: K = [5 8; 17 3] and K⁻¹ = [9 2; 1 15] are given. Decrypt the ciphertext XQGQ using row × K⁻¹, mod 26.
     - parts: 
       0. - type: num
          - q: Check the inverse: top-left entry of K × K⁻¹, mod 26?
          - answer: 1
          - work: 5·9 + 8·1 = 53 = 2·26 + 1.
          - tol: 0
          - tag: Hill cipher
          - pts: 1
       1. - type: num
          - q: XQ = (23, 16). First number of (23, 16) × K⁻¹ BEFORE mod 26?
          - answer: 223
          - work: 23·9 + 16·1 = 207 + 16 = 223.
          - tol: 0
          - tag: Hill cipher
          - pts: 1
       2. - type: num
          - q: That number after mod 26?
          - answer: 15
          - work: 223 − 8·26 = 15 (P).
          - tol: 0
          - tag: Hill cipher
          - pts: 1
       3. - type: short
          - q: Write the full plaintext.
          - rubric: 
            0. 0. Answer: PASS
               1. pass | pa ss
          - model: PASS. XQ: (223, 286) → (15, 0) = PA. GQ: (6·9 + 16·1, 6·2 + 16·15) = (70, 252) → (18, 18) = SS.
          - pts: 2
          - need: 1
          - tag: Hill cipher
          - rows: 2
  2. - type: scenario
     - title: Bob's tender offer
     - tag: Public/private keys
     - text: Bob sends Alice a tender offer. Competitors must not read it, and Alice must be able to prove Bob sent it.
     - parts: 
       0. - type: mcq
          - q: Bob signs the offer with:
          - options: Bob's private key | Bob's public key | Alice's public key | Alice's private key
          - why: Sign as yourself with your own private key.
          - tag: Public/private keys
          - wrong: 
          - CORRECT ANSWER: Bob's private key
       1. - type: mcq
          - q: Bob then encrypts it with:
          - options: Alice's public key | Alice's private key | Bob's private key | Bob's public key
          - why: Encrypt to someone with their public key.
          - tag: Public/private keys
          - wrong: 
          - CORRECT ANSWER: Alice's public key
       2. - type: mcq
          - q: Alice decrypts it with:
          - options: Alice's private key | Alice's public key | Bob's public key | Bob's private key
          - why: Only the matching private key opens what her public key locked.
          - tag: Public/private keys
          - wrong: 
          - CORRECT ANSWER: Alice's private key
       3. - type: mcq
          - q: Alice verifies the signature with:
          - options: Bob's public key | Bob's private key | Alice's private key | Alice's public key
          - why: Anyone checks Bob's signature with Bob's public key.
          - tag: Public/private keys
          - wrong: 
          - CORRECT ANSWER: Bob's public key
  3. - type: scenario
     - title: A stolen private key
     - tag: Public/private keys
     - text: An attacker steals Alice's RSA private key.
     - parts: 
       0. - type: mcq
          - q: Which messages can the attacker now read?
          - options: 
            0. Those encrypted with Alice's public key
            1. Those encrypted with Bob's public key
            2. Those signed with Bob's private key
            3. Only messages Alice wrote herself
          - why: Alice's private key opens anything that was encrypted to her with her public key.
          - tag: Public/private keys
          - wrong: 
          - CORRECT ANSWER: Those encrypted with Alice's public key
       1. - type: mcq
          - q: What else can the attacker do?
          - options: 
            0. Forge Alice's digital signature
            1. Forge Bob's digital signature
            2. Read Bob's private messages
            3. Change the CA's root key
          - why: Signing needs the private key, so the attacker can now sign as Alice.
          - tag: Public/private keys
          - wrong: 
          - CORRECT ANSWER: Forge Alice's digital signature
       2. - type: mcq
          - q: What should the CA do with Alice's certificate?
          - options: 
            0. Revoke it and list it on the CRL
            1. Renew it with the same keys
            2. Let it run until it expires
            3. Send it again to the RA
          - why: A compromised private key means revocation. The CRL lists revoked certificates by serial number.
          - tag: Public/private keys
          - wrong: 
          - CORRECT ANSWER: Revoke it and list it on the CRL
  4. - type: scenario
     - title: Diffie-Hellman (past finals, not in the current slides)
     - tag: Past papers
     - text: The 221 finals asked Diffie-Hellman. Public values p = 23 and g = 5. Alice's secret a = 6, Bob's secret b = 15.
     - parts: 
       0. - type: num
          - q: Alice's public value A = g^a mod p?
          - answer: 8
          - work: 5² = 25 ≡ 2, 5⁴ ≡ 4, 5⁶ = 4 · 2 = 8.
          - tol: 0
          - tag: Past papers
          - pts: 1
       1. - type: num
          - q: Bob's public value B = g^b mod p?
          - answer: 19
          - work: 5⁸ ≡ 16, 5¹⁵ = 5⁸ · 5⁴ · 5² · 5 = 16·4·2·5 = 640 ≡ 640 − 621 = 19.
          - tol: 0
          - tag: Past papers
          - pts: 1
       2. - type: num
          - q: Shared key K = B^a mod p (Bob gets the same with A^b)?
          - answer: 2
          - work: 19 ≡ −4, (−4)⁶ = 4096 ≡ 4096 − 4094 = 2.
          - tol: 0
          - tag: Past papers
          - pts: 1

### 7

- title: Short answer
- short: Short answer
- note: Type the letters (or matrix). Show your pairs on paper first, then compare with the working.
- items: 
  0. - type: short
     - q: Hill: encrypt HELP with K = [11 8; 3 7] (the slide key), using P × K mod 26.
     - rubric: 
       0. 0. Answer: LGKL
          1. lgkl | lg kl
     - model: LGKL. HE = (7, 4) → (89, 84) → (11, 6) = LG. LP = (11, 15) → (166, 193) → (10, 11) = KL.
     - pts: 2
     - need: 1
     - tag: Hill cipher
     - rows: 2
  1. - type: short
     - q: Hill: decrypt GXYI. K = [3 3; 2 5] and K⁻¹ = [15 17; 20 9] are given.
     - rubric: 
       0. 0. Answer: EXAM
          1. exam | ex am
     - model: EXAM. GX = (6, 23) → (550, 309) → (4, 23) = EX. YI = (24, 8) → (520, 480) → (0, 12) = AM.
     - pts: 2
     - need: 1
     - tag: Hill cipher
     - rows: 2
  2. - type: short
     - q: Hill: encrypt CYBER with K = [11 8; 3 7] (the slide key). (Odd length.)
     - rubric: 
       0. 0. Answer: QCXKWL
          1. qcxkwl | qc xk wl
     - model: QCXKWL. Pad to CYBERX. CY → (94, 184) → QC. BE → (23, 36) → XK. RX → (256, 297) → WL.
     - pts: 2
     - need: 1
     - tag: Hill cipher
     - rows: 2
  3. - type: short
     - q: Hill: decrypt SEGG with the slide key's inverse K⁻¹ = [7 18; 23 11].
     - rubric: 
       0. 0. Answer: KEYS
          1. keys | ke ys
     - model: KEYS. SE = (18, 4) → (218, 368) → (10, 4) = KE. GG = (6, 6) → (180, 174) → (24, 18) = YS.
     - pts: 2
     - need: 1
     - tag: Hill cipher
     - rows: 2
  4. - type: short
     - q: Hill: encrypt TEST with K = [5 8; 17 3].
     - rubric: 
       0. 0. Answer: HIXT
          1. hixt | hi xt
     - model: HIXT. TE = (19, 4) → (163, 164) → (7, 8) = HI. ST = (18, 19) → (413, 201) → (23, 19) = XT.
     - pts: 2
     - need: 1
     - tag: Hill cipher
     - rows: 2
  5. - type: short
     - q: Hill: find K⁻¹ for K = [3 3; 2 5]. Write it row by row.
     - rubric: 
       0. 0. Top row 15 17
          1. 15 17 | 15, 17 | 15,17
       1. 0. Bottom row 20 9
          1. 20 9 | 20, 9 | 20,9
     - model: det = 9, det⁻¹ = 3. adj = [5 −3; −2 3]. K⁻¹ = 3 × adj = [15 −9; −6 9] ≡ [15 17; 20 9] (mod 26).
     - pts: 2
     - need: 2
     - tag: Hill cipher
     - rows: 2
  6. - type: short
     - q: Caesar cipher: encrypt PSU with a shift of 3.
     - rubric: 
       0. 0. Answer: SVX
          1. svx | sv x
     - model: SVX. P(15)+3 = 18 S, S(18)+3 = 21 V, U(20)+3 = 23 X.
     - pts: 1
     - need: 1
     - tag: Other ciphers
     - rows: 2
  7. - type: short
     - q: One-time pad as shifts: encrypt HI with the key shifts (3, 7).
     - rubric: 
       0. 0. Answer: KP
          1. kp | kp
     - model: KP. H(7)+3 = 10 K, I(8)+7 = 15 P.
     - pts: 1
     - need: 1
     - tag: Other ciphers
     - rows: 2
