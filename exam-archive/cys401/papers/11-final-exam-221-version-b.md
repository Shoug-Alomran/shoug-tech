# CYS401 | Final Exam 221 (Version B)

Course: CYS401  
Source: docs/academics/cybersecurity/cys401/exams/11-final-exam-221-version-b/final-exam-221-version-b.html

## Paper

CYS401 · Fundamentals of Cybersecurity

### Final Exam 221 (Version B)

21 December 2022 · 3 hours · 40 marks

 Version B of the 221 final: hashing and PKI, access-control models and rings, Bell-LaPadula, Diffie-Hellman with a man in the middle, and RSA.

 Answered 0 of 29 · Correct 0

### Q1 Part 1 · Multiple choice
 0.5 marks each

Q1

 In case of data loss, ______ must be available to restore the affected data to its correct state.

( )  a)Backup

( )  b)Redundancies

( )  c)Checksum

( )  d)Both (a) and (b)

Q2

 PASTA is a ______ that aims at selecting or developing countermeasures in relation to the value of the assets to be protected.

( )  a)Attacker-centric approach

( )  b)Risk-centric approach

( )  c)Software-centric approach

( )  d)Application-centric approach

Q3

 SHA-3 supports hash lengths of ______, and its internal structure differs significantly from the rest of the SHA family.

( )  a)256 & 512 bits

( )  b)192 & 160 bits

( )  c)160 & 256 bits

( )  d)Only 512 bits

Q4

 MD4 is the ______ algorithm and ______ secure than MD5.

( )  a)Fast, more

( )  b)Slow, less

( )  c)Fast, less

( )  d)Slow, more

Q5

 Which of the following is not a key step while doing threat modeling?

( )  a)Visualize

( )  b)Identify threats

( )  c)Execute

( )  d)Validate

Q6

 ______ can be used to control what data is accessed during certain types of functions and what commands can be carried out on the data.

( )  a)Groups

( )  b)Roles

( )  c)Transaction types

( )  d)User Interface

Q7

 ______ gives control of access to the people who are closer to the resources and lacks proper consistency.

( )  a)Decentralized Access Control

( )  b)Subject-Oriented Capability Table

( )  c)Object-Oriented Capability Table

( )  d)Centralized Access Control

Q8

 Processes in ______ can access more resources and interact with the operating system more directly than processes in ______.

( )  a)RING-2, RING-1

( )  b)RING-1, RING-2

( )  c)RING-3, RING-2

( )  d)RING-3, RING-0

Q9

 Operating in what is called the problem state is associated with ______.

( )  a)Supervisor mode

( )  b)Kernel mode

( )  c)User mode

( )  d)Operation mode

Q10

 Which is not an appropriate technique to protect web applications against SQL injection?

( )  a)Limit account privileges

( )  b)Cloud hosting

( )  c)Input validation

( )  d)Both (a) and (b)

Q11

 The ______ model makes sure conflicts of interest are recognised and that people are prevented from taking advantage of data they should not have access to.

( )  a)Biba Model

( )  b)Clark-Wilson Model

( )  c)Bell-LaPadula Model

( )  d)Brewer and Nash Model

Q12

 S/MIME relies on the use of ______ for exchanging cryptographic keys.

( )  a)RSA

( )  b)Diffie-Hellman key exchange protocol

( )  c)Digital Signatures

( )  d)X.509 certificates

Q13

 Which reason is not appropriate for a Certificate Authority to revoke a certificate?

( )  a)Compromised

( )  b)Hosting a new website

( )  c)Security association changed

( )  d)Erroneously issued

Q14

 A coworker suggests reducing the number of logins and passwords by investigating single sign-on. Which of the following is a type of single sign-on system?

( )  a)DAC

( )  b)SAML

( )  c)Security Domains

( )  d)RBAC

### Q1 Part 2 · Match the access-control concept
 3 marks · an option may be used twice

Q15

 Answer each description by choosing the appropriate option.

 Data has a 'top secret' confidentiality level and an 'engineering project' security label, and is available only to users with both top secret clearance and authorization for engineering documents.
  [choose: Choose… / Discretionary Access Control / Non-Discretionary Access / Rule-based Access control / Mandatory Access Control / Logical Access Control / Constrained user interfaces]

 This model is popular because it allows users a lot of freedom to choose access rights and causes little administrative overhead.
  [choose: Choose… / Discretionary Access Control / Non-Discretionary Access / Rule-based Access control / Mandatory Access Control / Logical Access Control / Constrained user interfaces]

 Computer-system managers use these controls to decide who can get into a system and what tasks they can perform.
  [choose: Choose… / Discretionary Access Control / Non-Discretionary Access / Rule-based Access control / Mandatory Access Control / Logical Access Control / Constrained user interfaces]

 As an administrator you designate user groups such as staff, specialists or end users, and limit access to specific resources or tasks.
  [choose: Choose… / Discretionary Access Control / Non-Discretionary Access / Rule-based Access control / Mandatory Access Control / Logical Access Control / Constrained user interfaces]

 Restrict users' abilities by not allowing them certain types of access or the ability to request certain functions or information.
  [choose: Choose… / Discretionary Access Control / Non-Discretionary Access / Rule-based Access control / Mandatory Access Control / Logical Access Control / Constrained user interfaces]

 What type of access control has been used in MAC systems as an enforcement mechanism?
  [choose: Choose… / Discretionary Access Control / Non-Discretionary Access / Rule-based Access control / Mandatory Access Control / Logical Access Control / Constrained user interfaces]

### Q2 · Short answers
 15 marks

Q16

 Identification, authentication, authorization and accountability are divided into two phases. What are those phases, and how do they divide these parts? (2 marks)

____

Q17

 How is hashing different from encryption? Give two differences. (1 mark)

____

Q18

 Where can you search for a revoked certificate? Briefly explain. (2 marks)

____

Q19

 Which keys are used for the issuance and signature validation of an X.509 certificate, and who is responsible for issuing it? (1 mark)

____

Q20

 Briefly explain the Type I and Type II errors generated by biometric devices, and what CER is used for. (4 marks)

____

Q21

 Why is RADIUS considered less secure than TACACS? Give two reasons. (2 marks)

____

### Q3 · Models, key exchange and RSA
 15 marks

Q22

 Bell-LaPadula. Top Secret: Duke (Patents, Trade Secrets). Secret: Claire (Project plans, Contracts). Confidential: Kevin (E-Mails, Project files). Unclassified: Emme (Telephone List, Newsletters). Apply each rule.

 Simple Confidentiality Rule (read) applied to Claire — which objects may she read?
  [choose: Choose… / Own level and everything below it / Own level and everything above it / Own level only]

 Star Confidentiality Rule (write) applied to Kevin — where may he write?
  [choose: Choose… / Own level and everything below it / Own level and everything above it / Own level only]

 Strong Star Confidentiality Rule applied to Duke — what may he access?
  [choose: Choose… / Own level and everything below it / Own level and everything above it / Own level only]

Q23

 A company blocks www.youtube.com, but employees still reach it. Is that possible, how, and which trust property does it exploit? (1 mark)

____

Q24

 Diffie-Hellman with P = 13 and G = 5. Mark's secret is 4 and Malory's first secret is 6. Malory intercepts and completes the exchange with Mark. What is the shared secret K1 between Mark and Malory?

  ____

Q25

 Same exchange: Ava's secret is 3 and Malory's second secret is 2. What is the shared secret K2 between Ava and Malory?

  ____

Q26

 You want to secure email with RSA where n = 33. Which value is usable to generate a public key: e = 10 or e = 11?

( )  a)e = 10

( )  b)e = 11

( )  c)Both work

( )  d)Neither works

Q27

 Dexter chooses p = 11 and q = 3 with e = 3 (the smallest odd prime). Find d such that e × d ≡ 1 (mod φ(n)).

  ____

Q28

 Using that key pair, Dexter signs the message M = 3. What is the signed value S?

  ____

Q29

 Alice and Bob use p = 13 and g = 7. Alice's public key is Pₐ = 8. Bob's secret is 3. What shared secret do they establish?

  ____

 ____ 0/0

## Questions with answers (9)

Answer numbers count from 0, matching the numbered options.

### 1

0. Data has a 'top secret' confidentiality level and an 'engineering project' security label, and is available only to users with both top secret clearance and authorization for engineering documents.
1. Mandatory Access Control
2. Classification plus category, enforced by the system, is textbook MAC.

### 2

0. This model is popular because it allows users a lot of freedom to choose access rights and causes little administrative overhead.
1. Discretionary Access Control
2. Freedom for the owner to decide, at the cost of consistency, is DAC.

### 3

0. Computer-system managers use these controls to decide who can get into a system and what tasks they can perform.
1. Logical Access Control
2. Logical (technical) controls are the software mechanisms — passwords, ACLs, encryption — as opposed to physical ones.

### 4

0. As an administrator you designate user groups such as staff, specialists or end users, and limit access to specific resources or tasks.
1. Non-Discretionary Access
2. A central administrator sets the rights rather than the resource owner, which makes it non-discretionary.

### 5

0. Restrict users' abilities by not allowing them certain types of access or the ability to request certain functions or information.
1. Constrained user interfaces
2. The restriction is delivered by limiting what the interface offers.

### 6

0. What type of access control has been used in MAC systems as an enforcement mechanism?
1. Rule-based Access control
2. MAC is enforced through rules comparing the subject's clearance with the object's label, applied uniformly.

### 7

0. Simple Confidentiality Rule (read) applied to Claire — which objects may she read?
1. Own level and everything below it
2. The simple security property is no read up. Claire is Secret, so she reads Secret, Confidential and Unclassified: project plans, contracts, e-mails, project files, telephone list and newsletters.

### 8

0. Star Confidentiality Rule (write) applied to Kevin — where may he write?
1. Own level and everything above it
2. The star property is no write down, to stop data leaking to a lower level. Kevin is Confidential, so he writes at Confidential, Secret and Top Secret.

### 9

0. Strong Star Confidentiality Rule applied to Duke — what may he access?
1. Own level only
2. The strong star property allows reading and writing at exactly the subject's own level. Duke is Top Secret, so patents and trade secrets only.

## Answer key

- q1: 
  - type: mcq
  - options: Backup | Redundancies | Checksum | Both (a) and (b)
  - correct: 3
  - why: Backups restore an earlier good copy and redundancy keeps a live second copy available; recovery planning uses both.
  - wrong: 
    - 0: Backup alone is part of the answer, but the option that includes redundancy is more complete.
    - 1: Redundancy alone is part of the answer too — read the options to the end before choosing.
    - 2: A checksum only detects that data changed. It cannot restore anything.
- q2: 
  - type: mcq
  - options: 
    0. Attacker-centric approach
    1. Risk-centric approach
    2. Software-centric approach
    3. Application-centric approach
  - correct: 1
  - why: PASTA — Process for Attack Simulation and Threat Analysis — is the risk-centric threat-modelling method: countermeasures are chosen against the value of the asset at risk.
  - wrong: 
    - 0: Attacker-centric modelling starts from the adversary's goals and capability. That is closer to attack trees.
    - 2: Software-centric modelling starts from the design of the system, as STRIDE typically does.
    - 3: Application-centric is not one of the standard categories; the phrase 'in relation to the value of the assets' points to risk.
- q3: 
  - type: mcq
  - options: 256 & 512 bits | 192 & 160 bits | 160 & 256 bits | Only 512 bits
  - correct: 0
  - why: SHA-3 is built on the Keccak sponge construction rather than the Merkle-Damgård structure of SHA-1 and SHA-2, and the course lists its lengths as 256 and 512 bits.
  - wrong: 
    - 1: 160 bits is SHA-1's digest length; 192 is not a SHA-3 length.
    - 2: 160 again belongs to SHA-1.
    - 3: SHA-3 is not limited to a single length.
- q4: 
  - type: mcq
  - options: Fast, more | Slow, less | Fast, less | Slow, more
  - correct: 2
  - why: MD4 is the faster of the two and the weaker: MD5 was designed specifically to repair MD4's weaknesses, at some cost in speed.
  - wrong: 
    - 0: The speed is right but the security is not — MD4 is the weaker one.
    - 1: MD4 is faster than MD5, not slower.
    - 3: Both halves are wrong: MD4 is faster and less secure.
- q5: 
  - type: mcq
  - options: Visualize | Identify threats | Execute | Validate
  - correct: 2
  - why: Threat modelling is visualize, identify threats, then validate. Execution is what happens afterwards, when the countermeasures are implemented.
  - wrong: 
    - 0: Visualizing the system — diagramming components and data flows — is the first step.
    - 1: Identifying threats against that picture is the core of the exercise.
    - 3: Validating the model and the mitigations closes the loop.
- q6: 
  - type: mcq
  - options: Groups | Roles | Transaction types | User Interface
  - correct: 2
  - why: Restricting by transaction type binds the permission to the operation being performed, so it controls both the data touched and the commands allowed.
  - wrong: 
    - 0: Groups collect users; they do not describe the operation performed.
    - 1: Roles describe the job function of the user, not the transaction.
    - 3: Constraining the interface hides options, but the control here is over the operation itself.
- q7: 
  - type: mcq
  - options: 
    0. Decentralized Access Control
    1. Subject-Oriented Capability Table
    2. Object-Oriented Capability Table
    3. Centralized Access Control
  - correct: 0
  - why: Decentralizing puts the decision with local owners near the resource. That is responsive but inconsistent, because no single authority applies the same standard everywhere.
  - wrong: 
    - 1: A capability table lists the rights a subject holds; it is a data structure, not a governance approach.
    - 2: Same again from the object's side — a structure, not a model of who decides.
    - 3: Centralized control is the opposite: one authority, consistent decisions, slower response.
- q8: 
  - type: mcq
  - options: RING-2, RING-1 | RING-1, RING-2 | RING-3, RING-2 | RING-3, RING-0
  - correct: 1
  - why: Lower ring numbers are more privileged. Ring 0 is the kernel, ring 3 is user mode, so ring 1 outranks ring 2.
  - wrong: 
    - 0: Reversed — ring 2 is less privileged than ring 1.
    - 2: Ring 3 is the least privileged of all, so it cannot outrank ring 2.
    - 3: Ring 3 against ring 0 is the largest gap in the wrong direction.
- q9: 
  - type: mcq
  - options: Supervisor mode | Kernel mode | User mode | Operation mode
  - correct: 2
  - why: The problem state is the historical name for user mode, where application code runs without direct access to privileged instructions.
  - wrong: 
    - 0: Supervisor mode is the privileged state, the opposite of the problem state.
    - 1: Kernel mode is another name for that same privileged state.
    - 3: Operation mode is not one of the processor states in this taxonomy.
- q10: 
  - type: mcq
  - options: Limit account privileges | Cloud hosting | Input validation | Both (a) and (b)
  - correct: 1
  - why: Where the application is hosted makes no difference to SQL injection. The flaw is in how the application builds its queries, and it moves to the cloud with the code.
  - wrong: 
    - 0: Limiting the database account's privileges is a real mitigation — it caps the damage of a successful injection.
    - 2: Validating and parameterising input is the primary defence.
    - 3: Limiting privileges is a genuine defence, so this pairing is wrong.
- q11: 
  - type: mcq
  - options: Biba Model | Clark-Wilson Model | Bell-LaPadula Model | Brewer and Nash Model
  - correct: 3
  - why: Brewer and Nash — the Chinese Wall model — changes what you may see based on what you have already seen, precisely to prevent conflicts of interest.
  - wrong: 
    - 0: Biba is about integrity levels.
    - 1: Clark-Wilson enforces integrity through well-formed transactions and separation of duties.
    - 2: Bell-LaPadula is about confidentiality levels, not commercial conflicts of interest.
- q12: 
  - type: mcq
  - options: RSA | Diffie-Hellman key exchange protocol | Digital Signatures | X.509 certificates
  - correct: 3
  - why: S/MIME binds a public key to an identity with an X.509 certificate, which is what lets two mail clients trust each other's keys.
  - wrong: 
    - 0: RSA may be the algorithm inside the certificate, but the exchange mechanism is the certificate.
    - 1: Diffie-Hellman agrees a shared secret; S/MIME distributes keys via certificates.
    - 2: Signatures prove authenticity of a message, they do not distribute the keys.
- q13: 
  - type: mcq
  - options: Compromised | Hosting a new website | Security association changed | Erroneously issued
  - correct: 1
  - why: Launching another website is ordinary business. You request an additional certificate; the existing one is still valid for its own subject.
  - wrong: 
    - 0: A compromised private key is the most urgent reason to revoke.
    - 2: If the association the certificate attests to has changed, it no longer states the truth.
    - 3: A certificate issued in error must be withdrawn.
- q14: 
  - type: mcq
  - options: DAC | SAML | Security Domains | RBAC
  - correct: 2
  - why: The course keys this to security domains: a group of systems under a common trust and security policy, so one authentication is honoured across the domain.
  - wrong: 
    - 0: DAC is an access-control model, not an authentication architecture.
    - 3: RBAC is also an access-control model — it decides what you may do after you have authenticated.
  - note: SAML is in practice the standard protocol used to implement federated SSO, so option (b) is defensible in the real world. The marked key chooses Security Domains, which is what this page scores.
- q15: 
  - type: match
  - options: 
    0. Discretionary Access Control
    1. Non-Discretionary Access
    2. Rule-based Access control
    3. Mandatory Access Control
    4. Logical Access Control
    5. Constrained user interfaces
  - items: 
    0. 0. Data has a 'top secret' confidentiality level and an 'engineering project' security label, and is available only to users with both top secret clearance and authorization for engineering documents.
       1. Mandatory Access Control
       2. Classification plus category, enforced by the system, is textbook MAC.
    1. 0. This model is popular because it allows users a lot of freedom to choose access rights and causes little administrative overhead.
       1. Discretionary Access Control
       2. Freedom for the owner to decide, at the cost of consistency, is DAC.
    2. 0. Computer-system managers use these controls to decide who can get into a system and what tasks they can perform.
       1. Logical Access Control
       2. Logical (technical) controls are the software mechanisms — passwords, ACLs, encryption — as opposed to physical ones.
    3. 0. As an administrator you designate user groups such as staff, specialists or end users, and limit access to specific resources or tasks.
       1. Non-Discretionary Access
       2. A central administrator sets the rights rather than the resource owner, which makes it non-discretionary.
    4. 0. Restrict users' abilities by not allowing them certain types of access or the ability to request certain functions or information.
       1. Constrained user interfaces
       2. The restriction is delivered by limiting what the interface offers.
    5. 0. What type of access control has been used in MAC systems as an enforcement mechanism?
       1. Rule-based Access control
       2. MAC is enforced through rules comparing the subject's clearance with the object's label, applied uniformly.
- q16: 
  - type: short
  - concepts: 
    0. policy definition | definition
    1. policy enforcement | enforcement
    2. authorization
  - answer: The policy definition phase determines who has access and what systems or resources they may use — authorization operates here. The policy enforcement phase grants or rejects each request against those definitions — identification, authentication and accountability operate here.
  - why: Name both phases and sort the four parts between them: authorization is defined up front, while the other three happen at the moment of access.
- q17: 
  - type: short
  - concepts: 
    0. fixed | same size | length
    1. irreversible | one way | one-way | cannot
  - answer: A hash always produces a fixed-size output determined by the algorithm, whatever the input size, while ciphertext grows with the plaintext. Hashing is one-way and irreversible — there is no key that recovers the input — whereas encryption is designed to be reversed with the right key.
  - why: The two differences the paper wants are fixed-length output and irreversibility.
- q18: 
  - type: short
  - concepts: 
    0. crl | revocation list
    1. ocsp | online certificate status
  - answer: A Certificate Revocation List (CRL) is published by the CA, but it has to be downloaded and cross-referenced periodically, which leaves a window between a revocation and the client noticing it. The Online Certificate Status Protocol (OCSP) removes that latency by answering a status query for one certificate in real time.
  - why: Name both mechanisms and contrast them: CRL is a periodic list with latency, OCSP is a real-time query.
- q19: 
  - type: short
  - concepts: 
    0. private key
    1. public key
    2. root ca | certificate authority | ca
  - answer: The CA signs — issues — the certificate with its private key, and anyone validates that signature with the CA's public key. The root CA is responsible for signing and issuing certificates.
  - why: Private key signs, public key verifies, and the root CA is the authority. Getting the two keys the wrong way round is the usual slip.
- q20: 
  - type: short
  - concepts: 
    0. type i | type 1 | false rejection | frr
    1. type ii | type 2 | false acceptance | far
    2. cer | crossover | compare
  - answer: Type I error — false rejection: a valid subject is not authenticated. The ratio of false rejections to valid authentications is the FRR. Type II error — false acceptance: an invalid subject is authenticated; that ratio is the FAR. The Crossover Error Rate is where the two curves meet, and it is used to compare devices: a lower CER means a more accurate device.
  - why: Type I is rejection of the genuine user, Type II is acceptance of the impostor, and CER is the single comparison figure.
- q21: 
  - type: short
  - concepts: 
    0. password | only encrypts
    1. udp
    2. tacacs | all | tcp
  - answer: RADIUS encrypts only the user's password as it travels from client to server, leaving the rest of the exchange in the clear, and it runs over UDP, which is unreliable. TACACS+ encrypts the entire payload and runs over TCP, so it is both more confidential and more reliable.
  - why: Two contrasts carry the marks: how much of the traffic is encrypted, and UDP against TCP.
- q22: 
  - type: match
  - options: Own level and everything below it | Own level and everything above it | Own level only
  - items: 
    0. 0. Simple Confidentiality Rule (read) applied to Claire — which objects may she read?
       1. Own level and everything below it
       2. The simple security property is no read up. Claire is Secret, so she reads Secret, Confidential and Unclassified: project plans, contracts, e-mails, project files, telephone list and newsletters.
    1. 0. Star Confidentiality Rule (write) applied to Kevin — where may he write?
       1. Own level and everything above it
       2. The star property is no write down, to stop data leaking to a lower level. Kevin is Confidential, so he writes at Confidential, Secret and Top Secret.
    2. 0. Strong Star Confidentiality Rule applied to Duke — what may he access?
       1. Own level only
       2. The strong star property allows reading and writing at exactly the subject's own level. Duke is Top Secret, so patents and trade secrets only.
- q23: 
  - type: short
  - concepts: 
    0. vpn | proxy | tor | tunnel
    1. transitive | trust
  - answer: Yes. A VPN redirects the traffic through an outside network, and proxies, SSH tunnels, browser extensions or TOR do the same. It exploits the non-transitive trust property — the company trusts the endpoint it can see, not the far end of the tunnel. Intelligent firewalls that inspect or block tunnelled traffic detect and prevent it.
  - why: Name a bypass method and the trust property, then say how the organisation detects it.
- q24: 
  - type: numeric
  - answer: 1
  - tol: 0
  - why: Malory sends Y D1 = 5 6 mod 13 = 15,625 mod 13 = 8… careful: work it down step by step. 5² = 25 ≡ 12, 5³ ≡ 60 ≡ 8, 5⁶ ≡ 8² = 64 ≡ 12 (mod 13). Mark computes K1 = Y D1 4 mod 13 = 12⁴ mod 13. Since 12 ≡ −1, (−1)⁴ = 1, so K1 = 1 . Malory gets the same value from Y M 6 mod 13, which is how a man in the middle ends up sharing a key with each party separately.
- q25: 
  - type: numeric
  - answer: 12
  - tol: 0
  - why: Ava's public key Y A = 5³ mod 13 = 125 mod 13 = 8. Malory computes K2 = Y A 2 mod 13 = 64 mod 13 = 12 . Ava computes the same from Y D2 = 5² mod 13 = 12, giving 12³ mod 13 = 12. Ava and Mark now hold different keys, each shared with Malory, who relays and reads everything.
- q26: 
  - type: mcq
  - options: e = 10 | e = 11 | Both work | Neither works
  - correct: 1
  - why: φ(33) = (11−1)(3−1) = 20. The exponent must be coprime with φ(n): gcd(10, 20) = 10, so 10 is unusable, while gcd(11, 20) = 1, so e = 11 works.
  - wrong: 
    - 0: 10 shares the factors 2 and 5 with 20, so no modular inverse d exists and the key cannot be completed.
    - 2: Only one of them is coprime with φ(n) = 20.
    - 3: e = 11 is perfectly usable.
  - note: The official key's wording here is garbled ('E=12 is not a prime number'). The test that matters is gcd(e, φ(n)) = 1, not whether e is prime.
- q27: 
  - type: numeric
  - answer: 7
  - tol: 0
  - why: n = 33 and φ(n) = 10 × 2 = 20. We need 3d ≡ 1 (mod 20); 3 × 7 = 21 = 20 + 1, so d = 7 . The public key is (3, 33) and the private key is (7, 33).
- q28: 
  - type: numeric
  - answer: 9
  - tol: 0
  - why: Signing uses the private exponent modulo n: S = M d mod n = 3 7 mod 33. 3⁷ = 2,187 and 2,187 = 33 × 66 + 9, so S = 9 . Verification: 9³ = 729 = 33 × 22 + 3, recovering M = 3.
  - note: The official key computes 3⁷ mod 20 and gets 7. The modulus for signing and verifying is n = 33; φ(n) = 20 is only used to find d.
- q29: 
  - type: numeric
  - answer: 5
  - tol: 0
  - why: Bob's public key is 7³ mod 13 = 343 mod 13 = 5. The shared secret is Alice's public key raised to Bob's secret: 8³ mod 13 = 512 mod 13 = 5 . Alice reaches the same value from Bob's public key and her own secret, which is the point of the protocol.
