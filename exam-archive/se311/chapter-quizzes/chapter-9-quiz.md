# SE311 · Chapter 9 Quiz - Nonfunctional Requirements

Course: SE311  
Source: docs/academics/software-engineering/se311/exams/chapter-9-quiz.html

## Paper

SE311 · Chapter 9

### Nonfunctional Requirements Quiz

 Score: 0 / 26

 ____ 0/0

📋 20 Questions · Mixed Format

###  Test Your Knowledge:

NFRs, Quality Attributes & Constraints

 Answer all questions, then check your results. Writing questions use keyword detection - aim to include the key concepts in your answer.

 0 of 21 submitted 0%

Fundamentals

 Q1
 MCQ 1 pt

Which of the following best describes the relationship between Quality Attributes and Nonfunctional Requirements (NFRs)?

A

Quality attributes and NFRs are exactly the same thing.

B

Quality attributes are a subset of NFRs; NFRs also include constraints and external interface requirements.

C

NFRs are a subset of quality attributes.

D

Constraints and quality attributes are the same category.

 Q2
 True-/-False 1 pt

"The system shall be user-friendly" is a well-written nonfunctional requirement that can be used directly in development.

✓ True

✗ False

 Q3
 MCQ 1 pt

The heating system story (a system that met all stated requirements but was too loud for a training room) illustrates which key principle about NFRs?

A

Technical specifications always override user comfort.

B

Users have unstated, implicit quality expectations that must be actively elicited during requirements gathering.

C

Noise is a functional requirement, not an NFR.

D

Requirements engineers should only document what users explicitly state.

 Q4
 MCQ 📝 Past Exam 1 pt

Which of the following is NOT a nonfunctional requirement?

A

The system shall process payments within 2 seconds.

B

Only open source software under the GNU GPL may be used.

C

The user shall be able to purchase tickets online.

D

The system shall be available 99% of weekday hours.

Classification

 Q5
 MCQ 1 pt

Which quality attribute is classified as INTERNAL (important to developers, not directly visible to users)?

A

Availability

B

Security

C

Scalability

D

Robustness

 Q6
 MCQ 1 pt

An airport check-in kiosk is used infrequently by travelers who are strangers to the interface, and it handles payment transactions. Which pair of quality attributes should be prioritized HIGHEST for this system?

A

Efficiency and Portability

B

Usability and Security

C

Modifiability and Scalability

D

Reliability and Verifiability

 Q7
 True-/-False 1 pt

Security is sometimes considered a subset of Integrity because some security requirements are intended to prevent unauthorized access to data.

✓ True

✗ False

 Q8
 MCQ 📝 Past Exam 1 pt

From the Riyadh Seasons case study - which of the following is a NON-FUNCTIONAL requirement? (Past Exam - Major 1)

A

The customer shall be able to self-check in at the terminal using their ticket.

B

Upon self-check-in, the system shall issue the customer a bracelet with an electronic chip.

C

The online payment service shall complete transactions securely with no unauthorized access.

D

The system shall allow customers to load money onto their bracelets.

Quality Attributes Deep Dive

 Q9
 MCQ 1 pt

"Reliability is a lagging indicator." What does this mean?

A

Reliability requirements are always added late in the project.

B

You cannot determine whether a system has achieved its reliability requirements until it has been in operation for a period of time.

C

Reliability is less important than other quality attributes.

D

Reliability requirements lag behind performance requirements in priority.

 Q10
 MCQ 1 pt

Which requirement example best demonstrates the quality attribute of ROBUSTNESS?

A

The system shall be available at least 99% of weekdays between 8 AM and 6 PM.

B

If the text editor fails before the user saves, it shall recover the file contents from at most one minute prior to the failure.

C

No more than 5 experimental runs out of 1,000 can be lost due to software failures.

D

The system shall lock a user account after 3 failed login attempts within 5 minutes.

 Q11
 MCQ 1 pt

What is the key difference between Availability and Reliability?

A

They are the same quality attribute with different names.

B

Availability measures uptime percentage (accounts for repair time), while Reliability measures the probability of not failing over a period.

C

Reliability measures uptime percentage, while Availability is about graceful recovery.

D

Availability is an internal attribute; Reliability is external.

 Q12
 True-/-False 1 pt

Specifying "100% availability" is a valid, best-practice quality requirement for mission-critical systems.

✓ True

✗ False

 Q13
 MCQ 1 pt

Which performance dimension does this requirement address? "At least 98% of the time, the trading system shall update the transaction status display within 1 second after the completion of each trade."

A

Data capacity

B

Response time with probability constraint

C

Throughput

D

Dynamic capacity

Writing Quality Requirements

 Q14
 MCQ 📝 Past Exam 1 pt

Which requirement below is correctly written and verifiable? (Past Exam - Quiz 2 Style)

A

The system should be as fast as possible.

B

The system shall be secure and handle all failures gracefully.

C

A trained user shall submit a chemical request in an average of 3 minutes, and a maximum of 5 minutes 95% of the time.

D

The app must be user-friendly and available whenever needed.

 Q15
 MCQ 1 pt

Why should you avoid the phrase "if possible" in a requirement, such as "Corporate project charge numbers should be validated online, if possible"?

A

It's grammatically incorrect.

B

It creates an escape clause - developers may skip the requirement, and it doesn't specify what to do when validation isn't possible.

C

Online validation is never possible.

D

It should say 'shall' instead of 'should'.

Constraints

 Q16
 MCQ 1 pt

A stakeholder says: "The search results must appear in a dropdown list." As a BA, what should you recognize about this statement?

A

This is a clear functional requirement and should be documented as-is.

B

This is a security constraint.

C

This may be a solution idea embedded as a requirement - the BA should identify the underlying need and document the dropdown as a design constraint if truly required.

D

This is an external interface requirement.

 Q17
 MCQ 1 pt

Which of the following is a CONSTRAINT rather than a quality attribute requirement?

A

The system shall be available 99.5% of scheduled hours.

B

The application must use Microsoft .NET framework 4.5.

C

The system shall recover file contents from within 1 minute of an unexpected failure.

D

95% of new users shall complete registration without assistance.

Trade-offs & Prioritization

 Q18
 True-/-False 1 pt

Increasing security always has a positive effect on system performance.

✓ True

✗ False

Written Response

 Q19
 Written 📝 Past Exam 3 pts

Explain the five-step method for exploring quality attributes in a requirements engineering process. (Past Exam - Final Exam Style, 3pts)

____

 Keywords detected:
taxonomystakeholdersprioritizepairwiseelicitsmartspecificmeasurableexpectationsreduceattributeslist

 📖 Model Answer

- Step 1 - Start with a broad taxonomy: Review all possible quality attributes to avoid overlooking any important dimension.

- Step 2 - Reduce the list with stakeholders: Work with a cross-section of stakeholders to identify which attributes matter most for this specific project context.

- Step 3 - Prioritize the attributes: Use pairwise ranking ('If I could have only one, which would I take?'). This also tells you how to resolve conflicts between attributes.

- Step 4 - Elicit specific expectations: Ask targeted, domain-specific questions. Guide users through scenarios - they can't answer 'What are your reliability requirements?' but can answer scenario-based questions.

- Step 5 - Specify using SMART: Write well-structured, Specific, Measurable, Attainable, Relevant, and Time-sensitive requirements. Avoid vague terms like 'user-friendly' or '24×7 available.'

 Q20
 Written 📝 Past Exam 3 pts

Distinguish between Reliability and Robustness as quality attributes. Why is Reliability called a 'lagging indicator'? Provide one concrete example requirement for each. (Past Exam - Midterm Style, 3pts)

____

 Keywords detected:
reliabilityrobustnessfailurerecovergracefullaggingmtbfprobabilityunexpectedconditionsinvalidoperation

 📖 Model Answer

- Reliability: The probability of the software executing without failure for a specific period. Measures how rarely the system fails.

- Example: 'No more than 5 experimental runs out of 1,000 can be lost because of software failures.'

- Robustness: The degree to which a system continues to function properly when confronted with invalid inputs, hardware defects, attacks, or unexpected conditions. It's about graceful recovery.

- Example: 'If the text editor fails before the user saves, it shall recover the file contents from at most one minute prior to the failure.'

- Reliability is a 'lagging indicator' because you cannot verify it until the system has been operating in the real world for enough time to observe actual failure rates - unlike performance which can be tested immediately.

 Q21
 Written 📝 Past Exam 2 pts

What problems do requirements engineers face when collecting and specifying quality requirements? Name at least three. (Past Exam - Major 1, 2pts)

____

 Keywords detected:
expertiseimplicitunstatedvagueverifiablemeasurableconflictingconflictavailabilitystakeholdertrade-offlaggingsubjectivespecifyambiguous

 📖 Model Answer

- 1. Lack of domain expertise: Requirements engineers may not have the specialized knowledge needed to evaluate certain quality expectations precisely (e.g., understanding what 'reliable' means in a medical device).

- 2.-Implicit/unstated-expectations:-Users-often-have-quality-expectations-they-don't mention because they seem 'obvious' - like the noise in the heating system story. The BA must proactively elicit these.

- 3. Difficulty making requirements verifiable and measurable: Vague terms like 'user-friendly', 'fast', or 'secure' are hard to convert into objectively testable requirements.

- 4. Conflicting quality attributes: Improving one attribute (e.g., security) can degrade another (e.g., performance). Trade-off decisions require stakeholder negotiation.

- 5. Reliability as a lagging indicator: Some quality attributes (like reliability) can't be verified until the system has been in real operation - making upfront specification feel uncertain.

## Questions with answers (21)

Answer numbers count from 0, matching the numbered options.

### 1

- section: Fundamentals
- type: mcq
- pts: 1
- q: Which of the following best describes the relationship between Quality Attributes and Nonfunctional Requirements (NFRs)?
- options: 
  0. Quality attributes and NFRs are exactly the same thing.
  1. Quality attributes are a subset of NFRs; NFRs also include constraints and external interface requirements.
  2. NFRs are a subset of quality attributes.
  3. Constraints and quality attributes are the same category.
- correct: 1
- explanation: NFRs have three categories: (1) Quality Attributes - the “ - ilities” like performance and security, (2) External Interfaces - connections to the outside world, and (3) Constraints - restrictions on developer choices. Quality attributes alone do NOT equal all NFRs.
- CORRECT ANSWER: Quality attributes are a subset of NFRs; NFRs also include constraints and external interface requirements.

### 2

- section: Fundamentals
- type: tf
- pts: 1
- q: "The system shall be user-friendly" is a well-written nonfunctional requirement that can be used directly in development.
- correct: false
- explanation: This violates the SMART principle. 'User-friendly' is subjective and unmeasurable - a tester cannot objectively verify it. A well-written NFR must be Specific, Measurable, Attainable, Relevant, and Time-sensitive. Example rewrite: 'A new user shall complete checkout in under 4 minutes without assistance 95% of the time.'

### 3

- section: Fundamentals
- type: mcq
- pts: 1
- q: The heating system story (a system that met all stated requirements but was too loud for a training room) illustrates which key principle about NFRs?
- options: 
  0. Technical specifications always override user comfort.
  1. Users have unstated, implicit quality expectations that must be actively elicited during requirements gathering.
  2. Noise is a functional requirement, not an NFR.
  3. Requirements engineers should only document what users explicitly state.
- correct: 1
- explanation: The heating story perfectly demonstrates that users have implicit quality expectations they don't think to mention. The BA's job is to surface these unstated needs through proactive elicitation - asking about all quality dimensions, not just functionality.
- CORRECT ANSWER: Users have unstated, implicit quality expectations that must be actively elicited during requirements gathering.

### 4

- section: Fundamentals
- type: mcq
- pts: 1
- past: true
- q: Which of the following is NOT a nonfunctional requirement?
- options: 
  0. The system shall process payments within 2 seconds.
  1. Only open source software under the GNU GPL may be used.
  2. The user shall be able to purchase tickets online.
  3. The system shall be available 99% of weekday hours.
- correct: 2
- explanation: "The user shall be able to purchase tickets online" is a FUNCTIONAL requirement - it describes WHAT the system does. The others are NFRs: option A is a performance attribute, option B is a constraint, and option D is an availability attribute.
- CORRECT ANSWER: The user shall be able to purchase tickets online.

### 5

- section: Classification
- type: mcq
- pts: 1
- q: Which quality attribute is classified as INTERNAL (important to developers, not directly visible to users)?
- options: Availability | Security | Scalability | Robustness
- correct: 2
- explanation: Scalability-is-an-internal-quality-attribute- - -it-concerns-how-the-system-grows-to-handle-more-load,-which-is-mainly-a-developer/architect-concern.-External-attributes-(visible-to-users)-include-Availability,-Security,-Robustness,-Performance,-Reliability,-Safety,-Usability,-Integrity,-Interoperability,-and-Installability.
- CORRECT ANSWER: Scalability

### 6

- section: Classification
- type: mcq
- pts: 1
- q: An airport check-in kiosk is used infrequently by travelers who are strangers to the interface, and it handles payment transactions. Which pair of quality attributes should be prioritized HIGHEST for this system?
- options: 
  0. Efficiency and Portability
  1. Usability and Security
  2. Modifiability and Scalability
  3. Reliability and Verifiability
- correct: 1
- explanation: The textbook uses this exact airport kiosk example. Usability is critical because most users encounter it infrequently and need to operate it without training. Security is critical because it handles payments. This is Step 2 of the quality attribute exploration method - reducing the list based on project context.
- CORRECT ANSWER: Usability and Security

### 7

- section: Classification
- type: tf
- pts: 1
- q: Security is sometimes considered a subset of Integrity because some security requirements are intended to prevent unauthorized access to data.
- correct: true
- explanation: TRUE- - -The-textbook-explicitly-states-this.-Both-integrity-and-security-aim-to-protect-data:-integrity-prevents-data-loss/corruption-(from-any-source),-while-security-specifically-prevents-unauthorized-human-access.-Since-unauthorized-access-can-lead-to-data-corruption-or-loss,-security-falls-within-integrity's scope.

### 8

- section: Classification
- type: mcq
- pts: 1
- past: true
- q: From the Riyadh Seasons case study - which of the following is a NON-FUNCTIONAL requirement? (Past Exam - Major 1)
- options: 
  0. The customer shall be able to self-check in at the terminal using their ticket.
  1. Upon self-check-in, the system shall issue the customer a bracelet with an electronic chip.
  2. The online payment service shall complete transactions securely with no unauthorized access.
  3. The system shall allow customers to load money onto their bracelets.
- correct: 2
- explanation: Option C is a Security quality attribute (NFR) - it describes HOW WELL the system performs (securely), not WHAT it does. Options A, B, and D are all functional requirements - they describe specific behaviors and actions the system must perform.
- CORRECT ANSWER: The online payment service shall complete transactions securely with no unauthorized access.

### 9

- section: Quality Attributes Deep Dive
- type: mcq
- pts: 1
- q: "Reliability is a lagging indicator." What does this mean?
- options: 
  0. Reliability requirements are always added late in the project.
  1. You cannot determine whether a system has achieved its reliability requirements until it has been in operation for a period of time.
  2. Reliability is less important than other quality attributes.
  3. Reliability requirements lag behind performance requirements in priority.
- correct: 1
- explanation: Reliability measures the probability of executing without failure over time. Unlike performance (which you can test immediately), you can't verify reliability until the system has been running in the real world for enough time to observe failure rates. This is why reliability requirements like MTBF (Mean Time Between Failures) are measured retrospectively.
- CORRECT ANSWER: You cannot determine whether a system has achieved its reliability requirements until it has been in operation for a period of time.

### 10

- section: Quality Attributes Deep Dive
- type: mcq
- pts: 1
- q: Which requirement example best demonstrates the quality attribute of ROBUSTNESS?
- options: 
  0. The system shall be available at least 99% of weekdays between 8 AM and 6 PM.
  1. If the text editor fails before the user saves, it shall recover the file contents from at most one minute prior to the failure.
  2. No more than 5 experimental runs out of 1,000 can be lost due to software failures.
  3. The system shall lock a user account after 3 failed login attempts within 5 minutes.
- correct: 1
- explanation: Option B is the textbook's own example for ROBUSTNESS - it's about graceful recovery from an unexpected failure. Option A is Availability. Option C is Reliability (MTBF-related). Option D is Security. Robustness = how well the system handles and recovers from unexpected conditions.
- CORRECT ANSWER: If the text editor fails before the user saves, it shall recover the file contents from at most one minute prior to the failure.

### 11

- section: Quality Attributes Deep Dive
- type: mcq
- pts: 1
- q: What is the key difference between Availability and Reliability?
- options: 
  0. They are the same quality attribute with different names.
  1. Availability measures uptime percentage (accounts for repair time), while Reliability measures the probability of not failing over a period.
  2. Reliability measures uptime percentage, while Availability is about graceful recovery.
  3. Availability is an internal attribute; Reliability is external.
- correct: 1
- explanation: Availability-=-MTBF-/-(MTBF-+-MTTR)- - -the-percentage-of-time-the-system-is-operational,-which-accounts-for-how-quickly-it-recovers.-Reliability-=-probability-of-NOT-failing-over-a-given-time-period.-A-system-can-be-reliable-(fails-rarely)-but-have-low-availability-(takes-very-long-to-restart-after-a-failure).
- CORRECT ANSWER: Availability measures uptime percentage (accounts for repair time), while Reliability measures the probability of not failing over a period.

### 12

- section: Quality Attributes Deep Dive
- type: tf
- pts: 1
- q: Specifying "100% availability" is a valid, best-practice quality requirement for mission-critical systems.
- correct: false
- explanation: FALSE - The textbook explicitly warns against this. 100% availability is impossible to achieve and extremely expensive to pursue. Even "five 9s" (99.999%) - only 5 minutes 15 seconds of downtime per year - contributed to 25% of one system's total costs and virtually doubled hardware costs. Always specify realistic availability windows with maintenance exceptions.

### 13

- section: Quality Attributes Deep Dive
- type: mcq
- pts: 1
- q: Which performance dimension does this requirement address? "At least 98% of the time, the trading system shall update the transaction status display within 1 second after the completion of each trade."
- options: Data capacity | Response time with probability constraint | Throughput | Dynamic capacity
- correct: 1
- explanation: This requirement specifies RESPONSE TIME (update within 1 second) with a probability constraint (at least 98% of the time). It's not throughput (transactions per second), not data capacity (records stored), and not dynamic capacity (concurrent users).
- CORRECT ANSWER: Response time with probability constraint

### 14

- section: Writing Quality Requirements
- type: mcq
- pts: 1
- past: true
- q: Which requirement below is correctly written and verifiable? (Past Exam - Quiz 2 Style)
- options: 
  0. The system should be as fast as possible.
  1. The system shall be secure and handle all failures gracefully.
  2. A trained user shall submit a chemical request in an average of 3 minutes, and a maximum of 5 minutes 95% of the time.
  3. The app must be user-friendly and available whenever needed.
- correct: 2
- explanation: Option C is the textbook's own example of a well-written usability requirement. It passes SMART: Specific (chemical request), Measurable (3 min avg, 5 min max), Attainable, Relevant, Time-specific (95% of the time). Options A and D have vague/unverifiable terms. Option B combines two requirements using 'and' (a writing pitfall) and contains 'all failures' (wishful thinking).
- CORRECT ANSWER: A trained user shall submit a chemical request in an average of 3 minutes, and a maximum of 5 minutes 95% of the time.

### 15

- section: Writing Quality Requirements
- type: mcq
- pts: 1
- q: Why should you avoid the phrase "if possible" in a requirement, such as "Corporate project charge numbers should be validated online, if possible"?
- options: 
  0. It's grammatically incorrect.
  1. It creates an escape clause - developers may skip the requirement, and it doesn't specify what to do when validation isn't possible.
  2. Online validation is never possible.
  3. It should say 'shall' instead of 'should'.
- correct: 1
- explanation: "If possible" is an escape clause - it makes the requirement optional and unverifiable. The textbook explicitly identifies this as a 'writing pitfall to avoid.' When you're unsure if something can be delivered, use TBD (To Be Determined) instead. The requirement also fails to specify what to do when the condition (validation unavailable) occurs.
- CORRECT ANSWER: It creates an escape clause - developers may skip the requirement, and it doesn't specify what to do when validation isn't possible.

### 16

- section: Constraints
- type: mcq
- pts: 1
- q: A stakeholder says: "The search results must appear in a dropdown list." As a BA, what should you recognize about this statement?
- options: 
  0. This is a clear functional requirement and should be documented as-is.
  1. This is a security constraint.
  2. This may be a solution idea embedded as a requirement - the BA should identify the underlying need and document the dropdown as a design constraint if truly required.
  3. This is an external interface requirement.
- correct: 2
- explanation: The textbook warns that users often present 'requirements' that are actually solution ideas containing an embedded design constraint. The BA's job is to detect this - ask WHY they need dropdown results, understand the underlying search need, and then document the functional requirement with the dropdown as a constraint (only if truly necessary).
- CORRECT ANSWER: This may be a solution idea embedded as a requirement - the BA should identify the underlying need and document the dropdown as a design constraint if truly required.

### 17

- section: Constraints
- type: mcq
- pts: 1
- q: Which of the following is a CONSTRAINT rather than a quality attribute requirement?
- options: 
  0. The system shall be available 99.5% of scheduled hours.
  1. The application must use Microsoft .NET framework 4.5.
  2. The system shall recover file contents from within 1 minute of an unexpected failure.
  3. 95% of new users shall complete registration without assistance.
- correct: 1
- explanation: "The application must use Microsoft .NET framework 4.5"-is-an-architecture/implementation-constraint- - -it-restricts-the-developer's design choices without describing a user-observable quality. Options A and C are quality attribute requirements (availability and robustness). Option D is a usability requirement.
- CORRECT ANSWER: The application must use Microsoft .NET framework 4.5.

### 18

- section: Trade-offs & Prioritization
- type: tf
- pts: 1
- q: Increasing security always has a positive effect on system performance.
- correct: false
- explanation: FALSE - Security and performance often conflict. Adding security layers (encryption, multi-factor auth, audit logging, access control checks) introduces overhead and latency, which can degrade performance. This is a classic trade-off. If security is prioritized higher than performance in your quality attribute matrix, you accept the performance penalty.

### 19

- section: Written Response
- type: write
- pts: 3
- past: true
- q: Explain the five-step method for exploring quality attributes in a requirements engineering process. (Past Exam - Final Exam Style, 3pts)
- keywords: 
  0. taxonomy
  1. stakeholders
  2. prioritize
  3. pairwise
  4. elicit
  5. smart
  6. specific
  7. measurable
  8. expectations
  9. reduce
  10. attributes
  11. list
- minKeywords: 5
- model: 
  0. Step 1 - Start with a broad taxonomy: Review all possible quality attributes to avoid overlooking any important dimension.
  1. Step 2 - Reduce the list with stakeholders: Work with a cross-section of stakeholders to identify which attributes matter most for this specific project context.
  2. Step 3 - Prioritize the attributes: Use pairwise ranking ('If I could have only one, which would I take?'). This also tells you how to resolve conflicts between attributes.
  3. Step 4 - Elicit specific expectations: Ask targeted, domain-specific questions. Guide users through scenarios - they can't answer 'What are your reliability requirements?' but can answer scenario-based questions.
  4. Step 5 - Specify using SMART: Write well-structured, Specific, Measurable, Attainable, Relevant, and Time-sensitive requirements. Avoid vague terms like 'user-friendly' or '24×7 available.'
- explanation: The 5-step method ensures quality attributes are systematically identified, prioritized, and correctly specified. Most requirements failures happen because steps 1-4 are skipped and engineers jump straight to writing vague quality statements.

### 20

- section: Written Response
- type: write
- pts: 3
- past: true
- q: Distinguish between Reliability and Robustness as quality attributes. Why is Reliability called a 'lagging indicator'? Provide one concrete example requirement for each. (Past Exam - Midterm Style, 3pts)
- keywords: 
  0. reliability
  1. robustness
  2. failure
  3. recover
  4. graceful
  5. lagging
  6. mtbf
  7. probability
  8. unexpected
  9. conditions
  10. invalid
  11. operation
- minKeywords: 4
- model: 
  0. Reliability: The probability of the software executing without failure for a specific period. Measures how rarely the system fails.
  1. Example: 'No more than 5 experimental runs out of 1,000 can be lost because of software failures.'
  2. Robustness: The degree to which a system continues to function properly when confronted with invalid inputs, hardware defects, attacks, or unexpected conditions. It's about graceful recovery.
  3. Example: 'If the text editor fails before the user saves, it shall recover the file contents from at most one minute prior to the failure.'
  4. Reliability is a 'lagging indicator' because you cannot verify it until the system has been operating in the real world for enough time to observe actual failure rates - unlike performance which can be tested immediately.
- explanation: Key distinction: Reliability = doesn't fail often. Robustness = handles failure gracefully when it does happen. A fragile system can be reliable until it meets one edge case, then crashes catastrophically. A robust system fails 'softly' and recovers.

### 21

- section: Written Response
- type: write
- pts: 2
- past: true
- q: What problems do requirements engineers face when collecting and specifying quality requirements? Name at least three. (Past Exam - Major 1, 2pts)
- keywords: 
  0. expertise
  1. implicit
  2. unstated
  3. vague
  4. verifiable
  5. measurable
  6. conflicting
  7. conflict
  8. availability
  9. stakeholder
  10. trade-off
  11. lagging
  12. subjective
  13. specify
  14. ambiguous
- minKeywords: 3
- model: 
  0. 1. Lack of domain expertise: Requirements engineers may not have the specialized knowledge needed to evaluate certain quality expectations precisely (e.g., understanding what 'reliable' means in a medical device).
  1. 2.-Implicit/unstated-expectations:-Users-often-have-quality-expectations-they-don't mention because they seem 'obvious' - like the noise in the heating system story. The BA must proactively elicit these.
  2. 3. Difficulty making requirements verifiable and measurable: Vague terms like 'user-friendly', 'fast', or 'secure' are hard to convert into objectively testable requirements.
  3. 4. Conflicting quality attributes: Improving one attribute (e.g., security) can degrade another (e.g., performance). Trade-off decisions require stakeholder negotiation.
  4. 5. Reliability as a lagging indicator: Some quality attributes (like reliability) can't be verified until the system has been in real operation - making upfront specification feel uncertain.
- explanation: The textbook discusses general problems with the requirements process, and quality requirements compound these because they are harder to specify precisely than functional requirements.
