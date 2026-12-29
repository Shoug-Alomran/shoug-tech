# CYS402 · Chapter 6 Quiz: Secure Deployment and Maturity Models

Course: CYS402  
Source: docs/academics/cybersecurity/cys402/exams/06-secure-deployment-and-maturity-models-quiz/secure-deployment-and-maturity-models-quiz.html

## Paper

### Chapter 6 practice quiz

 Chapter 6: Secure Deployment and Maturity Models — exam-style practice covering multiple choice, true or false, fill in the blank, matching, short answer and scenarios, with instant feedback.

 31 questions

  5 question types

  Instant feedback

—

0 / 0 points

A

Multiple choice

Q1Secure deployment

What did the 2020 SolarWinds attack compromise?

( )  The application's source code

( )  The customer's firewall

( )  The signing certificate's owner

( )  The build pipeline

Q2SBOM

A new flaw is announced in a popular logging library. Which artifact tells you instantly whether your apps are affected?

( )  The software bill of materials

( )  The incident-response plan

( )  The code-signing certificate

( )  The pen-test report

Q3Pre vs post

Which practice is a post-deployment (operations) practice?

( )  Rotating keys and credentials

( )  Signing the release artifact

( )  Running a fresh build machine

( )  Running pre-release safety gates

Q4DevSecOps

What best describes DevSecOps?

( )  A single security scanning product

( )  A final security review before release

( )  A separate security team that approves releases

( )  Security automated and shared across the pipeline

Q5Six pillars

"Map controls to software measures and automate them at points in the pipeline" describes which DevSecOps pillar?

( )  Bridging compliance and development

( )  Collective responsibility

( )  Pragmatic implementation

( )  Measure, monitor, report, act

Q6CI/CD gates

In the CI/CD security gates, what runs at the Build stage?

( )  DAST and fuzzing

( )  Artifact signing

( )  SAST and SCA

( )  Drift detection

Q7Prescriptive vs descriptive

Which of these is a descriptive model?

( )  Microsoft SDL

( )  BSIMM

( )  McGraw's Touchpoints

( )  SAFECode

Q8Microsoft SDL

How many practices does the Microsoft SDL define?

( )  5

( )  7

( )  8

( )  12

Q9Touchpoints

According to McGraw, which two touchpoints catch the most problems?

( )  Code review and architectural risk analysis

( )  Abuse cases and security requirements

( )  Pen testing and security operations

( )  Risk-based testing and abuse cases

Q10SAFECode

Which body publishes 36 security-focused user stories for Agile teams?

( )  OWASP

( )  Microsoft

( )  BSIMM

( )  SAFECode

Q11Adaptations

"No perimeter" and multi-tenancy are the defining challenges of which environment?

( )  Mobile

( )  IoT

( )  Cloud

( )  Agile

Q12Adaptations

Which is a key IoT practice from the slides?

( )  Thirty-six Agile security stories

( )  No default or hardcoded passwords

( )  Multi-tenant data isolation

( )  Inter-app permission checks

Q13SAMM

Which describes OWASP SAMM's structure?

( )  4 domains, 12 practices, ~120 activities

( )  12 practices ordered by phase

( )  5 business functions with levels 0–3

( )  7 touchpoints ordered by effectiveness

B

True or false

Q14Secure deployment

Securely written code stays secure even if the delivery process is tampered with.

Q15CI/CD gates

A failed security gate in a CI/CD pipeline should block the pipeline.

Q16DevSecOps

DevSecOps treats security as a one-time review at the end of the project.

Q17Prescriptive vs descriptive

Prescriptive models describe what organizations actually do.

Q18BSIMM

BSIMM is built from activities observed across many real organizations.

Q19Maturity models

Maturity models measure the security of one specific product.

Q20Post-deployment

Drift is the divergence of a running configuration from its approved state.

Q21Prescriptive models

Microsoft SDL, Touchpoints and SAFECode overlap heavily.

C

Fill in the blank

Q22SBOM

SBOM stands for Software Bill of ________.

 ____

Q23CI/CD gates

SCA stands for Software ________ Analysis.

 ____

Q24Pre-deployment

A digital ________ is a tamper-proof seal verified before software runs.

 ____

Q25BSIMM

BSIMM has ________ domains.

 ____

Q26SAMM

OWASP SAMM has ________ business functions.

 ____

D

Matching

Q27CI/CD gates

Match each CI/CD stage to its security gate.

Code

→
 [choose: — select definition — / SAST and dependency scanning / Sign and verify the artifact / Monitor, detect drift and patch / DAST and fuzzing / Pre-commit secrets scan]

Build

→
 [choose: — select definition — / SAST and dependency scanning / Sign and verify the artifact / Monitor, detect drift and patch / DAST and fuzzing / Pre-commit secrets scan]

Test

→
 [choose: — select definition — / SAST and dependency scanning / Sign and verify the artifact / Monitor, detect drift and patch / DAST and fuzzing / Pre-commit secrets scan]

Deploy

→
 [choose: — select definition — / SAST and dependency scanning / Sign and verify the artifact / Monitor, detect drift and patch / DAST and fuzzing / Pre-commit secrets scan]

Operate

→
 [choose: — select definition — / SAST and dependency scanning / Sign and verify the artifact / Monitor, detect drift and patch / DAST and fuzzing / Pre-commit secrets scan]

Q28Models

Match each model to its description.

Microsoft SDL

→
 [choose: — select definition — / Open framework of 5 business functions / 7 activities attached to existing artifacts / Vendor process with 12 practices / Industry consortium with 8 fundamental practices / Benchmark built from observed real-world data]

McGraw's Touchpoints

→
 [choose: — select definition — / Open framework of 5 business functions / 7 activities attached to existing artifacts / Vendor process with 12 practices / Industry consortium with 8 fundamental practices / Benchmark built from observed real-world data]

SAFECode

→
 [choose: — select definition — / Open framework of 5 business functions / 7 activities attached to existing artifacts / Vendor process with 12 practices / Industry consortium with 8 fundamental practices / Benchmark built from observed real-world data]

OWASP SAMM

→
 [choose: — select definition — / Open framework of 5 business functions / 7 activities attached to existing artifacts / Vendor process with 12 practices / Industry consortium with 8 fundamental practices / Benchmark built from observed real-world data]

BSIMM

→
 [choose: — select definition — / Open framework of 5 business functions / 7 activities attached to existing artifacts / Vendor process with 12 practices / Industry consortium with 8 fundamental practices / Benchmark built from observed real-world data]

E

Short answer and scenarios

Q29Prescriptive vs descriptive

Distinguish prescriptive from descriptive security models and name two examples of each.

____

Q30Secure deployment

Explain why the build pipeline must be secured, using SolarWinds and the SBOM.

____

Q31DevSecOps

Scenario: a team says "we bought a DevSecOps scanner, so we do DevSecOps now." Explain what is missing using the six pillars.

____

## Questions with answers (31)

Answer numbers count from 0, matching the numbered options.

### 1

- type: mcq
- text: What did the 2020 SolarWinds attack compromise?
- opts: 
  0. The application's source code
  1. The customer's firewall
  2. The signing certificate's owner
  3. The build pipeline
- ans: 3
- exp: Malware was injected into the build pipeline, not the source, so every signed update shipped the backdoor.
- tag: Secure deployment
- CORRECT ANSWER: The build pipeline

### 2

- type: mcq
- text: A new flaw is announced in a popular logging library. Which artifact tells you instantly whether your apps are affected?
- opts: 
  0. The software bill of materials
  1. The incident-response plan
  2. The code-signing certificate
  3. The pen-test report
- ans: 0
- exp: An SBOM lists every component the software is built from.
- tag: SBOM
- CORRECT ANSWER: The software bill of materials

### 3

- type: mcq
- text: Which practice is a post-deployment (operations) practice?
- opts: 
  0. Rotating keys and credentials
  1. Signing the release artifact
  2. Running a fresh build machine
  3. Running pre-release safety gates
- ans: 0
- exp: Key rotation happens in operations; the others are pre-deployment practices.
- tag: Pre vs post
- CORRECT ANSWER: Rotating keys and credentials

### 4

- type: mcq
- text: What best describes DevSecOps?
- opts: 
  0. A single security scanning product
  1. A final security review before release
  2. A separate security team that approves releases
  3. Security automated and shared across the pipeline
- ans: 3
- exp: DevSecOps makes security a shared, automated, continuous part of the pipeline, not a gate at the end or a single tool.
- tag: DevSecOps
- CORRECT ANSWER: Security automated and shared across the pipeline

### 5

- type: mcq
- text: "Map controls to software measures and automate them at points in the pipeline" describes which DevSecOps pillar?
- opts: 
  0. Bridging compliance and development
  1. Collective responsibility
  2. Pragmatic implementation
  3. Measure, monitor, report, act
- ans: 0
- exp: Bridging compliance and development maps controls to software measures and automates them.
- tag: Six pillars
- CORRECT ANSWER: Bridging compliance and development

### 6

- type: mcq
- text: In the CI/CD security gates, what runs at the Build stage?
- opts: DAST and fuzzing | Artifact signing | SAST and SCA | Drift detection
- ans: 2
- exp: Build runs SAST plus software composition analysis (dependency scan / SBOM).
- tag: CI/CD gates
- CORRECT ANSWER: SAST and SCA

### 7

- type: mcq
- text: Which of these is a descriptive model?
- opts: Microsoft SDL | BSIMM | McGraw's Touchpoints | SAFECode
- ans: 1
- exp: BSIMM is built from observed data; SDL, Touchpoints and SAFECode are prescriptive.
- tag: Prescriptive vs descriptive
- CORRECT ANSWER: BSIMM

### 8

- type: mcq
- text: How many practices does the Microsoft SDL define?
- opts: 5 | 7 | 8 | 12
- ans: 3
- exp: Microsoft SDL has 12 practices; Touchpoints has 7 and SAFECode 8.
- tag: Microsoft SDL
- CORRECT ANSWER: 12

### 9

- type: mcq
- text: According to McGraw, which two touchpoints catch the most problems?
- opts: 
  0. Code review and architectural risk analysis
  1. Abuse cases and security requirements
  2. Pen testing and security operations
  3. Risk-based testing and abuse cases
- ans: 0
- exp: Code review (#1) and architectural risk analysis (#2) catch the most: bugs and flaws.
- tag: Touchpoints
- CORRECT ANSWER: Code review and architectural risk analysis

### 10

- type: mcq
- text: Which body publishes 36 security-focused user stories for Agile teams?
- opts: OWASP | Microsoft | BSIMM | SAFECode
- ans: 3
- exp: SAFECode publishes Agile guidance with 36 security-focused stories.
- tag: SAFECode
- CORRECT ANSWER: SAFECode

### 11

- type: mcq
- text: "No perimeter" and multi-tenancy are the defining challenges of which environment?
- opts: Mobile | IoT | Cloud | Agile
- ans: 2
- exp: Cloud is a shared, data-centric model with no fixed perimeter; multi-tenancy isolation is key.
- tag: Adaptations
- CORRECT ANSWER: Cloud

### 12

- type: mcq
- text: Which is a key IoT practice from the slides?
- opts: 
  0. Thirty-six Agile security stories
  1. No default or hardcoded passwords
  2. Multi-tenant data isolation
  3. Inter-app permission checks
- ans: 1
- exp: IoT devices must ship without default/hardcoded passwords and get signed firmware updates.
- tag: Adaptations
- CORRECT ANSWER: No default or hardcoded passwords

### 13

- type: mcq
- text: Which describes OWASP SAMM's structure?
- opts: 
  0. 4 domains, 12 practices, ~120 activities
  1. 12 practices ordered by phase
  2. 5 business functions with levels 0–3
  3. 7 touchpoints ordered by effectiveness
- ans: 2
- exp: SAMM has five business functions with practices self-assessed at levels 0–3; the first option is BSIMM.
- tag: SAMM
- CORRECT ANSWER: 5 business functions with levels 0–3

### 14

- type: tf
- text: Securely written code stays secure even if the delivery process is tampered with.
- ans: false
- exp: A poisoned build, unsigned artifact or leaked key compromises even good code.
- tag: Secure deployment

### 15

- type: tf
- text: A failed security gate in a CI/CD pipeline should block the pipeline.
- ans: true
- exp: The slides say a failed gate blocks the pipeline.
- tag: CI/CD gates

### 16

- type: tf
- text: DevSecOps treats security as a one-time review at the end of the project.
- ans: false
- exp: That is the old way; DevSecOps runs checks on every commit.
- tag: DevSecOps

### 17

- type: tf
- text: Prescriptive models describe what organizations actually do.
- ans: false
- exp: Descriptive models do that; prescriptive models tell you what you should do.
- tag: Prescriptive vs descriptive

### 18

- type: tf
- text: BSIMM is built from activities observed across many real organizations.
- ans: true
- exp: BSIMM is a descriptive yardstick based on observed data.
- tag: BSIMM

### 19

- type: tf
- text: Maturity models measure the security of one specific product.
- ans: false
- exp: They are process standards that measure the security program, not a single product.
- tag: Maturity models

### 20

- type: tf
- text: Drift is the divergence of a running configuration from its approved state.
- ans: true
- exp: That is the glossary definition.
- tag: Post-deployment

### 21

- type: tf
- text: Microsoft SDL, Touchpoints and SAFECode overlap heavily.
- ans: true
- exp: They are different packagings of the same secure-SDLC ideas.
- tag: Prescriptive models

### 22

- type: fill
- text: SBOM stands for Software Bill of ________.
- ans: Materials
- kw: materials
- exp: Software Bill of Materials.
- tag: SBOM

### 23

- type: fill
- text: SCA stands for Software ________ Analysis.
- ans: Composition
- kw: composition
- exp: Software Composition Analysis scans dependencies.
- tag: CI/CD gates

### 24

- type: fill
- text: A digital ________ is a tamper-proof seal verified before software runs.
- ans: signature
- kw: signature
- exp: Code signing.
- tag: Pre-deployment

### 25

- type: fill
- text: BSIMM has ________ domains.
- ans: four
- kw: four | 4
- exp: Governance, intelligence, SSDL touchpoints, deployment.
- tag: BSIMM

### 26

- type: fill
- text: OWASP SAMM has ________ business functions.
- ans: five
- kw: five | 5
- exp: Governance, design, implementation, verification, operations.
- tag: SAMM

### 27

- type: match
- text: Match each CI/CD stage to its security gate.
- tag: CI/CD gates
- pairs: 
  0. - term: Code
     - def: Pre-commit secrets scan
  1. - term: Build
     - def: SAST and dependency scanning
  2. - term: Test
     - def: DAST and fuzzing
  3. - term: Deploy
     - def: Sign and verify the artifact
  4. - term: Operate
     - def: Monitor, detect drift and patch

### 28

- type: match
- text: Match each model to its description.
- tag: Models
- pairs: 
  0. - term: Microsoft SDL
     - def: Vendor process with 12 practices
  1. - term: McGraw's Touchpoints
     - def: 7 activities attached to existing artifacts
  2. - term: SAFECode
     - def: Industry consortium with 8 fundamental practices
  3. - term: OWASP SAMM
     - def: Open framework of 5 business functions
  4. - term: BSIMM
     - def: Benchmark built from observed real-world data

### 29

- type: short
- text: Distinguish prescriptive from descriptive security models and name two examples of each.
- kw: what to do | actually do | sdl | touchpoints | samm | bsimm
- modelAns: Prescriptive models tell you what you should do, a recipe of practices (e.g. Microsoft SDL, McGraw's Touchpoints, SAFECode). Descriptive models describe what organizations actually do so you can benchmark maturity, a yardstick (e.g. OWASP SAMM, BSIMM).
- tag: Prescriptive vs descriptive

### 30

- type: short
- text: Explain why the build pipeline must be secured, using SolarWinds and the SBOM.
- kw: pipeline | solarwinds | signed | sbom | components | affected
- modelAns: Even secure code is compromised if delivery is tampered with. In SolarWinds (2020) malware was injected into the build pipeline, so every signed update shipped the backdoor. Harden the pipeline (short-lived credentials, fresh build machines, least privilege) and sign artifacts. An SBOM lists every component, so when a flaw like Log4j appears you instantly know if you are affected.
- tag: Secure deployment

### 31

- type: short
- text: Scenario: a team says "we bought a DevSecOps scanner, so we do DevSecOps now." Explain what is missing using the six pillars.
- kw: culture | collective | collaboration | automation | measure | tool
- modelAns: DevSecOps is culture plus automation plus shared ownership, not a tool. The team still needs collective responsibility (everyone owns security), collaboration across Dev, Ops and Security, pragmatic tools the team can operationalize, compliance mapped into the pipeline, automation of checks, and measuring, monitoring, reporting and acting on metrics.
- tag: DevSecOps
