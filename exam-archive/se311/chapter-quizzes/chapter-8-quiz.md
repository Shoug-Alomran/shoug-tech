# SE311 - Chapter 8 Quiz

Course: SE311  
Source: docs/academics/software-engineering/se311/exams/chapter-8-quiz.html

## Paper

0 / 20 answered 0%

0

Correct

0

Wrong

0%

Score

 Q1 A good Software Requirements Specification (SRS) should avoid: MCQPast-Exam

 A Describing functional behavior

 B Stating measurable constraints

 C Mixing design decisions with requirements

 D Identifying external interfaces

 Q2 If every requirement in the SRS has only one possible interpretation, the SRS is said to be: MCQPast-Exam

 A Correct

 B Unambiguous

 C Consistent

 D Verifiable

 Q3 The phrase 'The interface shall load quickly' violates which characteristic of good requirements? MCQPast-Exam

 A Feasibility

 B Verifiability

 C Consistency

 D Completeness

 Q4 Which section of the SRS template is used to document the logical data model (e.g., a UML class diagram or ER diagram)? MCQ

 A §2 Overall Description

 B §3 System Features

 C §4 Data Requirements

 D §5 External Interface Requirements

 Q5 Where do design and implementation constraints (e.g., 'the system must be built in Python') belong in the SRS template? MCQ

 A §1.2 Document Conventions

 B §2.4 Design and Implementation Constraints

 C §6 Quality Attributes

 D §8 Other Requirements

 Q6 A member of the Movie Shop system must be able to login to access member-only services. Where does this belong in the SRS? MCQ

 A §3 System Features - as a separate use case 'Login'

 B §6.3 Security - as a non-functional security requirement

 C §2.3 Operating Environment

 D §4 Data Requirements

 Q7 Which requirement best expresses a data-quality constraint? (Past Exam: Major-2 Term 251) MCQPast-Exam

 A The system shall respond within 3 seconds

 B Each employee record shall contain a valid, unique national-ID number

 C The system shall encrypt all communications

 D The interface shall be user-friendly

 Q8 In the SRS template, which section addresses accommodations for visually impaired users? MCQ

 A §2.2 User Classes and Characteristics

 B §5.1 User Interfaces

 C §6.1 Usability

 D §7 Internationalization and Localization

 Q9 Functional requirements organized by use case, user class, or process flow are all valid alternatives to organizing by: MCQ

 A Data model

 B System feature

 C Quality attribute

 D Interface type

 Q10 Which of the following belongs in Appendix A: Glossary rather than §4.2 Data Dictionary? MCQ

 A Data type and length of the 'memberNumber' field

 B Allowed values for the 'genre' attribute

 C Definition of the term 'Nonmember' as used in the SRS

 D Format of the 'returnDate' field

 Q11 An SRS is a design document that describes both what the system should do and how it should do it. True-/-False

- True

- False

 Q12 Internationalization and localization requirements (§7) can be reused across multiple projects. True-/-False

- True

- False

 Q13 In the SRS template, quality requirements (§6) only need to be stated in general terms - they don't need to be measurable. True-/-False

- True

- False

 Q14 The same information can be duplicated in multiple sections of the SRS if it is relevant to both. True-/-False

- True

- False

 Q15 Agile methods argue that producing a detailed SRS is essential and should always be done before development begins. True-/-FalsePast-Exam

- True

- False

 Q16 Explain the two types of ambiguity found in the following requirements, and rewrite each to be clear:

(a) 'Vacation requests of up to 5 days do not require approval. Vacation requests of 5 to 10 days require supervisor approval.'

(b) 'The system shall allow the user to search using a name and/or email.' WrittenPast-Exam

____

Key concepts to address: boundary, overlap, overlapping, 5 days, both, unclear, and/or, ambiguous...

(a)-Type:-Boundary/Overlap-Ambiguity- - -it-is-unclear-what-happens-for-exactly-5-days-since-both-clauses-include-5.

Rewrite:-'Vacation requests of 1 to 4 days do not require approval. Vacation requests of 5 to 10 days require supervisor approval.'

(b)-Type:-And/Or-Ambiguity- - -it-is-unclear-whether-the-user-must-enter-both-name-AND-email,-or-can-enter-either-one,-or-both.

Rewrite:-'The system shall allow the user to search using either a name, an email, or both.'

 Q17 Requirements should be traceable to two different things. What are these two things, and why is each important? WrittenPast-Exam

____

Key concepts to address: source, stakeholder, backward, origin, business goal, necessary, forward, implementation...

Requirements should be traceable to:

1. Their SOURCE (backward traceability) - linking each requirement back to the stakeholder or business goal that requested it. This ensures every requirement is necessary and justified.

2. Their IMPLEMENTATION (forward traceability) - linking each requirement to the design decisions, code, and test cases that implement and verify it. This ensures every requirement is actually built and tested.

 Q18 Differentiate between the Data Dictionary (§4.2) and the Glossary (Appendix A) in an SRS. Give one example of what belongs in each. Written

____

Key concepts to address: data dictionary, attributes, data type, type, length, format, values, field...

The Data Dictionary (§4.2) defines the technical details of data elements - their name, data type, length, format, and valid values. It describes how data is structured in the system.

Example: 'copyNumber: Integer, uniquely identifies a physical rental copy, e.g., 001 - 999.'

The Glossary (Appendix A) defines the meaning of specialized terms, acronyms, and abbreviations used throughout the SRS.

Example: 'Member: A customer who has paid the annual membership fee and has a membership number and password.'

The slides explicitly note: 'Data definitions belong in the data dictionary, not the glossary.'

 Q19 List four challenges faced during requirements prioritization and briefly explain each. Written

____

Key concepts to address: conflict, conflicting, stakeholder, competing, different goals, resources, budget, time...

1. Conflicting Stakeholder Interests - different stakeholders have different goals (e.g., management wants cost reduction while users want more features), making it hard to agree on priorities.

2. Limited Resources - time, budget, and technical capacity are constrained, so not all requirements can be implemented at once.

3. Unclear or Ambiguous Requirements - vague requirements are hard to assess for importance or feasibility accurately.

4. Changing Requirements - requirements evolve due to market changes, regulations, or user feedback, requiring constant re-prioritization.

 Q20 List two benefits of having a shared Data Dictionary across a software project team. Written

____

Key concepts to address: consistent, consistency, same definition, uniform, shared understanding, agree, communication, communicate...

1. Consistency - all team members (developers, analysts, testers, stakeholders) use the same definitions, data types, and constraints for data elements, reducing misunderstandings and implementation errors.

2. Improved Communication - the data dictionary acts as a single source of truth and common reference point, making it easier to discuss, design, and maintain the system accurately across different roles.

### Quiz Complete

-

out of 20

## Questions with answers (20)

Answer numbers count from 0, matching the numbered options.

### 1

- id: 1
- type: mcq
- past: true
- text: A good Software Requirements Specification (SRS) should avoid:
- options: 
  0. Describing functional behavior
  1. Stating measurable constraints
  2. Mixing design decisions with requirements
  3. Identifying external interfaces
- answer: 2
- explanation: An SRS states WHAT the system should do, not HOW. Design decisions (architecture, implementation choices) belong in design documents, not the SRS. All other options are valid contents of a good SRS.
- CORRECT ANSWER: Mixing design decisions with requirements

### 2

- id: 2
- type: mcq
- past: true
- text: If every requirement in the SRS has only one possible interpretation, the SRS is said to be:
- options: Correct | Unambiguous | Consistent | Verifiable
- answer: 1
- explanation: Unambiguous means each requirement has exactly one interpretation. Verifiable means it can be tested. Consistent means no contradictions. These are all distinct quality properties of a good SRS.
- CORRECT ANSWER: Unambiguous

### 3

- id: 3
- type: mcq
- past: true
- text: The phrase 'The interface shall load quickly' violates which characteristic of good requirements?
- options: Feasibility | Verifiability | Consistency | Completeness
- answer: 1
- explanation: 'Load quickly' cannot be measured or tested - there's no threshold. A verifiable version would be: 'The interface shall load within 3 seconds on a standard broadband connection.' This is a classic exam question.
- CORRECT ANSWER: Verifiability

### 4

- id: 4
- type: mcq
- past: false
- text: Which section of the SRS template is used to document the logical data model (e.g., a UML class diagram or ER diagram)?
- options: 
  0. §2 Overall Description
  1. §3 System Features
  2. §4 Data Requirements
  3. §5 External Interface Requirements
- answer: 2
- explanation: §4-Data-Requirements-contains:-4.1-Logical-data-model-(ER/UML-diagrams),-4.2-Data-dictionary,-4.3-Reports,-and-4.4-Data-acquisition,-integrity,-retention,-and-disposal.
- CORRECT ANSWER: §4 Data Requirements

### 5

- id: 5
- type: mcq
- past: false
- text: Where do design and implementation constraints (e.g., 'the system must be built in Python') belong in the SRS template?
- options: 
  0. §1.2 Document Conventions
  1. §2.4 Design and Implementation Constraints
  2. §6 Quality Attributes
  3. §8 Other Requirements
- answer: 1
- explanation: §2.4 Design and Implementation Constraints records factors that restrict developer options, such as programming language requirements, required code libraries, and their rationale. Beware of including unnecessary constraints.
- CORRECT ANSWER: §2.4 Design and Implementation Constraints

### 6

- id: 6
- type: mcq
- past: false
- text: A member of the Movie Shop system must be able to login to access member-only services. Where does this belong in the SRS?
- options: 
  0. §3 System Features - as a separate use case 'Login'
  1. §6.3 Security - as a non-functional security requirement
  2. §2.3 Operating Environment
  3. §4 Data Requirements
- answer: 1
- explanation: Login is a security (non-functional) requirement, not a use case. It is an access control mechanism. Adding 'Login'-as-a-separate-system-feature/use-case-is-a-common-mistake-in-SE311-assignments.
- CORRECT ANSWER: §6.3 Security - as a non-functional security requirement

### 7

- id: 7
- type: mcq
- past: true
- text: Which requirement best expresses a data-quality constraint? (Past Exam: Major-2 Term 251)
- options: 
  0. The system shall respond within 3 seconds
  1. Each employee record shall contain a valid, unique national-ID number
  2. The system shall encrypt all communications
  3. The interface shall be user-friendly
- answer: 1
- explanation: A data-quality constraint restricts the content or format of stored data. Option B specifies that each record must have a valid, unique national-ID - a concrete, verifiable data rule. Option A is performance, C is security, D is vague usability.
- CORRECT ANSWER: Each employee record shall contain a valid, unique national-ID number

### 8

- id: 8
- type: mcq
- past: false
- text: In the SRS template, which section addresses accommodations for visually impaired users?
- options: 
  0. §2.2 User Classes and Characteristics
  1. §5.1 User Interfaces
  2. §6.1 Usability
  3. §7 Internationalization and Localization
- answer: 1
- explanation: §5.1 User Interfaces includes accommodations for users who are visually impaired, color blind, or have other limitations. It also covers fonts, screen resolution constraints, button labels, and shortcut keys.
- CORRECT ANSWER: §5.1 User Interfaces

### 9

- id: 9
- type: mcq
- past: false
- text: Functional requirements organized by use case, user class, or process flow are all valid alternatives to organizing by:
- options: Data model | System feature | Quality attribute | Interface type
- answer: 1
- explanation: §3 System Features shows functional requirements organized by system feature - but the slides note that organization by use case, user class, process flow, or functional area are equally valid. There is no single right choice.
- CORRECT ANSWER: System feature

### 10

- id: 10
- type: mcq
- past: false
- text: Which of the following belongs in Appendix A: Glossary rather than §4.2 Data Dictionary?
- options: 
  0. Data type and length of the 'memberNumber' field
  1. Allowed values for the 'genre' attribute
  2. Definition of the term 'Nonmember' as used in the SRS
  3. Format of the 'returnDate' field
- answer: 2
- explanation: The Glossary defines specialized terms, acronyms, and abbreviations used in the SRS. Data definitions (types, lengths, formats, constraints) belong in the Data Dictionary, not the glossary. This is explicitly stated in the chapter.
- CORRECT ANSWER: Definition of the term 'Nonmember' as used in the SRS

### 11

- id: 11
- type: tf
- past: false
- text: An SRS is a design document that describes both what the system should do and how it should do it.
- answer: false
- explanation: FALSE. An SRS describes WHAT the system should do, NOT how it should do it. The 'how' belongs in design documents. This is one of the most fundamental principles of requirements specification.

### 12

- id: 12
- type: tf
- past: false
- text: Internationalization and localization requirements (§7) can be reused across multiple projects.
- answer: true
- explanation: TRUE.-The-slides-explicitly-state-that-i18n/L10n-requirements-'could well be reusable across projects.' Organizations may maintain a shared enterprise-level i18n document that individual projects reference.

### 13

- id: 13
- type: tf
- past: false
- text: In the SRS template, quality requirements (§6) only need to be stated in general terms - they don't need to be measurable.
- answer: false
- explanation: FALSE. Quality requirements must be specific, quantitative, and verifiable. Vague statements like 'the system should be fast' are not acceptable - they must include measurable thresholds to be testable.

### 14

- id: 14
- type: tf
- past: false
- text: The same information can be duplicated in multiple sections of the SRS if it is relevant to both.
- answer: false
- explanation: FALSE. The SRS final tips explicitly state: 'Avoid duplicating information in multiple sections even if it could logically fit in more than one. Instead, pick one section and use cross-references and hyperlinks.'

### 15

- id: 15
- type: tf
- past: true
- text: Agile methods argue that producing a detailed SRS is essential and should always be done before development begins.
- answer: false
- explanation: FALSE. The course slides note that 'many agile methods argue that producing an SRS is a waste of time as requirements change so quickly.' Agile prefers working software and continuous collaboration over comprehensive documentation.

### 16

- id: 16
- type: written
- past: true
- text: 
      Explain the two types of ambiguity found in the following requirements, and rewrite each to be clear:
      (a) 'Vacation requests of up to 5 days do not require approval. Vacation requests of 5 to 10 days require supervisor approval.'
      (b) 'The system shall allow the user to search using a name and/or email.'
- keywords: 
  0. boundary | overlap | overlapping | 5 days | both | unclear
  1. and/or | ambiguous | either | both | one or both | unclear
  2. rewrite | 1 to 4 | 1-4 | five to ten | 5 to 10 | either a name | name or email | name an email
- minKeywords: 3
- mockAnswer: 
      (a)-Type:-Boundary/Overlap-Ambiguity- - -it-is-unclear-what-happens-for-exactly-5-days-since-both-clauses-include-5.
      Rewrite:-'Vacation requests of 1 to 4 days do not require approval. Vacation requests of 5 to 10 days require supervisor approval.'
      
      (b)-Type:-And/Or-Ambiguity- - -it-is-unclear-whether-the-user-must-enter-both-name-AND-email,-or-can-enter-either-one,-or-both.
      Rewrite:-'The system shall allow the user to search using either a name, an email, or both.'
- explanation: This-is-directly-from-Major-2-Term-251.-Two-key-ambiguity-types:-(1)-Boundary/Overlap- - -overlapping-ranges-leave-a-specific-value-(5-days)-in-two-categories-simultaneously.-(2)-And/Or-ambiguity- - -'and/or' is inherently vague; requirements must explicitly list all valid combinations.

### 17

- id: 17
- type: written
- past: true
- text: Requirements should be traceable to two different things. What are these two things, and why is each important?
- keywords: 
  0. source | stakeholder | backward | origin | business goal | necessary
  1. forward | implementation | design | test | code | verified | verifiable
- minKeywords: 2
- mockAnswer: 
      Requirements should be traceable to:
      1. Their SOURCE (backward traceability)  -  linking each requirement back to the stakeholder or business goal that requested it. This ensures every requirement is necessary and justified.
      2. Their IMPLEMENTATION (forward traceability)  -  linking each requirement to the design decisions, code, and test cases that implement and verify it. This ensures every requirement is actually built and tested.
- explanation: From Major-2 Term 251. Bidirectional traceability is essential for requirements management. Backward traceability proves a requirement is needed (no gold-plating). Forward traceability proves it was implemented and tested.

### 18

- id: 18
- type: written
- past: false
- text: Differentiate between the Data Dictionary (§4.2) and the Glossary (Appendix A) in an SRS. Give one example of what belongs in each.
- keywords: 
  0. data dictionary | attributes | data type | type | length | format | values | field | structure
  1. glossary | term | acronym | definition | abbreviation | specialized
- minKeywords: 2
- mockAnswer: 
      The Data Dictionary (§4.2) defines the technical details of data elements  -  their name, data type, length, format, and valid values. It describes how data is structured in the system.
      Example: 'copyNumber: Integer, uniquely identifies a physical rental copy, e.g., 001 - 999.'
      
      The Glossary (Appendix A) defines the meaning of specialized terms, acronyms, and abbreviations used throughout the SRS.
      Example: 'Member: A customer who has paid the annual membership fee and has a membership number and password.'
      
      The slides explicitly note: 'Data definitions belong in the data dictionary, not the glossary.'
- explanation: A common confusion in practice. The data dictionary is technical and precise (types, lengths, constraints). The glossary is semantic - it explains the meaning of domain terms so all readers share the same understanding.

### 19

- id: 19
- type: written
- past: false
- text: List four challenges faced during requirements prioritization and briefly explain each.
- keywords: 
  0. conflict | conflicting | stakeholder | competing | different goals
  1. resources | budget | time | limited | constraints
  2. ambiguous | unclear | vague | incomplete | poorly understood
  3. change | changing | evolve | evolving | dynamic
- minKeywords: 3
- mockAnswer: 
      1. Conflicting Stakeholder Interests  -  different stakeholders have different goals (e.g., management wants cost reduction while users want more features), making it hard to agree on priorities.
      2. Limited Resources  -  time, budget, and technical capacity are constrained, so not all requirements can be implemented at once.
      3. Unclear or Ambiguous Requirements  -  vague requirements are hard to assess for importance or feasibility accurately.
      4. Changing Requirements  -  requirements evolve due to market changes, regulations, or user feedback, requiring constant re-prioritization.
- explanation: From Major-2 Term 251. These four challenges appear directly in the course material. In exams, you need at least the names and a brief justification for each. Partial credit is given per challenge identified.

### 20

- id: 20
- type: written
- past: false
- text: List two benefits of having a shared Data Dictionary across a software project team.
- keywords: 
  0. consistent | consistency | same definition | uniform | shared understanding | agree
  1. communication | communicate | reference | common | stakeholders | developers | analysts | misunderstanding
- minKeywords: 2
- mockAnswer: 
      1. Consistency  -  all team members (developers, analysts, testers, stakeholders) use the same definitions, data types, and constraints for data elements, reducing misunderstandings and implementation errors.
      2. Improved Communication  -  the data dictionary acts as a single source of truth and common reference point, making it easier to discuss, design, and maintain the system accurately across different roles.
- explanation: From Major-2 Term 251. These two benefits are explicitly listed in the course slides. Shared artifacts reduce ambiguity and act as a 'contract' among team members about what data means and how it is structured.
