# CYS401 - Chapter 6 Quiz

Course: CYS401  
Source: docs/academics/cybersecurity/cys401/exams/06-chapter-6-quiz/chapter-6-quiz.html

## Paper

Section A

Multiple Choice

 Select the best answer for each question.

 Q1Multiple Choice

What is RSA named after?

 ARandom Secure Algorithm

 BRivest, Shamir, and Adleman

 CRobust Symmetric Architecture

 DRoot Security Authority

 Q2Multiple Choice

 In RSA, which component is shared between both the public key and the private key?

 AThe private exponent d

 BThe public exponent e

 CThe modulus n

 DThe Euler totient φ(n)

 Q3Multiple Choice

 To encrypt a message for Bob using RSA, Alice should use:

 AAlice's private key

 BBob's private key

 CBob's public key

 DAlice's public key

 Q4Multiple Choice

 To create a digital signature, the sender uses:

 AReceiver's public key

 BSender's public key

 CReceiver's private key

 DSender's private key

 Q5Multiple Choice

 Why would a Certification Authority (CA) revoke a digital certificate?

 AThe user's public key has been compromised

 BThe user moved to a new location

 CThe user's private key has been compromised

 DThe certificate's hash algorithm is outdated

 Q6Multiple Choice

 Which best describes a Certification Authority (CA)?

 AAn organization that issues private keys and corresponding algorithms

 BAn organization that validates encryption processes

 CAn organization that verifies encryption keys

 DAn organization that issues certificates

 Q7Multiple Choice

 The security of RSA is based on the computational difficulty of:

 ASolving discrete logarithms

 BFactoring large numbers into their prime components

 CReversing SHA-256 hashes

 DBreaking symmetric encryption keys

 Q8Multiple Choice

 Which of the following provides non-repudiation?

 AHash function alone

 BMessage Authentication Code (MAC)

 CDigital Signature

 DSymmetric encryption

 Q9Multiple Choice

 In the first step of RSA key generation, what are p and q?

 ARandom integers greater than 1000

 BTwo distinct prime numbers

 CThe public and private exponents

 DHash values of the message

 Q10Multiple Choice

 In PKI, which component stores certificates and Certificate Revocation Lists (CRLs) in a publicly accessible database?

 ACertification Authority (CA)

 BRegistration Authority (RA)

 CRepository

 DDigital Certificate

 Section B

True or False

 Decide whether each statement is TRUE or FALSE.

 Q11True / False

 Asymmetric key cryptography uses the same key for both encryption and decryption.

✅ True

❌ False

 Q12True / False

 A digital signature provides non-repudiation, meaning the sender cannot deny having signed the message.

✅ True

❌ False

 Q13True / False

 SHA-1 is currently the recommended hashing algorithm for security-critical applications because it produces a 512-bit digest.

✅ True

❌ False

 Q14True / False

 The modulus n appears in both the RSA public key and the RSA private key.

✅ True

❌ False

 Q15True / False

 A Message Authentication Code (MAC) provides non-repudiation because it proves exactly who sent the message.

✅ True

❌ False

 Section C

Short Answer

 Type your answer. Smart keyword detection will grade your response - no need to be word-perfect, but include the key concepts.

 Q16Short Answer

 What is the main idea behind asymmetric-key cryptography? What mathematical concept does it rely on?

____

 Q17Short Answer

 What is a Digital Certificate? Who creates it, and what problem does it solve?

____

 Q18Short Answer

 What is a Certificate Revocation List (CRL) and how are revoked certificates identified within it?

____

 Q19Short Answer

 Explain the difference between a hash function and a MAC (Message Authentication Code). What extra security does MAC provide?

____

 Q20Short Answer

 Describe the role of the Registration Authority (RA) in a PKI system. How does it differ from the Certification Authority (CA)?

____

 Section D

RSA Calculation

 Work through RSA calculations step by step. Enter numerical answers.

 Q21Calculation

Given p = 3 and q = 11, calculate n and φ(n).

 p = 3, q = 11 n = p × q = ? φ(n) = (p−1)(q−1) = ?

____

 Q22Calculation

 Using the RSA setup where p=3, q=11, e=7, d=3, n=33: encrypt the message M=2.

 Encryption formula: C = M^e mod n C = 2^7 mod 33 = ?

____

 Q23Calculation

 Using the same RSA setup (d=3, n=33), decrypt the ciphertext C=29.

 Decryption formula: M = C^d mod n M = 29^3 mod 33 = ?

____

 Section E

Concept Application

 Apply your knowledge to real-world scenarios.

 Q24Short Answer

 Alice wants to send Bob a message that is both encrypted (confidential) AND digitally signed. Describe step by step which keys she uses and in what order.

____

 Q25Short Answer

 Bob receives a digitally signed document from Alice. Explain how Bob verifies the signature and what it proves if the verification succeeds.

____

🏆

Quiz Complete!

## Answer key

- 1: 
  - type: mc
  - correct: B
  - explanation: RSA stands for Rivest, Shamir, and Adleman - the three MIT researchers who invented it in 1977. It is the most widely used public-key cryptosystem.
- 2: 
  - type: mc
  - correct: C
  - explanation: The modulus n (= p × q) is common to both keys. The public key is the pair {e, n} and the private key is the pair {d, n}. Only d is kept secret; n and e are public.
- 3: 
  - type: mc
  - correct: C
  - explanation: To encrypt a message FOR someone, you use the RECEIVER'S public key. Bob's public key is openly available. Only Bob can decrypt because only he has the corresponding private key.
- 4: 
  - type: mc
  - correct: D
  - explanation: To CREATE a digital signature, you use the SENDER'S private key. This proves the message came from you because only you possess your private key. Verification uses your public key.
- 5: 
  - type: mc
  - correct: C
  - explanation: A CA revokes a certificate when the owner's PRIVATE KEY is compromised. If the private key leaks, anyone can impersonate the owner, so the certificate is no longer trustworthy. Moving locations or compromising the public key are not revocation reasons.
- 6: 
  - type: mc
  - correct: D
  - explanation: A CA is an organization that issues digital certificates - this is its primary function. It is a trusted third party, but its core role is issuing and managing certificates, not validating encryption processes or verifying keys directly.
- 7: 
  - type: mc
  - correct: B
  - explanation: RSA security relies on the Integer Factorization Problem: it is easy to multiply two large primes (p × q = n) but computationally infeasible to reverse - i.e., to factor n back into p and q. This asymmetry is what makes RSA secure.
- 8: 
  - type: mc
  - correct: C
  - explanation: Digital Signatures provide non-repudiation because they use the sender's private key - only one person possesses it. A hash alone has no key, so anyone could compute it. A MAC uses a shared secret key, so either party could have created it - no non-repudiation.
- 9: 
  - type: mc
  - correct: B
  - explanation: In RSA key generation, p and q must be two DISTINCT PRIME NUMBERS. Their product n = p × q forms the modulus. The security relies on the difficulty of factoring n back into these primes.
- 10: 
  - type: mc
  - correct: C
  - explanation: The Repository is a publicly accessible database that stores issued certificates and Certificate Revocation Lists (CRLs). The CA issues them; the RA validates identities; the repository stores and distributes them.
- 11: 
  - type: tf
  - correct: F
  - explanation: FALSE. Asymmetric cryptography uses TWO DIFFERENT keys - a public key and a private key. Using the same key for both encryption and decryption describes SYMMETRIC cryptography. The key distinction between the two types is precisely this.
- 12: 
  - type: tf
  - correct: T
  - explanation: TRUE. Non-repudiation is a key property of digital signatures. Because the sender's PRIVATE key is used to sign, and only they possess it, they cannot later deny having signed the message. This is one of the four security services PKI provides.
- 13: 
  - type: tf
  - correct: F
  - explanation: FALSE - for two reasons: (1) SHA-1 produces a 160-bit digest, NOT 512-bit. SHA-512 produces 512 bits. (2) SHA-1 is DEPRECATED and vulnerable to collision attacks. The recommended standards today are SHA-256 (from SHA-2) or SHA-3.
- 14: 
  - type: tf
  - correct: T
  - explanation: TRUE. The modulus n is computed as p × q and is included in BOTH keys. Public key = {e, n}. Private key = {d, n}. Because n is part of the public key, it is known to everyone. The secrecy comes from keeping d hidden.
- 15: 
  - type: tf
  - correct: F
  - explanation: FALSE. A MAC does NOT provide non-repudiation. A MAC uses a SHARED SECRET key, meaning both the sender and receiver know the key - either party could have created the MAC. Non-repudiation requires asymmetric keys (digital signatures) so only one party could have signed.
- 16: 
  - type: sa
  - keywords: 
    0. trapdoor | one-way | one way | owf
    1. asymmetric | public key | public-key
    2. easy | compute | forward
    3. hard | difficult | infeasible | reverse | factor
  - minMatch: 2
  - correctAnswer: The main idea is the trapdoor one-way function. It is a function that is easy to compute in one direction (e.g., multiply two primes p × q = n) but computationally infeasible to reverse (factor n back to p and q) without knowing a secret "trapdoor" (the private key).
  - explanation: The trapdoor one-way function is what makes asymmetric cryptography possible. "One-way" means easy to compute forward but hard to reverse. The "trapdoor" is the private key - it makes the reverse easy for the key holder but impossible for everyone else. RSA uses prime factorization as its trapdoor.
- 17: 
  - type: sa
  - keywords: 
    0. certificate | cert
    1. public key | public-key
    2. ca | certification authority | trusted third party | trusted
    3. identity | authenticate | authentication | proof | belong
  - minMatch: 2
  - correctAnswer: A Digital Certificate is an X.509 data structure that binds a public key to an identity (name). It is created and signed by a Certification Authority (CA) - a trusted third party. It solves the problem of knowing whether a public key truly belongs to who you think it does, preventing man-in-the-middle impersonation.
  - explanation: The-key-problem:-anyone-can-generate-a-public/private-key-pair-and-claim-to-be-Alice.-A-digital-certificate-solves-this-by-having-a-trusted-CA-verify-Alice's identity and sign a document containing "Alice's name + Alice's public key." Since the CA is trusted, anyone who trusts the CA now trusts that the key belongs to Alice.
- 18: 
  - type: sa
  - keywords: 
    0. crl | revocation list | revoked | revoke
    1. serial | serial number
    2. ca | certification authority
    3. published | distributed | database
  - minMatch: 2
  - correctAnswer: A Certificate Revocation List (CRL) is a list periodically published by the CA containing certificates that have been revoked before their expiry date. Revoked certificates are identified by their unique serial number. The CRL is distributed via a known web URL or from the CA's X.500 directory.
  - explanation: Think of a CRL like a blacklist of certificates. If a private key is compromised, the corresponding certificate is added to the CRL. Anyone verifying a certificate must check the CRL first. Each revoked entry is identified by serial number (not the certificate's content) as defined in the X.509 standard.
- 19: 
  - type: sa
  - keywords: 
    0. hash | hashing | one-way
    1. mac | message authentication | secret key | shared key
    2. integrity
    3. authenticity | authentic | authentication | key
  - minMatch: 2
  - correctAnswer: A hash function is a one-way mathematical function that produces a fixed-length digest from any input - it verifies integrity only (message not tampered). A MAC (Message Authentication Code) is a hash combined with a SECRET KEY. The secret key adds authenticity - proving the message came from someone with the key. However, MAC does NOT provide non-repudiation because the key is shared.
  - explanation: The critical difference: Hash = no key (anyone can compute it → integrity only). MAC = shared secret key (proves who has the key → integrity + authenticity, but NOT non-repudiation since both parties share the key). Digital Signature = asymmetric keys (only sender has private key → integrity + authenticity + non-repudiation).
- 20: 
  - type: sa
  - keywords: 
    0. ra | registration authority
    1. validate | validat | verify | identity | enroll
    2. ca | certification authority | issues | issue
    3. approve | certificate application | request
  - minMatch: 2
  - correctAnswer: The RA (Registration Authority) proves the user's identity and approves policies before certificates are issued. It validates certificate applications, authorizes key-pair generation, and handles revocation requests. The RA differs from the CA in that the CA actually ISSUES the certificates and CRLs, while the RA handles the front-end identity verification - essentially the RA is the gatekeeper that checks identities before handing off to the CA.
  - explanation: Think of it as: RA = security guard who checks your ID. CA = the bank vault manager who actually issues your certificate. The RA validates WHO you are; the CA formally creates and signs the certificate. They work together: the RA approves requests; the CA fulfills them.
- 21: 
  - type: sa
  - keywords: 
    0. 33
    1. 20
  - minMatch: 2
  - correctAnswer: n = p × q = 3 × 11 = 33. φ(n) = (p−1)(q−1) = (3−1)(11−1) = 2 × 10 = 20.
  - explanation: n is the modulus: always p × q. φ(n) is Euler's totient: always (p−1)(q−1). These are the first two steps in RSA key generation. Here: n=33, φ(n)=20. These values are then used to choose e and compute d.
- 22: 
  - type: sa
  - keywords: 
    0. 29
  - minMatch: 1
  - correctAnswer: C = 2^7 mod 33 = 128 mod 33 = 29. (128 = 3×33 + 29 → remainder is 29).
  - explanation: 2^7 = 128. Now compute 128 mod 33: 33×3 = 99, 33×4 = 132 (too big). So 128 − 99 = 29. The ciphertext C = 29. This is the RSA encryption formula: C = M^e mod n.
- 23: 
  - type: sa
  - keywords: 
    0. 2
  - minMatch: 1
  - correctAnswer: M = 29^3 mod 33 = 24389 mod 33 = 2. (29^3 = 24389; 24389 ÷ 33 = 739 remainder 2).
  - explanation: 29^3 = 29 × 29 × 29 = 841 × 29 = 24389. 24389 mod 33 = 2 (since 33 × 739 = 24387, remainder = 2). The decrypted message M = 2, which matches the original! This demonstrates that RSA encryption and decryption are inverse operations: M = (M^e mod n)^d mod n = M.
- 24: 
  - type: sa
  - keywords: 
    0. hash | hashing | digest
    1. private key | private
    2. public key | public
    3. encrypt | sign
  - minMatch: 3
  - correctAnswer: Step 1 - Sign: Alice hashes the message (SHA-256), then encrypts the hash using her OWN PRIVATE KEY → this is the digital signature. Step 2 - Encrypt: Alice encrypts the entire message using BOB'S PUBLIC KEY → this ensures confidentiality. She sends both the encrypted message and the signature. Bob decrypts with his private key, then verifies the signature using Alice's public key.
  - explanation: The key insight: signing uses the SENDER's private key (Alice's private key). Encrypting uses the RECEIVER's public key (Bob's public key). Both operations happen independently. Signing first (then encrypt) is the standard "sign-then-encrypt" approach. Keys used: Alice's private (sign) + Bob's public (encrypt).
- 25: 
  - type: sa
  - keywords: 
    0. public key | alice's public key | sender's public key
    1. hash | digest
    2. compare | match | equal | same
    3. authentic | integrity | non-repudiation | verify | verified
  - minMatch: 2
  - correctAnswer: Bob: (1) Hashes the received document using the same hash function (SHA-256) → produces a new digest. (2) Decrypts the signature using Alice's PUBLIC KEY → reveals the original hash Alice signed. (3) Compares both hashes - if they match, the verification succeeds. This proves: (a) The message came from Alice (only she has her private key), (b) The message was not tampered with (hashes match), and (c) Alice cannot deny signing (non-repudiation).
  - explanation: Verification works because: if the decrypted hash (from the signature) matches the freshly computed hash of the document, two things are confirmed: (1) Authenticity - only Alice's private key could create a signature that opens with Alice's public key. (2) Integrity - the hash would differ if even one character was changed in transit. Both conditions together also establish non-repudiation.
