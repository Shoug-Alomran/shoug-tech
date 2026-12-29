# Chapter 5 Quiz - Cryptography

Course: CYS401  
Source: docs/academics/cybersecurity/cys401/exams/05-chapter-5-quiz/chapter-5-quiz.html

## Paper

🔑

### Foundations & Basic Concepts

Questions 1 - 7

 Question 1Multiple Choice

 Cryptography can protect which TWO of the three CIA properties?

-  A Confidentiality and Availability

-  B Integrity and Availability

-  C Confidentiality and Integrity

-  D All three: Confidentiality, Integrity, and Availability

 Question 2Short Answer

 What is cryptanalysis? How is it different from cryptography?

  ____

 Question 3True / False

 According to Kerckhoffs's Principle, the encryption algorithm must be kept secret - only the key is known publicly.

-  ✅ True

-  ❌ False

 Question 4Multiple Choice

 Given the encryption notation, if Alice sends Bob a message using symmetric encryption, which statement is correct?

-  A Alice uses a public key to encrypt; Bob uses a private key to decrypt

-  B Dk(Ek(P)) = P - both use the same shared secret key K

-  C The ciphertext length is always shorter than the plaintext

-  D The decryption key is always different from the encryption key

 Question 5Short Answer

 What is the field that combines both cryptography and cryptanalysis called?

  ____

 Question 6Multiple Choice

 Cryptosystems are classified along three independent dimensions. Which of the following is NOT one of them?

-  A Number of keys used

-  B Type of operation (substitution or transposition)

-  C Way the plaintext is processed (block or stream)

-  D Length of the plaintext message

 Question 7True / False

 Symmetric encryption is approximately 30,000 times faster than asymmetric (public-key) encryption.

-  ✅ True

-  ❌ False

🔤

### Classical Substitution Ciphers

Questions 8 - 15

 Question 8Multiple Choice

 In the Caesar Cipher with shift n=14, encrypting the letter 'a' (position 0) gives which result?

 En(x) = (x + n) mod 26 | Dn(x) = (x − n) mod 26

-  A O (position 14)

-  B N (position 13)

-  C P (position 15)

-  D A (position 0)

 Question 9Short Answer

 Scenario: Using Caesar Cipher with shift n=3, encrypt the word "CAT". Use the formula En(x) = (x + 3) mod 26. A=0, B=1, C=2, D=3, E=4, F=5, G=6...

  ____

 Question 10True / False

 ROT13 is a special case of the Caesar Cipher with a shift of 13, and applying it twice to a message returns the original plaintext.

-  ✅ True

-  ❌ False

 Question 11Multiple Choice

 In a Keyword Cipher using keyword "PSU IS MY CHOICE", what is the FIRST step before building the cipher alphabet?

-  A Reverse the keyword letters

-  B Remove repeated/duplicate letters from the keyword

-  C Sort the keyword letters alphabetically

-  D Convert the keyword to numbers then back to letters

 Question 12Short Answer

 What statistical technique is used to attack substitution ciphers by exploiting the fact that letters in natural language appear with different frequencies?

  ____

 Question 13Multiple Choice

 The Playfair Cipher is more secure than a monoalphabetic cipher because it encrypts digrams (letter pairs). How many possible digrams are there?

-  A 26 (same as monoalphabetic)

-  B 52 (26 × 2)

-  C 676 (26 × 26)

-  D 1,352 (26 × 52)

 Question 14Short Answer

 In the Playfair Cipher, what do you insert between two repeated letters in a plaintext pair? (E.g., what happens to "LL" in HELLO?)

  ____

 Question 15True / False

 The One-Time Pad is the only type of substitution cipher that is theoretically unbreakable, because every ciphertext is equally likely for any plaintext.

-  ✅ True

-  ❌ False

🔀

### Transposition & Modern Block Ciphers

Questions 16 - 22

 Question 16Multiple Choice

 In a transposition cipher, what happens to the plaintext characters?

-  A Each character is replaced by a different character

-  B Characters retain their form but change their positions

-  C Characters are converted to numbers and scrambled

-  D Characters are deleted and replaced with symbols

 Question 17Short Answer

 What are the two specific numbers associated with DES - its block size and key size?

  ____

 Question 18Multiple Choice

 Triple DES (3DES) uses the pattern Encrypt-Decrypt-Encrypt with three keys. What is its effective key length?

-  A 56 bits (same as DES)

-  B 112 bits

-  C 168 bits (3 × 56-bit keys)

-  D 256 bits

 Question 19True / False

 AES (Advanced Encryption Standard) uses 128-bit blocks and supports key lengths of 128, 192, or 256 bits.

-  ✅ True

-  ❌ False

 Question 20Multiple Choice

 When encrypting a block cipher, if the last block of plaintext is too short, what must be done?

-  A Discard the last block

-  B Add padding to fill the block to the required size

-  C Encrypt it as a stream cipher instead

-  D Repeat the previous block's ciphertext

 Question 21Short Answer

 In CBC (Cipher Block Chaining) mode, what is the first block XOR'd with before encryption begins?

  ____

 Question 22Multiple Choice

 Which block cipher mode can be performed in parallel and can recover from dropped blocks?

-  A ECB (Electronic Code Book)

-  B CBC (Cipher Block Chaining)

-  C CFB (Cipher Feedback)

-  D CTR (Counter Mode)

🧮

### Hill Cipher & Vigenère

Questions 23 - 26

 Question 23Multiple Choice

 The Hill Cipher's main strength over monoalphabetic ciphers is that it:

-  A Uses a longer key length

-  B Encrypts one letter at a time

-  C Completely hides single-letter frequencies, making it secure against ciphertext-only attacks

-  D Uses the same key for encryption and decryption without matrix math

 Question 24Short Answer

 In the Hill Cipher, what mathematical operation is used to decrypt? (What key is used instead of the original key matrix K?)

  ____

 Question 25Multiple Choice

 In the Vigenère Cipher, if the keyword is shorter than the plaintext, what happens?

-  A The cipher stops encrypting after the keyword ends

-  B The keyword is repeated to match the plaintext length

-  C The remaining letters are encrypted with a Caesar shift of 0

-  D A new random keyword is generated for the remaining letters

 Question 26True / False

 In the Hill Cipher example from the slides, encrypting "july" with key matrix [11 8 / 3 7] gives the ciphertext "DELW".

-  ✅ True

-  ❌ False

⚔️

### Cryptanalysis Attacks & Brute Force

Questions 27 - 30

 Question 27Multiple Choice

 In a Chosen Plaintext Attack, what advantage does the attacker have over a Known Plaintext Attack?

-  A The attacker has only ciphertext and no plaintext

-  B The attacker already knows the secret key

-  C The attacker can choose their own plaintexts to encrypt and observe the resulting ciphertexts

-  D The attacker can only observe communications, not interact with the system

 Question 28Short Answer

 Scenario: An attacker intercepts several encrypted messages between Alice and Bob. The attacker has ONLY the ciphertext - no plaintext, no ability to encrypt or decrypt their own messages. What type of attack is this?

  ____

 Question 29Multiple Choice

 Based on the brute force table from the slides, approximately how long would it take to break a 56-bit DES key at 1 million decryptions per microsecond?

-  A About 35 minutes

-  B About 2 milliseconds

-  C About 10 hours

-  D About 1,142 years

 Question 30Short Answer

 In a Chosen Ciphertext Attack, what is the ultimate goal of the attacker - what are they trying to find?

  ____

0

/ 30

-

### -

-

0

Correct

0

Wrong

0%

Score

## Answer key

- q1: Option C is correct. Cryptography can protect Confidentiality (by making data unreadable to unauthorized parties) and Integrity (by detecting unauthorized changes). It CANNOT protect Availability - a denial-of-service attack can make encrypted data inaccessible regardless of how strong the encryption is.
- q4: Option B is correct. In symmetric encryption, the same secret key K is used for both encryption and decryption. The mathematical property is Dk(Ek(P)) = P - applying decryption after encryption returns the original plaintext. Plaintext length is typically the SAME as ciphertext length, not shorter.
- q6: Option D is correct. The three classification dimensions from the slides are: (1) Number of keys (symmetric vs asymmetric), (2) Type of operation (substitution or transposition), (3) Way plaintext is processed (block vs stream). The length of the plaintext message is NOT one of the three classification dimensions.
- q8: Option A is correct. En(x) = (x + n) mod 26. For "a" (position 0) with n=14: E14(0) = (0 + 14) mod 26 = 14, which corresponds to the letter "O" (A=0, B=1, ..., O=14). The slides confirm this: E(a)=1+14 mod 26 = 15... wait, note the slides use 1-indexed - but position 14 maps to O.
- q11: Option B is correct. In a Keyword Cipher, the first step is to remove all repeated (duplicate) letters from the keyword. For "PSU IS MY CHOICE": keeping only unique letters in order gives P,S,U,I,M,Y,C,H,O,E. Then the remaining alphabet letters are appended in order. This creates the substitution table.
- q13: Option C is correct. A digram is a pair of letters. With 26 letters in the alphabet, there are 26 × 26 = 676 possible digrams. This means a frequency analysis attack would need a 676-entry frequency table instead of just 26. Combined with much more ciphertext needed, Playfair provides significantly better security - though it was still eventually broken in WW1.
- q16: Option B is correct. In a transposition (permutation) cipher, the characters RETAIN their plaintext form - the actual letters do not change. Only their POSITIONS change. The text is organized into a 2D table and columns are rearranged according to a key. This is different from substitution where characters are replaced.
- q18: Option C is correct. 3DES uses three separate 56-bit DES keys (KA, KB, KC) giving 3 × 56 = 168 bits total. The operation is: C = Ekc(Dkb(Eka(P))). Note: the "true" cryptographic strength is considered 112 bits due to meet-in-the-middle attacks, but the nominal key length is 168 bits. It is backward compatible with DES when KA=KB=KC.
- q20: Option B is correct. Block ciphers require the plaintext length n to be a multiple of the block size b. When the last block is too short, it must be padded. Importantly, padding must be unambiguous - you cannot just add zeros. The slides give an example: "Roberto" (7 bytes) becomes "Roberto9"-(8-bytes-for-a-64-bit/8-byte-block),-where-9-indicates-1-byte-of-padding-was-added.
- q22: Option-D-is-correct.-CTR-(Counter-Mode)-can-be-performed-in-PARALLEL-because-each-block-uses-an-independent-counter-value-Vi-=-Ek(s-+-i-1).-Unlike-CBC-or-CFB,-CTR-does-not-chain-blocks,-so-any-block-can-be-encrypted/decrypted-independently.-This-also-means-it-can-recover-from-dropped-blocks,-which-chaining-modes-cannot.
- q23: Option C is correct. The Hill Cipher's key strength is that it completely hides single-letter frequencies, making it secure against ciphertext-only (frequency analysis) attacks. A larger key matrix hides more frequency information. This is because each ciphertext letter depends on multiple plaintext letters simultaneously through matrix multiplication.
- q25: Option B is correct. In the Vigenère Cipher, the keyword is repeated as many times as needed to match the length of the plaintext. Example from slides: keyword "AYUSH" (5 letters) repeated to match 13-letter plaintext "GEEKSFORGEEKS" becomes "AYUSHAYUSHAYU".-The-key-column-intersects-with-the-plaintext-row-in-the-Vigenère-square-to-produce-each-cipher-letter.
- q27: Option C is correct. In a Known Plaintext Attack, the attacker has some plaintext-ciphertext pairs but cannot control which ones. In a Chosen Plaintext Attack, the attacker can CHOOSE which plaintexts to encrypt - giving them much more power to probe the cipher. This is possible when the attacker has access to an encryption box or can submit plaintexts to the key owner for encryption.
- q29: Option-C-is-correct.-From-the-brute-force-table-in-the-slides:-for-a-56-bit-DES-key-at-10^6-decryptions/µs,-the-time-required-is-10.01-hours.-At-just-1-decryption/µs-it-would-be-2^55-µs-≈-1,142-years.-At-1-million/µs-it-shrinks-to-~10-hours- - -which-is-why-DES-is-considered-broken.-Compare:-AES-128-at-1-million/µs-would-still-take-5.4-×-10^18-years!
