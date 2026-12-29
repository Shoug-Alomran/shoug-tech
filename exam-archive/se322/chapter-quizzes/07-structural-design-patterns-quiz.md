# SE322 · Chapter 7 Quiz — Structural Design Patterns

Course: SE322  
Source: docs/academics/software-engineering/se322/exams/07-structural-design-patterns-quiz/structural-design-patterns-quiz.html

## Paper

SELF-GRADED · COMPREHENSIVE PRACTICE

### Structural Design Patterns

 Apply the chapter’s definitions, distinctions, techniques, and quality implications. Submit for instant grading; every item includes an explanation or model answer.

 31 questions26 MCQ + 5 short answer36 points45 minutes

### Multiple Choice — Concept Application

Q1
The app expects PaymentGateway.charge(Money) but the SDK offers StripeClient.createCharge(long cents, String currency). Which pattern fits?

( )  A. Adapter

( )  B. Bridge

( )  C. Proxy

( )  D. Facade

Q2
Object adapters and class adapters use, respectively…

( )  A. Composition and inheritance

( )  B. Proxies and decorators

( )  C. Inheritance and composition

( )  D. Events and callbacks

Q3
What is the key timing difference between Adapter and Bridge?

( )  A. Both are only applied at run time

( )  B. Neither is used when writing new code

( )  C. Adapter is retrofitted; Bridge is designed in up front

( )  D. Bridge is retrofitted; Adapter is designed in up front

Q4
What does an Adapter change?

( )  A. Only performance

( )  B. Both interface and responsibility

( )  C. The core responsibility, not the interface

( )  D. The interface, not the core responsibility

Q5
What is a two-way adapter?

( )  A. One shared by exactly two client classes

( )  B. One that also caches the adaptee's results

( )  C. One that wraps two separate adaptee objects

( )  D. One implementing both interfaces for either side

Q6
Three shapes and three renderers would need nine subclasses. How many classes does Bridge need?

( )  A. Six

( )  B. Three

( )  C. Nine

( )  D. Twelve

Q7
Before applying Bridge, what must you identify?

( )  A. Two independent axes of change

( )  B. A part–whole hierarchy

( )  C. An expensive object to load lazily

( )  D. A single legacy interface

Q8
JDBC code written against Connection and Statement while vendors supply drivers is an example of…

( )  A. Facade

( )  B. Bridge

( )  C. Decorator

( )  D. Composite

Q9
In Bridge, what is a refined abstraction?

( )  A. An extension of the abstraction side only

( )  B. An adapter wrapping legacy code

( )  C. A proxy that caches implementor calls

( )  D. A concrete implementor of the bridge

Q10
A backup tool calls getSize() on the root folder without checking whether each node is a file or folder. Which pattern enables this?

( )  A. Decorator

( )  B. Composite

( )  C. Bridge

( )  D. Proxy

Q11
In the transparent Composite variant, where do child-management methods such as add() live?

( )  A. Only on the leaf class, never the composite

( )  B. Only on the composite class, never on the leaf, so leaves cannot misuse them

( )  C. On the component, so add() on a leaf fails at run time

( )  D. In a separate visitor that walks the tree

Q12
What is the main power of Composite?

( )  A. It makes tree traversal much faster

( )  B. It prevents cycles in the tree automatically

( )  C. Clients never check leaf versus branch

( )  D. It removes the need for any recursion

Q13
Which concerns need care when using Composite?

( )  A. Broker registration

( )  B. Telescoping constructors

( )  C. Thread-safe lazy initialization of each leaf

( )  D. Ownership, cycles, and traversal policy

Q14
new BufferedReader(new InputStreamReader(new FileInputStream(f))) is an example of…

( )  A. Decorator

( )  B. Composite

( )  C. Abstract Factory

( )  D. Adapter only

Q15
Compress-then-encrypt produces a small file; encrypt-then-compress barely compresses. What does this show about decorators?

( )  A. Their order affects behavior

( )  B. They change the component's interface

( )  C. Only one decorator can be applied

( )  D. They must be applied in alphabetical order

Q16
Why can't a client tell a decorated object from a plain one?

( )  A. It shares the interface and forwards calls

( )  B. It replaces and deletes the original object

( )  C. The client never calls the wrapped object

( )  D. It is a subclass of the client class

Q17
What is a known cost of many small decorators?

( )  A. Loss of the component's original interface

( )  B. Harder debugging and unclear object identity

( )  C. Class explosion from deep subclassing

( )  D. Shared global mutable state

Q18
TripFacade.bookTrip() calls flight, hotel, car, payment, and email subsystems and rolls back on failure. Which pattern is this?

( )  A. Proxy

( )  B. Bridge

( )  C. Adapter

( )  D. Facade

Q19
Does a Facade forbid direct use of the subsystem?

( )  A. No; advanced users can still call it directly

( )  B. Yes; every call must pass through the facade

( )  C. Only when used in a layered architecture

( )  D. Only for read operations, not writes

Q20
What separates Facade from Adapter and Mediator?

( )  A. It controls access to a single object

( )  B. It translates one interface into another

( )  C. It simplifies an interface without adding features

( )  D. It coordinates peer objects that would otherwise talk to each other directly

Q21
What risk does the chapter warn about for Facade?

( )  A. Unbounded recursion between subsystems

( )  B. Growing into an all-knowing god object

( )  C. Shallow copies of subsystem state

( )  D. Class explosion from subclassing

Q22
A document shows placeholders and loads each 8 MP image only when it scrolls into view. Which proxy type is this?

( )  A. Protection proxy

( )  B. Virtual proxy

( )  C. Caching proxy

( )  D. Remote proxy

Q23
AdminServiceProxy checks the caller's role before forwarding. Which proxy type is this?

( )  A. Smart reference

( )  B. Protection proxy

( )  C. Remote proxy

( )  D. Virtual proxy

Q24
Proxy and Decorator share a structure. What distinguishes them?

( )  A. A proxy must always be remote

( )  B. Proxy changes the interface; Decorator does not

( )  C. Decorator is only used for I/O streams

( )  D. Intent: access control versus added behavior

Q25
Why must a remote proxy not hide latency and failure misleadingly?

( )  A. Callers must still handle delays and partial failure

( )  B. Remote calls through a proxy never fail

( )  C. The compiler hides latency automatically

( )  D. Remote proxies are always faster than local calls

Q26
Which is a smart-reference proxy responsibility?

( )  A. Summing the sizes of child nodes

( )  B. Translating a legacy interface into the one clients expect

( )  C. Reference counting or locking around the subject

( )  D. Building an object step by step

### Short Answer — Explain and Connect

Q27
Explain how Bridge avoids class explosion with numbers.

____

Q28
Compare the transparent and safe Composite variants.

____

Q29
Why does decorator order matter? Give an example.

____

Q30
Distinguish Proxy from Decorator.

____

Q31
Distinguish Adapter from Facade.

____

## Questions with answers (31)

Answer numbers count from 0, matching the numbered options.

### 1

- q: The app expects PaymentGateway.charge(Money) but the SDK offers StripeClient.createCharge(long cents, String currency). Which pattern fits?
- options: Adapter | Bridge | Proxy | Facade
- correct: 0
- why: Adapter translates one interface into the one the client expects.
- CORRECT ANSWER: Adapter

### 2

- q: Object adapters and class adapters use, respectively…
- options: 
  0. Composition and inheritance
  1. Proxies and decorators
  2. Inheritance and composition
  3. Events and callbacks
- correct: 0
- why: Class adapters need multiple inheritance or similar language support.
- CORRECT ANSWER: Composition and inheritance

### 3

- q: What is the key timing difference between Adapter and Bridge?
- options: 
  0. Both are only applied at run time
  1. Neither is used when writing new code
  2. Adapter is retrofitted; Bridge is designed in up front
  3. Bridge is retrofitted; Adapter is designed in up front
- correct: 2
- why: Adapter reconciles existing unrelated code; Bridge plans for two independent dimensions.
- CORRECT ANSWER: Adapter is retrofitted; Bridge is designed in up front

### 4

- q: What does an Adapter change?
- options: 
  0. Only performance
  1. Both interface and responsibility
  2. The core responsibility, not the interface
  3. The interface, not the core responsibility
- correct: 3
- why: The adaptee still does the work; the adapter only translates.
- CORRECT ANSWER: The interface, not the core responsibility

### 5

- q: What is a two-way adapter?
- options: 
  0. One shared by exactly two client classes
  1. One that also caches the adaptee's results
  2. One that wraps two separate adaptee objects
  3. One implementing both interfaces for either side
- correct: 3
- why: It lets both old and new code treat the object as their own type.
- CORRECT ANSWER: One implementing both interfaces for either side

### 6

- q: Three shapes and three renderers would need nine subclasses. How many classes does Bridge need?
- options: Six | Three | Nine | Twelve
- correct: 0
- why: Bridge turns m × n into m + n; adding a fourth renderer adds one class.
- CORRECT ANSWER: Six

### 7

- q: Before applying Bridge, what must you identify?
- options: 
  0. Two independent axes of change
  1. A part–whole hierarchy
  2. An expensive object to load lazily
  3. A single legacy interface
- correct: 0
- why: Bridge separates an abstraction dimension from an implementation dimension.
- CORRECT ANSWER: Two independent axes of change

### 8

- q: JDBC code written against Connection and Statement while vendors supply drivers is an example of…
- options: Facade | Bridge | Decorator | Composite
- correct: 1
- why: The abstraction side (JDBC API) and implementation side (drivers) vary independently.
- CORRECT ANSWER: Bridge

### 9

- q: In Bridge, what is a refined abstraction?
- options: 
  0. An extension of the abstraction side only
  1. An adapter wrapping legacy code
  2. A proxy that caches implementor calls
  3. A concrete implementor of the bridge
- correct: 0
- why: Each side can grow on its own.
- CORRECT ANSWER: An extension of the abstraction side only

### 10

- q: A backup tool calls getSize() on the root folder without checking whether each node is a file or folder. Which pattern enables this?
- options: Decorator | Composite | Bridge | Proxy
- correct: 1
- why: Leaves and composites share one interface; folders sum their children recursively.
- CORRECT ANSWER: Composite

### 11

- q: In the transparent Composite variant, where do child-management methods such as add() live?
- options: 
  0. Only on the leaf class, never the composite
  1. Only on the composite class, never on the leaf, so leaves cannot misuse them
  2. On the component, so add() on a leaf fails at run time
  3. In a separate visitor that walks the tree
- correct: 2
- why: The safe variant puts them only on the composite, trading uniformity for type safety.
- CORRECT ANSWER: On the component, so add() on a leaf fails at run time

### 12

- q: What is the main power of Composite?
- options: 
  0. It makes tree traversal much faster
  1. It prevents cycles in the tree automatically
  2. Clients never check leaf versus branch
  3. It removes the need for any recursion
- correct: 2
- why: Uniform treatment of parts and wholes simplifies client code.
- CORRECT ANSWER: Clients never check leaf versus branch

### 13

- q: Which concerns need care when using Composite?
- options: 
  0. Broker registration
  1. Telescoping constructors
  2. Thread-safe lazy initialization of each leaf
  3. Ownership, cycles, and traversal policy
- correct: 3
- why: Trees can accidentally become graphs or share children.
- CORRECT ANSWER: Ownership, cycles, and traversal policy

### 14

- q: new BufferedReader(new InputStreamReader(new FileInputStream(f))) is an example of…
- options: Decorator | Composite | Abstract Factory | Adapter only
- correct: 0
- why: Buffering and decoding are added by wrapping, not by a BufferedDecodingFileReader subclass.
- CORRECT ANSWER: Decorator

### 15

- q: Compress-then-encrypt produces a small file; encrypt-then-compress barely compresses. What does this show about decorators?
- options: 
  0. Their order affects behavior
  1. They change the component's interface
  2. Only one decorator can be applied
  3. They must be applied in alphabetical order
- correct: 0
- why: Same wrappers, different order, different results.
- CORRECT ANSWER: Their order affects behavior

### 16

- q: Why can't a client tell a decorated object from a plain one?
- options: 
  0. It shares the interface and forwards calls
  1. It replaces and deletes the original object
  2. The client never calls the wrapped object
  3. It is a subclass of the client class
- correct: 0
- why: Transparency is what lets decorators stack.
- CORRECT ANSWER: It shares the interface and forwards calls

### 17

- q: What is a known cost of many small decorators?
- options: 
  0. Loss of the component's original interface
  1. Harder debugging and unclear object identity
  2. Class explosion from deep subclassing
  3. Shared global mutable state
- correct: 1
- why: Deep wrapper stacks can be hard to trace.
- CORRECT ANSWER: Harder debugging and unclear object identity

### 18

- q: TripFacade.bookTrip() calls flight, hotel, car, payment, and email subsystems and rolls back on failure. Which pattern is this?
- options: Proxy | Bridge | Adapter | Facade
- correct: 3
- why: Facade gives a simpler entry point to a complex subsystem.
- CORRECT ANSWER: Facade

### 19

- q: Does a Facade forbid direct use of the subsystem?
- options: 
  0. No; advanced users can still call it directly
  1. Yes; every call must pass through the facade
  2. Only when used in a layered architecture
  3. Only for read operations, not writes
- correct: 0
- why: The facade covers the common cases without locking out the rest.
- CORRECT ANSWER: No; advanced users can still call it directly

### 20

- q: What separates Facade from Adapter and Mediator?
- options: 
  0. It controls access to a single object
  1. It translates one interface into another
  2. It simplifies an interface without adding features
  3. It coordinates peer objects that would otherwise talk to each other directly
- correct: 2
- why: Adapter translates; Mediator coordinates colleagues; Facade simplifies.
- CORRECT ANSWER: It simplifies an interface without adding features

### 21

- q: What risk does the chapter warn about for Facade?
- options: 
  0. Unbounded recursion between subsystems
  1. Growing into an all-knowing god object
  2. Shallow copies of subsystem state
  3. Class explosion from subclassing
- correct: 1
- why: A facade should stay a thin entry point.
- CORRECT ANSWER: Growing into an all-knowing god object

### 22

- q: A document shows placeholders and loads each 8 MP image only when it scrolls into view. Which proxy type is this?
- options: Protection proxy | Virtual proxy | Caching proxy | Remote proxy
- correct: 1
- why: Virtual proxies defer expensive creation until needed.
- CORRECT ANSWER: Virtual proxy

### 23

- q: AdminServiceProxy checks the caller's role before forwarding. Which proxy type is this?
- options: Smart reference | Protection proxy | Remote proxy | Virtual proxy
- correct: 1
- why: Authorization lives in one wrapper instead of at the top of every method.
- CORRECT ANSWER: Protection proxy

### 24

- q: Proxy and Decorator share a structure. What distinguishes them?
- options: 
  0. A proxy must always be remote
  1. Proxy changes the interface; Decorator does not
  2. Decorator is only used for I/O streams
  3. Intent: access control versus added behavior
- correct: 3
- why: Both wrap an object with the same interface; their purpose differs.
- CORRECT ANSWER: Intent: access control versus added behavior

### 25

- q: Why must a remote proxy not hide latency and failure misleadingly?
- options: 
  0. Callers must still handle delays and partial failure
  1. Remote calls through a proxy never fail
  2. The compiler hides latency automatically
  3. Remote proxies are always faster than local calls
- correct: 0
- why: Preserving the interface should not pretend a remote call is local.
- CORRECT ANSWER: Callers must still handle delays and partial failure

### 26

- q: Which is a smart-reference proxy responsibility?
- options: 
  0. Summing the sizes of child nodes
  1. Translating a legacy interface into the one clients expect
  2. Reference counting or locking around the subject
  3. Building an object step by step
- correct: 2
- why: Smart references add bookkeeping around access.
- CORRECT ANSWER: Reference counting or locking around the subject

### 27

- q: Explain how Bridge avoids class explosion with numbers.
- keywords: m | n | abstraction | implementation | six
- answer: Without Bridge, m abstractions × n implementations need m×n classes (3 shapes × 3 renderers = 9). With Bridge it is m + n (6), and a new renderer adds one class.

### 28

- q: Compare the transparent and safe Composite variants.
- keywords: transparent | safe | add | leaf | type
- answer: Transparent puts child methods on the component, so leaves must reject add() at run time. Safe puts them only on the composite, gaining type safety but requiring client type checks.

### 29

- q: Why does decorator order matter? Give an example.
- keywords: order | compress | encrypt | wrap | different
- answer: Each wrapper transforms what the next sees. Compress-then-encrypt gives a small ciphertext; encrypt-then-compress gives near-random bytes that barely compress.

### 30

- q: Distinguish Proxy from Decorator.
- keywords: intent | access | responsibil | same interface | control
- answer: Both wrap an object with the same interface. Proxy controls access (lazy loading, protection, remote); Decorator adds responsibilities.

### 31

- q: Distinguish Adapter from Facade.
- keywords: translate | simplif | interface | subsystem | existing
- answer: Adapter translates one interface into another that a client expects. Facade provides a simpler interface to a complex subsystem without changing what it can do.
