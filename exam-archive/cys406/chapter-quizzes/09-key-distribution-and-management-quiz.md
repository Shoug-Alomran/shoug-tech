# CYS406 · Chapter 9 Quiz — Who Holds the Keys? Key Distribution & Management

Course: CYS406  
Source: docs/academics/cybersecurity/cys406/exams/09-key-distribution-and-management-quiz/key-distribution-and-management-quiz.html

## Paper

SELF-GRADED · COMPREHENSIVE PRACTICE

### Who Holds the Keys? Key Distribution & Management

 Apply the chapter’s definitions, distinctions, techniques, and quality implications. Submit for instant grading; every item includes an explanation or model answer.

 59 questions52 MCQ + 7 short answer66 points85 minutes

### Multiple Choice — Concept Application

Q1
Which concept best matches this statement? “Key management covers the generation, distribution, storage, and revocation of cryptographic keys. It sounds boring compared to the math of encryption itself, but in practice it's where real systems actually break. Almost every historical "crypto failure" wasn't a broken cipher — it was a broken key distribution scheme.”

( )  A. Why Key Management Is a Big Deal

( )  B. Key Distribution with Symmetric Encryption

( )  C. Using Public Keys to Distribute Secret Keys

( )  D. Four Ways to Distribute Public Keys

Q2
During a review, the team identifies this concern: “Key Management Protocol Classification: Key management schemes can be classified along two axes: network structure (centralized vs. distributed) and probability of key sharing (probabilistic vs. deterministic).” Which topic should guide the response?

( )  A. Key Distribution with Symmetric Encryption

( )  B. Using Public Keys to Distribute Secret Keys

( )  C. Four Ways to Distribute Public Keys

( )  D. Why Key Management Is a Big Deal

Q3
Which chapter area includes the following principle or practice? “Key Distribution: Establishing the keys two parties need before they can communicate securely.”

( )  A. Using Public Keys to Distribute Secret Keys

( )  B. Four Ways to Distribute Public Keys

( )  C. Why Key Management Is a Big Deal

( )  D. Key Distribution with Symmetric Encryption

Q4
Which concept best matches this statement? “Key Revocation: Removing/invalidating keys that are known (or suspected) to be compromised — notoriously hard to do cleanly.”

( )  A. Four Ways to Distribute Public Keys

( )  B. Why Key Management Is a Big Deal

( )  C. Key Distribution with Symmetric Encryption

( )  D. Using Public Keys to Distribute Secret Keys

Q5
During a review, the team identifies this concern: “Scalability: The number of key-pairs needed grows fast as the network grows — a key concern for any distribution scheme.” Which topic should guide the response?

( )  A. Why Key Management Is a Big Deal

( )  B. Key Distribution with Symmetric Encryption

( )  C. Using Public Keys to Distribute Secret Keys

( )  D. Four Ways to Distribute Public Keys

Q6
Which chapter area includes the following principle or practice? “Symmetric schemes require both parties to share a common secret key before any secure communication can happen. Public key schemes instead require each party to acquire the other's valid public key. Both approaches have their own headaches — this section covers the symmetric side.”

( )  A. Why Key Management Is a Big Deal

( )  B. Using Public Keys to Distribute Secret Keys

( )  C. Four Ways to Distribute Public Keys

( )  D. Key Distribution with Symmetric Encryption

Q7
Which concept best matches this statement? “Four Ways for A and B to Get a Shared Key”

( )  A. Using Public Keys to Distribute Secret Keys

( )  B. Four Ways to Distribute Public Keys

( )  C. Key Distribution with Symmetric Encryption

( )  D. Why Key Management Is a Big Deal

Q8
During a review, the team identifies this concern: “A selects the key: A picks a key and physically delivers it to B (e.g. in person, via courier).” Which topic should guide the response?

( )  A. Four Ways to Distribute Public Keys

( )  B. Key Distribution with Symmetric Encryption

( )  C. Why Key Management Is a Big Deal

( )  D. Using Public Keys to Distribute Secret Keys

Q9
Which chapter area includes the following principle or practice? “Third party delivers it: A trusted third party selects a key and physically delivers it to both A and B.”

( )  A. Key Distribution with Symmetric Encryption

( )  B. Why Key Management Is a Big Deal

( )  C. Using Public Keys to Distribute Secret Keys

( )  D. Four Ways to Distribute Public Keys

Q10
Which concept best matches this statement? “Reuse an old key: If A and B already share a previous key, they can use it to encrypt and send a brand-new key.”

( )  A. Why Key Management Is a Big Deal

( )  B. Using Public Keys to Distribute Secret Keys

( )  C. Four Ways to Distribute Public Keys

( )  D. Key Distribution with Symmetric Encryption

Q11
During a review, the team identifies this concern: “Relay through C: If A and B each have a secure channel to a trusted third party C, then C can relay/generate a key between them (this is the KDC model).” Which topic should guide the response?

( )  A. Using Public Keys to Distribute Secret Keys

( )  B. Four Ways to Distribute Public Keys

( )  C. Key Distribution with Symmetric Encryption

( )  D. Why Key Management Is a Big Deal

Q12
Which chapter area includes the following principle or practice? “Key Hierarchy: Session Keys vs. Master Keys: Real systems don't use one key forever — they use a hierarchy so that if a key leaks, the damage is limited.”

( )  A. Four Ways to Distribute Public Keys

( )  B. Key Distribution with Symmetric Encryption

( )  C. Why Key Management Is a Big Deal

( )  D. Using Public Keys to Distribute Secret Keys

Q13
Which concept best matches this statement? “Why bother with two levels?: If you only had one long-term key and used it directly to encrypt data, an attacker who captures enough ciphertext has more material to attack that one key. Session keys mean each conversation only exposes a throwaway key — the master key never touches the actual data.”

( )  A. Key Distribution with Symmetric Encryption

( )  B. Why Key Management Is a Big Deal

( )  C. Using Public Keys to Distribute Secret Keys

( )  D. Four Ways to Distribute Public Keys

Q14
During a review, the team identifies this concern: “Key Distribution Issues (Practical Headaches)” Which topic should guide the response?

( )  A. Why Key Management Is a Big Deal

( )  B. Using Public Keys to Distribute Secret Keys

( )  C. Four Ways to Distribute Public Keys

( )  D. Key Distribution with Symmetric Encryption

Q15
Which chapter area includes the following principle or practice? “Public-key cryptosystems (like RSA) are computationally expensive, so they're almost never used to encrypt bulk data directly. Instead, the common trick is: use public-key crypto only to encrypt/exchange the secret session key , then switch to fast symmetric encryption for the actual data. This is exactly how TLS works today.”

( )  A. Key Distribution with Symmetric Encryption

( )  B. Four Ways to Distribute Public Keys

( )  C. Using Public Keys to Distribute Secret Keys

( )  D. Why Key Management Is a Big Deal

Q16
Which concept best matches this statement? “Man-in-the-Middle Attack: Merkle's simple scheme is vulnerable to an active man-in-the-middle (MITM) attack : since public keys are exchanged with no authentication, an attacker can intercept the exchange, substitute their own public key, and relay/read everything both sides think is private. This is why raw key exchange without authentication is never enough — you also need a way to verify identity (hence: certificates, later in this chapter).”

( )  A. Four Ways to Distribute Public Keys

( )  B. Using Public Keys to Distribute Secret Keys

( )  C. Why Key Management Is a Big Deal

( )  D. Key Distribution with Symmetric Encryption

Q17
During a review, the team identifies this concern: “Hybrid Key Distribution: The practical fix combines both worlds:” Which topic should guide the response?

( )  A. Using Public Keys to Distribute Secret Keys

( )  B. Why Key Management Is a Big Deal

( )  C. Key Distribution with Symmetric Encryption

( )  D. Four Ways to Distribute Public Keys

Q18
Which chapter area includes the following principle or practice? “Retain a private-key KDC for efficiency.”

( )  A. Why Key Management Is a Big Deal

( )  B. Key Distribution with Symmetric Encryption

( )  C. Four Ways to Distribute Public Keys

( )  D. Using Public Keys to Distribute Secret Keys

Q19
Which concept best matches this statement? “The KDC shares a secret master key with each user.”

( )  A. Key Distribution with Symmetric Encryption

( )  B. Four Ways to Distribute Public Keys

( )  C. Using Public Keys to Distribute Secret Keys

( )  D. Why Key Management Is a Big Deal

Q20
During a review, the team identifies this concern: “The KDC distributes session keys using that master key (symmetric — fast).” Which topic should guide the response?

( )  A. Four Ways to Distribute Public Keys

( )  B. Using Public Keys to Distribute Secret Keys

( )  C. Why Key Management Is a Big Deal

( )  D. Key Distribution with Symmetric Encryption

Q21
Which chapter area includes the following principle or practice? “Public-key crypto is used only to distribute the master keys in the first place — especially useful when users are widely/globally distributed and can't meet in person.”

( )  A. Using Public Keys to Distribute Secret Keys

( )  B. Why Key Management Is a Big Deal

( )  C. Key Distribution with Symmetric Encryption

( )  D. Four Ways to Distribute Public Keys

Q22
Which concept best matches this statement? “Public keys don't need to be kept secret — but they DO need to be authentic (you need to be sure a given public key really belongs to the person it claims to). There are four classic approaches, each trading convenience for security.”

( )  A. Why Key Management Is a Big Deal

( )  B. Key Distribution with Symmetric Encryption

( )  C. Using Public Keys to Distribute Secret Keys

( )  D. Four Ways to Distribute Public Keys

Q23
During a review, the team identifies this concern: “Public Announcement: Users broadcast their public key to everyone — e.g. appending a PGP key to emails or posting to a newsgroup/mailing list. Major weakness: forgery. Anyone can create a key and claim to be someone else; until the forgery is discovered, they can masquerade as that user.” Which topic should guide the response?

( )  A. Key Distribution with Symmetric Encryption

( )  B. Using Public Keys to Distribute Secret Keys

( )  C. Four Ways to Distribute Public Keys

( )  D. Why Key Management Is a Big Deal

Q24
Which chapter area includes the following principle or practice? “Publicly Available Directory: Register keys with a trusted directory containing {name, public-key} pairs. The directory must let participants register securely, replace their key anytime, publish periodically, and be accessible electronically. Better than announcement, but still vulnerable to tampering/forgery of the directory itself.”

( )  A. Using Public Keys to Distribute Secret Keys

( )  B. Four Ways to Distribute Public Keys

( )  C. Why Key Management Is a Big Deal

( )  D. Key Distribution with Symmetric Encryption

Q25
Which concept best matches this statement? “Public-Key Authority: Tightens control further: the authority itself has a well-known public key, and users interact with it in real time to securely obtain any other user's key. Downside: requires real-time access to the authority whenever a key is needed, and the authority itself can be a target.”

( )  A. Four Ways to Distribute Public Keys

( )  B. Why Key Management Is a Big Deal

( )  C. Key Distribution with Symmetric Encryption

( )  D. Using Public Keys to Distribute Secret Keys

Q26
During a review, the team identifies this concern: “Public-Key Certificates: The winning approach: certificates let you exchange keys without needing real-time access to any authority. A certificate binds an identity to a public key (plus validity period, usage rights, etc.), all signed by a trusted Certificate Authority (CA). Anyone who trusts the CA's public key can verify it offline.” Which topic should guide the response?

( )  A. Why Key Management Is a Big Deal

( )  B. Key Distribution with Symmetric Encryption

( )  C. Using Public Keys to Distribute Secret Keys

( )  D. Four Ways to Distribute Public Keys

Q27
Which chapter area includes the following principle or practice? “X.509 is part of the CCITT/ITU-T X.500 directory service standards — a framework of distributed servers maintaining a database of user info. X.509 specifically defines a framework for authentication services : the directory can store public-key certificates, with each user's public key signed by a Certification Authority. It also defines authentication protocols and uses public-key crypto and digital signatures (algorithm not mandated, but RSA is recommended). X.509 certificates are extremely widely used today, and have gone through 3 versions .”

( )  A. Key Distribution with Symmetric Encryption

( )  B. Using Public Keys to Distribute Secret Keys

( )  C. X.509 Authentication Service & Certificates

( )  D. Why Key Management Is a Big Deal

Q28
Which concept best matches this statement? “What's Inside an X.509 Certificate?: Notation: CA<> denotes "the certificate for user A, signed by CA."”

( )  A. Using Public Keys to Distribute Secret Keys

( )  B. X.509 Authentication Service & Certificates

( )  C. Why Key Management Is a Big Deal

( )  D. Key Distribution with Symmetric Encryption

Q29
During a review, the team identifies this concern: “Obtaining a Certificate” Which topic should guide the response?

( )  A. X.509 Authentication Service & Certificates

( )  B. Why Key Management Is a Big Deal

( )  C. Key Distribution with Symmetric Encryption

( )  D. Using Public Keys to Distribute Secret Keys

Q30
Which chapter area includes the following principle or practice? “CA Hierarchy: If two users share a common CA, they're assumed to already know its public key and can verify each other directly. But the internet has thousands of CAs — so CAs must form a hierarchy , using certificates that link members of the hierarchy to validate each other. Each CA holds certificates both for its clients (forward) and its parent CA (backward). Each client trusts its parent's certificates, which chains all the way up — enabling any user to verify a certificate issued by any other CA in the hierarchy.”

( )  A. Why Key Management Is a Big Deal

( )  B. Key Distribution with Symmetric Encryption

( )  C. Using Public Keys to Distribute Secret Keys

( )  D. X.509 Authentication Service & Certificates

Q31
Which concept best matches this statement? “Certificate Revocation: Certificates have a validity period, but may need revoking early if:”

( )  A. Key Distribution with Symmetric Encryption

( )  B. Using Public Keys to Distribute Secret Keys

( )  C. X.509 Authentication Service & Certificates

( )  D. Why Key Management Is a Big Deal

Q32
During a review, the team identifies this concern: “X.509 Version 3 & Extensions: V3 recognized that certificates needed more flexible metadata (email/URL, policy details, usage constraints) — rather than hard-coding new fields forever, it introduced a general extension mechanism . Each extension consists of an extension identifier, a criticality indicator, and the extension value. Extension categories include:” Which topic should guide the response?

( )  A. Using Public Keys to Distribute Secret Keys

( )  B. X.509 Authentication Service & Certificates

( )  C. Why Key Management Is a Big Deal

( )  D. Key Distribution with Symmetric Encryption

Q33
Which chapter area includes the following principle or practice? “Any user with access to the CA can request/obtain any certificate from it.”

( )  A. X.509 Authentication Service & Certificates

( )  B. Why Key Management Is a Big Deal

( )  C. Key Distribution with Symmetric Encryption

( )  D. Using Public Keys to Distribute Secret Keys

Q34
Which concept best matches this statement? “Only the CA can modify a certificate — the signature makes forgery detectable.”

( )  A. Why Key Management Is a Big Deal

( )  B. Key Distribution with Symmetric Encryption

( )  C. Using Public Keys to Distribute Secret Keys

( )  D. X.509 Authentication Service & Certificates

Q35
During a review, the team identifies this concern: “Because certificates can't be forged undetected, they can safely be placed in a public directory.” Which topic should guide the response?

( )  A. Key Distribution with Symmetric Encryption

( )  B. Using Public Keys to Distribute Secret Keys

( )  C. X.509 Authentication Service & Certificates

( )  D. Why Key Management Is a Big Deal

Q36
Which chapter area includes the following principle or practice? “PKI is the full infrastructure that supports and manages public-key-based digital certificates (built on X.509). Standards are defined by the IETF's PKIX working group.”

( )  A. Using Public Keys to Distribute Secret Keys

( )  B. Public Key Infrastructure (PKI)

( )  C. Why Key Management Is a Big Deal

( )  D. Key Distribution with Symmetric Encryption

Q37
Which concept best matches this statement? “X.509 PKI Simple Model — The Flow”

( )  A. Public Key Infrastructure (PKI)

( )  B. Why Key Management Is a Big Deal

( )  C. Key Distribution with Symmetric Encryption

( )  D. Using Public Keys to Distribute Secret Keys

Q38
During a review, the team identifies this concern: “Certificate Authority (CA) Tasks” Which topic should guide the response?

( )  A. Why Key Management Is a Big Deal

( )  B. Key Distribution with Symmetric Encryption

( )  C. Using Public Keys to Distribute Secret Keys

( )  D. Public Key Infrastructure (PKI)

Q39
Which chapter area includes the following principle or practice? “Registration Authority (RA) Tasks”

( )  A. Key Distribution with Symmetric Encryption

( )  B. Using Public Keys to Distribute Secret Keys

( )  C. Public Key Infrastructure (PKI)

( )  D. Why Key Management Is a Big Deal

Q40
Which concept best matches this statement? “Certificate Distribution System”

( )  A. Using Public Keys to Distribute Secret Keys

( )  B. Public Key Infrastructure (PKI)

( )  C. Why Key Management Is a Big Deal

( )  D. Key Distribution with Symmetric Encryption

Q41
During a review, the team identifies this concern: “RA vs CA — don't mix them up: The RA verifies who you are (identity vetting — face-to-face, remote, automatic). The CA actually signs and issues the certificate. The RA is the bouncer checking your ID; the CA is the one stamping your hand.” Which topic should guide the response?

( )  A. Public Key Infrastructure (PKI)

( )  B. Why Key Management Is a Big Deal

( )  C. Key Distribution with Symmetric Encryption

( )  D. Using Public Keys to Distribute Secret Keys

Q42
Which chapter area includes the following principle or practice? “Certificate Authority (CA)”

( )  A. Why Key Management Is a Big Deal

( )  B. Key Distribution with Symmetric Encryption

( )  C. Using Public Keys to Distribute Secret Keys

( )  D. Public Key Infrastructure (PKI)

Q43
Which concept best matches this statement? “Registration Authority (RA)”

( )  A. Key Distribution with Symmetric Encryption

( )  B. Using Public Keys to Distribute Secret Keys

( )  C. Public Key Infrastructure (PKI)

( )  D. Why Key Management Is a Big Deal

Q44
During a review, the team identifies this concern: “PKI-enabled applications” Which topic should guide the response?

( )  A. Using Public Keys to Distribute Secret Keys

( )  B. Public Key Infrastructure (PKI)

( )  C. Why Key Management Is a Big Deal

( )  D. Key Distribution with Symmetric Encryption

Q45
Which chapter area includes the following principle or practice? “Once a certificate is issued, how does a relying party find out if it's been revoked before its expiry date? Two competing mechanisms:”

( )  A. Checking Revocation: CRL vs. OCSP

( )  B. Why Key Management Is a Big Deal

( )  C. Key Distribution with Symmetric Encryption

( )  D. Using Public Keys to Distribute Secret Keys

Q46
Which concept best matches this statement? “Real-World Browser Behavior (Case Study): Takeaway: most modern platforms prefer OCSP for freshness but keep CRL as a fallback when OCSP is unavailable.”

( )  A. Why Key Management Is a Big Deal

( )  B. Key Distribution with Symmetric Encryption

( )  C. Using Public Keys to Distribute Secret Keys

( )  D. Checking Revocation: CRL vs. OCSP

Q47
During a review, the team identifies this concern: “X.509 PKI-Enabled Applications — Required Functionality” Which topic should guide the response?

( )  A. Key Distribution with Symmetric Encryption

( )  B. Using Public Keys to Distribute Secret Keys

( )  C. Checking Revocation: CRL vs. OCSP

( )  D. Why Key Management Is a Big Deal

Q48
Which chapter area includes the following principle or practice? “Cryptographic functionality (to actually use the keys/certs)”

( )  A. Using Public Keys to Distribute Secret Keys

( )  B. Checking Revocation: CRL vs. OCSP

( )  C. Why Key Management Is a Big Deal

( )  D. Key Distribution with Symmetric Encryption

Q49
Which concept best matches this statement? “Secure storage of personal information (private keys)”

( )  A. Checking Revocation: CRL vs. OCSP

( )  B. Why Key Management Is a Big Deal

( )  C. Key Distribution with Symmetric Encryption

( )  D. Using Public Keys to Distribute Secret Keys

Q50
During a review, the team identifies this concern: “Digital certificate handling” Which topic should guide the response?

( )  A. Why Key Management Is a Big Deal

( )  B. Key Distribution with Symmetric Encryption

( )  C. Using Public Keys to Distribute Secret Keys

( )  D. Checking Revocation: CRL vs. OCSP

Q51
Which chapter area includes the following principle or practice? “Directory access (to fetch certs/CRLs)”

( )  A. Key Distribution with Symmetric Encryption

( )  B. Using Public Keys to Distribute Secret Keys

( )  C. Checking Revocation: CRL vs. OCSP

( )  D. Why Key Management Is a Big Deal

Q52
Which concept best matches this statement? “Communication facilities”

( )  A. Using Public Keys to Distribute Secret Keys

( )  B. Checking Revocation: CRL vs. OCSP

( )  C. Why Key Management Is a Big Deal

( )  D. Key Distribution with Symmetric Encryption

### Short Answer — Explain and Connect

Q53
In 1–2 sentences, explain Why Key Management Is a Big Deal and include one important detail.

____

Q54
In 1–2 sentences, explain Key Distribution with Symmetric Encryption and include one important detail.

____

Q55
In 1–2 sentences, explain Using Public Keys to Distribute Secret Keys and include one important detail.

____

Q56
In 1–2 sentences, explain Four Ways to Distribute Public Keys and include one important detail.

____

Q57
In 1–2 sentences, explain X.509 Authentication Service & Certificates and include one important detail.

____

Q58
In 1–2 sentences, explain Public Key Infrastructure (PKI) and include one important detail.

____

Q59
In 1–2 sentences, explain Checking Revocation: CRL vs. OCSP and include one important detail.

____

## Questions with answers (59)

Answer numbers count from 0, matching the numbered options.

### 1

- q: Which concept best matches this statement? “Key management covers the generation, distribution, storage, and revocation of cryptographic keys. It sounds boring compared to the math of encryption itself, but in practice it's where real systems actually break. Almost every historical "crypto failure" wasn't a broken cipher — it was a broken key distribution scheme.”
- options: 
  0. Why Key Management Is a Big Deal
  1. Key Distribution with Symmetric Encryption
  2. Using Public Keys to Distribute Secret Keys
  3. Four Ways to Distribute Public Keys
- correct: 0
- why: Why Key Management Is a Big Deal is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Who Holds the Keys? Key Distribution & Management.
- CORRECT ANSWER: Why Key Management Is a Big Deal

### 2

- q: During a review, the team identifies this concern: “Key Management Protocol Classification: Key management schemes can be classified along two axes: network structure (centralized vs. distributed) and probability of key sharing (probabilistic vs. deterministic).” Which topic should guide the response?
- options: 
  0. Key Distribution with Symmetric Encryption
  1. Using Public Keys to Distribute Secret Keys
  2. Four Ways to Distribute Public Keys
  3. Why Key Management Is a Big Deal
- correct: 3
- why: Why Key Management Is a Big Deal is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Who Holds the Keys? Key Distribution & Management.
- CORRECT ANSWER: Why Key Management Is a Big Deal

### 3

- q: Which chapter area includes the following principle or practice? “Key Distribution: Establishing the keys two parties need before they can communicate securely.”
- options: 
  0. Using Public Keys to Distribute Secret Keys
  1. Four Ways to Distribute Public Keys
  2. Why Key Management Is a Big Deal
  3. Key Distribution with Symmetric Encryption
- correct: 2
- why: Why Key Management Is a Big Deal is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Who Holds the Keys? Key Distribution & Management.
- CORRECT ANSWER: Why Key Management Is a Big Deal

### 4

- q: Which concept best matches this statement? “Key Revocation: Removing/invalidating keys that are known (or suspected) to be compromised — notoriously hard to do cleanly.”
- options: 
  0. Four Ways to Distribute Public Keys
  1. Why Key Management Is a Big Deal
  2. Key Distribution with Symmetric Encryption
  3. Using Public Keys to Distribute Secret Keys
- correct: 1
- why: Why Key Management Is a Big Deal is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Who Holds the Keys? Key Distribution & Management.
- CORRECT ANSWER: Why Key Management Is a Big Deal

### 5

- q: During a review, the team identifies this concern: “Scalability: The number of key-pairs needed grows fast as the network grows — a key concern for any distribution scheme.” Which topic should guide the response?
- options: 
  0. Why Key Management Is a Big Deal
  1. Key Distribution with Symmetric Encryption
  2. Using Public Keys to Distribute Secret Keys
  3. Four Ways to Distribute Public Keys
- correct: 0
- why: Why Key Management Is a Big Deal is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Who Holds the Keys? Key Distribution & Management.
- CORRECT ANSWER: Why Key Management Is a Big Deal

### 6

- q: Which chapter area includes the following principle or practice? “Symmetric schemes require both parties to share a common secret key before any secure communication can happen. Public key schemes instead require each party to acquire the other's valid public key. Both approaches have their own headaches — this section covers the symmetric side.”
- options: 
  0. Why Key Management Is a Big Deal
  1. Using Public Keys to Distribute Secret Keys
  2. Four Ways to Distribute Public Keys
  3. Key Distribution with Symmetric Encryption
- correct: 3
- why: Key Distribution with Symmetric Encryption is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Who Holds the Keys? Key Distribution & Management.
- CORRECT ANSWER: Key Distribution with Symmetric Encryption

### 7

- q: Which concept best matches this statement? “Four Ways for A and B to Get a Shared Key”
- options: 
  0. Using Public Keys to Distribute Secret Keys
  1. Four Ways to Distribute Public Keys
  2. Key Distribution with Symmetric Encryption
  3. Why Key Management Is a Big Deal
- correct: 2
- why: Key Distribution with Symmetric Encryption is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Who Holds the Keys? Key Distribution & Management.
- CORRECT ANSWER: Key Distribution with Symmetric Encryption

### 8

- q: During a review, the team identifies this concern: “A selects the key: A picks a key and physically delivers it to B (e.g. in person, via courier).” Which topic should guide the response?
- options: 
  0. Four Ways to Distribute Public Keys
  1. Key Distribution with Symmetric Encryption
  2. Why Key Management Is a Big Deal
  3. Using Public Keys to Distribute Secret Keys
- correct: 1
- why: Key Distribution with Symmetric Encryption is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Who Holds the Keys? Key Distribution & Management.
- CORRECT ANSWER: Key Distribution with Symmetric Encryption

### 9

- q: Which chapter area includes the following principle or practice? “Third party delivers it: A trusted third party selects a key and physically delivers it to both A and B.”
- options: 
  0. Key Distribution with Symmetric Encryption
  1. Why Key Management Is a Big Deal
  2. Using Public Keys to Distribute Secret Keys
  3. Four Ways to Distribute Public Keys
- correct: 0
- why: Key Distribution with Symmetric Encryption is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Who Holds the Keys? Key Distribution & Management.
- CORRECT ANSWER: Key Distribution with Symmetric Encryption

### 10

- q: Which concept best matches this statement? “Reuse an old key: If A and B already share a previous key, they can use it to encrypt and send a brand-new key.”
- options: 
  0. Why Key Management Is a Big Deal
  1. Using Public Keys to Distribute Secret Keys
  2. Four Ways to Distribute Public Keys
  3. Key Distribution with Symmetric Encryption
- correct: 3
- why: Key Distribution with Symmetric Encryption is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Who Holds the Keys? Key Distribution & Management.
- CORRECT ANSWER: Key Distribution with Symmetric Encryption

### 11

- q: During a review, the team identifies this concern: “Relay through C: If A and B each have a secure channel to a trusted third party C, then C can relay/generate a key between them (this is the KDC model).” Which topic should guide the response?
- options: 
  0. Using Public Keys to Distribute Secret Keys
  1. Four Ways to Distribute Public Keys
  2. Key Distribution with Symmetric Encryption
  3. Why Key Management Is a Big Deal
- correct: 2
- why: Key Distribution with Symmetric Encryption is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Who Holds the Keys? Key Distribution & Management.
- CORRECT ANSWER: Key Distribution with Symmetric Encryption

### 12

- q: Which chapter area includes the following principle or practice? “Key Hierarchy: Session Keys vs. Master Keys: Real systems don't use one key forever — they use a hierarchy so that if a key leaks, the damage is limited.”
- options: 
  0. Four Ways to Distribute Public Keys
  1. Key Distribution with Symmetric Encryption
  2. Why Key Management Is a Big Deal
  3. Using Public Keys to Distribute Secret Keys
- correct: 1
- why: Key Distribution with Symmetric Encryption is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Who Holds the Keys? Key Distribution & Management.
- CORRECT ANSWER: Key Distribution with Symmetric Encryption

### 13

- q: Which concept best matches this statement? “Why bother with two levels?: If you only had one long-term key and used it directly to encrypt data, an attacker who captures enough ciphertext has more material to attack that one key. Session keys mean each conversation only exposes a throwaway key — the master key never touches the actual data.”
- options: 
  0. Key Distribution with Symmetric Encryption
  1. Why Key Management Is a Big Deal
  2. Using Public Keys to Distribute Secret Keys
  3. Four Ways to Distribute Public Keys
- correct: 0
- why: Key Distribution with Symmetric Encryption is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Who Holds the Keys? Key Distribution & Management.
- CORRECT ANSWER: Key Distribution with Symmetric Encryption

### 14

- q: During a review, the team identifies this concern: “Key Distribution Issues (Practical Headaches)” Which topic should guide the response?
- options: 
  0. Why Key Management Is a Big Deal
  1. Using Public Keys to Distribute Secret Keys
  2. Four Ways to Distribute Public Keys
  3. Key Distribution with Symmetric Encryption
- correct: 3
- why: Key Distribution with Symmetric Encryption is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Who Holds the Keys? Key Distribution & Management.
- CORRECT ANSWER: Key Distribution with Symmetric Encryption

### 15

- q: Which chapter area includes the following principle or practice? “Public-key cryptosystems (like RSA) are computationally expensive, so they're almost never used to encrypt bulk data directly. Instead, the common trick is: use public-key crypto only to encrypt/exchange the secret session key , then switch to fast symmetric encryption for the actual data. This is exactly how TLS works today.”
- options: 
  0. Key Distribution with Symmetric Encryption
  1. Four Ways to Distribute Public Keys
  2. Using Public Keys to Distribute Secret Keys
  3. Why Key Management Is a Big Deal
- correct: 2
- why: Using Public Keys to Distribute Secret Keys is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Who Holds the Keys? Key Distribution & Management.
- CORRECT ANSWER: Using Public Keys to Distribute Secret Keys

### 16

- q: Which concept best matches this statement? “Man-in-the-Middle Attack: Merkle's simple scheme is vulnerable to an active man-in-the-middle (MITM) attack : since public keys are exchanged with no authentication, an attacker can intercept the exchange, substitute their own public key, and relay/read everything both sides think is private. This is why raw key exchange without authentication is never enough — you also need a way to verify identity (hence: certificates, later in this chapter).”
- options: 
  0. Four Ways to Distribute Public Keys
  1. Using Public Keys to Distribute Secret Keys
  2. Why Key Management Is a Big Deal
  3. Key Distribution with Symmetric Encryption
- correct: 1
- why: Using Public Keys to Distribute Secret Keys is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Who Holds the Keys? Key Distribution & Management.
- CORRECT ANSWER: Using Public Keys to Distribute Secret Keys

### 17

- q: During a review, the team identifies this concern: “Hybrid Key Distribution: The practical fix combines both worlds:” Which topic should guide the response?
- options: 
  0. Using Public Keys to Distribute Secret Keys
  1. Why Key Management Is a Big Deal
  2. Key Distribution with Symmetric Encryption
  3. Four Ways to Distribute Public Keys
- correct: 0
- why: Using Public Keys to Distribute Secret Keys is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Who Holds the Keys? Key Distribution & Management.
- CORRECT ANSWER: Using Public Keys to Distribute Secret Keys

### 18

- q: Which chapter area includes the following principle or practice? “Retain a private-key KDC for efficiency.”
- options: 
  0. Why Key Management Is a Big Deal
  1. Key Distribution with Symmetric Encryption
  2. Four Ways to Distribute Public Keys
  3. Using Public Keys to Distribute Secret Keys
- correct: 3
- why: Using Public Keys to Distribute Secret Keys is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Who Holds the Keys? Key Distribution & Management.
- CORRECT ANSWER: Using Public Keys to Distribute Secret Keys

### 19

- q: Which concept best matches this statement? “The KDC shares a secret master key with each user.”
- options: 
  0. Key Distribution with Symmetric Encryption
  1. Four Ways to Distribute Public Keys
  2. Using Public Keys to Distribute Secret Keys
  3. Why Key Management Is a Big Deal
- correct: 2
- why: Using Public Keys to Distribute Secret Keys is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Who Holds the Keys? Key Distribution & Management.
- CORRECT ANSWER: Using Public Keys to Distribute Secret Keys

### 20

- q: During a review, the team identifies this concern: “The KDC distributes session keys using that master key (symmetric — fast).” Which topic should guide the response?
- options: 
  0. Four Ways to Distribute Public Keys
  1. Using Public Keys to Distribute Secret Keys
  2. Why Key Management Is a Big Deal
  3. Key Distribution with Symmetric Encryption
- correct: 1
- why: Using Public Keys to Distribute Secret Keys is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Who Holds the Keys? Key Distribution & Management.
- CORRECT ANSWER: Using Public Keys to Distribute Secret Keys

### 21

- q: Which chapter area includes the following principle or practice? “Public-key crypto is used only to distribute the master keys in the first place — especially useful when users are widely/globally distributed and can't meet in person.”
- options: 
  0. Using Public Keys to Distribute Secret Keys
  1. Why Key Management Is a Big Deal
  2. Key Distribution with Symmetric Encryption
  3. Four Ways to Distribute Public Keys
- correct: 0
- why: Using Public Keys to Distribute Secret Keys is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Who Holds the Keys? Key Distribution & Management.
- CORRECT ANSWER: Using Public Keys to Distribute Secret Keys

### 22

- q: Which concept best matches this statement? “Public keys don't need to be kept secret — but they DO need to be authentic (you need to be sure a given public key really belongs to the person it claims to). There are four classic approaches, each trading convenience for security.”
- options: 
  0. Why Key Management Is a Big Deal
  1. Key Distribution with Symmetric Encryption
  2. Using Public Keys to Distribute Secret Keys
  3. Four Ways to Distribute Public Keys
- correct: 3
- why: Four Ways to Distribute Public Keys is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Who Holds the Keys? Key Distribution & Management.
- CORRECT ANSWER: Four Ways to Distribute Public Keys

### 23

- q: During a review, the team identifies this concern: “Public Announcement: Users broadcast their public key to everyone — e.g. appending a PGP key to emails or posting to a newsgroup/mailing list. Major weakness: forgery. Anyone can create a key and claim to be someone else; until the forgery is discovered, they can masquerade as that user.” Which topic should guide the response?
- options: 
  0. Key Distribution with Symmetric Encryption
  1. Using Public Keys to Distribute Secret Keys
  2. Four Ways to Distribute Public Keys
  3. Why Key Management Is a Big Deal
- correct: 2
- why: Four Ways to Distribute Public Keys is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Who Holds the Keys? Key Distribution & Management.
- CORRECT ANSWER: Four Ways to Distribute Public Keys

### 24

- q: Which chapter area includes the following principle or practice? “Publicly Available Directory: Register keys with a trusted directory containing {name, public-key} pairs. The directory must let participants register securely, replace their key anytime, publish periodically, and be accessible electronically. Better than announcement, but still vulnerable to tampering/forgery of the directory itself.”
- options: 
  0. Using Public Keys to Distribute Secret Keys
  1. Four Ways to Distribute Public Keys
  2. Why Key Management Is a Big Deal
  3. Key Distribution with Symmetric Encryption
- correct: 1
- why: Four Ways to Distribute Public Keys is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Who Holds the Keys? Key Distribution & Management.
- CORRECT ANSWER: Four Ways to Distribute Public Keys

### 25

- q: Which concept best matches this statement? “Public-Key Authority: Tightens control further: the authority itself has a well-known public key, and users interact with it in real time to securely obtain any other user's key. Downside: requires real-time access to the authority whenever a key is needed, and the authority itself can be a target.”
- options: 
  0. Four Ways to Distribute Public Keys
  1. Why Key Management Is a Big Deal
  2. Key Distribution with Symmetric Encryption
  3. Using Public Keys to Distribute Secret Keys
- correct: 0
- why: Four Ways to Distribute Public Keys is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Who Holds the Keys? Key Distribution & Management.
- CORRECT ANSWER: Four Ways to Distribute Public Keys

### 26

- q: During a review, the team identifies this concern: “Public-Key Certificates: The winning approach: certificates let you exchange keys without needing real-time access to any authority. A certificate binds an identity to a public key (plus validity period, usage rights, etc.), all signed by a trusted Certificate Authority (CA). Anyone who trusts the CA's public key can verify it offline.” Which topic should guide the response?
- options: 
  0. Why Key Management Is a Big Deal
  1. Key Distribution with Symmetric Encryption
  2. Using Public Keys to Distribute Secret Keys
  3. Four Ways to Distribute Public Keys
- correct: 3
- why: Four Ways to Distribute Public Keys is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Who Holds the Keys? Key Distribution & Management.
- CORRECT ANSWER: Four Ways to Distribute Public Keys

### 27

- q: Which chapter area includes the following principle or practice? “X.509 is part of the CCITT/ITU-T X.500 directory service standards — a framework of distributed servers maintaining a database of user info. X.509 specifically defines a framework for authentication services : the directory can store public-key certificates, with each user's public key signed by a Certification Authority. It also defines authentication protocols and uses public-key crypto and digital signatures (algorithm not mandated, but RSA is recommended). X.509 certificates are extremely widely used today, and have gone through 3 versions .”
- options: 
  0. Key Distribution with Symmetric Encryption
  1. Using Public Keys to Distribute Secret Keys
  2. X.509 Authentication Service & Certificates
  3. Why Key Management Is a Big Deal
- correct: 2
- why: X.509 Authentication Service & Certificates is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Who Holds the Keys? Key Distribution & Management.
- CORRECT ANSWER: X.509 Authentication Service & Certificates

### 28

- q: Which concept best matches this statement? “What's Inside an X.509 Certificate?: Notation: CA > denotes "the certificate for user A, signed by CA."”
- options: 
  0. Using Public Keys to Distribute Secret Keys
  1. X.509 Authentication Service & Certificates
  2. Why Key Management Is a Big Deal
  3. Key Distribution with Symmetric Encryption
- correct: 1
- why: X.509 Authentication Service & Certificates is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Who Holds the Keys? Key Distribution & Management.
- CORRECT ANSWER: X.509 Authentication Service & Certificates

### 29

- q: During a review, the team identifies this concern: “Obtaining a Certificate” Which topic should guide the response?
- options: 
  0. X.509 Authentication Service & Certificates
  1. Why Key Management Is a Big Deal
  2. Key Distribution with Symmetric Encryption
  3. Using Public Keys to Distribute Secret Keys
- correct: 0
- why: X.509 Authentication Service & Certificates is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Who Holds the Keys? Key Distribution & Management.
- CORRECT ANSWER: X.509 Authentication Service & Certificates

### 30

- q: Which chapter area includes the following principle or practice? “CA Hierarchy: If two users share a common CA, they're assumed to already know its public key and can verify each other directly. But the internet has thousands of CAs — so CAs must form a hierarchy , using certificates that link members of the hierarchy to validate each other. Each CA holds certificates both for its clients (forward) and its parent CA (backward). Each client trusts its parent's certificates, which chains all the way up — enabling any user to verify a certificate issued by any other CA in the hierarchy.”
- options: 
  0. Why Key Management Is a Big Deal
  1. Key Distribution with Symmetric Encryption
  2. Using Public Keys to Distribute Secret Keys
  3. X.509 Authentication Service & Certificates
- correct: 3
- why: X.509 Authentication Service & Certificates is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Who Holds the Keys? Key Distribution & Management.
- CORRECT ANSWER: X.509 Authentication Service & Certificates

### 31

- q: Which concept best matches this statement? “Certificate Revocation: Certificates have a validity period, but may need revoking early if:”
- options: 
  0. Key Distribution with Symmetric Encryption
  1. Using Public Keys to Distribute Secret Keys
  2. X.509 Authentication Service & Certificates
  3. Why Key Management Is a Big Deal
- correct: 2
- why: X.509 Authentication Service & Certificates is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Who Holds the Keys? Key Distribution & Management.
- CORRECT ANSWER: X.509 Authentication Service & Certificates

### 32

- q: During a review, the team identifies this concern: “X.509 Version 3 & Extensions: V3 recognized that certificates needed more flexible metadata (email/URL, policy details, usage constraints) — rather than hard-coding new fields forever, it introduced a general extension mechanism . Each extension consists of an extension identifier, a criticality indicator, and the extension value. Extension categories include:” Which topic should guide the response?
- options: 
  0. Using Public Keys to Distribute Secret Keys
  1. X.509 Authentication Service & Certificates
  2. Why Key Management Is a Big Deal
  3. Key Distribution with Symmetric Encryption
- correct: 1
- why: X.509 Authentication Service & Certificates is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Who Holds the Keys? Key Distribution & Management.
- CORRECT ANSWER: X.509 Authentication Service & Certificates

### 33

- q: Which chapter area includes the following principle or practice? “Any user with access to the CA can request/obtain any certificate from it.”
- options: 
  0. X.509 Authentication Service & Certificates
  1. Why Key Management Is a Big Deal
  2. Key Distribution with Symmetric Encryption
  3. Using Public Keys to Distribute Secret Keys
- correct: 0
- why: X.509 Authentication Service & Certificates is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Who Holds the Keys? Key Distribution & Management.
- CORRECT ANSWER: X.509 Authentication Service & Certificates

### 34

- q: Which concept best matches this statement? “Only the CA can modify a certificate — the signature makes forgery detectable.”
- options: 
  0. Why Key Management Is a Big Deal
  1. Key Distribution with Symmetric Encryption
  2. Using Public Keys to Distribute Secret Keys
  3. X.509 Authentication Service & Certificates
- correct: 3
- why: X.509 Authentication Service & Certificates is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Who Holds the Keys? Key Distribution & Management.
- CORRECT ANSWER: X.509 Authentication Service & Certificates

### 35

- q: During a review, the team identifies this concern: “Because certificates can't be forged undetected, they can safely be placed in a public directory.” Which topic should guide the response?
- options: 
  0. Key Distribution with Symmetric Encryption
  1. Using Public Keys to Distribute Secret Keys
  2. X.509 Authentication Service & Certificates
  3. Why Key Management Is a Big Deal
- correct: 2
- why: X.509 Authentication Service & Certificates is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Who Holds the Keys? Key Distribution & Management.
- CORRECT ANSWER: X.509 Authentication Service & Certificates

### 36

- q: Which chapter area includes the following principle or practice? “PKI is the full infrastructure that supports and manages public-key-based digital certificates (built on X.509). Standards are defined by the IETF's PKIX working group.”
- options: 
  0. Using Public Keys to Distribute Secret Keys
  1. Public Key Infrastructure (PKI)
  2. Why Key Management Is a Big Deal
  3. Key Distribution with Symmetric Encryption
- correct: 1
- why: Public Key Infrastructure (PKI) is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Who Holds the Keys? Key Distribution & Management.
- CORRECT ANSWER: Public Key Infrastructure (PKI)

### 37

- q: Which concept best matches this statement? “X.509 PKI Simple Model — The Flow”
- options: 
  0. Public Key Infrastructure (PKI)
  1. Why Key Management Is a Big Deal
  2. Key Distribution with Symmetric Encryption
  3. Using Public Keys to Distribute Secret Keys
- correct: 0
- why: Public Key Infrastructure (PKI) is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Who Holds the Keys? Key Distribution & Management.
- CORRECT ANSWER: Public Key Infrastructure (PKI)

### 38

- q: During a review, the team identifies this concern: “Certificate Authority (CA) Tasks” Which topic should guide the response?
- options: 
  0. Why Key Management Is a Big Deal
  1. Key Distribution with Symmetric Encryption
  2. Using Public Keys to Distribute Secret Keys
  3. Public Key Infrastructure (PKI)
- correct: 3
- why: Public Key Infrastructure (PKI) is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Who Holds the Keys? Key Distribution & Management.
- CORRECT ANSWER: Public Key Infrastructure (PKI)

### 39

- q: Which chapter area includes the following principle or practice? “Registration Authority (RA) Tasks”
- options: 
  0. Key Distribution with Symmetric Encryption
  1. Using Public Keys to Distribute Secret Keys
  2. Public Key Infrastructure (PKI)
  3. Why Key Management Is a Big Deal
- correct: 2
- why: Public Key Infrastructure (PKI) is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Who Holds the Keys? Key Distribution & Management.
- CORRECT ANSWER: Public Key Infrastructure (PKI)

### 40

- q: Which concept best matches this statement? “Certificate Distribution System”
- options: 
  0. Using Public Keys to Distribute Secret Keys
  1. Public Key Infrastructure (PKI)
  2. Why Key Management Is a Big Deal
  3. Key Distribution with Symmetric Encryption
- correct: 1
- why: Public Key Infrastructure (PKI) is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Who Holds the Keys? Key Distribution & Management.
- CORRECT ANSWER: Public Key Infrastructure (PKI)

### 41

- q: During a review, the team identifies this concern: “RA vs CA — don't mix them up: The RA verifies who you are (identity vetting — face-to-face, remote, automatic). The CA actually signs and issues the certificate. The RA is the bouncer checking your ID; the CA is the one stamping your hand.” Which topic should guide the response?
- options: 
  0. Public Key Infrastructure (PKI)
  1. Why Key Management Is a Big Deal
  2. Key Distribution with Symmetric Encryption
  3. Using Public Keys to Distribute Secret Keys
- correct: 0
- why: Public Key Infrastructure (PKI) is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Who Holds the Keys? Key Distribution & Management.
- CORRECT ANSWER: Public Key Infrastructure (PKI)

### 42

- q: Which chapter area includes the following principle or practice? “Certificate Authority (CA)”
- options: 
  0. Why Key Management Is a Big Deal
  1. Key Distribution with Symmetric Encryption
  2. Using Public Keys to Distribute Secret Keys
  3. Public Key Infrastructure (PKI)
- correct: 3
- why: Public Key Infrastructure (PKI) is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Who Holds the Keys? Key Distribution & Management.
- CORRECT ANSWER: Public Key Infrastructure (PKI)

### 43

- q: Which concept best matches this statement? “Registration Authority (RA)”
- options: 
  0. Key Distribution with Symmetric Encryption
  1. Using Public Keys to Distribute Secret Keys
  2. Public Key Infrastructure (PKI)
  3. Why Key Management Is a Big Deal
- correct: 2
- why: Public Key Infrastructure (PKI) is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Who Holds the Keys? Key Distribution & Management.
- CORRECT ANSWER: Public Key Infrastructure (PKI)

### 44

- q: During a review, the team identifies this concern: “PKI-enabled applications” Which topic should guide the response?
- options: 
  0. Using Public Keys to Distribute Secret Keys
  1. Public Key Infrastructure (PKI)
  2. Why Key Management Is a Big Deal
  3. Key Distribution with Symmetric Encryption
- correct: 1
- why: Public Key Infrastructure (PKI) is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Who Holds the Keys? Key Distribution & Management.
- CORRECT ANSWER: Public Key Infrastructure (PKI)

### 45

- q: Which chapter area includes the following principle or practice? “Once a certificate is issued, how does a relying party find out if it's been revoked before its expiry date? Two competing mechanisms:”
- options: 
  0. Checking Revocation: CRL vs. OCSP
  1. Why Key Management Is a Big Deal
  2. Key Distribution with Symmetric Encryption
  3. Using Public Keys to Distribute Secret Keys
- correct: 0
- why: Checking Revocation: CRL vs. OCSP is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Who Holds the Keys? Key Distribution & Management.
- CORRECT ANSWER: Checking Revocation: CRL vs. OCSP

### 46

- q: Which concept best matches this statement? “Real-World Browser Behavior (Case Study): Takeaway: most modern platforms prefer OCSP for freshness but keep CRL as a fallback when OCSP is unavailable.”
- options: 
  0. Why Key Management Is a Big Deal
  1. Key Distribution with Symmetric Encryption
  2. Using Public Keys to Distribute Secret Keys
  3. Checking Revocation: CRL vs. OCSP
- correct: 3
- why: Checking Revocation: CRL vs. OCSP is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Who Holds the Keys? Key Distribution & Management.
- CORRECT ANSWER: Checking Revocation: CRL vs. OCSP

### 47

- q: During a review, the team identifies this concern: “X.509 PKI-Enabled Applications — Required Functionality” Which topic should guide the response?
- options: 
  0. Key Distribution with Symmetric Encryption
  1. Using Public Keys to Distribute Secret Keys
  2. Checking Revocation: CRL vs. OCSP
  3. Why Key Management Is a Big Deal
- correct: 2
- why: Checking Revocation: CRL vs. OCSP is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Who Holds the Keys? Key Distribution & Management.
- CORRECT ANSWER: Checking Revocation: CRL vs. OCSP

### 48

- q: Which chapter area includes the following principle or practice? “Cryptographic functionality (to actually use the keys/certs)”
- options: 
  0. Using Public Keys to Distribute Secret Keys
  1. Checking Revocation: CRL vs. OCSP
  2. Why Key Management Is a Big Deal
  3. Key Distribution with Symmetric Encryption
- correct: 1
- why: Checking Revocation: CRL vs. OCSP is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Who Holds the Keys? Key Distribution & Management.
- CORRECT ANSWER: Checking Revocation: CRL vs. OCSP

### 49

- q: Which concept best matches this statement? “Secure storage of personal information (private keys)”
- options: 
  0. Checking Revocation: CRL vs. OCSP
  1. Why Key Management Is a Big Deal
  2. Key Distribution with Symmetric Encryption
  3. Using Public Keys to Distribute Secret Keys
- correct: 0
- why: Checking Revocation: CRL vs. OCSP is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Who Holds the Keys? Key Distribution & Management.
- CORRECT ANSWER: Checking Revocation: CRL vs. OCSP

### 50

- q: During a review, the team identifies this concern: “Digital certificate handling” Which topic should guide the response?
- options: 
  0. Why Key Management Is a Big Deal
  1. Key Distribution with Symmetric Encryption
  2. Using Public Keys to Distribute Secret Keys
  3. Checking Revocation: CRL vs. OCSP
- correct: 3
- why: Checking Revocation: CRL vs. OCSP is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Who Holds the Keys? Key Distribution & Management.
- CORRECT ANSWER: Checking Revocation: CRL vs. OCSP

### 51

- q: Which chapter area includes the following principle or practice? “Directory access (to fetch certs/CRLs)”
- options: 
  0. Key Distribution with Symmetric Encryption
  1. Using Public Keys to Distribute Secret Keys
  2. Checking Revocation: CRL vs. OCSP
  3. Why Key Management Is a Big Deal
- correct: 2
- why: Checking Revocation: CRL vs. OCSP is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Who Holds the Keys? Key Distribution & Management.
- CORRECT ANSWER: Checking Revocation: CRL vs. OCSP

### 52

- q: Which concept best matches this statement? “Communication facilities”
- options: 
  0. Using Public Keys to Distribute Secret Keys
  1. Checking Revocation: CRL vs. OCSP
  2. Why Key Management Is a Big Deal
  3. Key Distribution with Symmetric Encryption
- correct: 1
- why: Checking Revocation: CRL vs. OCSP is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Who Holds the Keys? Key Distribution & Management.
- CORRECT ANSWER: Checking Revocation: CRL vs. OCSP

### 53

- q: In 1–2 sentences, explain Why Key Management Is a Big Deal and include one important detail.
- keywords: why key management is a big deal | management | covers | generation
- answer: Key management covers the generation, distribution, storage, and revocation of cryptographic keys. It sounds boring compared to the math of encryption itself, but in practice it's where real systems actually break. Almost every historical "crypto failure" wasn't a broken cipher — it was a broken key distribution scheme.

### 54

- q: In 1–2 sentences, explain Key Distribution with Symmetric Encryption and include one important detail.
- keywords: key distribution with symmetric encryption | symmetric | schemes | require
- answer: Symmetric schemes require both parties to share a common secret key before any secure communication can happen. Public key schemes instead require each party to acquire the other's valid public key. Both approaches have their own headaches — this section covers the symmetric side.

### 55

- q: In 1–2 sentences, explain Using Public Keys to Distribute Secret Keys and include one important detail.
- keywords: using public keys to distribute secret keys | public | cryptosystems | computationally
- answer: Public-key cryptosystems (like RSA) are computationally expensive, so they're almost never used to encrypt bulk data directly. Instead, the common trick is: use public-key crypto only to encrypt/exchange the secret session key , then switch to fast symmetric encryption for the actual data. This is exactly how TLS works today.

### 56

- q: In 1–2 sentences, explain Four Ways to Distribute Public Keys and include one important detail.
- keywords: four ways to distribute public keys | public | secret | authentic
- answer: Public keys don't need to be kept secret — but they DO need to be authentic (you need to be sure a given public key really belongs to the person it claims to). There are four classic approaches, each trading convenience for security.

### 57

- q: In 1–2 sentences, explain X.509 Authentication Service & Certificates and include one important detail.
- keywords: x.509 authentication service & certificates | ccitt | directory | service
- answer: X.509 is part of the CCITT/ITU-T X.500 directory service standards — a framework of distributed servers maintaining a database of user info. X.509 specifically defines a framework for authentication services : the directory can store public-key certificates, with each user's public key signed by a Certification Authority. It also defines authentication protocols and uses public-key crypto and digital signatures (algorithm not mandated, but RSA is recommended). X.509 certificates are extremely widely used today, and have gone through 3 versions .

### 58

- q: In 1–2 sentences, explain Public Key Infrastructure (PKI) and include one important detail.
- keywords: public key infrastructure (pki) | infrastructure | supports | manages
- answer: PKI is the full infrastructure that supports and manages public-key-based digital certificates (built on X.509). Standards are defined by the IETF's PKIX working group.

### 59

- q: In 1–2 sentences, explain Checking Revocation: CRL vs. OCSP and include one important detail.
- keywords: checking revocation: crl vs. ocsp | certificate | issued | relying
- answer: Once a certificate is issued, how does a relying party find out if it's been revoked before its expiry date? Two competing mechanisms:
