# SE365 Lecture 8 Exam - Design Principles and Guidelines

Course: SE365  
Source: docs/academics/software-engineering/se365/exams/08-design-principles-and-guidelines-exam/design-principles-and-guidelines-exam.html

## Paper

SELF-GRADED · COMPREHENSIVE PRACTICE

### Design Principles and Guidelines

 Apply this lecture's definitions, distinctions and design implications. Submit for instant grading; every item carries an explanation of why the right answer is right and the others are wrong, or a model answer.

 12 questions6 MCQ + 6 short answer 18 points30 minutesPass mark 60%

### Part A — Multiple choice

Q1
Which statement correctly places principles, guidelines and standards?

( )  A. All three have equal authority but differ in length

( )  B. Principles are abstract and low in authority; standards are very specific and high in authority

( )  C. Principles are specific and high in authority; standards are abstract and low in authority

( )  D. Guidelines are higher in authority than standards

Q2
Dix's FLEXIBILITY is defined as:

( )  A. The ease with which new users can begin effective interaction

( )  B. The level of support in assessing goal-directed behaviour

( )  C. The ability of the system to recover from crashes

( )  D. The multiplicity of ways the user and system exchange information

Q3
"Even better than good error messages is a careful design which prevents a problem from occurring in the first place" is which of Nielsen's heuristics?

( )  A. Visibility of system status

( )  B. Error prevention

( )  C. Help users recognize, diagnose and recover from errors

( )  D. User control and freedom

Q4
Which sub-principle covers an application that accepts a value as either a fraction or a decimal?

( )  A. Customizability

( )  B. Predictability

( )  C. Task conformance

( )  D. Substitutivity

Q5
"Support internal locus of control" means:

( )  A. Let the system decide when to intervene on the user's behalf

( )  B. Restrict the actions available to prevent errors

( )  C. Make the user feel they are in control of a system that responds to their instructions

( )  D. Keep all system state internal and hidden from the user

Q6
Which is NOT one of Norman's seven principles?

( )  A. Cater for universal usability

( )  B. Get the mappings right

( )  C. Design for error

( )  D. When all else fails, standardize

### Part B — Short answer

Q7
Explain how principles, guidelines and standards differ, with an example of each.

____

Q8
Define learnability and describe its five sub-principles.

____

Q9
Define robustness and its four sub-principles.

____

Q10
List Nielsen's ten usability heuristics.

____

Q11
List Shneiderman's eight golden rules and identify which two have no direct Nielsen counterpart.

____

Q12
State Norman's seven principles and explain how three of them connect to earlier lectures.

____

## Questions with answers (12)

Answer numbers count from 0, matching the numbered options.

### 1

- q: Which statement correctly places principles, guidelines and standards?
- options: 
  0. All three have equal authority but differ in length
  1. Principles are abstract and low in authority; standards are very specific and high in authority
  2. Principles are specific and high in authority; standards are abstract and low in authority
  3. Guidelines are higher in authority than standards
- correct: 1
- why: Principles are abstract, widely applicable, enduring and low in authority. Standards are very specific and high in authority, set by bodies such as BSI and ISO. Guidelines sit between and are explicitly lower in authority than standards.
- CORRECT ANSWER: Principles are abstract and low in authority; standards are very specific and high in authority

### 2

- q: Dix's FLEXIBILITY is defined as:
- options: 
  0. The ease with which new users can begin effective interaction
  1. The level of support in assessing goal-directed behaviour
  2. The ability of the system to recover from crashes
  3. The multiplicity of ways the user and system exchange information
- correct: 3
- why: That is the definition given. The second is learnability, the third is robustness, and crash recovery is not what Dix means by robustness.
- CORRECT ANSWER: The multiplicity of ways the user and system exchange information

### 3

- q: "Even better than good error messages is a careful design which prevents a problem from occurring in the first place" is which of Nielsen's heuristics?
- options: 
  0. Visibility of system status
  1. Error prevention
  2. Help users recognize, diagnose and recover from errors
  3. User control and freedom
- correct: 1
- why: That is the wording of heuristic 5, error prevention. Heuristic 9 concerns the message itself once an error has occurred; heuristic 3 concerns the emergency exit; heuristic 1 concerns keeping users informed.
- CORRECT ANSWER: Error prevention

### 4

- q: Which sub-principle covers an application that accepts a value as either a fraction or a decimal?
- options: Customizability | Predictability | Task conformance | Substitutivity
- correct: 3
- why: Substitutivity is the extent to which equivalent input and output values can be substituted for each other, and fractions versus decimals is the lecture's own input example. Customizability is modifying the interface, predictability concerns anticipating future effects, and task conformance concerns whether all desired tasks are supported.
- CORRECT ANSWER: Substitutivity

### 5

- q: "Support internal locus of control" means:
- options: 
  0. Let the system decide when to intervene on the user's behalf
  1. Restrict the actions available to prevent errors
  2. Make the user feel they are in control of a system that responds to their instructions
  3. Keep all system state internal and hidden from the user
- correct: 2
- why: Shneiderman's rule 7 is about the user feeling in control of a system that responds to their commands. Hiding state contradicts observability, system-initiated intervention is closer to adaptivity, and restricting actions is the constraints principle.
- CORRECT ANSWER: Make the user feel they are in control of a system that responds to their instructions

### 6

- q: Which is NOT one of Norman's seven principles?
- options: 
  0. Cater for universal usability
  1. Get the mappings right
  2. Design for error
  3. When all else fails, standardize
- correct: 0
- why: Cater for universal usability is Shneiderman's second golden rule. The other three are Norman's principles 4, 6 and 7.
- CORRECT ANSWER: Cater for universal usability

### 7

- q: Explain how principles, guidelines and standards differ, with an example of each.
- keywords: principle | guideline | standard | authority
- answer: They differ on two axes: level of abstraction or generality, and level of authority. Principles are abstract with high generality and low authority, widely applicable and enduring - for example "the interface should be easy to navigate", or Dix et al.'s usability principles. Guidelines guide or advise on how to achieve a principle; they are narrowly focused and can be too specific, incomplete and hard to apply, and are more general and lower in authority than standards - for example "use colour to highlight links", or Smith and Mosier's Guidelines for User Interface Software . Standards are very specific and high in authority, set by national bodies such as the British Standards Institution or international bodies such as ISO - for example "use colour RGB #1010D0 on home links", or ISO 9241.

### 8

- q: Define learnability and describe its five sub-principles.
- keywords: predictab | synthesiz | familiar | generaliz
- answer: Learnability is the ease with which new users can begin effective interaction and achieve maximal performance. Predictability is support for the user to determine the effect of future action based on past interaction history - can I tell what will happen? Synthesizability is support for the user to assess the effect of past operations on the current state - can I tell why I am here? Familiarity is the extent to which a user's knowledge and experience in other real-world or computer-based domains can be applied to a new system. Generalizability is support for extending knowledge of specific interaction within and across applications to other similar situations. Consistency is likeness in input-output behaviour arising from similar situations or similar task objectives, covering size, layout, colour and language.

### 9

- q: Define robustness and its four sub-principles.
- keywords: observab | recoverab | responsiv | conformance
- answer: Robustness is the level of support provided to the user in determining successful achievement and assessment of goal-directed behaviour. Observability is the extent to which the user can evaluate the internal state of the system from the representation on the user interface. Recoverability is the extent to which the user can reach the intended goal after recognizing an error in the previous interaction. Responsiveness is a measure of the rate of communication between the user and the system. Task conformance is the extent to which the system services support all the tasks the user would wish to perform, and in the way the user would wish to perform them.

### 10

- q: List Nielsen's ten usability heuristics.
- keywords: visibility | recall | minimalist | documentation
- answer: 1. Visibility of system status. 2. Match between system and the real world. 3. User control and freedom. 4. Consistency and standards. 5. Error prevention. 6. Recognition rather than recall. 7. Flexibility and efficiency of use. 8. Aesthetic and minimalist design. 9. Help users recognize, diagnose and recover from errors. 10. Help and documentation.

### 11

- q: List Shneiderman's eight golden rules and identify which two have no direct Nielsen counterpart.
- keywords: consistency | closure | locus | reversal
- answer: 1. Strive for consistency. 2. Cater for universal usability. 3. Offer informative feedback. 4. Design dialogs to yield closure. 5. Offer error prevention and simple error handling. 6. Permit easy reversal of actions. 7. Support internal locus of control. 8. Reduce short-term memory load. The two without a direct Nielsen counterpart are design dialogs to yield closure and support internal locus of control ; the rest map onto Nielsen's consistency and standards, flexibility and efficiency, visibility of system status, error prevention, user control and freedom, and recognition rather than recall.

### 12

- q: State Norman's seven principles and explain how three of them connect to earlier lectures.
- keywords: knowledge | visible | mapping | constraint
- answer: 1. Use both knowledge in the world and knowledge in the head. 2. Simplify the structure of tasks. 3. Make things visible: bridge the gulfs of execution and evaluation. 4. Get the mappings right. 5. Exploit the power of constraints, both natural and artificial. 6. Design for error. 7. When all else fails, standardize. Connections: principle 3 restates the gulfs of execution and evaluation framework from the cognitive aspects lecture, where execution is the distance from user to system and evaluation the distance back. Principle 4 restates the mapping problem from the introductory lecture, illustrated by placing each connector icon directly adjacent to its port. Principle 5 restates the constraints design principle, covering both natural constraints such as a key that fits one way and artificial ones such as greyed-out menu options. Principle 1 also connects to external cognition, since knowledge in the world is exactly what externalising and computational offloading exploit.
