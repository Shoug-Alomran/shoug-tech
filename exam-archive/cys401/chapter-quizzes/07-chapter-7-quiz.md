# Chapter 7 Quiz - Security Design

Course: CYS401  
Source: docs/academics/cybersecurity/cys401/exams/07-chapter-7-quiz/chapter-7-quiz.html

## Paper

🔐

### Architecture Principles

Questions 1 - 8

 Question 1 Multiple Choice

 Which security architecture principle states that security requirements should be addressed from the very beginning of development - not as an afterthought?

-  A Least Privilege

-  B Defense in Depth

-  C Security by Design

-  D Zero Trust

 Question 2 True / False

 The principle of Fail Secure prioritizes availability - it disables the security control so users can still access the system even when something goes wrong.

-  ✅ True

-  ❌ False

 Question 3 Short Answer

 Scenario: A financial organization ensures that the same person who initiates a wire transfer cannot also approve it. What security principle does this demonstrate?

  ____

 Question 4 Multiple Choice

 A database admin is only given access to the databases they directly manage - not to HR systems, application servers, or other unrelated resources. This is an example of:

-  A Zero Trust

-  B Default Deny

-  C Least Privilege

-  D Separation of Duties

 Question 5 Short Answer

 An enterprise deploys a perimeter firewall, an IDS, network segmentation, secure endpoints, AND encryption - so that if the firewall is bypassed, other controls still protect the network. What principle does this represent?

  ____

 Question 6 True / False

 Zero Trust is a security model that assumes all internal network users are trusted, but external users must be verified before access is granted.

-  ✅ True

-  ❌ False

 Question 7 Multiple Choice

 Which of the following BEST describes the "Default Deny" principle?

-  A All users are granted basic access unless explicitly removed

-  B Access to resources is blocked by default; access must be explicitly configured

-  C External systems are denied access but internal users are trusted

-  D Systems fail into an accessible state when a control malfunctions

 Question 8 Short Answer

 Name two ongoing maintenance tasks that are required because "Security is a Process" - meaning security must be maintained over time.

  ____

⚠️

### Architecture Flaws & Attacks

Questions 9 - 14

 Question 9 Multiple Choice

 A technique used to transfer information in a secretive, unauthorized manner - either by exploiting shared resources like RAM/CPU or by accessing storage media - is called a:

-  A Salami Attack

-  B Data Diddling

-  C Covert Channel

-  D Maintenance Hook

 Question 10 Short Answer

 Scenario: A malicious employee at a bank writes code that rounds down each transaction by $0.001 and deposits those fractions into a hidden account. Over millions of transactions, this accumulates into a large theft that went undetected. What type of attack is this?

  ____

 Question 11 True / False

 A Maintenance Hook (backdoor) is a legitimate and safe feature because it is only accessible to authorized developers.

-  ✅ True

-  ❌ False

 Question 12 Multiple Choice

 Which type of covert channel involves one process accessing the timing or usage of a shared system resource (such as CPU or RAM) to leak information to another process?

-  A Covert Timing Channel

-  B Covert Storage Channel

-  C Overt Channel

-  D Maintenance Hook

 Question 13 Short Answer

 What is Data Diddling? Describe when it occurs.

  ____

 Question 14 Multiple Choice

 Which protection mechanism ensures that a system returns to a known-good secure state after a failure or discontinuity, preventing the failure from compromising secure operation?

-  A Input Validation

-  B Trusted Recovery

-  C Process Isolation

-  D Confinement

🛡️

### CIA Techniques & OS Concepts

Questions 15 - 18

 Question 15 Short Answer

 What is process confinement, and give one real-world technology that implements it?

  ____

 Question 16 True / False

 In the OS ring model, Ring 0 (the Kernel) has the least privilege, while Ring 3 (Applications) has the most privilege.

-  ✅ True

-  ❌ False

 Question 17 Multiple Choice

 If a compromised program is processing sensitive data, which aspect of the CIA triad is MOST directly threatened?

-  A Confidentiality

-  B Integrity

-  C Availability

-  D All three equally

 Question 18 Short Answer

 What does Process Isolation guarantee in an operating system?

  ____

🗂️

### Security Models

Questions 19 - 25

 Question 19 Multiple Choice

 The Bell-LaPadula model is designed to enforce which security property?

-  A Confidentiality

-  B Integrity

-  C Availability

-  D Non-repudiation

 Question 20 Short Answer

 Scenario: A user with "Secret" clearance tries to read a "Top Secret" document. According to Bell-LaPadula, is this allowed? Name the rule that applies.

  ____

 Question 21 Multiple Choice

 The Biba model's "No Read Down" rule means:

-  A A higher-integrity user cannot write to a lower-integrity object

-  B A subject cannot read from an object at a lower integrity level than their own

-  C A user cannot read classified documents above their clearance level

-  D A subject cannot read from any external system

 Question 22 True / False

 In the Access Control Matrix, the columns represent Capability Lists tied to subjects (users).

-  ✅ True

-  ❌ False

 Question 23 Short Answer

 What are the four rules of the Take-Grant model? List them.

  ____

 Question 24 Multiple Choice

 Which statement CORRECTLY compares Bell-LaPadula and Biba?

-  A Bell-LaPadula: No Write Up / Biba: No Read Up

-  B Both models protect confidentiality and integrity equally

-  C Bell-LaPadula: No Read Up, No Write Down / Biba: No Write Up, No Read Down

-  D Biba focuses on confidentiality; Bell-LaPadula focuses on integrity

 Question 25 Short Answer

 Scenario: A "Top Secret" cleared analyst wants to write a report summary into an "Unclassified" document. According to Bell-LaPadula, is this allowed? What rule applies and why?

  ____

0

/ 25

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

- q1: Security by Design (option C) is correct. Security requirements must be built in from the start, not retrofitted. Adding security after development wastes time and money and leaves gaps. Least Privilege is about access levels; Defense in Depth is about layering controls; Zero Trust is about never assuming trust.
- q4: Least Privilege (C) is correct. The admin receives only what they need for their specific job - no more. Zero Trust is about verifying every interaction; Default Deny is about blocking access by default; Separation of Duties is about splitting tasks between people.
- q7: Option B is correct. Default Deny means everything is blocked unless a rule explicitly allows it - like a firewall with an implicit deny at the end. Option A describes "Default Allow." Option C describes "Do not trust external systems." Option D describes Fail Safe.
- q9: Covert-Channel-(C)-is-correct.-It-is-specifically-the-technique-for-unauthorized/secretive-information-transfer.-A-Salami-attack-is-about-small-cumulative-fraud;-Data-Diddling-is-about-altering-input-data;-a-Maintenance-Hook-is-a-backdoor-for-developer-access.
- q12: Covert-Timing-Channel-(A)-is-correct.-Timing-channels-exploit-CPU/RAM-usage-patterns- - -the-timing-of-when-a-resource-is-used-can-leak-information.-A-Storage-Channel-reads/writes-to-actual-storage-media.-Overt-channels-are-legitimate-communications.-Maintenance-Hooks-are-developer-backdoors.
- q14: Trusted Recovery (B) is correct. It specifically addresses returning to a secure state after failure. Input Validation prevents bad data from entering; Process Isolation prevents cross-process interference; Confinement restricts what resources a process can access.
- q17: Confidentiality-(A)-is-most-directly-threatened-when-a-compromised-program-processes-sensitive-data- - -the-data-could-be-read-or-exfiltrated.-Integrity-is-threatened-when-data-is-altered-unpredictably.-Availability-is-threatened-when-data-is-corrupted/lost.-The-slides-specifically-link-"affected program + sensitive data → confidentiality threat."
- q19: Confidentiality (A) is correct. Bell-LaPadula was designed for military classification systems where keeping secrets confidential is the priority. The Biba model addresses Integrity. Neither model directly addresses Availability. Non-repudiation is handled by audit logs and digital signatures.
- q21: Option B is correct. Biba's "No Read Down" prevents a higher-integrity subject from reading lower-integrity data - to avoid contaminating trusted information with untrustworthy sources. Option A describes "No Write Down" (Bell-LaPadula). Option C is Bell-LaPadula's "No Read Up." Option D is about external systems trust.
- q24: Option C is the correct comparison. Bell-LaPadula: No Read Up + No Write Down (protects confidentiality). Biba: No Write Up + No Read Down (protects integrity). Option A has the rules mixed up. Option B is wrong - each model protects only one property. Option D has them reversed.
