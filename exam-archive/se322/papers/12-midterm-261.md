# SE322 Midterm 261 — Interactive Practice Exam

Course: SE322  
Source: docs/academics/software-engineering/se322/exams/12-midterm-261/midterm-261.html

## Paper

Question 1

Mark 1.00

Which FOUR of the following are key tasks performed during the Software Architecture Design effort?

Select four answers.

a.Designing individual algorithms( )

b.Identifying architectural styles and patterns( )

c.Performing unit testing( )

d.Identifying appropriate architectural views( )

e.Installing the software on end-user devices( )

f.Maintaining the operational software( )

g.Preparing user training materials( )

h.Identifying the system’s major components and interfaces( )

i.Writing the source code for system components( )

j.Identifying stakeholders’ concerns and quality attributes( )

k.Creating the project budget and staff schedule( )

l.Debugging implementation errors( )

Question 2

Mark 1.00

Which FOUR of the following are considered major Software Design Challenges?

Select four answers.

a.Estimating project development cost( )

b.Fast and ever-changing technology( )

c.Selecting a programming language( )

d.Inconsistent development processes( )

e.Managing software test data( )

f.Configuring deployment servers( )

g.Managing design influences( )

h.Requirements volatility( )

Question 3

Mark 1.00

Which TWO of the following are the main major activities in the Software Design Process?

Select two answers.

a.Construction Design( )

b.Software Design Documentation( )

c.Detailed Design( )

d.Software Testing( )

e.Human-Computer Interface Design( )

f.Requirements Analysis( )

g.Management Activities( )

h.Software Architecture( )

Question 4

Mark 0.50

A student rejects a valid design because she assumes a component can only be used in the same way she has seen it used before. Which concept best explains this limitation?

Select one:

a.Validation( )

b.Modularization( )

c.Abstraction( )

d.Functional fixedness( )

Question 5

Mark 0.50

Heartbeat is a performance tactic used to reduce response time.

Answer

True( )

False( )

Question 6

Mark 3.50

Match each software design scenario with the most suitable architectural style.

Use each architectural style once.

A payroll application must allow the user interface, salary-calculation rules, and data-storage technology to evolve with minimal impact on one another. For example, replacing the database should not require rewriting payroll policies, and interface code should not contain persistence logic.

 [choose: Choose… / Layered Architecture / Pipe-and-Filter Architecture / Broker Architecture / Blackboard Architecture / Model-View-Controller (MVC) / Client-Server Architecture / Peer-to-Peer Architecture]

A security-log application receives raw events from many systems. One processing unit extracts fields, another normalizes timestamps, another removes sensitive values, and another calculates summaries. The processing units are designed so that individual transformations can be changed independently.

 [choose: Choose… / Layered Architecture / Pipe-and-Filter Architecture / Broker Architecture / Blackboard Architecture / Model-View-Controller (MVC) / Client-Server Architecture / Peer-to-Peer Architecture]

A hospital application sends requests to several types of laboratory equipment supplied by different vendors. Equipment can be replaced or added over time, but the clinical application should continue using the same request format and should not need vendor-specific logic.

 [choose: Choose… / Layered Architecture / Pipe-and-Filter Architecture / Broker Architecture / Blackboard Architecture / Model-View-Controller (MVC) / Client-Server Architecture / Peer-to-Peer Architecture]

A speech-understanding application combines several kinds of reasoning. Some components propose possible sounds, others suggest words, and others evaluate grammar and context. Partial interpretations are repeatedly added and reconsidered until the application settles on the most plausible sentence.

 [choose: Choose… / Layered Architecture / Pipe-and-Filter Architecture / Broker Architecture / Blackboard Architecture / Model-View-Controller (MVC) / Client-Server Architecture / Peer-to-Peer Architecture]

A museum ticketing application presents booking information differently on desktop browsers and self-service screens. Actions such as selecting a visit time or cancelling a reservation change the booking information, and whichever interface is in use then reflects the updated state.

 [choose: Choose… / Layered Architecture / Pipe-and-Filter Architecture / Broker Architecture / Blackboard Architecture / Model-View-Controller (MVC) / Client-Server Architecture / Peer-to-Peer Architecture]

A classroom response application allows hundreds of students to submit answers from their phones while an instructor watches the results on a dashboard. Scores and question status must come from one authoritative course session so that every participant sees consistent information.

 [choose: Choose… / Layered Architecture / Pipe-and-Filter Architecture / Broker Architecture / Blackboard Architecture / Model-View-Controller (MVC) / Client-Server Architecture / Peer-to-Peer Architecture]

A neighborhood emergency-messaging application is intended to work when Internet access is unavailable. Nearby phones exchange and relay messages with one another, and communication should not depend on any single phone remaining active for the whole emergency.

 [choose: Choose… / Layered Architecture / Pipe-and-Filter Architecture / Broker Architecture / Blackboard Architecture / Model-View-Controller (MVC) / Client-Server Architecture / Peer-to-Peer Architecture]

Question 7

Mark 2.00

Select the most suitable term for each blank.

Word Bank: Functional, Sequential, Communicational, Temporal, Data, Stamp, Control, Common

1. When several operations in a module work on the same input data or contribute to the same output, this is  [choose: Choose… / Functional / Sequential / Communicational / Temporal / Data / Stamp / Control / Common]  cohesion.

2. When module elements are grouped because they need to execute at approximately the same time, this is  [choose: Choose… / Functional / Sequential / Communicational / Temporal / Data / Stamp / Control / Common]  cohesion.

3. When one module sends information that determines or controls the internal behavior of another module, this is  [choose: Choose… / Functional / Sequential / Communicational / Temporal / Data / Stamp / Control / Common]  coupling.

4. When multiple modules directly access the same global data, this is  [choose: Choose… / Functional / Sequential / Communicational / Temporal / Data / Stamp / Control / Common]  coupling.

Question 8

Mark 0.50

The '+1' view represents the database structure of the system.

Answer

True( )

False( )

Question 9

Question 9 - Part 1: UML Component Diagram

 Based on the following scenario, draw a UML Component Diagram for the Online Hospital Management System (OHMS). Your design should follow the Layered Architectural Style. Include: • Patient Web Portal • Doctor Web Portal • Admin Web Portal Services: • Authentication Service • Appointment Service • Medical Records Service • Billing Service • Notification Service Infrastructure: • Database Manager • RDBMS External Systems: • Third-Party Payment Gateway • Email/SMS Gateway Show all dependencies and interfaces.

Open answer

[image: Correct solution image /academics/software-engineering/se322/exams/12-midterm-261/solution/q9-part1-component-diagram.png]

Question 9

Question 9 - Part 2: UML Deployment Diagram

 Draw a UML Deployment Diagram. Show: Hardware Nodes: • Client Devices • Application Server • Database Server Software Artifacts: • Web Portals • Application Services • RDBMS External Nodes: • Third-Party Payment Gateway • Email/SMS Gateway Communication Protocols: • HTTPS • LAN

Open answer

[image: Correct solution image /academics/software-engineering/se322/exams/12-midterm-261/solution/q9-part2-deployment-diagram.png]

Question 10

Mark 3.00

Quality Attribute Scenario – Online Voting System

During an election, thousands of eligible voters access the Online Voting System to submit their votes. While the system is operating under heavy election-day traffic, a voter submits a vote for a selected candidate. The system must validate the voter, securely record the vote, prevent duplicate voting, and display a confirmation message. The complete voting transaction must be processed within 4 seconds for at least 95% of voting requests.

Identify the six elements of the quality attribute scenario:

a. Source of stimulus

____ [answer: source]

b. Stimulus

____ [answer: stimulus]

c. Environment

____ [answer: environment]

d. Artifact

____ [answer: artifact]

e. Response

____ [answer: response]

f. Response measure

____ [answer: measure]

## Questions with answers (11)

Answer numbers count from 0, matching the numbered options.

### 1

- id: 1
- type: multi
- points: 1
- prompt: Which FOUR of the following are key tasks performed during the Software Architecture Design effort?
- instruction: Select four answers.
- options: 
  0. a | Designing individual algorithms
  1. b | Identifying architectural styles and patterns
  2. c | Performing unit testing
  3. d | Identifying appropriate architectural views
  4. e | Installing the software on end-user devices
  5. f | Maintaining the operational software
  6. g | Preparing user training materials
  7. h | Identifying the system’s major components and interfaces
  8. i | Writing the source code for system components
  9. j | Identifying stakeholders’ concerns and quality attributes
  10. k | Creating the project budget and staff schedule
  11. l | Debugging implementation errors
- answer: b | d | h | j
- explanation: Software architecture design focuses on stakeholders and quality attributes, architectural views, architectural styles/patterns, and the system’s major components and interfaces. Algorithm design, coding, testing, deployment, maintenance, training, budgeting, and debugging belong to other activities.

### 2

- id: 2
- type: multi
- points: 1
- prompt: Which FOUR of the following are considered major Software Design Challenges?
- instruction: Select four answers.
- options: 
  0. a | Estimating project development cost
  1. b | Fast and ever-changing technology
  2. c | Selecting a programming language
  3. d | Inconsistent development processes
  4. e | Managing software test data
  5. f | Configuring deployment servers
  6. g | Managing design influences
  7. h | Requirements volatility
- answer: b | d | g | h
- explanation: The four major design challenges tested here are requirements volatility, inconsistent development processes, fast and ever-changing technology, and managing design influences.

### 3

- id: 3
- type: multi
- points: 1
- prompt: Which TWO of the following are the main major activities in the Software Design Process?
- instruction: Select two answers.
- options: 
  0. a | Construction Design
  1. b | Software Design Documentation
  2. c | Detailed Design
  3. d | Software Testing
  4. e | Human-Computer Interface Design
  5. f | Requirements Analysis
  6. g | Management Activities
  7. h | Software Architecture
- answer: c | h
- explanation: The two major activities are Software Architecture and Detailed Design.

### 4

- id: 4
- type: single
- points: 0.5
- prompt: A student rejects a valid design because she assumes a component can only be used in the same way she has seen it used before. Which concept best explains this limitation?
- instruction: Select one:
- options: 
  0. a | Validation
  1. b | Modularization
  2. c | Abstraction
  3. d | Functional fixedness
- answer: d
- explanation: Functional fixedness restricts problem solving by tying thinking to familiar uses or assumptions.

### 5

- id: 5
- type: tf
- points: 0.5
- prompt: Heartbeat is a performance tactic used to reduce response time.
- instruction: Answer
- options: 
  0. true | True
  1. false | False
- answer: false
- explanation: Heartbeat is an availability tactic used for fault detection. It monitors whether a component is still functioning; it is not a performance tactic for reducing response time.

### 6

- id: 6
- type: matching
- points: 3.5
- prompt: Match each software design scenario with the most suitable architectural style.
- instruction: Use each architectural style once.
- choices: 
  0. Layered Architecture
  1. Pipe-and-Filter Architecture
  2. Broker Architecture
  3. Blackboard Architecture
  4. Model-View-Controller (MVC)
  5. Client-Server Architecture
  6. Peer-to-Peer Architecture
- items: 
  0. 0. A payroll application must allow the user interface, salary-calculation rules, and data-storage technology to evolve with minimal impact on one another. For example, replacing the database should not require rewriting payroll policies, and interface code should not contain persistence logic.
     1. Layered Architecture
  1. 0. A security-log application receives raw events from many systems. One processing unit extracts fields, another normalizes timestamps, another removes sensitive values, and another calculates summaries. The processing units are designed so that individual transformations can be changed independently.
     1. Pipe-and-Filter Architecture
  2. 0. A hospital application sends requests to several types of laboratory equipment supplied by different vendors. Equipment can be replaced or added over time, but the clinical application should continue using the same request format and should not need vendor-specific logic.
     1. Broker Architecture
  3. 0. A speech-understanding application combines several kinds of reasoning. Some components propose possible sounds, others suggest words, and others evaluate grammar and context. Partial interpretations are repeatedly added and reconsidered until the application settles on the most plausible sentence.
     1. Blackboard Architecture
  4. 0. A museum ticketing application presents booking information differently on desktop browsers and self-service screens. Actions such as selecting a visit time or cancelling a reservation change the booking information, and whichever interface is in use then reflects the updated state.
     1. Model-View-Controller (MVC)
  5. 0. A classroom response application allows hundreds of students to submit answers from their phones while an instructor watches the results on a dashboard. Scores and question status must come from one authoritative course session so that every participant sees consistent information.
     1. Client-Server Architecture
  6. 0. A neighborhood emergency-messaging application is intended to work when Internet access is unavailable. Nearby phones exchange and relay messages with one another, and communication should not depend on any single phone remaining active for the whole emergency.
     1. Peer-to-Peer Architecture
- explanation: Layered separates responsibilities; Pipe-and-Filter chains independent transformations; Broker hides vendor/service-specific communication; Blackboard combines partial solutions through a shared knowledge structure; MVC separates model, views, and interaction control; Client-Server uses an authoritative centralized service; Peer-to-Peer lets peers communicate without depending on one central node.

### 7

- id: 7
- type: blanks
- points: 2
- prompt: Select the most suitable term for each blank.
- instruction: Word Bank: Functional, Sequential, Communicational, Temporal, Data, Stamp, Control, Common
- choices: Functional | Sequential | Communicational | Temporal | Data | Stamp | Control | Common
- items: 
  0. 0. When several operations in a module work on the same input data or contribute to the same output, this is ___ cohesion.
     1. Communicational
  1. 0. When module elements are grouped because they need to execute at approximately the same time, this is ___ cohesion.
     1. Temporal
  2. 0. When one module sends information that determines or controls the internal behavior of another module, this is ___ coupling.
     1. Control
  3. When multiple modules directly access the same global data, this is ___ coupling. | Common
- explanations: 
  0. Communicational cohesion occurs when operations use the same input data or contribute to the same output.
  1. Temporal cohesion groups elements because they execute at approximately the same time.
  2. Control coupling occurs when one module passes information that controls the internal behavior of another module.
  3. Common coupling occurs when multiple modules share or directly access the same global data.

### 8

- id: 8
- type: tf
- points: 0.5
- prompt: The '+1' view represents the database structure of the system.
- instruction: Answer
- options: 
  0. true | True
  1. false | False
- answer: false
- explanation: False. In Kruchten’s 4+1 model, the '+1' represents scenarios or use cases that illustrate and validate the other architectural views; it is not the database structure.

### 9

- id: 9-part1
- label: Question 9
- type: drawing
- points: 0
- prompt: Question 9 - Part 1: UML Component Diagram
- instruction: 
      Based on the following scenario, draw a UML Component Diagram for the Online Hospital Management System (OHMS).
      
      Your design should follow the Layered Architectural Style.
      
      Include:
      
      
      • Patient Web Portal
      • Doctor Web Portal
      • Admin Web Portal
      
      Services:
      • Authentication Service
      • Appointment Service
      • Medical Records Service
      • Billing Service
      • Notification Service
      
      Infrastructure:
      • Database Manager
      • RDBMS
      
      External Systems:
      • Third-Party Payment Gateway
      • Email/SMS Gateway
      
      Show all dependencies and interfaces.
- solutionImage: solution/q9-part1-component-diagram.png
- explanation: Compare your UML Component Diagram with the official solution.

### 10

- id: 9-part2
- label: Question 9
- type: drawing
- points: 0
- prompt: Question 9 - Part 2: UML Deployment Diagram
- instruction: 
      Draw a UML Deployment Diagram.
      
      Show:
      
      Hardware Nodes:
      • Client Devices
      • Application Server
      • Database Server
      
      Software Artifacts:
      • Web Portals
      • Application Services
      • RDBMS
      
      External Nodes:
      • Third-Party Payment Gateway
      • Email/SMS Gateway
      
      Communication Protocols:
      • HTTPS
      • LAN
- solutionImage: solution/q9-part2-deployment-diagram.png
- explanation: Compare your UML Deployment Diagram with the official solution.

### 11

- id: 10
- type: scenario
- points: 3
- prompt: Quality Attribute Scenario – Online Voting System
- body: During an election, thousands of eligible voters access the Online Voting System to submit their votes. While the system is operating under heavy election-day traffic, a voter submits a vote for a selected candidate. The system must validate the voter, securely record the vote, prevent duplicate voting, and display a confirmation message. The complete voting transaction must be processed within 4 seconds for at least 95% of voting requests.
- instruction: Identify the six elements of the quality attribute scenario:
- fields: 
  0. source | a. Source of stimulus | eligible voters
  1. stimulus | b. Stimulus | submitting a vote for a selected candidate
  2. environment | c. Environment | heavy election-day traffic
  3. artifact | d. Artifact | Online Voting System
  4. 0. response
     1. e. Response
     2. validate the voter, securely record the vote, prevent duplicate voting, and display a confirmation message
  5. measure | f. Response measure | processed within 4 seconds for at least 95% of voting requests
- explanation: A quality attribute scenario identifies who/what causes the event (source), what happens (stimulus), the operating conditions (environment), the affected system element (artifact), what the system does (response), and a measurable success criterion (response measure).
