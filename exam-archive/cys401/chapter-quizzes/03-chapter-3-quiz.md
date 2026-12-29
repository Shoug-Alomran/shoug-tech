# CYS401 | Chapter 3 Quiz

Course: CYS401  
Source: docs/academics/cybersecurity/cys401/exams/03-chapter-3-quiz/chapter-3-quiz.html

## Paper

CYS401 · Fundamentals of Cybersecurity

### Chapter 3 Quiz

Practice quiz · Threat Modeling · 22 questions

 Threat modeling vocabulary, proactive and reactive approaches, ways of identifying threats, STRIDE and the supply chain.

 Answered 0 of 22 · Correct 0

### Part A · Vocabulary and approaches
 Choose the best option

Q1

 A web server is running software with a known flaw that has no patch applied. Nobody has tried to use it yet. What is the unpatched flaw?

( )  a)A vulnerability

( )  b)An exploit

( )  c)An attack

( )  d)A threat agent

Q2

 What separates a threat from an attack in the slides' definitions?

( )  a)A threat is a potential event; an attack is an actual one

( )  b)A threat damages data; an attack damages hardware

( )  c)A threat comes from outsiders; an attack comes from insiders

( )  d)A threat needs a vulnerability; an attack does not

Q3

 A company installs a patch so a known weakness can no longer be used. In threat modeling terms, the patch is a:

( )  a)Exploit

( )  b)Control

( )  c)Asset

( )  d)Threat agent

Q4

 Which list gives the four risk elements from the slides?

( )  a)Spoofing, tampering, repudiation, disclosure

( )  b)Threat, vulnerability, asset, damage

( )  c)Threat, exploit, control, attack

( )  d)Asset, owner, custodian, user

Q5

 A team models threats during design, before any code ships, so defences are built in. Which approach is this?

( )  a)Proactive, also called the adversarial approach

( )  b)Proactive, also called the defensive approach

( )  c)Reactive, also called the adversarial approach

( )  d)Reactive, also called the defensive approach

Q6

 After a breach, a company studies the observed attack to find what else could fail. Which approach is this?

( )  a)Proactive threat modeling

( )  b)Asset valuation

( )  c)Due diligence

( )  d)Reactive threat modeling

Q7

 An organization asks, "Who would want to harm us, and why?" Which key approach is it using?

( )  a)Focused on the supply chain

( )  b)Focused on attackers

( )  c)Focused on assets

( )  d)Focused on software

Q8

 Misconfigured firewall rules between containers let an attacker move laterally. Which modern approach is designed to catch this?

( )  a)Attacker-focused

( )  b)System / architecture-focused

( )  c)Data-focused

( )  d)Supply chain focused

Q9

 Logs containing personal data are sent over an unsecured channel. Which modern approach highlights this best?

( )  a)Focused on software

( )  b)Data-focused

( )  c)Environment / deployment-focused

( )  d)Emerging technology focused

Q10

 In the three primary steps for identifying threats, what comes straight after identifying all the technologies involved?

( )  a)Choose prevention measures

( )  b)Run a third-party audit

( )  c)Identify attacks against each element

( )  d)Calculate the value of each asset

### Part B · STRIDE
 Classify the threat

Q11

Match each scenario to its STRIDE category.

An attacker logs in with stolen credentials
  [choose: Choose… / Spoofing / Tampering / Repudiation / Information Disclosure / Denial of Service / Elevation of Privilege]

A user edits form data to change a price
  [choose: Choose… / Spoofing / Tampering / Repudiation / Information Disclosure / Denial of Service / Elevation of Privilege]

 A customer makes a transfer and later claims they never did
  [choose: Choose… / Spoofing / Tampering / Repudiation / Information Disclosure / Denial of Service / Elevation of Privilege]

An API exposes account balances to outsiders
  [choose: Choose… / Spoofing / Tampering / Repudiation / Information Disclosure / Denial of Service / Elevation of Privilege]

A login page is flooded so real users cannot get in
  [choose: Choose… / Spoofing / Tampering / Repudiation / Information Disclosure / Denial of Service / Elevation of Privilege]

A regular user exploits a bug to become admin
  [choose: Choose… / Spoofing / Tampering / Repudiation / Information Disclosure / Denial of Service / Elevation of Privilege]

Q12

 Match each STRIDE threat to the security property it violates.

Spoofing
  [choose: Choose… / Authentication / Integrity / Non-repudiation / Confidentiality / Availability / Authorization]

Tampering
  [choose: Choose… / Authentication / Integrity / Non-repudiation / Confidentiality / Availability / Authorization]

Repudiation
  [choose: Choose… / Authentication / Integrity / Non-repudiation / Confidentiality / Availability / Authorization]

Information disclosure
  [choose: Choose… / Authentication / Integrity / Non-repudiation / Confidentiality / Availability / Authorization]

Denial of service
  [choose: Choose… / Authentication / Integrity / Non-repudiation / Confidentiality / Availability / Authorization]

Elevation of privilege
  [choose: Choose… / Authentication / Integrity / Non-repudiation / Confidentiality / Availability / Authorization]

Q13

 Which countermeasure pairing does the STRIDE table give for repudiation?

( )  a)Encryption and SSL/TLS

( )  b)Load balancers and more capacity

( )  c)Isolation and input validation

( )  d)Digital signatures and logging

Q14

 Which mitigation is listed for tampering rather than denial of service?

( )  a)Hashing and ACLs

( )  b)A larger connection pool

( )  c)Adding more capacity

( )  d)Load balancers

Q15

 A student changes their own grade through weak authentication on a learning platform. What are the asset and the threat actor in the slides' table?

( )  a)Asset: the platform; threat actor: faculty

( )  b)Asset: student grades; threat actor: student

( )  c)Asset: student grades; threat actor: weak authentication

( )  d)Asset: weak authentication; threat actor: student

Q16

 STRIDE is a threat categorization scheme developed by ______.

  ____

Q17

 Name the STRIDE category in which a limited user account is turned into one with greater privileges.

  ____

### Part C · Supply chain and written answers
 Answer in your own words

Q18

 A CYS team visits a supplier's premises to interview staff and watch how they work. Which assessment is this?

( )  a)On-site assessment

( )  b)Process/policy review

( )  c)Document exchange and review

( )  d)Third-party audit

Q19

What is the goal of a secure supply chain?

( )  a)Removing third-party libraries from every product

( )  b)A sound product with no element counterfeited or sabotaged

( )  c)Moving all security responsibility onto the suppliers

( )  d)Using only one vendor so that there is a single trust boundary

Q20

 Explain the difference between proactive and reactive threat modeling, and say which is preferred.

____

Q21

 For an online banking app, give one STRIDE example each for spoofing and information disclosure, with a matching countermeasure for each.

____

Q22

 Name three key elements or approaches to identifying threats and give the question each one asks.

____

 ____ 0/0

## Questions with answers (12)

Answer numbers count from 0, matching the numbered options.

### 1

0. An attacker logs in with stolen credentials
1. Spoofing
2. Gaining access through a falsified identity.

### 2
A user edits form data to change a price | Tampering | Unauthorized change to data.

### 3

0. A customer makes a transfer and later claims they never did
1. Repudiation
2. Denying having performed an action.

### 4

0. An API exposes account balances to outsiders
1. Information Disclosure
2. Private data reaches unauthorized parties.

### 5

0. A login page is flooded so real users cannot get in
1. Denial of Service
2. Authorized use of the resource is prevented.

### 6

0. A regular user exploits a bug to become admin
1. Elevation of Privilege
2. A limited account gains greater powers.

### 7
Spoofing | Authentication | The attacker claims an identity that is not theirs.

### 8
Tampering | Integrity | Data is changed without permission.

### 9
Repudiation | Non-repudiation | The actor can deny the action.

### 10
Information disclosure | Confidentiality | Data reaches people who should not see it.

### 11
Denial of service | Availability | The service stops being usable.

### 12
Elevation of privilege | Authorization | The user does more than they were granted.

## Answer key

- q1: 
  - type: mcq
  - options: A vulnerability | An exploit | An attack | A threat agent
  - correct: 0
  - why: The slides define a vulnerability as the absence of a safeguard, or a system weakness that a threat might use to cause damage.
  - wrong: 
    - 1: An exploit happens once a threat agent finds the weakness and initiates the threat.
    - 2: An attack is an actual event. Nobody has acted on this flaw yet.
    - 3: A threat agent is the person or process that initiates a threat, not the weakness.
- q2: 
  - type: mcq
  - options: 
    0. A threat is a potential event; an attack is an actual one
    1. A threat damages data; an attack damages hardware
    2. A threat comes from outsiders; an attack comes from insiders
    3. A threat needs a vulnerability; an attack does not
  - correct: 0
  - why: Both describe an event with an unwanted impact on the organization. A threat is the presence of a potential event and an attack is the presence of an actual one.
  - wrong: 
    - 1: Both can cause any unwanted impact on the organization.
    - 2: Neither term depends on where the actor sits.
    - 3: The slides do not separate them this way. The difference is potential versus actual.
- q3: 
  - type: mcq
  - options: Exploit | Control | Asset | Threat agent
  - correct: 1
  - why: A control, countermeasure or safeguard is any step that prevents a threat from exploiting a vulnerability, or minimizes the damage if it does.
  - wrong: 
    - 0: An exploit is the weakness being used, the opposite of this step.
    - 2: An asset is something of value that must be protected.
    - 3: A threat agent initiates the threat. The patch defends against it.
- q4: 
  - type: mcq
  - options: 
    0. Spoofing, tampering, repudiation, disclosure
    1. Threat, vulnerability, asset, damage
    2. Threat, exploit, control, attack
    3. Asset, owner, custodian, user
  - correct: 1
  - why: Risk is the likelihood that a threat will exploit a vulnerability and cause a loss, such as harm to an asset, so the elements are threat, vulnerability, asset and damage.
  - wrong: 
    - 0: These are STRIDE categories.
    - 2: Exploit, control and attack are vocabulary terms, but not the listed risk elements.
    - 3: These are ownership ideas from the information-assets chapter.
- q5: 
  - type: mcq
  - options: 
    0. Proactive, also called the adversarial approach
    1. Proactive, also called the defensive approach
    2. Reactive, also called the adversarial approach
    3. Reactive, also called the defensive approach
  - correct: 1
  - why: Proactive threat modeling predicts threats and designs in defences during coding, rather than relying on patches after deployment. The slides call it the preferred approach.
  - wrong: 
    - 0: The approach is right but the name is swapped. Adversarial is the reactive one.
    - 2: Reactive modeling happens after deployment or after an incident.
    - 3: This swaps both. Design-time modeling is proactive and defensive.
- q6: 
  - type: mcq
  - options: Proactive threat modeling | Asset valuation | Due diligence | Reactive threat modeling
  - correct: 3
  - why: Reactive threat modeling takes place after a product is deployed or after an incident, based on observed attacks or failures.
  - wrong: 
    - 0: Proactive work happens during design and development, before an incident.
    - 1: Valuation ranks what is worth protecting. It is not triggered by an incident.
    - 2: Due diligence is a governance idea, not a threat modeling approach.
- q7: 
  - type: mcq
  - options: Focused on the supply chain | Focused on attackers | Focused on assets | Focused on software
  - correct: 1
  - why: Attacker-focused modeling identifies potential attackers and the threats they represent based on their goals.
  - wrong: 
    - 0: That approach looks at vendors, libraries and other external dependencies.
    - 2: The asset question is "What is valuable?"
    - 3: The software question is where weaknesses could be exploited.
- q8: 
  - type: mcq
  - options: Attacker-focused | System / architecture-focused | Data-focused | Supply chain focused
  - correct: 1
  - why: Architecture-focused modeling looks at components, their interactions and trust boundaries, including how threats exploit structural weaknesses.
  - wrong: 
    - 0: Attacker focus starts from who the adversary is, not the system's structure.
    - 2: Data-focused modeling follows how sensitive data is stored, sent and processed.
    - 3: This failure is inside the system, not in an outside vendor.
- q9: 
  - type: mcq
  - options: 
    0. Focused on software
    1. Data-focused
    2. Environment / deployment-focused
    3. Emerging technology focused
  - correct: 1
  - why: Data-focused modeling examines sensitive data and how it is stored, transmitted or processed. Logs with PII on unsecured channels is the slides' own example.
  - wrong: 
    - 0: The issue is how the data travels rather than a bug in a program.
    - 2: That approach looks at where the system runs and how it is configured and patched.
    - 3: Nothing here involves AI or IoT.
- q10: 
  - type: mcq
  - options: 
    0. Choose prevention measures
    1. Run a third-party audit
    2. Identify attacks against each element
    3. Calculate the value of each asset
  - correct: 2
  - why: The steps are identify the technologies, identify attacks against each element (logical or technical, physical and social), then define prevention measures.
  - wrong: 
    - 0: Prevention is the third step.
    - 1: An audit is a supply chain assessment, not one of these steps.
    - 3: Valuation is not one of these three steps.
- q11: 
  - type: match
  - options: Spoofing | Tampering | Repudiation | Information Disclosure | Denial of Service | Elevation of Privilege
  - items: 
    0. 0. An attacker logs in with stolen credentials
       1. Spoofing
       2. Gaining access through a falsified identity.
    1. A user edits form data to change a price | Tampering | Unauthorized change to data.
    2. 0. A customer makes a transfer and later claims they never did
       1. Repudiation
       2. Denying having performed an action.
    3. 0. An API exposes account balances to outsiders
       1. Information Disclosure
       2. Private data reaches unauthorized parties.
    4. 0. A login page is flooded so real users cannot get in
       1. Denial of Service
       2. Authorized use of the resource is prevented.
    5. 0. A regular user exploits a bug to become admin
       1. Elevation of Privilege
       2. A limited account gains greater powers.
- q12: 
  - type: match
  - options: Authentication | Integrity | Non-repudiation | Confidentiality | Availability | Authorization
  - items: 
    0. Spoofing | Authentication | The attacker claims an identity that is not theirs.
    1. Tampering | Integrity | Data is changed without permission.
    2. Repudiation | Non-repudiation | The actor can deny the action.
    3. Information disclosure | Confidentiality | Data reaches people who should not see it.
    4. Denial of service | Availability | The service stops being usable.
    5. Elevation of privilege | Authorization | The user does more than they were granted.
- q13: 
  - type: mcq
  - options: 
    0. Encryption and SSL/TLS
    1. Load balancers and more capacity
    2. Isolation and input validation
    3. Digital signatures and logging
  - correct: 3
  - why: Repudiation is countered with proof of who did what, so the table lists digital signatures, customer history risk management and logging.
  - wrong: 
    - 0: Those address information disclosure.
    - 1: Those address denial of service.
    - 2: Those address elevation of privilege.
- q14: 
  - type: mcq
  - options: Hashing and ACLs | A larger connection pool | Adding more capacity | Load balancers
  - correct: 0
  - why: Tampering attacks integrity, so the table lists hashing, digital signatures, ACLs or permissions, and crypto tunnels.
  - wrong: 
    - 1: This only helps absorb load and is not in the tampering row.
    - 2: Capacity absorbs floods, which is also a denial of service defence.
    - 3: Load balancers keep a service available, which addresses denial of service.
- q15: 
  - type: mcq
  - options: 
    0. Asset: the platform; threat actor: faculty
    1. Asset: student grades; threat actor: student
    2. Asset: student grades; threat actor: weak authentication
    3. Asset: weak authentication; threat actor: student
  - correct: 1
  - why: The example separates what is protected (grades), who causes harm (a student), the weakness (weak authentication) and the scenario (changing their own grade).
  - wrong: 
    - 0: The table names grades as the asset and the student as the actor.
    - 2: Weak authentication is the vulnerability, not the actor.
    - 3: Weak authentication is the vulnerability, not the asset.
- q16: 
  - type: fill
  - accept: microsoft
  - answer: Microsoft
  - why: The slides introduce STRIDE as a well-known guide developed by Microsoft. It is typically used for application threats but also applies to others, such as network threats.
- q17: 
  - type: fill
  - accept: elevation of privilege | privilege escalation | elevation
  - answer: Elevation of Privilege
  - why: Elevation of privilege violates authorization. The classic example is a remote internet user being able to run commands.
- q18: 
  - type: mcq
  - options: On-site assessment | Process/policy review | Document exchange and review | Third-party audit
  - correct: 0
  - why: An on-site assessment means visiting the organization to interview personnel and observe their operating habits.
  - wrong: 
    - 1: That requests copies of policies and incident records.
    - 2: That reviews how datasets and documents are exchanged.
    - 3: That uses an independent outside auditor.
- q19: 
  - type: mcq
  - options: 
    0. Removing third-party libraries from every product
    1. A sound product with no element counterfeited or sabotaged
    2. Moving all security responsibility onto the suppliers
    3. Using only one vendor so that there is a single trust boundary
  - correct: 1
  - why: A secure supply chain delivers a product of sufficient quality that provides its stated security mechanisms, with no element counterfeited or maliciously manipulated along the way.
  - wrong: 
    - 0: Modern systems rely on third parties. The aim is to trust them justifiably.
    - 2: Security assessments of external entities remain the organization's job.
    - 3: The slides assume many vendors and require all of them to be trustworthy.
- q20: 
  - type: short
  - concepts: 
    0. proactive | defensive
    1. design | development | before
    2. reactive | adversarial
    3. after | incident | deployment
    4. prefer | better | more effective
  - answer: Proactive (defensive) threat modeling happens during design and development, so security is built in from the start. Reactive (adversarial) threat modeling happens after deployment or after an incident, based on observed attacks. Proactive is the preferred and more effective approach.
  - why: State when each one happens, give each its other name, and finish with which is preferred.
- q21: 
  - type: short
  - concepts: 
    0. stolen | credential | impersonat | pretend | fake
    1. expos | disclos | leak | balance
    2. signature | password | mfa | authentication | ldap
    3. encrypt | access control | acl | tls | ssl
  - answer: Spoofing: an attacker logs in with stolen credentials, countered by strong authentication such as passwords backed by digital signatures or crypto tunnels. Information disclosure: account balances are exposed through an API, countered by encryption, access control lists and SSL/TLS.
  - why: Name a specific event for each category, then pick a countermeasure from that category's row in the STRIDE table.
- q22: 
  - type: short
  - concepts: 
    0. asset | valuable
    1. attacker | actor | who
    2. software | vulnerabilit | weakness
  - answer: Assets ask what is valuable to the organization or individual. Threat actors ask who would want to harm these assets and why. Vulnerabilities or software ask where the weaknesses are that could be exploited.
  - why: The three key approaches are focused on assets, on attackers and on software.
