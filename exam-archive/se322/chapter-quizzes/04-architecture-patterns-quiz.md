# SE322 · Chapter 4 Quiz — Architecture Patterns

Course: SE322  
Source: docs/academics/software-engineering/se322/exams/04-architecture-patterns-quiz/architecture-patterns-quiz.html

## Paper

SELF-GRADED · COMPREHENSIVE PRACTICE

### Architecture Patterns

 Apply the chapter’s definitions, distinctions, techniques, and quality implications. Submit for instant grading; every item includes an explanation or model answer.

 33 questions28 MCQ + 5 short answer38 points50 minutes

### Multiple Choice — Concept Application

Q1
What distinguishes a documented pattern from a simple template?

( )  A. It states the consequences of applying it

( )  B. It always includes working source code

( )  C. It is approved by an industry standards body

( )  D. It is drawn in standard UML notation

Q2
Who introduced the pattern form that software engineering adopted in the 1990s?

( )  A. Christopher Alexander

( )  B. Edsger Dijkstra

( )  C. Philippe Kruchten

( )  D. David Parnas

Q3
Repository and blackboard belong to which style family?

( )  A. Interactive

( )  B. Hierarchical

( )  C. Data-flow

( )  D. Data-centered

Q4
What is an architectural style?

( )  A. A feature provided by a specific programming language

( )  B. Element and connector types plus rules for combining them

( )  C. A company's coding guidelines and naming rules

( )  D. A single diagram describing one particular system

Q5
A system draws layers but lets any layer call any other. What does it lose?

( )  A. The benefits, since the layering rule isn't enforced

( )  B. Nothing, since the diagram is what delivers the style's benefits anyway

( )  C. Only the accuracy of its documentation

( )  D. Its ability to connect to a database

Q6
In a closed layered architecture, a layer may call…

( )  A. Any layer below it

( )  B. Any layer above or below it, as long as the call is documented

( )  C. Only the layer directly below it

( )  D. Only the database

Q7
A read-only lookup passes through a controller, a forwarding service, and a forwarding repository. What anti-pattern is this?

( )  A. God object

( )  B. Fat controller

( )  C. Big ball of mud

( )  D. Sinkhole

Q8
Which is a known cost of layered architecture?

( )  A. It removes separation of concerns between presentation and business logic

( )  B. The UI can no longer be changed

( )  C. Extra latency and duplicated transformations

( )  D. It cannot run on a single server

Q9
In MVC, what happens after the controller updates the model?

( )  A. The model notifies observing views of the change

( )  B. The view writes to the database

( )  C. The controller redraws every view directly with the new values

( )  D. The model queries each view for its state

Q10
A spreadsheet's grid, bar chart, and pie chart all update when one cell changes. Which MVC property is shown?

( )  A. Multiple views sharing one model

( )  B. Views that update each other directly

( )  C. A controller that stores the data

( )  D. A pipeline of chained filters

Q11
A CheckoutController computes tax, applies loyalty rules, and calls the payment gateway. What is the problem?

( )  A. Tax logic should live in the view instead

( )  B. Nothing; this is correct MVC design

( )  C. It's a fat controller holding model logic

( )  D. Controllers should never call other code

Q12
Which pattern works inside MVC to keep the model unaware of specific views?

( )  A. Adapter

( )  B. Builder

( )  C. Observer

( )  D. Singleton

Q13
What motivated variants such as MVP and MVVM?

( )  A. Removing the model from the pattern

( )  B. Replacing the database layer

( )  C. Making presentation logic easier to test

( )  D. Supporting batch and offline processing

Q14
What limits the throughput of a pipes-and-filters pipeline?

( )  A. The slowest filter

( )  B. The length of the input file name

( )  C. The number of pipes

( )  D. The fastest filter

Q15
Which property keeps filters recombinable?

( )  A. Shared global state that every filter in the pipeline can read and update

( )  B. Each filter calling the next directly

( )  C. A central controller choosing the order at runtime

( )  D. A shared data format and no knowledge of neighbouring filters

Q16
Which workload fits pipes and filters poorly?

( )  A. Filtering a log file with grep, cut, and sort

( )  B. A CI pipeline of lint, build, and test stages

( )  C. A compiler's lexer, parser, and optimizer chain

( )  D. A wizard where users go back to edit earlier steps

Q17
Which concern must a pipes-and-filters design define explicitly?

( )  A. Which filter owns the shared global state

( )  B. How each filter calls the next one directly

( )  C. The order in which views are notified

( )  D. Backpressure and error propagation

Q18
What does a broker do?

( )  A. Stores all shared data centrally for clients

( )  B. Compiles client code into server stubs

( )  C. Renders the views that clients display

( )  D. Locates servers for clients and forwards requests

Q19
A mobile client calls api.shop.com/orders and a gateway picks one of twelve instances. Which pattern provides this?

( )  A. Blackboard

( )  B. Broker

( )  C. Pipes and filters

( )  D. Layered

Q20
Why is order.getCustomer().getAddress().getCity() dangerous across a network?

( )  A. It violates the open–closed principle

( )  B. Getters are not allowed in distributed systems

( )  C. Each call is a network round-trip that can fail

( )  D. Chained calls cannot be serialized to JSON

Q21
Why should operations that might be retried be idempotent?

( )  A. So it no longer needs authentication

( )  B. So a retry doesn't repeat the effect, like a double charge

( )  C. So the operation runs faster on each attempt

( )  D. So it can keep running normally while the network connection is offline

Q22
In the repository style, what drives control flow?

( )  A. The view layer

( )  B. A pipeline of filters

( )  C. The clients; the shared data is passive

( )  D. Changes to the data trigger agents

Q23
Which problem suits a blackboard architecture?

( )  A. Speech recognition, with no fixed solution order

( )  B. A three-layer CRUD admin application

( )  C. Serving static pages for a website

( )  D. Payroll calculation with fixed tax rules applied in a set order

Q24
What is a known risk of the repository style?

( )  A. It requires a message broker

( )  B. Clients cannot read the shared data

( )  C. The shared store becomes a bottleneck

( )  D. Data consistency becomes impossible

Q25
OrderPlaced is consumed by inventory, email, and analytics. What must change to add a loyalty-points consumer?

( )  A. Nothing; the new consumer just subscribes

( )  B. The order service must call the new consumer

( )  C. The OrderPlaced schema must be replaced

( )  D. Every existing consumer must be updated

Q26
With at-least-once delivery, how should the email consumer avoid sending two receipts?

( )  A. Key sent mail on the event ID so a duplicate is a no-op

( )  B. Assume duplicates never happen

( )  C. Delete the event queue after each send

( )  D. Send emails synchronously from the producer so no event is ever needed

Q27
What replaces the call stack when debugging an event-driven system?

( )  A. Correlation IDs and distributed tracing

( )  B. Breakpoints in the broker

( )  C. UML sequence diagrams

( )  D. A single log file per server, read in time order across all machines

Q28
Which event-driven topology uses an orchestrator for multi-step workflows?

( )  A. Pipes topology

( )  B. Broker topology

( )  C. Mediator topology

( )  D. Layered topology

### Short Answer — Explain and Connect

Q29
What is the sinkhole anti-pattern and how can it be reduced?

____

Q30
Explain how MVC keeps views in sync with the model.

____

Q31
Give two strengths and one weakness of pipes and filters.

____

Q32
Contrast the repository and blackboard styles.

____

Q33
Why must event consumers be idempotent?

____

## Questions with answers (33)

Answer numbers count from 0, matching the numbered options.

### 1

- q: What distinguishes a documented pattern from a simple template?
- options: 
  0. It states the consequences of applying it
  1. It always includes working source code
  2. It is approved by an industry standards body
  3. It is drawn in standard UML notation
- correct: 0
- why: A pattern is a problem in context with a solution and consequences; the consequences make it a design tool.
- CORRECT ANSWER: It states the consequences of applying it

### 2

- q: Who introduced the pattern form that software engineering adopted in the 1990s?
- options: Christopher Alexander | Edsger Dijkstra | Philippe Kruchten | David Parnas
- correct: 0
- why: Alexander described building patterns; Gamma and colleagues carried the form into software in 1994.
- CORRECT ANSWER: Christopher Alexander

### 3

- q: Repository and blackboard belong to which style family?
- options: Interactive | Hierarchical | Data-flow | Data-centered
- correct: 3
- why: Pipes and filters is data-flow; layered is hierarchical; MVC is interactive; client-server and broker are distributed.
- CORRECT ANSWER: Data-centered

### 4

- q: What is an architectural style?
- options: 
  0. A feature provided by a specific programming language
  1. Element and connector types plus rules for combining them
  2. A company's coding guidelines and naming rules
  3. A single diagram describing one particular system
- correct: 1
- why: The constraints are what deliver the style's benefits.
- CORRECT ANSWER: Element and connector types plus rules for combining them

### 5

- q: A system draws layers but lets any layer call any other. What does it lose?
- options: 
  0. The benefits, since the layering rule isn't enforced
  1. Nothing, since the diagram is what delivers the style's benefits anyway
  2. Only the accuracy of its documentation
  3. Its ability to connect to a database
- correct: 0
- why: The layered style's value comes from the rule that a layer only calls the layer below.
- CORRECT ANSWER: The benefits, since the layering rule isn't enforced

### 6

- q: In a closed layered architecture, a layer may call…
- options: 
  0. Any layer below it
  1. Any layer above or below it, as long as the call is documented
  2. Only the layer directly below it
  3. Only the database
- correct: 2
- why: Open layers permit skipping; closed layers restrict calls to adjacent layers.
- CORRECT ANSWER: Only the layer directly below it

### 7

- q: A read-only lookup passes through a controller, a forwarding service, and a forwarding repository. What anti-pattern is this?
- options: God object | Fat controller | Big ball of mud | Sinkhole
- correct: 3
- why: Most requests pass through layers that add no logic; opening a layer for pure lookups avoids useless hops.
- CORRECT ANSWER: Sinkhole

### 8

- q: Which is a known cost of layered architecture?
- options: 
  0. It removes separation of concerns between presentation and business logic
  1. The UI can no longer be changed
  2. Extra latency and duplicated transformations
  3. It cannot run on a single server
- correct: 2
- why: Benefits include portability and replaceability; costs include latency, duplicate transformations, and pressure to bypass layers.
- CORRECT ANSWER: Extra latency and duplicated transformations

### 9

- q: In MVC, what happens after the controller updates the model?
- options: 
  0. The model notifies observing views of the change
  1. The view writes to the database
  2. The controller redraws every view directly with the new values
  3. The model queries each view for its state
- correct: 0
- why: The model publishes change notifications without knowing specific views (Observer).
- CORRECT ANSWER: The model notifies observing views of the change

### 10

- q: A spreadsheet's grid, bar chart, and pie chart all update when one cell changes. Which MVC property is shown?
- options: 
  0. Multiple views sharing one model
  1. Views that update each other directly
  2. A controller that stores the data
  3. A pipeline of chained filters
- correct: 0
- why: Views observe the same model and do not know about each other.
- CORRECT ANSWER: Multiple views sharing one model

### 11

- q: A CheckoutController computes tax, applies loyalty rules, and calls the payment gateway. What is the problem?
- options: 
  0. Tax logic should live in the view instead
  1. Nothing; this is correct MVC design
  2. It's a fat controller holding model logic
  3. Controllers should never call other code
- correct: 2
- why: Poor responsibility allocation creates fat controllers and anemic models.
- CORRECT ANSWER: It's a fat controller holding model logic

### 12

- q: Which pattern works inside MVC to keep the model unaware of specific views?
- options: Adapter | Builder | Observer | Singleton
- correct: 2
- why: The model publishes changes and observers react.
- CORRECT ANSWER: Observer

### 13

- q: What motivated variants such as MVP and MVVM?
- options: 
  0. Removing the model from the pattern
  1. Replacing the database layer
  2. Making presentation logic easier to test
  3. Supporting batch and offline processing
- correct: 2
- why: They shift presentation logic into a testable presenter or view-model.
- CORRECT ANSWER: Making presentation logic easier to test

### 14

- q: What limits the throughput of a pipes-and-filters pipeline?
- options: The slowest filter | The length of the input file name | The number of pipes | The fastest filter
- correct: 0
- why: Data can only flow as fast as the bottleneck filter processes it.
- CORRECT ANSWER: The slowest filter

### 15

- q: Which property keeps filters recombinable?
- options: 
  0. Shared global state that every filter in the pipeline can read and update
  1. Each filter calling the next directly
  2. A central controller choosing the order at runtime
  3. A shared data format and no knowledge of neighbouring filters
- correct: 3
- why: Independent, stateless filters with one format can be reordered and reused.
- CORRECT ANSWER: A shared data format and no knowledge of neighbouring filters

### 16

- q: Which workload fits pipes and filters poorly?
- options: 
  0. Filtering a log file with grep, cut, and sort
  1. A CI pipeline of lint, build, and test stages
  2. A compiler's lexer, parser, and optimizer chain
  3. A wizard where users go back to edit earlier steps
- correct: 3
- why: The style assumes a one-way stream; interactive back-and-forth breaks it.
- CORRECT ANSWER: A wizard where users go back to edit earlier steps

### 17

- q: Which concern must a pipes-and-filters design define explicitly?
- options: 
  0. Which filter owns the shared global state
  1. How each filter calls the next one directly
  2. The order in which views are notified
  3. Backpressure and error propagation
- correct: 3
- why: Data formats, error propagation, backpressure, and termination all need defining.
- CORRECT ANSWER: Backpressure and error propagation

### 18

- q: What does a broker do?
- options: 
  0. Stores all shared data centrally for clients
  1. Compiles client code into server stubs
  2. Renders the views that clients display
  3. Locates servers for clients and forwards requests
- correct: 3
- why: A broker provides location transparency and loose coupling.
- CORRECT ANSWER: Locates servers for clients and forwards requests

### 19

- q: A mobile client calls api.shop.com/orders and a gateway picks one of twelve instances. Which pattern provides this?
- options: Blackboard | Broker | Pipes and filters | Layered
- correct: 1
- why: A service registry plus API gateway hides server location from the client.
- CORRECT ANSWER: Broker

### 20

- q: Why is order.getCustomer().getAddress().getCity() dangerous across a network?
- options: 
  0. It violates the open–closed principle
  1. Getters are not allowed in distributed systems
  2. Each call is a network round-trip that can fail
  3. Chained calls cannot be serialized to JSON
- correct: 2
- why: Remote calls add latency and partial failure; assuming they behave like local calls is a known fallacy.
- CORRECT ANSWER: Each call is a network round-trip that can fail

### 21

- q: Why should operations that might be retried be idempotent?
- options: 
  0. So it no longer needs authentication
  1. So a retry doesn't repeat the effect, like a double charge
  2. So the operation runs faster on each attempt
  3. So it can keep running normally while the network connection is offline
- correct: 1
- why: Idempotency makes retries safe under partial failure.
- CORRECT ANSWER: So a retry doesn't repeat the effect, like a double charge

### 22

- q: In the repository style, what drives control flow?
- options: 
  0. The view layer
  1. A pipeline of filters
  2. The clients; the shared data is passive
  3. Changes to the data trigger agents
- correct: 2
- why: In a blackboard, changes to the data drive which agent runs next.
- CORRECT ANSWER: The clients; the shared data is passive

### 23

- q: Which problem suits a blackboard architecture?
- options: 
  0. Speech recognition, with no fixed solution order
  1. A three-layer CRUD admin application
  2. Serving static pages for a website
  3. Payroll calculation with fixed tax rules applied in a set order
- correct: 0
- why: Specialist agents contribute partial solutions while a controller picks the next contributor.
- CORRECT ANSWER: Speech recognition, with no fixed solution order

### 24

- q: What is a known risk of the repository style?
- options: 
  0. It requires a message broker
  1. Clients cannot read the shared data
  2. The shared store becomes a bottleneck
  3. Data consistency becomes impossible
- correct: 2
- why: An IDE where all tools stall when the shared model locks illustrates this.
- CORRECT ANSWER: The shared store becomes a bottleneck

### 25

- q: OrderPlaced is consumed by inventory, email, and analytics. What must change to add a loyalty-points consumer?
- options: 
  0. Nothing; the new consumer just subscribes
  1. The order service must call the new consumer
  2. The OrderPlaced schema must be replaced
  3. Every existing consumer must be updated
- correct: 0
- why: Event-driven fan-out decouples producers from consumers.
- CORRECT ANSWER: Nothing; the new consumer just subscribes

### 26

- q: With at-least-once delivery, how should the email consumer avoid sending two receipts?
- options: 
  0. Key sent mail on the event ID so a duplicate is a no-op
  1. Assume duplicates never happen
  2. Delete the event queue after each send
  3. Send emails synchronously from the producer so no event is ever needed
- correct: 0
- why: Consumers must be idempotent because duplicate delivery is expected.
- CORRECT ANSWER: Key sent mail on the event ID so a duplicate is a no-op

### 27

- q: What replaces the call stack when debugging an event-driven system?
- options: 
  0. Correlation IDs and distributed tracing
  1. Breakpoints in the broker
  2. UML sequence diagrams
  3. A single log file per server, read in time order across all machines
- correct: 0
- why: No single stack shows the whole transaction, so tracing links the steps.
- CORRECT ANSWER: Correlation IDs and distributed tracing

### 28

- q: Which event-driven topology uses an orchestrator for multi-step workflows?
- options: Pipes topology | Broker topology | Mediator topology | Layered topology
- correct: 2
- why: The broker topology chains consumers directly for simpler flows.
- CORRECT ANSWER: Mediator topology

### 29

- q: What is the sinkhole anti-pattern and how can it be reduced?
- keywords: layer | forward | no logic | open | sinkhole
- answer: Most requests pass through layers that add no logic, paying the cost without benefit. Marking a layer open for pure lookups lets those requests skip useless hops.

### 30

- q: Explain how MVC keeps views in sync with the model.
- keywords: controller | model | notif | observer | view
- answer: The controller interprets input and updates the model; the model notifies observing views, which redraw. The model never knows specific views.

### 31

- q: Give two strengths and one weakness of pipes and filters.
- keywords: reuse | concurren | reorder | interactive | slowest
- answer: Filters can be reused, reordered, and run concurrently. It fits interactive or shared-state workflows poorly, and throughput is limited by the slowest filter.

### 32

- q: Contrast the repository and blackboard styles.
- keywords: passive | client | agent | controller | partial
- answer: In a repository, data is passive and clients drive control. In a blackboard, specialist agents contribute partial solutions and data changes plus a controller decide who acts next.

### 33

- q: Why must event consumers be idempotent?
- keywords: duplicate | at-least-once | event id | idempot | retry
- answer: At-least-once delivery means events can arrive twice; idempotent handling (for example keyed on the event ID) makes duplicates harmless.
