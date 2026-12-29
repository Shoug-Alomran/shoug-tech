# SE322 · Chapter 3 Quiz — Quality Attributes

Course: SE322  
Source: docs/academics/software-engineering/se322/exams/03-quality-attributes-quiz/quality-attributes-quiz.html

## Paper

SELF-GRADED · COMPREHENSIVE PRACTICE

### Quality Attributes

 Apply the chapter’s definitions, distinctions, techniques, and quality implications. Submit for instant grading; every item includes an explanation or model answer.

 35 questions29 MCQ + 6 short answer41 points50 minutes

### Multiple Choice — Concept Application

Q1
Which list gives the six parts of a quality attribute scenario?

( )  A. Actor, use case, precondition, postcondition, trigger, priority

( )  B. Risk, threat, asset, control, owner, date

( )  C. Source, stimulus, environment, artifact, response, response measure

( )  D. Input, process, output, storage, feedback, control

Q2
In an availability scenario, “normal operation at peak hours” is the…

( )  A. Response measure

( )  B. Environment

( )  C. Artifact

( )  D. Stimulus

Q3
“Service restored within 30 seconds with no committed order lost” is the scenario's…

( )  A. Source

( )  B. Stimulus

( )  C. Response measure

( )  D. Response to the stimulus

Q4
What is the difference between general and concrete scenarios?

( )  A. General ones are reusable templates; concrete ones are system-specific

( )  B. General ones have measures; concrete ones leave the measure out

( )  C. General ones cover security only; concrete ones cover all qualities

( )  D. Concrete ones omit the environment; general ones always include it

Q5
Why does the scenario's environment matter?

( )  A. It names the programming language and framework

( )  B. Acceptable responses differ under normal load and overload

( )  C. It replaces the need for a response measure by describing load conditions

( )  D. It records which analyst wrote the scenario

Q6
A discount rate moves from a compile-time constant to a config file to a runtime rules table. Which design decision category is this?

( )  A. Allocation of responsibilities

( )  B. Data model

( )  C. Coordination model

( )  D. Binding time

Q7
A thread pool capped at 200 with a bounded queue protects a service during a spike. This is a decision about…

( )  A. Technology choice

( )  B. Binding time

( )  C. Mapping among elements

( )  D. Resource management

Q8
Which decision category decides what can scale, fail, or be released independently?

( )  A. The UI color scheme and layout grid

( )  B. Naming conventions for variables and classes

( )  C. The format of the project's data dictionary

( )  D. Mapping elements to runtime and deployment units

Q9
Why report p95 and p99 latency instead of the average?

( )  A. Averages hide the users who suffer during spikes

( )  B. Averages are harder to compute

( )  C. Standards forbid averages

( )  D. Percentiles always report lower, more flattering numbers than averages

Q10
Why is spare capacity (headroom) a design parameter rather than waste?

( )  A. Cloud providers charge less for machines that stay partly idle all month

( )  B. Idle servers make the system more secure

( )  C. Latency climbs sharply as utilization nears capacity

( )  D. Spare capacity is only needed for backups

Q11
An API rate-limits each key and drops low-priority analytics events first when the queue is 80% full. These tactics…

( )  A. Resist attacks

( )  B. Increase resources

( )  C. Detect faults

( )  D. Control resource demand

Q12
Adding a Redis cache turns a 120 ms join into a 3 ms lookup for most reads. What new trade-off does it introduce?

( )  A. Higher latency for cached reads than for direct database queries

( )  B. Lower security by default

( )  C. Staleness, controlled by the cache TTL

( )  D. Loss of all write capability

Q13
Using Availability = MTBF / (MTBF + MTTR), which change improves availability as much as doubling MTBF?

( )  A. Halving MTTR

( )  B. Adding a second log file

( )  C. Halving MTBF

( )  D. Doubling MTTR

Q14
A pod receives a liveness probe every 5 seconds and is replaced after three misses. Which tactics are used?

( )  A. Voting detection and rollback recovery

( )  B. Encryption and audit logging

( )  C. Sampling and request prioritization

( )  D. Heartbeat detection and spare recovery

Q15
Roughly how much yearly downtime does 99.9% availability allow?

( )  A. About 53 minutes

( )  B. About 3.6 days

( )  C. About 5 minutes

( )  D. About 8.8 hours

Q16
A repaired replica replays the write-ahead log, then serves shadow traffic before handling real users. Which tactic family is this?

( )  A. Fault prevention

( )  B. Fault detection

( )  C. Reintroduction

( )  D. Demand control

Q17
When does a fault become a failure?

( )  A. Only when the whole system crashes

( )  B. When a developer notices it

( )  C. When it reaches the user

( )  D. As soon as it is logged

Q18
A stolen API key still fails because mTLS, IP-range checks, and per-key rate limits also apply. This demonstrates…

( )  A. Defense in depth

( )  B. Least privilege

( )  C. Non-repudiation

( )  D. Single sign-on

Q19
In STRIDE, an instructor denying they changed a grade is which threat?

( )  A. Tampering

( )  B. Spoofing

( )  C. Repudiation

( )  D. Elevation of privilege

Q20
Which four groups do security tactics fall into?

( )  A. Plan, build, test, deploy

( )  B. Authenticate, authorize, audit, archive, and alert administrators

( )  C. Detect, resist, react to, and recover from attacks

( )  D. Encrypt, compress, cache, log

Q21
What does least privilege mainly limit?

( )  A. The number of registered users

( )  B. The amount of duplicated code

( )  C. The network bandwidth each service uses

( )  D. The damage one compromised part can do

Q22
Adding a payment provider touches one class implementing PaymentGateway plus one config entry. Which quality does this show?

( )  A. Modifiability through localized change

( )  B. Performance through caching

( )  C. Usability through undo

( )  D. Availability through redundant payment providers

Q23
A billing service takes a Clock dependency so tests can set the date to 29 February. Which testability property does this give?

( )  A. Observability

( )  B. Interoperability

( )  C. Scalability

( )  D. Controllability

Q24
How is modifiability measured?

( )  A. By the cost: modules touched, effort, and time

( )  B. By how many design patterns are used

( )  C. By the number of comments in the code

( )  D. By the average response time of the system under representative load

Q25
Which is a modifiability tactic?

( )  A. Encrypt data at rest

( )  B. Increase thread pool size

( )  C. Defer binding time

( )  D. Add a heartbeat

Q26
A long export shows progress, can be cancelled, and leaves no partial file. Which usability tactic group does this belong to?

( )  A. Supporting system initiative

( )  B. Supporting user initiative

( )  C. Managing resources

( )  D. Resisting attacks

Q27
Two hospitals both use HL7 FHIR, but one stores blood pressure as one string and the other as two values. What is missing?

( )  A. Semantic interoperability

( )  B. Network connectivity

( )  C. Authentication

( )  D. Syntactic interoperability

Q28
Which is an interoperability tactic?

( )  A. Hashing passwords before they are stored

( )  B. Adding CPU cores and memory to the shared integration server

( )  C. Tailoring the interface between mismatched parties

( )  D. Supporting undo for user actions

Q29
Why separate UI from domain logic for usability?

( )  A. So cancel, undo, and feedback don't tangle business rules

( )  B. So the UI can be written in a different language

( )  C. Because domain logic cannot run on the client, so it must live elsewhere

( )  D. To remove the need for automated UI testing

### Short Answer — Explain and Connect

Q30
Write a six-part performance scenario for a search feature.

____

Q31
Explain binding time with an example and its trade-off.

____

Q32
Using the availability formula, explain why reducing repair time matters.

____

Q33
What is defense in depth? Give an example.

____

Q34
Explain controllability and observability in testability.

____

Q35
Why don't shared standards guarantee interoperability?

____

## Questions with answers (35)

Answer numbers count from 0, matching the numbered options.

### 1

- q: Which list gives the six parts of a quality attribute scenario?
- options: 
  0. Actor, use case, precondition, postcondition, trigger, priority
  1. Risk, threat, asset, control, owner, date
  2. Source, stimulus, environment, artifact, response, response measure
  3. Input, process, output, storage, feedback, control
- correct: 2
- why: The six parts turn a quality wish into an analyzable requirement.
- CORRECT ANSWER: Source, stimulus, environment, artifact, response, response measure

### 2

- q: In an availability scenario, “normal operation at peak hours” is the…
- options: Response measure | Environment | Artifact | Stimulus
- correct: 1
- why: The environment is the system state when the stimulus arrives; acceptable responses differ between normal and degraded conditions.
- CORRECT ANSWER: Environment

### 3

- q: “Service restored within 30 seconds with no committed order lost” is the scenario's…
- options: Source | Stimulus | Response measure | Response to the stimulus
- correct: 2
- why: The response is what the system does (promote the standby); the measure is how it is judged.
- CORRECT ANSWER: Response measure

### 4

- q: What is the difference between general and concrete scenarios?
- options: 
  0. General ones are reusable templates; concrete ones are system-specific
  1. General ones have measures; concrete ones leave the measure out
  2. General ones cover security only; concrete ones cover all qualities
  3. Concrete ones omit the environment; general ones always include it
- correct: 0
- why: A general scenario is instantiated with system-specific values to make a concrete one.
- CORRECT ANSWER: General ones are reusable templates; concrete ones are system-specific

### 5

- q: Why does the scenario's environment matter?
- options: 
  0. It names the programming language and framework
  1. Acceptable responses differ under normal load and overload
  2. It replaces the need for a response measure by describing load conditions
  3. It records which analyst wrote the scenario
- correct: 1
- why: The same stimulus can have different acceptable outcomes depending on system state.
- CORRECT ANSWER: Acceptable responses differ under normal load and overload

### 6

- q: A discount rate moves from a compile-time constant to a config file to a runtime rules table. Which design decision category is this?
- options: Allocation of responsibilities | Data model | Coordination model | Binding time
- correct: 3
- why: Later binding buys flexibility (marketing can change it without a deploy) and adds failure modes.
- CORRECT ANSWER: Binding time

### 7

- q: A thread pool capped at 200 with a bounded queue protects a service during a spike. This is a decision about…
- options: Technology choice | Binding time | Mapping among elements | Resource management
- correct: 3
- why: Bounded resources degrade gracefully; an unbounded pool briefly serves more, then dies from memory exhaustion.
- CORRECT ANSWER: Resource management

### 8

- q: Which decision category decides what can scale, fail, or be released independently?
- options: 
  0. The UI color scheme and layout grid
  1. Naming conventions for variables and classes
  2. The format of the project's data dictionary
  3. Mapping elements to runtime and deployment units
- correct: 3
- why: How elements map to processes and nodes sets the units of scaling, failure, and release.
- CORRECT ANSWER: Mapping elements to runtime and deployment units

### 9

- q: Why report p95 and p99 latency instead of the average?
- options: 
  0. Averages hide the users who suffer during spikes
  1. Averages are harder to compute
  2. Standards forbid averages
  3. Percentiles always report lower, more flattering numbers than averages
- correct: 0
- why: Tail latency is what customers experience when the system is busy.
- CORRECT ANSWER: Averages hide the users who suffer during spikes

### 10

- q: Why is spare capacity (headroom) a design parameter rather than waste?
- options: 
  0. Cloud providers charge less for machines that stay partly idle all month
  1. Idle servers make the system more secure
  2. Latency climbs sharply as utilization nears capacity
  3. Spare capacity is only needed for backups
- correct: 2
- why: Near full utilization, small load increases cause large latency jumps.
- CORRECT ANSWER: Latency climbs sharply as utilization nears capacity

### 11

- q: An API rate-limits each key and drops low-priority analytics events first when the queue is 80% full. These tactics…
- options: Resist attacks | Increase resources | Detect faults | Control resource demand
- correct: 3
- why: Demand-side tactics include sampling, admission control, and prioritization, protecting the checkout path.
- CORRECT ANSWER: Control resource demand

### 12

- q: Adding a Redis cache turns a 120 ms join into a 3 ms lookup for most reads. What new trade-off does it introduce?
- options: 
  0. Higher latency for cached reads than for direct database queries
  1. Lower security by default
  2. Staleness, controlled by the cache TTL
  3. Loss of all write capability
- correct: 2
- why: Caching improves performance but introduces data freshness as a new concern.
- CORRECT ANSWER: Staleness, controlled by the cache TTL

### 13

- q: Using Availability = MTBF / (MTBF + MTTR), which change improves availability as much as doubling MTBF?
- options: Halving MTTR | Adding a second log file | Halving MTBF | Doubling MTTR
- correct: 0
- why: Repair time matters as much as failure frequency.
- CORRECT ANSWER: Halving MTTR

### 14

- q: A pod receives a liveness probe every 5 seconds and is replaced after three misses. Which tactics are used?
- options: 
  0. Voting detection and rollback recovery
  1. Encryption and audit logging
  2. Sampling and request prioritization
  3. Heartbeat detection and spare recovery
- correct: 3
- why: Periodic probes detect the fault; a replacement pod recovers service.
- CORRECT ANSWER: Heartbeat detection and spare recovery

### 15

- q: Roughly how much yearly downtime does 99.9% availability allow?
- options: About 53 minutes | About 3.6 days | About 5 minutes | About 8.8 hours
- correct: 3
- why: 99.99% allows about 53 minutes; moving between those tiers often means going from one region to two.
- CORRECT ANSWER: About 8.8 hours

### 16

- q: A repaired replica replays the write-ahead log, then serves shadow traffic before handling real users. Which tactic family is this?
- options: Fault prevention | Fault detection | Reintroduction | Demand control
- correct: 2
- why: Reintroduction includes resynchronization, shadow operation, and rollback.
- CORRECT ANSWER: Reintroduction

### 17

- q: When does a fault become a failure?
- options: 
  0. Only when the whole system crashes
  1. When a developer notices it
  2. When it reaches the user
  3. As soon as it is logged
- correct: 2
- why: Masking a fault fast enough is a valid availability strategy.
- CORRECT ANSWER: When it reaches the user

### 18

- q: A stolen API key still fails because mTLS, IP-range checks, and per-key rate limits also apply. This demonstrates…
- options: Defense in depth | Least privilege | Non-repudiation | Single sign-on
- correct: 0
- why: Independent layered controls avoid any single control being a single point of failure.
- CORRECT ANSWER: Defense in depth

### 19

- q: In STRIDE, an instructor denying they changed a grade is which threat?
- options: Tampering | Spoofing | Repudiation | Elevation of privilege
- correct: 2
- why: Repudiation is countered by an append-only audit log.
- CORRECT ANSWER: Repudiation

### 20

- q: Which four groups do security tactics fall into?
- options: 
  0. Plan, build, test, deploy
  1. Authenticate, authorize, audit, archive, and alert administrators
  2. Detect, resist, react to, and recover from attacks
  3. Encrypt, compress, cache, log
- correct: 2
- why: Tactics are grouped by what they do relative to an attack.
- CORRECT ANSWER: Detect, resist, react to, and recover from attacks

### 21

- q: What does least privilege mainly limit?
- options: 
  0. The number of registered users
  1. The amount of duplicated code
  2. The network bandwidth each service uses
  3. The damage one compromised part can do
- correct: 3
- why: A component with minimal rights can do minimal damage if taken over.
- CORRECT ANSWER: The damage one compromised part can do

### 22

- q: Adding a payment provider touches one class implementing PaymentGateway plus one config entry. Which quality does this show?
- options: 
  0. Modifiability through localized change
  1. Performance through caching
  2. Usability through undo
  3. Availability through redundant payment providers
- correct: 0
- why: Callers depend on the interface, so the change stays in one place.
- CORRECT ANSWER: Modifiability through localized change

### 23

- q: A billing service takes a Clock dependency so tests can set the date to 29 February. Which testability property does this give?
- options: Observability | Interoperability | Scalability | Controllability
- correct: 3
- why: Controllability lets a test put the system into a chosen state; observability lets it see the result.
- CORRECT ANSWER: Controllability

### 24

- q: How is modifiability measured?
- options: 
  0. By the cost: modules touched, effort, and time
  1. By how many design patterns are used
  2. By the number of comments in the code
  3. By the average response time of the system under representative load
- correct: 0
- why: Modifiability is about the cost of change.
- CORRECT ANSWER: By the cost: modules touched, effort, and time

### 25

- q: Which is a modifiability tactic?
- options: Encrypt data at rest | Increase thread pool size | Defer binding time | Add a heartbeat
- correct: 2
- why: Modifiability tactics reduce module size, increase cohesion, reduce coupling, and defer binding.
- CORRECT ANSWER: Defer binding time

### 26

- q: A long export shows progress, can be cancelled, and leaves no partial file. Which usability tactic group does this belong to?
- options: Supporting system initiative | Supporting user initiative | Managing resources | Resisting attacks
- correct: 1
- why: User-initiative tactics include cancel, undo, pause, and aggregate; this also requires running outside the UI thread.
- CORRECT ANSWER: Supporting user initiative

### 27

- q: Two hospitals both use HL7 FHIR, but one stores blood pressure as one string and the other as two values. What is missing?
- options: Semantic interoperability | Network connectivity | Authentication | Syntactic interoperability
- correct: 0
- why: Standards help but do not guarantee compatible meaning, so a translation layer is still needed.
- CORRECT ANSWER: Semantic interoperability

### 28

- q: Which is an interoperability tactic?
- options: 
  0. Hashing passwords before they are stored
  1. Adding CPU cores and memory to the shared integration server
  2. Tailoring the interface between mismatched parties
  3. Supporting undo for user actions
- correct: 2
- why: Interoperability tactics include discovering services and orchestrating or tailoring interfaces.
- CORRECT ANSWER: Tailoring the interface between mismatched parties

### 29

- q: Why separate UI from domain logic for usability?
- options: 
  0. So cancel, undo, and feedback don't tangle business rules
  1. So the UI can be written in a different language
  2. Because domain logic cannot run on the client, so it must live elsewhere
  3. To remove the need for automated UI testing
- correct: 0
- why: Separation lets the UI provide feedback and recovery while domain logic stays independent.
- CORRECT ANSWER: So cancel, undo, and feedback don't tangle business rules

### 30

- q: Write a six-part performance scenario for a search feature.
- keywords: source | stimulus | environment | artifact | response | measure
- answer: Source: 5,000 concurrent users. Stimulus: submit searches. Environment: exam-week peak. Artifact: catalog search. Response: results returned. Measure: p95 under 500 ms, none over 2 s.

### 31

- q: Explain binding time with an example and its trade-off.
- keywords: compile | config | run time | flexib | deploy
- answer: A value can bind at compile time (fast, needs a release), at startup via config, or at run time via a rules table (changed without deploying). Later binding adds flexibility and new failure modes.

### 32

- q: Using the availability formula, explain why reducing repair time matters.
- keywords: mtbf | mttr | repair | halving | formula
- answer: Availability = MTBF / (MTBF + MTTR). Halving MTTR improves availability as much as doubling MTBF, so fast recovery is as valuable as fewer failures.

### 33

- q: What is defense in depth? Give an example.
- keywords: layer | independent | single point | control | mtls
- answer: Several independent controls so no single one is a point of failure; for example a stolen API key still fails mTLS, IP-range, and rate-limit checks.

### 34

- q: Explain controllability and observability in testability.
- keywords: controllab | observab | state | clock | inject
- answer: Controllability is putting the system into a chosen state (an injected Clock sets the date); observability is seeing the resulting behavior and output.

### 35

- q: Why don't shared standards guarantee interoperability?
- keywords: semantic | meaning | syntax | translation | fhir
- answer: Standards align syntax, but systems can still disagree on meaning, such as blood pressure as one string versus two values, so translation is still needed.
