# CYS402 · Chapter 1 Quiz: Introduction to Software Security and the Secure SDLC

Course: CYS402  
Source: docs/academics/cybersecurity/cys402/exams/01-introduction-to-software-security-and-the-secure-sdlc-quiz/introduction-to-software-security-and-the-secure-sdlc-quiz.html

## Paper

### Chapter 1 practice quiz

 Chapter 1: Introduction to Software Security and the Secure SDLC — exam-style practice covering multiple choice, true or false, fill in the blank, matching, short answer and scenarios, with instant feedback.

 31 questions

  5 question types

  Instant feedback

—

0 / 0 points

A

Multiple choice

Q1Policy vs mechanism

"Only the account owner may view their balance" is an example of a security:

( )  Mechanism

( )  Exploit

( )  Policy

( )  Control type

Q2CIA triad

Which goal of the CIA triad is protected mainly by hashing, checksums and digital signatures?

( )  Integrity

( )  Confidentiality

( )  Availability

( )  Accountability

Q3Vocabulary

An unpatched bug in a web server is best classified as a:

( )  Vulnerability

( )  Threat

( )  Exploit

( )  Control

Q4Risk

According to the slides, what is the correct goal of security work?

( )  Lower risk to an acceptable level

( )  Eliminate every risk

( )  Buy the best security product

( )  Finish security before release

Q5Controls

Logging, monitoring and intrusion detection are examples of which control function?

( )  Preventive

( )  Corrective

( )  Administrative

( )  Detective

Q6Controls

Background checks and security training are which kind of control by nature?

( )  Technical

( )  Administrative

( )  Physical

( )  Corrective

Q7Software security

Which statement best describes software security?

( )  Installing antivirus software on every company server

( )  Buying a firewall that protects the network edge

( )  Building software that keeps working correctly under attack

( )  Adding a password manager feature to the product

Q8Trinity of trouble

Which of the following is NOT part of the "trinity of trouble"?

( )  Complexity

( )  Confidentiality

( )  Connectivity

( )  Extensibility

Q9Threat actors

A skilled group runs ransomware campaigns and sells stolen data. Which threat actor fits best?

( )  Hacktivists

( )  Script kiddies

( )  Nation-states

( )  Organized crime

Q10Secure SDLC

Which phase do the slides call the single most critical phase for security?

( )  Requirements

( )  Implementation

( )  Release and maintenance

( )  Architecture and design

Q11Phase activities

Static analysis (SAST) belongs mainly to which Secure SDLC phase?

( )  Requirements

( )  Testing

( )  Implementation

( )  Release and maintenance

Q12Cost of fixing

On the slides' cost chart, how much does a flaw found in production cost relative to one found in requirements?

( )  2×

( )  10×

( )  25×

( )  60×

Q13Case study

Which lesson from the Equifax 2017 breach do the slides link to the SBOM?

( )  Know which apps use a flawed component

( )  Encrypt all traffic between users and servers

( )  Write abuse cases before every release

( )  Train help-desk staff on phishing calls

B

True or false

Q14CIA triad

One attack can break more than one goal of the CIA triad at once.

Q15Software security

Bolting a security product onto insecure code makes the code secure.

Q16Weakest link

Many software vulnerabilities are design flaws, not just coding bugs.

Q17Attack surface

Hidden form fields are safe from attackers because users cannot see them.

Q18Attack surface

A smaller attack surface is generally safer.

Q19Secure SDLC

In the Secure SDLC, security is handled as a separate final phase before release.

Q20Training

Security training should be given only to the dedicated security team.

Q21Methodologies

SAMM and BSIMM are maturity models that measure how mature an organization's security practices are.

C

Fill in the blank

Q22Fundamentals

Security is the enforcement of policies through ________ over data and resources.

 ____

Q23Risk

Risk = likelihood of an attack × ________ if it succeeds.

 ____

Q24Attack surface

The set of all points where an attacker could get data or commands in or out is the attack ________.

 ____

Q25Defense in depth

Layering several independent controls so one failure is not fatal is called defense in ________.

 ____

Q26Shift left

Starting each security check as early in the lifecycle as it can run is called shifting ________.

 ____

D

Matching

Q27Vocabulary

Match each term to its definition.

Threat

→
 [choose: — select definition — / Likelihood multiplied by impact / A weakness that can be exploited / A safeguard that reduces risk / A potential cause of harm / The technique that abuses a weakness]

Vulnerability

→
 [choose: — select definition — / Likelihood multiplied by impact / A weakness that can be exploited / A safeguard that reduces risk / A potential cause of harm / The technique that abuses a weakness]

Exploit

→
 [choose: — select definition — / Likelihood multiplied by impact / A weakness that can be exploited / A safeguard that reduces risk / A potential cause of harm / The technique that abuses a weakness]

Risk

→
 [choose: — select definition — / Likelihood multiplied by impact / A weakness that can be exploited / A safeguard that reduces risk / A potential cause of harm / The technique that abuses a weakness]

Control

→
 [choose: — select definition — / Likelihood multiplied by impact / A weakness that can be exploited / A safeguard that reduces risk / A potential cause of harm / The technique that abuses a weakness]

Q28Secure SDLC

Match each Secure SDLC phase to its signature security activity.

Requirements

→
 [choose: — select definition — / Threat modeling / Secure coding and static analysis / Monitoring and incident response / Abuse cases and security requirements / Dynamic analysis and fuzzing]

Architecture and design

→
 [choose: — select definition — / Threat modeling / Secure coding and static analysis / Monitoring and incident response / Abuse cases and security requirements / Dynamic analysis and fuzzing]

Implementation

→
 [choose: — select definition — / Threat modeling / Secure coding and static analysis / Monitoring and incident response / Abuse cases and security requirements / Dynamic analysis and fuzzing]

Testing

→
 [choose: — select definition — / Threat modeling / Secure coding and static analysis / Monitoring and incident response / Abuse cases and security requirements / Dynamic analysis and fuzzing]

Release and maintenance

→
 [choose: — select definition — / Threat modeling / Secure coding and static analysis / Monitoring and incident response / Abuse cases and security requirements / Dynamic analysis and fuzzing]

E

Short answer and scenarios

Q29Policy vs mechanism

Distinguish a security policy from a security mechanism, giving one example of each.

____

Q30Shift left

Using the cost-of-fixing argument, justify shifting security left in the SDLC.

____

Q31Attack surface

Scenario: an online store exposes a review-image upload, an admin API reachable from the Internet, and hidden price fields. Identify the attack-surface problem and give two ways to reduce it.

____

## Questions with answers (31)

Answer numbers count from 0, matching the numbered options.

### 1

- type: mcq
- text: "Only the account owner may view their balance" is an example of a security:
- opts: Mechanism | Exploit | Policy | Control type
- ans: 2
- exp: A policy states what we want to be true, independent of how it is achieved. The login check that enforces it is the mechanism.
- tag: Policy vs mechanism
- CORRECT ANSWER: Policy

### 2

- type: mcq
- text: Which goal of the CIA triad is protected mainly by hashing, checksums and digital signatures?
- opts: Integrity | Confidentiality | Availability | Accountability
- ans: 0
- exp: Hashing, checksums and digital signatures detect unauthorized change, which protects integrity.
- tag: CIA triad
- CORRECT ANSWER: Integrity

### 3

- type: mcq
- text: An unpatched bug in a web server is best classified as a:
- opts: Vulnerability | Threat | Exploit | Control
- ans: 0
- exp: A vulnerability is a weakness a threat can exploit. The person or malware using it is the threat; the code that abuses it is the exploit.
- tag: Vocabulary
- CORRECT ANSWER: Vulnerability

### 4

- type: mcq
- text: According to the slides, what is the correct goal of security work?
- opts: 
  0. Lower risk to an acceptable level
  1. Eliminate every risk
  2. Buy the best security product
  3. Finish security before release
- ans: 0
- exp: Risk can't be made zero; the goal is to lower it to a level the organization can accept, where more protection costs more than the harm it prevents.
- tag: Risk
- CORRECT ANSWER: Lower risk to an acceptable level

### 5

- type: mcq
- text: Logging, monitoring and intrusion detection are examples of which control function?
- opts: Preventive | Corrective | Administrative | Detective
- ans: 3
- exp: Detective controls notice an attack in progress or after it happens.
- tag: Controls
- CORRECT ANSWER: Detective

### 6

- type: mcq
- text: Background checks and security training are which kind of control by nature?
- opts: Technical | Administrative | Physical | Corrective
- ans: 1
- exp: Administrative controls are policies, procedures, training and background checks.
- tag: Controls
- CORRECT ANSWER: Administrative

### 7

- type: mcq
- text: Which statement best describes software security?
- opts: 
  0. Installing antivirus software on every company server
  1. Buying a firewall that protects the network edge
  2. Building software that keeps working correctly under attack
  3. Adding a password manager feature to the product
- ans: 2
- exp: Software security is how we build software so it resists deliberate attack; antivirus, firewalls and password managers are security software.
- tag: Software security
- CORRECT ANSWER: Building software that keeps working correctly under attack

### 8

- type: mcq
- text: Which of the following is NOT part of the "trinity of trouble"?
- opts: Complexity | Confidentiality | Connectivity | Extensibility
- ans: 1
- exp: The trinity of trouble is complexity, connectivity and extensibility. Confidentiality is a CIA goal.
- tag: Trinity of trouble
- CORRECT ANSWER: Confidentiality

### 9

- type: mcq
- text: A skilled group runs ransomware campaigns and sells stolen data. Which threat actor fits best?
- opts: Hacktivists | Script kiddies | Nation-states | Organized crime
- ans: 3
- exp: Organized crime is skilled and profit-driven: ransomware, fraud and data theft for sale.
- tag: Threat actors
- CORRECT ANSWER: Organized crime

### 10

- type: mcq
- text: Which phase do the slides call the single most critical phase for security?
- opts: Requirements | Implementation | Release and maintenance | Architecture and design
- ans: 3
- exp: Good design decisions guide later phases, and design flaws can never be fully fixed later.
- tag: Secure SDLC
- CORRECT ANSWER: Architecture and design

### 11

- type: mcq
- text: Static analysis (SAST) belongs mainly to which Secure SDLC phase?
- opts: Requirements | Testing | Implementation | Release and maintenance
- ans: 2
- exp: SAST scans source code without running it, so it sits in implementation; DAST probes the running app in testing.
- tag: Phase activities
- CORRECT ANSWER: Implementation

### 12

- type: mcq
- text: On the slides' cost chart, how much does a flaw found in production cost relative to one found in requirements?
- opts: 2× | 10× | 25× | 60×
- ans: 3
- exp: The chart shows 1× requirements, 2× design, 10× implementation, 25× testing and 60× production.
- tag: Cost of fixing
- CORRECT ANSWER: 60×

### 13

- type: mcq
- text: Which lesson from the Equifax 2017 breach do the slides link to the SBOM?
- opts: 
  0. Know which apps use a flawed component
  1. Encrypt all traffic between users and servers
  2. Write abuse cases before every release
  3. Train help-desk staff on phishing calls
- ans: 0
- exp: An SBOM (software bill of materials) tells you instantly which applications use a flawed component such as Apache Struts.
- tag: Case study
- CORRECT ANSWER: Know which apps use a flawed component

### 14

- type: tf
- text: One attack can break more than one goal of the CIA triad at once.
- ans: true
- exp: The slide warns that a single attack can hit several goals, so keep all three in mind.
- tag: CIA triad

### 15

- type: tf
- text: Bolting a security product onto insecure code makes the code secure.
- ans: false
- exp: Security software does not fix insecure code; security must be built in.
- tag: Software security

### 16

- type: tf
- text: Many software vulnerabilities are design flaws, not just coding bugs.
- ans: true
- exp: The weakest-link slide says many vulnerabilities are design flaws.
- tag: Weakest link

### 17

- type: tf
- text: Hidden form fields are safe from attackers because users cannot see them.
- ans: false
- exp: Hidden fields, cookies and headers are all attacker-controllable input.
- tag: Attack surface

### 18

- type: tf
- text: A smaller attack surface is generally safer.
- ans: true
- exp: Fewer exposed entry points give attackers fewer chances; attack-surface reduction is a core strategy.
- tag: Attack surface

### 19

- type: tf
- text: In the Secure SDLC, security is handled as a separate final phase before release.
- ans: false
- exp: Security is not a phase; the Secure SDLC weaves it through every phase.
- tag: Secure SDLC

### 20

- type: tf
- text: Security training should be given only to the dedicated security team.
- ans: false
- exp: Training covers all developers, testers and technical team members.
- tag: Training

### 21

- type: tf
- text: SAMM and BSIMM are maturity models that measure how mature an organization's security practices are.
- ans: true
- exp: The slides list SAMM and BSIMM as descriptive maturity models.
- tag: Methodologies

### 22

- type: fill
- text: Security is the enforcement of policies through ________ over data and resources.
- ans: mechanisms
- kw: mechanism
- exp: Policy is the what; mechanisms are the how.
- tag: Fundamentals

### 23

- type: fill
- text: Risk = likelihood of an attack × ________ if it succeeds.
- ans: impact
- kw: impact
- exp: The slide's risk formula.
- tag: Risk

### 24

- type: fill
- text: The set of all points where an attacker could get data or commands in or out is the attack ________.
- ans: surface
- kw: surface
- exp: Attack surface definition.
- tag: Attack surface

### 25

- type: fill
- text: Layering several independent controls so one failure is not fatal is called defense in ________.
- ans: depth
- kw: depth
- exp: Defense in depth.
- tag: Defense in depth

### 26

- type: fill
- text: Starting each security check as early in the lifecycle as it can run is called shifting ________.
- ans: left
- kw: left
- exp: Shift left.
- tag: Shift left

### 27

- type: match
- text: Match each term to its definition.
- tag: Vocabulary
- pairs: 
  0. - term: Threat
     - def: A potential cause of harm
  1. - term: Vulnerability
     - def: A weakness that can be exploited
  2. - term: Exploit
     - def: The technique that abuses a weakness
  3. - term: Risk
     - def: Likelihood multiplied by impact
  4. - term: Control
     - def: A safeguard that reduces risk

### 28

- type: match
- text: Match each Secure SDLC phase to its signature security activity.
- tag: Secure SDLC
- pairs: 
  0. - term: Requirements
     - def: Abuse cases and security requirements
  1. - term: Architecture and design
     - def: Threat modeling
  2. - term: Implementation
     - def: Secure coding and static analysis
  3. - term: Testing
     - def: Dynamic analysis and fuzzing
  4. - term: Release and maintenance
     - def: Monitoring and incident response

### 29

- type: short
- text: Distinguish a security policy from a security mechanism, giving one example of each.
- kw: what | how | policy | mechanism | enforce
- modelAns: A policy states what we want to be true, independent of how (e.g. only the account owner may view their balance). A mechanism is the concrete implementation that enforces it (e.g. a password login plus a check on every request).
- tag: Policy vs mechanism

### 30

- type: short
- text: Using the cost-of-fixing argument, justify shifting security left in the SDLC.
- kw: cost | early | production | design | 60
- modelAns: Fixing a flaw costs about 1× in requirements, 2× in design, 10× in implementation, 25× in testing and 60× in production, so a flaw fixed in design is 30–60× cheaper. Late fixes may require re-architecting, ripple through code, tests and deployed systems, and a breach adds brand damage. So each check should run as early as it can.
- tag: Shift left

### 31

- type: short
- text: Scenario: an online store exposes a review-image upload, an admin API reachable from the Internet, and hidden price fields. Identify the attack-surface problem and give two ways to reduce it.
- kw: entry | surface | remove | restrict | validate | hidden
- modelAns: Each of these is an entry point that enlarges the attack surface. Reduce it by removing the upload if reviews don't need it, restricting the admin API to the internal network, and validating every field on the server, including hidden ones (also disable unused endpoints and mark cookies HttpOnly and Secure).
- tag: Attack surface
