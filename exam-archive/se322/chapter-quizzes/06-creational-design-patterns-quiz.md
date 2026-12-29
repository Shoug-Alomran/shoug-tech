# SE322 · Chapter 6 Quiz — Creational Design Patterns

Course: SE322  
Source: docs/academics/software-engineering/se322/exams/06-creational-design-patterns-quiz/creational-design-patterns-quiz.html

## Paper

SELF-GRADED · COMPREHENSIVE PRACTICE

### Creational Design Patterns

 Apply the chapter’s definitions, distinctions, techniques, and quality implications. Submit for instant grading; every item includes an explanation or model answer.

 33 questions28 MCQ + 5 short answer38 points50 minutes

### Multiple Choice — Concept Application

Q1
What do creational patterns separate clients from?

( )  A. Their test suite

( )  B. The database schema that stores their objects

( )  C. Concrete construction decisions

( )  D. Their user interface

Q2
Which is the only class-scoped creational pattern?

( )  A. Builder

( )  B. Abstract Factory

( )  C. Factory Method

( )  D. Prototype

Q3
Class-scoped and object-scoped patterns rely mainly on, respectively…

( )  A. Composition and inheritance

( )  B. Interfaces and enums

( )  C. Inheritance and composition

( )  D. Threads and locks

Q4
Which part of a pattern entry most directly decides whether you should use it?

( )  A. Consequences

( )  B. Intent

( )  C. Participants

( )  D. Sample code

Q5
Which three purposes classify design patterns?

( )  A. Local, remote, and cached

( )  B. Abstract, concrete, and virtual

( )  C. Class, object, and module-level design patterns

( )  D. Creational, structural, and behavioral

Q6
In Factory Method, what does the creator class keep, and what does it delegate?

( )  A. Keeps nothing itself; delegates all of the work to a global singleton

( )  B. Keeps the product-using logic; subclasses pick the product

( )  C. Keeps the product's fields; delegates its methods

( )  D. Keeps the concrete classes; delegates the interface

Q7
DrawingApplication.createDocument() returns a DrawingDocument and TextApplication returns a TextDocument. Which pattern is this?

( )  A. Abstract Factory

( )  B. Prototype

( )  C. Factory Method

( )  D. Builder

Q8
Why is Factory Method behind most framework hook points?

( )  A. Frameworks are not allowed to call constructors on application classes

( )  B. It guarantees the framework has one instance

( )  C. The framework calls it; your subclass picks the product

( )  D. It lets the framework copy existing objects

Q9
What is a cost of Factory Method?

( )  A. Deep-copy hazards

( )  B. Extra classes and indirection

( )  C. Telescoping constructors

( )  D. Global state

Q10
What problem is Abstract Factory designed to prevent?

( )  A. Constructors with too many parameters

( )  B. Mixing products from different families

( )  C. Copying objects shallowly by mistake

( )  D. Creating more than one instance of a class

Q11
With Abstract Factory, which change is expensive?

( )  A. Adding a new product kind, such as Slider

( )  B. Switching between factories at run time

( )  C. Adding a new platform family, such as Linux

( )  D. Adding a new client that uses the factory

Q12
How is an Abstract Factory often implemented?

( )  A. A registry of prototype instances cloned on demand

( )  B. A chain of decorators around a product

( )  C. A pipeline of filters that build parts

( )  D. One object whose methods are Factory Methods

Q13
What does client code depend on in Abstract Factory?

( )  A. The concrete product classes it needs

( )  B. The SDK of the platform it runs on

( )  C. Abstract factory and product interfaces

( )  D. A global configuration singleton

Q14
A constructor with nine nullable parameters is replaced by .size(30).crust(THIN).topping("cheese").build(). Which pattern is this?

( )  A. Facade

( )  B. Builder

( )  C. Prototype

( )  D. Abstract Factory

Q15
Where does validation belong in a Builder?

( )  A. Nowhere; builders never validate

( )  B. In build(), once the object is complete

( )  C. In each setter, as each value arrives from the client

( )  D. In the client, after construction

Q16
One HouseDirector sequence drives a HouseBuilder and a HouseBlueprintBuilder to produce a house and a printable plan. What does this show?

( )  A. Builders must be implemented as singletons

( )  B. Blueprints act as prototypes that get cloned

( )  C. One process can build different representations

( )  D. Directors create consistent product families

Q17
What is Builder's main cost?

( )  A. Inability to validate

( )  B. Shared mutable references

( )  C. Extra ceremony and classes

( )  D. Global state

Q18
When is Prototype a good choice?

( )  A. When related products must come in consistent families

( )  B. When setup is costly or the type is known only at run time

( )  C. When exactly one instance must exist in the whole system

( )  D. When the object has many optional construction parameters

Q19
A shallow clone of an Order shares its List<OrderLine>. What happens when the copy's lines are edited?

( )  A. The list is deep-copied automatically

( )  B. The copy throws an exception

( )  C. The original's lines change too

( )  D. Nothing, since clones are independent

Q20
A diagram editor's toolbar clones a styled rectangle on each drop. What supports this lookup by key?

( )  A. An abstract product

( )  B. A prototype registry

( )  C. A director

( )  D. A two-way adapter

Q21
Why is a naive lazy getInstance() unsafe?

( )  A. It always returns null on the first call

( )  B. It deep-copies the instance on each call

( )  C. Two threads can each see null and create one

( )  D. It cannot be called from static methods

Q22
Which is a reliable way to make a Java Singleton thread-safe?

( )  A. Make the constructor public

( )  B. Use an enum or an eager static final field

( )  C. Call getInstance() twice

( )  D. Clone the instance separately for each calling thread

Q23
Tests sharing a singleton cache pass alone but fail together. Why?

( )  A. State leaks between tests through the global instance

( )  B. Singletons cannot be tested at all

( )  C. The test framework creates a new singleton for every test class it loads

( )  D. Caches are forbidden in tests

Q24
Why does the chapter say singletons hide dependencies?

( )  A. Singletons are loaded by a separate class loader

( )  B. Singletons are always declared as private classes

( )  C. Singletons are always lazily initialized

( )  D. Callers use it without declaring it as a dependency

Q25
When should Singleton be used?

( )  A. Whenever an object is used in many places

( )  B. For every service class in the application

( )  C. Only when one instance is a real invariant

( )  D. To avoid passing parameters between classes

Q26
Families of widgets that must stay consistent across a platform suggest which pattern?

( )  A. Builder

( )  B. Factory Method

( )  C. Prototype

( )  D. Abstract Factory

Q27
What is the recommended starting point before adding a creational pattern?

( )  A. An Abstract Factory from the first version

( )  B. A Builder for every object, however simple

( )  C. A Singleton for every class that is created, to keep instances under control

( )  D. A plain constructor until construction starts varying

Q28
Factories, Builder, and Prototype each primarily vary…

( )  A. Compile time, link time, and run time binding

( )  B. The view, controller, and model of creation

( )  C. What type, how it is assembled, and copying state

( )  D. Speed, memory use, and security of creation

### Short Answer — Explain and Connect

Q29
Compare Factory Method and Abstract Factory by scope and what they vary.

____

Q30
What is the rigidity cost of Abstract Factory?

____

Q31
Why does Builder put validation in build()?

____

Q32
Explain the shallow vs deep copy hazard in Prototype.

____

Q33
Give two drawbacks of Singleton and one alternative.

____

## Questions with answers (33)

Answer numbers count from 0, matching the numbered options.

### 1

- q: What do creational patterns separate clients from?
- options: 
  0. Their test suite
  1. The database schema that stores their objects
  2. Concrete construction decisions
  3. Their user interface
- correct: 2
- why: Clients ask for objects without hard-coding which concrete class is built.
- CORRECT ANSWER: Concrete construction decisions

### 2

- q: Which is the only class-scoped creational pattern?
- options: Builder | Abstract Factory | Factory Method | Prototype
- correct: 2
- why: Factory Method varies the product through subclassing; the other four creational patterns are object-scoped.
- CORRECT ANSWER: Factory Method

### 3

- q: Class-scoped and object-scoped patterns rely mainly on, respectively…
- options: 
  0. Composition and inheritance
  1. Interfaces and enums
  2. Inheritance and composition
  3. Threads and locks
- correct: 2
- why: Class patterns fix relationships at compile time through inheritance; object patterns vary them at run time through composition.
- CORRECT ANSWER: Inheritance and composition

### 4

- q: Which part of a pattern entry most directly decides whether you should use it?
- options: Consequences | Intent | Participants | Sample code
- correct: 0
- why: Consequences state the trade-offs, such as a Singleton's global state and testing cost.
- CORRECT ANSWER: Consequences

### 5

- q: Which three purposes classify design patterns?
- options: 
  0. Local, remote, and cached
  1. Abstract, concrete, and virtual
  2. Class, object, and module-level design patterns
  3. Creational, structural, and behavioral
- correct: 3
- why: Scope (class or object) is the second, separate classification axis.
- CORRECT ANSWER: Creational, structural, and behavioral

### 6

- q: In Factory Method, what does the creator class keep, and what does it delegate?
- options: 
  0. Keeps nothing itself; delegates all of the work to a global singleton
  1. Keeps the product-using logic; subclasses pick the product
  2. Keeps the product's fields; delegates its methods
  3. Keeps the concrete classes; delegates the interface
- correct: 1
- why: Application.openDocument() is written once; createDocument() is overridden.
- CORRECT ANSWER: Keeps the product-using logic; subclasses pick the product

### 7

- q: DrawingApplication.createDocument() returns a DrawingDocument and TextApplication returns a TextDocument. Which pattern is this?
- options: Abstract Factory | Prototype | Factory Method | Builder
- correct: 2
- why: Subclasses decide which product the shared framework logic receives.
- CORRECT ANSWER: Factory Method

### 8

- q: Why is Factory Method behind most framework hook points?
- options: 
  0. Frameworks are not allowed to call constructors on application classes
  1. It guarantees the framework has one instance
  2. The framework calls it; your subclass picks the product
  3. It lets the framework copy existing objects
- correct: 2
- why: Inversion of control: the framework owns the flow, the subclass supplies the product.
- CORRECT ANSWER: The framework calls it; your subclass picks the product

### 9

- q: What is a cost of Factory Method?
- options: Deep-copy hazards | Extra classes and indirection | Telescoping constructors | Global state
- correct: 1
- why: Each product variation may need a new creator subclass.
- CORRECT ANSWER: Extra classes and indirection

### 10

- q: What problem is Abstract Factory designed to prevent?
- options: 
  0. Constructors with too many parameters
  1. Mixing products from different families
  2. Copying objects shallowly by mistake
  3. Creating more than one instance of a class
- correct: 1
- why: It enforces compatibility within a product family.
- CORRECT ANSWER: Mixing products from different families

### 11

- q: With Abstract Factory, which change is expensive?
- options: 
  0. Adding a new product kind, such as Slider
  1. Switching between factories at run time
  2. Adding a new platform family, such as Linux
  3. Adding a new client that uses the factory
- correct: 0
- why: A new family is one new class; a new product type edits the interface and all implementations.
- CORRECT ANSWER: Adding a new product kind, such as Slider

### 12

- q: How is an Abstract Factory often implemented?
- options: 
  0. A registry of prototype instances cloned on demand
  1. A chain of decorators around a product
  2. A pipeline of filters that build parts
  3. One object whose methods are Factory Methods
- correct: 3
- why: Abstract Factory is also frequently a Singleton.
- CORRECT ANSWER: One object whose methods are Factory Methods

### 13

- q: What does client code depend on in Abstract Factory?
- options: 
  0. The concrete product classes it needs
  1. The SDK of the platform it runs on
  2. Abstract factory and product interfaces
  3. A global configuration singleton
- correct: 2
- why: The client never names a concrete class, so families can be swapped.
- CORRECT ANSWER: Abstract factory and product interfaces

### 14

- q: A constructor with nine nullable parameters is replaced by .size(30).crust(THIN).topping("cheese").build(). Which pattern is this?
- options: Facade | Builder | Prototype | Abstract Factory
- correct: 1
- why: Builder avoids telescoping constructors for objects with many optional parts.
- CORRECT ANSWER: Builder

### 15

- q: Where does validation belong in a Builder?
- options: 
  0. Nowhere; builders never validate
  1. In build(), once the object is complete
  2. In each setter, as each value arrives from the client
  3. In the client, after construction
- correct: 1
- why: build() can reject a pizza with no size.
- CORRECT ANSWER: In build(), once the object is complete

### 16

- q: One HouseDirector sequence drives a HouseBuilder and a HouseBlueprintBuilder to produce a house and a printable plan. What does this show?
- options: 
  0. Builders must be implemented as singletons
  1. Blueprints act as prototypes that get cloned
  2. One process can build different representations
  3. Directors create consistent product families
- correct: 2
- why: The director fixes the steps; each concrete builder decides what each step produces.
- CORRECT ANSWER: One process can build different representations

### 17

- q: What is Builder's main cost?
- options: Inability to validate | Shared mutable references | Extra ceremony and classes | Global state
- correct: 2
- why: It trades constructor simplicity for readability and control.
- CORRECT ANSWER: Extra ceremony and classes

### 18

- q: When is Prototype a good choice?
- options: 
  0. When related products must come in consistent families
  1. When setup is costly or the type is known only at run time
  2. When exactly one instance must exist in the whole system
  3. When the object has many optional construction parameters
- correct: 1
- why: Cloning a configured instance skips costly setup.
- CORRECT ANSWER: When setup is costly or the type is known only at run time

### 19

- q: A shallow clone of an Order shares its List<OrderLine>. What happens when the copy's lines are edited?
- options: 
  0. The list is deep-copied automatically
  1. The copy throws an exception
  2. The original's lines change too
  3. Nothing, since clones are independent
- correct: 2
- why: Deep versus shallow copying must be decided deliberately.
- CORRECT ANSWER: The original's lines change too

### 20

- q: A diagram editor's toolbar clones a styled rectangle on each drop. What supports this lookup by key?
- options: An abstract product | A prototype registry | A director | A two-way adapter
- correct: 1
- why: Clients ask the registry for a copy without knowing any concrete class.
- CORRECT ANSWER: A prototype registry

### 21

- q: Why is a naive lazy getInstance() unsafe?
- options: 
  0. It always returns null on the first call
  1. It deep-copies the instance on each call
  2. Two threads can each see null and create one
  3. It cannot be called from static methods
- correct: 2
- why: An eager static final field, double-checked locking, or an enum fixes it.
- CORRECT ANSWER: Two threads can each see null and create one

### 22

- q: Which is a reliable way to make a Java Singleton thread-safe?
- options: 
  0. Make the constructor public
  1. Use an enum or an eager static final field
  2. Call getInstance() twice
  3. Clone the instance separately for each calling thread
- correct: 1
- why: The JVM guarantees uniqueness during class initialization.
- CORRECT ANSWER: Use an enum or an eager static final field

### 23

- q: Tests sharing a singleton cache pass alone but fail together. Why?
- options: 
  0. State leaks between tests through the global instance
  1. Singletons cannot be tested at all
  2. The test framework creates a new singleton for every test class it loads
  3. Caches are forbidden in tests
- correct: 0
- why: Injecting a single instance through a container gives single lifetime without global state.
- CORRECT ANSWER: State leaks between tests through the global instance

### 24

- q: Why does the chapter say singletons hide dependencies?
- options: 
  0. Singletons are loaded by a separate class loader
  1. Singletons are always declared as private classes
  2. Singletons are always lazily initialized
  3. Callers use it without declaring it as a dependency
- correct: 3
- why: Hidden dependencies make code harder to test and reason about.
- CORRECT ANSWER: Callers use it without declaring it as a dependency

### 25

- q: When should Singleton be used?
- options: 
  0. Whenever an object is used in many places
  1. For every service class in the application
  2. Only when one instance is a real invariant
  3. To avoid passing parameters between classes
- correct: 2
- why: Dependency injection often gives single-instance lifetime more cleanly.
- CORRECT ANSWER: Only when one instance is a real invariant

### 26

- q: Families of widgets that must stay consistent across a platform suggest which pattern?
- options: Builder | Factory Method | Prototype | Abstract Factory
- correct: 3
- why: Many kinds of one product → Factory Method; one product with many parts → Builder; costly setup → Prototype.
- CORRECT ANSWER: Abstract Factory

### 27

- q: What is the recommended starting point before adding a creational pattern?
- options: 
  0. An Abstract Factory from the first version
  1. A Builder for every object, however simple
  2. A Singleton for every class that is created, to keep instances under control
  3. A plain constructor until construction starts varying
- correct: 3
- why: Prefer the simplest mechanism that keeps the needed flexibility.
- CORRECT ANSWER: A plain constructor until construction starts varying

### 28

- q: Factories, Builder, and Prototype each primarily vary…
- options: 
  0. Compile time, link time, and run time binding
  1. The view, controller, and model of creation
  2. What type, how it is assembled, and copying state
  3. Speed, memory use, and security of creation
- correct: 2
- why: Choose by what varies: what, how, or when objects are created.
- CORRECT ANSWER: What type, how it is assembled, and copying state

### 29

- q: Compare Factory Method and Abstract Factory by scope and what they vary.
- keywords: subclass | inheritance | family | composition | object
- answer: Factory Method is class-scoped and varies the product through subclassing. Abstract Factory is object-scoped and swaps a factory object to produce a consistent family of products.

### 30

- q: What is the rigidity cost of Abstract Factory?
- keywords: new product | every factory | interface | family | slider
- answer: Adding a new family is one class, but adding a new product kind (such as Slider) changes the abstract factory interface and every implementation.

### 31

- q: Why does Builder put validation in build()?
- keywords: build | complete | valid | optional | reject
- answer: Only at build() is the object known to be complete, so it can reject invalid combinations such as a pizza with no size.

### 32

- q: Explain the shallow vs deep copy hazard in Prototype.
- keywords: shallow | deep | reference | shared | clone
- answer: A shallow clone shares references, so editing the copy's list edits the original. A deep clone copies the referenced objects too.

### 33

- q: Give two drawbacks of Singleton and one alternative.
- keywords: global | test | hidden | thread | injection
- answer: It creates global state that leaks between tests and hides dependencies (and naive lazy init is not thread-safe). Dependency injection can provide a single instance without the global.
