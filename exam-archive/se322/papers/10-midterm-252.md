# SE322 · Midterm 252

Course: SE322  
Source: docs/academics/software-engineering/se322/exams/10-midterm-252/midterm-252.html

## Paper

SOFTWARE DESIGN AND ARCHITECTURE · INTERACTIVE EXAM

### Midterm 252

 The Term 252 midterm (15 Feb 2026), rebuilt so you can take it and get it graded right away. Every mistake comes with an explanation. Written answers go through a keyword detector that looks for the ideas the answer key expects. You can raise or lower that mark if it misreads you.

 6 questions20 marks60 minutesCLO1 to CLO4Answers are saved in this browser until you reset

 QUESTION 1 · CLO1

### Multiple choice
 3 marks

Each question is worth 0.5 marks.

1.1 · 0.5 marks

Which statement best explains why software architecture is considered a foundational design activity?

( ) A) It focuses on low-level coding decisions

( ) B) It documents completed systems

( ) C) It establishes the groundwork for satisfying functional and non-functional requirements

( ) D) It replaces detailed design activities

1.2 · 0.5 marks

Why are multiple architectural views required in complex systems?

( ) A) To reduce documentation effort

( ) B) Because no single view can represent all system aspects for all stakeholders

( ) C) To replace requirements engineering

( ) D) To simplify coding

1.3 · 0.5 marks

Which architectural view mainly contributes to evaluating scalability and performance?

( ) A) Logical view

( ) B) Development view

( ) C) Process view

( ) D) User view

1.4 · 0.5 marks

Design synchronicity ensures that:

( ) A) Code runs faster

( ) B) All phases stay aligned with architecture, especially implementation

( ) C) Testing is skipped

( ) D) Documentation is minimized

1.5 · 0.5 marks

Software architecture is NOT about:

( ) A) Communication

( ) B) High-level structure

( ) C) Algorithms

( ) D) Nonfunctional requirements

1.6 · 0.5 marks

Which task is part of architectural design?

( ) A) Writing source code

( ) B) Identifying stakeholders’ concerns

( ) C) Debugging

( ) D) Unit testing

 QUESTION 2 · CLO2

### Managing design influences
 3 marks

 How could “managing design influences/stakeholders” be a challenge for designers?

____

Key ideas detected0 / 6

 QUESTION 3 · CLO1

### Software design processes
 3 marks

 List the software design processes, including the major and supporting activities, and explain each one.

____

Key ideas detected0 / 6

 QUESTION 4 · CLO3

### The 4+1 View Model
 3 marks

 Fill in the table: pick the description, the stakeholders and the UML diagrams for each view. Each of the 15 cells is worth 0.2 marks. “Comm.” means communication diagram.

### Logical view

Description [choose: Choose… / Objects of the system and their interactions / Processes and how they communicate (dynamic) / Building blocks: static module organization / Installation, configuration and deployment / Validates and illustrates the design is complete]

Stakeholders [choose: Choose… / End users, analysts, designers / Integrators, developers / Programmers, project managers / System engineers, operators, admins / Other views’ stakeholders, evaluators]

UML diagram [choose: Choose… / Class, object, state, sequence, comm. / Activity / Component, package / Deployment / Use case]

### Process view

Description [choose: Choose… / Objects of the system and their interactions / Processes and how they communicate (dynamic) / Building blocks: static module organization / Installation, configuration and deployment / Validates and illustrates the design is complete]

Stakeholders [choose: Choose… / End users, analysts, designers / Integrators, developers / Programmers, project managers / System engineers, operators, admins / Other views’ stakeholders, evaluators]

UML diagram [choose: Choose… / Class, object, state, sequence, comm. / Activity / Component, package / Deployment / Use case]

### Development view

Description [choose: Choose… / Objects of the system and their interactions / Processes and how they communicate (dynamic) / Building blocks: static module organization / Installation, configuration and deployment / Validates and illustrates the design is complete]

Stakeholders [choose: Choose… / End users, analysts, designers / Integrators, developers / Programmers, project managers / System engineers, operators, admins / Other views’ stakeholders, evaluators]

UML diagram [choose: Choose… / Class, object, state, sequence, comm. / Activity / Component, package / Deployment / Use case]

### Physical view

Description [choose: Choose… / Objects of the system and their interactions / Processes and how they communicate (dynamic) / Building blocks: static module organization / Installation, configuration and deployment / Validates and illustrates the design is complete]

Stakeholders [choose: Choose… / End users, analysts, designers / Integrators, developers / Programmers, project managers / System engineers, operators, admins / Other views’ stakeholders, evaluators]

UML diagram [choose: Choose… / Class, object, state, sequence, comm. / Activity / Component, package / Deployment / Use case]

### Scenario view

Description [choose: Choose… / Objects of the system and their interactions / Processes and how they communicate (dynamic) / Building blocks: static module organization / Installation, configuration and deployment / Validates and illustrates the design is complete]

Stakeholders [choose: Choose… / End users, analysts, designers / Integrators, developers / Programmers, project managers / System engineers, operators, admins / Other views’ stakeholders, evaluators]

UML diagram [choose: Choose… / Class, object, state, sequence, comm. / Activity / Component, package / Deployment / Use case]

 QUESTION 5 · CLO3

### Airline itinerary system
 6 marks

 An airline wants a system that generates the best flight itinerary for a passenger. The Passenger App sends a trip request to the Trip Planning Service, which manages the whole planning process. It starts by creating an empty itinerary draft and storing it in the Draft Itinerary Record.

 Inside the Trip Planning Service, multiple independent components repeatedly read and update the same shared itinerary draft until it becomes stable and final. The service works through three steps in order. For each step it retrieves the current draft, has a specialized component improve it, and saves the new version back to the draft record.

 First, the Route Builder creates a list of all possible flight routes. Next, the Constraint Checker filters out routes that don’t meet the passenger’s requirements or the airline’s rules. Finally, the Best Option Selector picks the single best remaining route.

 When the process is finished, the Trip Planning Service sends the completed itinerary back to the Passenger App to show the user.

A · 1 mark

 Write the name of the most suitable architectural pattern for this system.

Architectural pattern ____

B · 1 mark

 Based on the pattern you selected, identify the role of each component.

Passenger App [choose: Choose… / Client / Controller / Blackboard / Worker]

Trip Planning Service [choose: Choose… / Client / Controller / Blackboard / Worker]

Draft Itinerary Record [choose: Choose… / Client / Controller / Blackboard / Worker]

Route Builder [choose: Choose… / Client / Controller / Blackboard / Worker]

Constraint Checker [choose: Choose… / Client / Controller / Blackboard / Worker]

Best Option Selector [choose: Choose… / Client / Controller / Blackboard / Worker]

C · 3 marks

 Build the component diagram. Tick every connection that belongs in it, with the correct provided and required interfaces. Wrong ticks cancel out correct ones.

( ) Trip Planning Service provides ITripPlanningAPIThe controller exposes the planning operation that the client calls.

( ) Passenger App requires ITripPlanningAPIThe client only talks to the controller, through its API.

( ) Draft Itinerary Record provides IItineraryStoreThe blackboard offers read/update access to the shared draft.

( ) Trip Planning Service requires IItineraryStoreThe controller creates the empty draft and retrieves and saves it between steps.

( ) Route Builder requires IItineraryStoreEach worker reads and updates the shared draft on the blackboard.

( ) Constraint Checker requires IItineraryStoreEach worker reads and updates the shared draft on the blackboard.

( ) Best Option Selector requires IItineraryStoreEach worker reads and updates the shared draft on the blackboard.

( ) Trip Planning Service invokes the Route Builder, Constraint Checker and Best Option SelectorThe controller decides which worker runs next. That scheduling is its job in a blackboard.

( ) Route Builder passes its routes directly to the Constraint CheckerThat is a pipe-and-filter connection. In a blackboard the workers never talk to each other; they communicate only through the shared data.

( ) Passenger App requires IItineraryStore directlyThe client never touches the blackboard. It only uses the controller’s ITripPlanningAPI.

( ) Draft Itinerary Record requires an interface from the Trip Planning ServiceThe blackboard is a passive data store. It provides an interface and does not depend on the controller.

( ) Best Option Selector provides ITripPlanningAPI to the Passenger AppOnly the controller sends the finished itinerary back to the client. Workers are internal to the service.

[diagram: Best Flight Itinerary · Component Diagram (Blackboard Pattern) · requires · Passenger App · (Client) · Trip Planning Service · (Controller) · ITripPlanningAPI · provides · requires · Route Builder · (Worker) · Constraint Checker · (Worker) · Best Option Selector · (Worker) · invokes · Draft Itinerary · Record (Blackboard) · provides · IItineraryStore · requires]

D · 1 mark

 Give a quality attribute scenario for availability in this airline system: source, stimulus, artifact, environment, response and response measure.

Source ____

Stimulus ____

Artifact ____

Environment ____

Response ____

Response measure ____

Fields with a recognised idea0 / 6

 QUESTION 6 · CLO4

### Pipe-and-filter sequence diagram
 2 marks

 A piece of software uses algorithms to work out who a person is automatically. Its architecture is pipe and filter.

 1. It accesses videos (with audio) from YouTube.

2. It detects faces of individuals in the video (face detection decides whether a face is in the video).

3. It recognizes faces from the video (face recognition works out who the detected face belongs to).

4. Based on detection and recognition, it predicts the identity of the individuals in the video.

The names in bold are the lifelines of the sequence diagram.

Part 1 · 1 mark

 Place the lifelines from left to right in the order the data flows.

Lifeline 1 (leftmost) [choose: Choose… / access videos / detects faces / recognizes faces / predicts the identity]

Lifeline 2 [choose: Choose… / access videos / detects faces / recognizes faces / predicts the identity]

Lifeline 3 [choose: Choose… / access videos / detects faces / recognizes faces / predicts the identity]

Lifeline 4 (rightmost) [choose: Choose… / access videos / detects faces / recognizes faces / predicts the identity]

Part 2 · 1 mark

 Tick every statement that is true of the correct sequence diagram.

( ) “access videos” sends the video/audio stream (message 1) to “detects faces”Each pipe connects one filter to the next. The first pipe carries the raw video to detection.

( ) “detects faces” has a self-message (1.1) for its own processing before passing faces on (1.2)Each filter processes its input internally (a self-call) and then sends the result down the pipe.

( ) “recognizes faces” receives the detected faces and sends recognized faces (1.2.2) to “predicts the identity”Recognition sits between detection and prediction in the pipeline.

( ) The flow ends with “predicts the identity” running its own prediction step (1.2.2.1)The last filter is the sink. It produces the final output and does not forward anything.

( ) “predicts the identity” sends its result back to “access videos”Pipe and filter flows one way only. Filters do not send data back upstream.

( ) “access videos” sends frames straight to “predicts the identity”Filters only connect to their neighbour. Skipping detection and recognition breaks the pipeline.

( ) “detects faces” calls “predicts the identity” to decide whether a face existsDetection decides that on its own. Prediction is the last stage and does not serve earlier filters.

[diagram: access videos · detects faces · recognizes faces · predicts the identity · 1: video + audio stream · 1.1: detect faces · 1.2: detected faces · 1.2.1: recognize faces · 1.2.2: recognized faces · 1.2.2.1: predict identity]

## Questions with answers (13)

Answer numbers count from 0, matching the numbered options.

### 1

- q: Which statement best explains why software architecture is considered a foundational design activity?
- o: 
  0. It focuses on low-level coding decisions
  1. It documents completed systems
  2. It establishes the groundwork for satisfying functional and non-functional requirements
  3. It replaces detailed design activities
- c: 2
- why: 
  0. Low-level coding decisions belong to detailed or construction design. Architecture works at the macro level, above the code.
  1. Architecture is designed early and guides the system while it is built. Documentation is one of its outputs, not its purpose, and it is not written only after the system is finished.
  2. Correct. Architecture sets the high-level structure that makes it possible to meet both the functional and the non-functional (quality) requirements. Every later design decision builds on it.
  3. Architecture comes before detailed design and constrains it. Both are still needed; one does not replace the other.
- CORRECT ANSWER: It establishes the groundwork for satisfying functional and non-functional requirements

### 2

- q: Why are multiple architectural views required in complex systems?
- o: 
  0. To reduce documentation effort
  1. Because no single view can represent all system aspects for all stakeholders
  2. To replace requirements engineering
  3. To simplify coding
- c: 1
- why: 
  0. More views means more documentation, not less. Reducing effort is not why views exist.
  1. Correct. Each stakeholder cares about different concerns. Users care about function, operators about deployment, developers about modules. One diagram cannot answer all of those at once.
  2. Views are built from the requirements. They do not replace requirements engineering.
  3. Views are about describing and communicating the architecture, not making the code simpler.
- CORRECT ANSWER: Because no single view can represent all system aspects for all stakeholders

### 3

- q: Which architectural view mainly contributes to evaluating scalability and performance?
- o: Logical view | Development view | Process view | User view
- c: 2
- why: 
  0. The logical view models functionality: objects, classes and how they interact. It says little about runtime behaviour under load.
  1. The development view shows how the software is organized into modules and packages for programmers. It is static, not about runtime.
  2. Correct. The process view covers runtime concerns: processes, concurrency, distribution and communication. Performance and scalability are judged from these.
  3. “User view” is not one of Kruchten’s 4+1 views. The user-facing “+1” is the scenario (use case) view, which validates the other views.
- CORRECT ANSWER: Process view

### 4

- q: Design synchronicity ensures that:
- o: 
  0. Code runs faster
  1. All phases stay aligned with architecture, especially implementation
  2. Testing is skipped
  3. Documentation is minimized
- c: 1
- why: 
  0. Synchronicity is about keeping the design and the code consistent, not about how fast the code runs.
  1. Correct. Design synchronicity means the implementation (and every other phase) stays faithful to the architecture, so design and code don’t drift apart.
  2. No design principle allows testing to be skipped.
  3. Staying in sync often needs more up-to-date documentation, not less.
- CORRECT ANSWER: All phases stay aligned with architecture, especially implementation

### 5

- q: Software architecture is NOT about:
- o: Communication | High-level structure | Algorithms | Nonfunctional requirements
- c: 2
- why: 
  0. Architecture is a key communication tool between stakeholders, so it IS about communication.
  1. High-level structure (components and how they connect) is the core of architecture.
  2. Correct. Algorithms are low-level detail handled in detailed or construction design, not in architecture.
  3. Non-functional requirements (quality attributes) drive most architectural decisions.
- CORRECT ANSWER: Algorithms

### 6

- q: Which task is part of architectural design?
- o: Writing source code | Identifying stakeholders’ concerns | Debugging | Unit testing
- c: 1
- why: 
  0. Writing source code is construction/implementation, which comes after architecture.
  1. Correct. Architectural design starts by identifying the stakeholders and their concerns, because those concerns drive the architecture and choose which views are needed.
  2. Debugging is an implementation and maintenance activity.
  3. Unit testing checks individual code units. It is a testing activity, not architecture.
- CORRECT ANSWER: Identifying stakeholders’ concerns

### 7

0. 
1. Pipe and filter is tempting because the steps run in order. But in pipe and filter each filter passes its output straight to the next one, and no shared store is repeatedly updated. Here every component reads and writes the same draft record, and a controller coordinates them.

### 8

0. 
1. Repository is close: it is also data-centred. But a plain repository is passive, and clients just access the data. Here a controller drives independent workers that incrementally refine a shared solution until it is stable, which is the blackboard variant.

### 9

0. 
1. Master-slave also has a coordinator and workers. But the workers there compute split sub-tasks on their own and return results to the master. Here the workers build one shared draft together and improve it step by step, which is blackboard.

### 10

0. 
1. Broker handles communication between distributed clients and servers. Nothing here is about finding services or forwarding requests.

### 11

0. 
1. Layers stack services by level of abstraction. This scenario is about components refining shared data, not a layer hierarchy.

### 12

0. 
1. There is a client (the Passenger App), but that only describes one connection. The key phrase is that independent components repeatedly read and update the same shared draft, which is blackboard.

### 13

0. 
1. That pattern does not match the key phrase: multiple independent components repeatedly reading and updating the same shared draft until it is stable. That describes a blackboard.

## Answer key

- q1: 3
- q2: 3
- q3: 3
- q4: 3
- q5: 6
- q6: 2

- q1: CLO1
- q2: CLO2
- q3: CLO1
- q4: CLO3
- q5: CLO3
- q6: CLO4

- q1: Multiple choice
- q2: Managing design influences
- q3: Software design processes
- q4: 4+1 View Model
- q5: Airline system (blackboard)
- q6: Pipe-and-filter sequence diagram
