# SE322 · Chapter 5 Quiz — Principles of Detailed Design

Course: SE322  
Source: docs/academics/software-engineering/se322/exams/05-principles-of-detailed-design-quiz/principles-of-detailed-design-quiz.html

## Paper

SELF-GRADED · COMPREHENSIVE PRACTICE

### Principles of Detailed Design

 Apply the chapter’s definitions, distinctions, techniques, and quality implications. Submit for instant grading; every item includes an explanation or model answer.

 48 questions42 MCQ + 6 short answer54 points60 minutes

### Multiple Choice — Concept Application

Q1
Where does detailed design sit in the lifecycle?

( )  A. In place of testing

( )  B. Between architecture and construction

( )  C. Before requirements elicitation, as the first lifecycle phase

( )  D. After deployment only

Q2
A component quietly opens its own database connection, bypassing the data-access layer. Why is this a detailed-design failure?

( )  A. It ignores architectural decisions from below

( )  B. Database connections belong in the view layer

( )  C. Nothing, since faster code is always acceptable

( )  D. It violates the Liskov substitution principle

Q3
“enrollment.status — enumeration {PENDING, CONFIRMED, WAITLISTED, DROPPED}; never null.” Which artifact is this?

( )  A. A data dictionary entry

( )  B. A sequence diagram

( )  C. An ADR

( )  D. An interface control document

Q4
A team generates class and sequence diagrams from an undocumented legacy module before changing it. This is…

( )  A. Reverse engineering

( )  B. Refactoring

( )  C. Forward engineering

( )  D. Prototyping

Q5
How specific should detailed-design output be?

( )  A. Enough that developers don't re-decide structure

( )  B. As vague as possible to leave room for coders

( )  C. Exactly the final source code, line by line

( )  D. Just a list of the class names involved

Q6
Generalization and realization model, respectively…

( )  A. Ownership, and a usage dependency

( )  B. Implementing an interface, and is-a

( )  C. Is-a, and implementing an interface

( )  D. Composition, and aggregation

Q7
An Invoice owns InvoiceLines that are deleted with it; a Department references Professors who remain after it is deleted. These are…

( )  A. Aggregation and composition

( )  B. Composition and aggregation

( )  C. Association and dependency

( )  D. Realization and generalization

Q8
A report sums shapes.map(Shape::area) with no type checks. Which mechanism makes this work?

( )  A. Aggregation

( )  B. Encapsulation

( )  C. Reverse engineering

( )  D. Polymorphism

Q9
Which can be instantiated directly?

( )  A. A concrete class

( )  B. An abstract class

( )  C. An interface

( )  D. An abstract method

Q10
What is Parnas's criterion for modularization?

( )  A. Split code into modules by execution order

( )  B. Hide each likely-to-change decision in a module

( )  C. Keep every module under 100 lines

( )  D. Give each developer their own module

Q11
cart.getItems() returns the internal List, so callers can clear it and bypass total recalculation. What is the fix?

( )  A. Add a comment asking callers not to modify the returned list directly

( )  B. Remove the totals field

( )  C. Return an unmodifiable copy so the invariant is preserved

( )  D. Make the list public

Q12
Session storage in Redis is hidden behind a SessionStore interface. What does this buy?

( )  A. A storage change touches one class, not forty

( )  B. Redis queries become noticeably faster

( )  C. Session code no longer needs any tests

( )  D. Session data becomes encrypted automatically at rest and in transit

Q13
Encapsulation protects more than private fields. What else does it include?

( )  A. Deployment topology

( )  B. Team ownership

( )  C. Behavioral invariants

( )  D. Network latency

Q14
A Utils class holds date formatting, password hashing, and CSV parsing. Its cohesion is…

( )  A. Sequential

( )  B. Functional

( )  C. Coincidental

( )  D. Communicational

Q15
Which is the strongest (best) form of cohesion?

( )  A. Procedural

( )  B. Temporal

( )  C. Logical

( )  D. Functional

Q16
generateReport(type, isPdf, includeCharts) lets the caller steer internal branching. This is…

( )  A. Content coupling

( )  B. Functional cohesion

( )  C. Control coupling

( )  D. Data coupling

Q17
Which coupling type is weakest and preferred?

( )  A. Content coupling

( )  B. Data coupling

( )  C. Common coupling

( )  D. Control coupling

Q18
What does the Single Responsibility Principle really mean?

( )  A. A class should expose only one method

( )  B. Every method should be a single line

( )  C. A module answers to one actor or change source

( )  D. Each file should contain exactly one class

Q19
Employee has calculatePay() for finance, reportHours() for operations, and save() for the DBA. What does SRP suggest?

( )  A. Make all three methods static

( )  B. Split it so each actor's changes have one home

( )  C. Merge the three into a single method

( )  D. Add methods so other actors are served too

Q20
A growing switch over shipping carriers is replaced with a ShippingCarrier interface and one class per carrier. Which principle is applied?

( )  A. Law of Demeter

( )  B. Liskov substitution

( )  C. Interface segregation

( )  D. Open–closed

Q21
When does OCP become accidental complexity?

( )  A. When there are more than three subclasses

( )  B. Whenever composition is used

( )  C. When extension points have no real variation

( )  D. Whenever an interface is introduced

Q22
Square extends Rectangle and forces height to equal width. Code setting width 5 and height 4 gets area 16. Which principle is violated?

( )  A. Single responsibility

( )  B. Dependency inversion

( )  C. Liskov substitution

( )  D. Interface segregation

Q23
According to LSP, a subtype may NOT…

( )  A. Override a method with its own implementation

( )  B. Declare more fields than its parent class

( )  C. Add new public methods beyond the parent's

( )  D. Strengthen preconditions or weaken postconditions

Q24
A basic printer must stub scan, fax, and staple from a Printer interface. Which principle fixes this?

( )  A. Single responsibility

( )  B. Liskov substitution

( )  C. Open–closed

( )  D. Interface segregation

Q25
Under dependency inversion, who should own the abstraction?

( )  A. The database

( )  B. The low-level infrastructure module

( )  C. The high-level policy module

( )  D. A third-party library

Q26
Which statement about dependency injection and dependency inversion is correct?

( )  A. They are two names for the same idea

( )  B. Injection is a mechanism; inversion is a goal

( )  C. Inversion can only be done with a DI container

( )  D. Injecting a dependency always inverts it

Q27
A constructor takes a PaymentGateway, so a test passes a fake that returns DECLINED. What benefit does this show?

( )  A. Stronger encryption

( )  B. Fast, isolated tests with no network

( )  C. Better runtime performance in production

( )  D. Fewer classes in production

Q28
Why is composition often preferred over inheritance?

( )  A. Inheritance is deprecated in modern Java versions

( )  B. It removes the need to define any interfaces

( )  C. It always executes faster than inherited code because calls are resolved statically

( )  D. It can change at run time and avoids fragile base classes

Q29
A developer refactors a method and changes its output at the same time. Why is this risky?

( )  A. Compilers and CI tools reject commits that mix both kinds of change together

( )  B. Refactoring must preserve behavior; mixing both invites outages

( )  C. Tests cannot run while code is being refactored

( )  D. Refactoring is expected to change behavior anyway

Q30
Which refactoring matches the “long parameter list” smell?

( )  A. Inline variable

( )  B. Replace conditional with polymorphism

( )  C. Introduce parameter object

( )  D. Move method

### Problem Solving & Code — Multiple Choice

 Trace the code or diagnose the design before choosing. These are practice questions based on Chapter 5 topics, not predictions of the exact quiz questions.

Q31
Trace the call. What value is printed?
```
interface Shape { int area(); }
class Square implements Shape {
  public int area() { return 5 * 5; }
}
Shape s = new Square();
System.out.println(s.area());
```

( )  A. 5

( )  B. 10

( )  C. 25

( )  D. The interface method is called and has no result

Q32
A client relies on width and height being independent. What is wrong with this result, and what is the soundest design fix?
```
Rectangle r = new Square();
r.setWidth(5);
r.setHeight(4);
System.out.println(r.area()); // prints 16
```

( )  A. No issue: 16 is the expected rectangle area

( )  B. Square breaks the Rectangle contract; use a common Shape abstraction instead of making Square a Rectangle

( )  C. The code violates SRP because it has two setters

( )  D. Add another setter to Rectangle

Q33
A single class changes whenever Finance changes pay rules, Operations changes hour reports, or a DBA changes persistence. Which refactoring best applies SRP?

( )  A. Rename the class EmployeeManager

( )  B. Split pay calculation, hour reporting, and persistence into cohesive classes aligned with those change sources

( )  C. Move every method into a separate one-method class

( )  D. Make all methods static

Q34
The next version must support a new shipping carrier without editing tested checkout logic. Which design is the best OCP fit?
```
if (carrier.equals("FAST")) ...
else if (carrier.equals("POST")) ...
```

( )  A. Add another else-if for every carrier

( )  B. Create a CarrierRate interface, implement it per carrier, and have checkout call the interface

( )  C. Put every carrier’s rules in a global utility class

( )  D. Use inheritance but keep the same growing type switch

Q35
OrderService directly creates MySqlOrderRepository inside its constructor. Which change most directly applies DIP?

( )  A. Make MySqlOrderRepository public

( )  B. Have OrderService depend on an OrderRepository abstraction and receive an implementation from outside

( )  C. Move the SQL into OrderService

( )  D. Add a second concrete repository field

Q36
A BasicPrinter implements this interface but throws UnsupportedOperationException from scan(). What is the best fix?
```
interface Machine {
  void print();
  void scan();
}
```

( )  A. Keep the exception; every machine must implement every method

( )  B. Split the interface into capabilities such as Printable and Scannable, and implement only the needed one

( )  C. Make scan() return null

( )  D. Make BasicPrinter abstract

Q37
What is printed by this loop?
```
Shape[] shapes = { new Circle(2), new Rectangle(3, 4) };
int total = 0;
for (Shape shape : shapes) {
  total += shape.area();
}
System.out.println(total);
```
Assume Circle.area() returns 3 × radius × radius.

( )  A. 12

( )  B. 20

( )  C. 24

( )  D. The loop cannot call area() through Shape

Q38
This getter lets callers clear the order’s internal items and bypass total recalculation. Which fix protects the object’s invariant?
```
List<Item> getItems() {
  return items;
}
```

( )  A. Return the internal list and document that callers should not change it

( )  B. Return an unmodifiable copy or read-only view, and mutate items only through invariant-preserving methods

( )  C. Make items public final

( )  D. Recalculate the total only when the object is constructed

Q39
A NotificationService uses new EmailSender() directly. Later, tests need a fake sender and production may use SMS. What change makes this easier while following the design principles?

( )  A. Add an if statement for test mode

( )  B. Define a MessageSender abstraction, depend on it, and inject EmailSender, SmsSender, or a fake

( )  C. Make EmailSender a superclass of NotificationService

( )  D. Copy NotificationService into a test-only class

Q40
The base method accepts any non-negative amount, but an override rejects zero. Which LSP rule does that violate?
```
// Base contract: amount >= 0 is allowed
void transfer(int amount) { ... }

// Subtype override rejects amount == 0
```

( )  A. A subtype strengthened the precondition

( )  B. A subtype weakened the postcondition

( )  C. The base class has too many methods

( )  D. The subtype added a harmless overload

Q41
A class formats invoices, validates passwords, and parses CSV files. Which response best improves cohesion without over-splitting unrelated tiny methods?

( )  A. Keep the class because each method is useful

( )  B. Group related behaviors into focused invoice, authentication, and CSV components

( )  C. Put all three methods in an interface

( )  D. Move all methods into the application’s main class

Q42
Which design lets a developer add a new payment type with the smallest change to stable code?
```
double pay(String type, double amount) {
  if (type.equals("CARD")) ...
  if (type.equals("WALLET")) ...
  // new types require another branch
}
```

( )  A. Add more conditionals to pay()

( )  B. Define a PaymentMethod contract and add a class for each payment method

( )  C. Put the conditions in a static utility

( )  D. Use a boolean flag to select the payment type

### Short Answer — Explain and Connect

Q43
Distinguish aggregation from composition with an example.

____

Q44
Explain Parnas's information hiding criterion with an example.

____

Q45
Name the strongest cohesion and weakest coupling and explain why they are preferred.

____

Q46
Explain the Liskov Substitution Principle using the Square/Rectangle example.

____

Q47
What is the difference between dependency injection and dependency inversion?

____

Q48
Why prefer composition over inheritance?

____

## Questions with answers (48)

Answer numbers count from 0, matching the numbered options.

### 1

- q: Where does detailed design sit in the lifecycle?
- options: 
  0. In place of testing
  1. Between architecture and construction
  2. Before requirements elicitation, as the first lifecycle phase
  3. After deployment only
- correct: 1
- why: It refines architectural components into implementable structures and behavior.
- CORRECT ANSWER: Between architecture and construction

### 2

- q: A component quietly opens its own database connection, bypassing the data-access layer. Why is this a detailed-design failure?
- options: 
  0. It ignores architectural decisions from below
  1. Database connections belong in the view layer
  2. Nothing, since faster code is always acceptable
  3. It violates the Liskov substitution principle
- correct: 0
- why: Detailed design must respect architectural decisions.
- CORRECT ANSWER: It ignores architectural decisions from below

### 3

- q: “enrollment.status — enumeration {PENDING, CONFIRMED, WAITLISTED, DROPPED}; never null.” Which artifact is this?
- options: A data dictionary entry | A sequence diagram | An ADR | An interface control document
- correct: 0
- why: Data dictionaries define each data element's type, values, and rules.
- CORRECT ANSWER: A data dictionary entry

### 4

- q: A team generates class and sequence diagrams from an undocumented legacy module before changing it. This is…
- options: Reverse engineering | Refactoring | Forward engineering | Prototyping
- correct: 0
- why: Reverse engineering recovers design knowledge from existing code.
- CORRECT ANSWER: Reverse engineering

### 5

- q: How specific should detailed-design output be?
- options: 
  0. Enough that developers don't re-decide structure
  1. As vague as possible to leave room for coders
  2. Exactly the final source code, line by line
  3. Just a list of the class names involved
- correct: 0
- why: It settles structure so construction does not re-decide it.
- CORRECT ANSWER: Enough that developers don't re-decide structure

### 6

- q: Generalization and realization model, respectively…
- options: 
  0. Ownership, and a usage dependency
  1. Implementing an interface, and is-a
  2. Is-a, and implementing an interface
  3. Composition, and aggregation
- correct: 2
- why: Generalization is inheritance; realization connects a classifier to an interface it implements.
- CORRECT ANSWER: Is-a, and implementing an interface

### 7

- q: An Invoice owns InvoiceLines that are deleted with it; a Department references Professors who remain after it is deleted. These are…
- options: 
  0. Aggregation and composition
  1. Composition and aggregation
  2. Association and dependency
  3. Realization and generalization
- correct: 1
- why: Composition means the part dies with the whole; aggregation parts outlive it.
- CORRECT ANSWER: Composition and aggregation

### 8

- q: A report sums shapes.map(Shape::area) with no type checks. Which mechanism makes this work?
- options: Aggregation | Encapsulation | Reverse engineering | Polymorphism
- correct: 3
- why: Each concrete shape supplies its own area(), chosen at run time.
- CORRECT ANSWER: Polymorphism

### 9

- q: Which can be instantiated directly?
- options: A concrete class | An abstract class | An interface | An abstract method
- correct: 0
- why: Abstract classes and methods defer some implementation to subclasses.
- CORRECT ANSWER: A concrete class

### 10

- q: What is Parnas's criterion for modularization?
- options: 
  0. Split code into modules by execution order
  1. Hide each likely-to-change decision in a module
  2. Keep every module under 100 lines
  3. Give each developer their own module
- correct: 1
- why: Information hiding localizes likely change.
- CORRECT ANSWER: Hide each likely-to-change decision in a module

### 11

- q: cart.getItems() returns the internal List, so callers can clear it and bypass total recalculation. What is the fix?
- options: 
  0. Add a comment asking callers not to modify the returned list directly
  1. Remove the totals field
  2. Return an unmodifiable copy so the invariant is preserved
  3. Make the list public
- correct: 2
- why: Returning internal mutable state breaks encapsulation as surely as a public field.
- CORRECT ANSWER: Return an unmodifiable copy so the invariant is preserved

### 12

- q: Session storage in Redis is hidden behind a SessionStore interface. What does this buy?
- options: 
  0. A storage change touches one class, not forty
  1. Redis queries become noticeably faster
  2. Session code no longer needs any tests
  3. Session data becomes encrypted automatically at rest and in transit
- correct: 0
- why: Hiding a volatile decision behind an abstraction localizes future change.
- CORRECT ANSWER: A storage change touches one class, not forty

### 13

- q: Encapsulation protects more than private fields. What else does it include?
- options: Deployment topology | Team ownership | Behavioral invariants | Network latency
- correct: 2
- why: An object must keep its rules true, not only hide its data.
- CORRECT ANSWER: Behavioral invariants

### 14

- q: A Utils class holds date formatting, password hashing, and CSV parsing. Its cohesion is…
- options: Sequential | Functional | Coincidental | Communicational
- correct: 2
- why: Coincidental cohesion is the weakest: parts are grouped for no real reason.
- CORRECT ANSWER: Coincidental

### 15

- q: Which is the strongest (best) form of cohesion?
- options: Procedural | Temporal | Logical | Functional
- correct: 3
- why: Cohesion runs from coincidental up to functional.
- CORRECT ANSWER: Functional

### 16

- q: generateReport(type, isPdf, includeCharts) lets the caller steer internal branching. This is…
- options: Content coupling | Functional cohesion | Control coupling | Data coupling
- correct: 2
- why: Separate PdfReport and CsvReport implementations remove the flags.
- CORRECT ANSWER: Control coupling

### 17

- q: Which coupling type is weakest and preferred?
- options: Content coupling | Data coupling | Common coupling | Control coupling
- correct: 1
- why: Coupling runs from content and common through control and stamp down to data.
- CORRECT ANSWER: Data coupling

### 18

- q: What does the Single Responsibility Principle really mean?
- options: 
  0. A class should expose only one method
  1. Every method should be a single line
  2. A module answers to one actor or change source
  3. Each file should contain exactly one class
- correct: 2
- why: SRP is about alignment with a change source, not doing one tiny task.
- CORRECT ANSWER: A module answers to one actor or change source

### 19

- q: Employee has calculatePay() for finance, reportHours() for operations, and save() for the DBA. What does SRP suggest?
- options: 
  0. Make all three methods static
  1. Split it so each actor's changes have one home
  2. Merge the three into a single method
  3. Add methods so other actors are served too
- correct: 1
- why: A class serving several actors will eventually break one while serving another.
- CORRECT ANSWER: Split it so each actor's changes have one home

### 20

- q: A growing switch over shipping carriers is replaced with a ShippingCarrier interface and one class per carrier. Which principle is applied?
- options: Law of Demeter | Liskov substitution | Interface segregation | Open–closed
- correct: 3
- why: A new carrier is a new class, not an edit to tested code.
- CORRECT ANSWER: Open–closed

### 21

- q: When does OCP become accidental complexity?
- options: 
  0. When there are more than three subclasses
  1. Whenever composition is used
  2. When extension points have no real variation
  3. Whenever an interface is introduced
- correct: 2
- why: Speculative flexibility costs complexity without payoff.
- CORRECT ANSWER: When extension points have no real variation

### 22

- q: Square extends Rectangle and forces height to equal width. Code setting width 5 and height 4 gets area 16. Which principle is violated?
- options: Single responsibility | Dependency inversion | Liskov substitution | Interface segregation
- correct: 2
- why: Signatures matched but behavior did not, so the subtype broke client expectations.
- CORRECT ANSWER: Liskov substitution

### 23

- q: According to LSP, a subtype may NOT…
- options: 
  0. Override a method with its own implementation
  1. Declare more fields than its parent class
  2. Add new public methods beyond the parent's
  3. Strengthen preconditions or weaken postconditions
- correct: 3
- why: Subtypes must accept at least what the parent accepts and guarantee at least what it guarantees.
- CORRECT ANSWER: Strengthen preconditions or weaken postconditions

### 24

- q: A basic printer must stub scan, fax, and staple from a Printer interface. Which principle fixes this?
- options: Single responsibility | Liskov substitution | Open–closed | Interface segregation
- correct: 3
- why: Split into Printer, Scanner, and FaxMachine so clients depend only on what they use.
- CORRECT ANSWER: Interface segregation

### 25

- q: Under dependency inversion, who should own the abstraction?
- options: 
  0. The database
  1. The low-level infrastructure module
  2. The high-level policy module
  3. A third-party library
- correct: 2
- why: The detail conforms to policy, so compile-time dependencies point toward the domain.
- CORRECT ANSWER: The high-level policy module

### 26

- q: Which statement about dependency injection and dependency inversion is correct?
- options: 
  0. They are two names for the same idea
  1. Injection is a mechanism; inversion is a goal
  2. Inversion can only be done with a DI container
  3. Injecting a dependency always inverts it
- correct: 1
- why: You can inject a concrete class without inverting any dependency.
- CORRECT ANSWER: Injection is a mechanism; inversion is a goal

### 27

- q: A constructor takes a PaymentGateway, so a test passes a fake that returns DECLINED. What benefit does this show?
- options: 
  0. Stronger encryption
  1. Fast, isolated tests with no network
  2. Better runtime performance in production
  3. Fewer classes in production
- correct: 1
- why: Injecting collaborators makes behavior controllable in tests.
- CORRECT ANSWER: Fast, isolated tests with no network

### 28

- q: Why is composition often preferred over inheritance?
- options: 
  0. Inheritance is deprecated in modern Java versions
  1. It removes the need to define any interfaces
  2. It always executes faster than inherited code because calls are resolved statically
  3. It can change at run time and avoids fragile base classes
- correct: 3
- why: Inheritance binds subclass to superclass implementation at compile time.
- CORRECT ANSWER: It can change at run time and avoids fragile base classes

### 29

- q: A developer refactors a method and changes its output at the same time. Why is this risky?
- options: 
  0. Compilers and CI tools reject commits that mix both kinds of change together
  1. Refactoring must preserve behavior; mixing both invites outages
  2. Tests cannot run while code is being refactored
  3. Refactoring is expected to change behavior anyway
- correct: 1
- why: Separate structural changes from behavior changes, protected by automated tests.
- CORRECT ANSWER: Refactoring must preserve behavior; mixing both invites outages

### 30

- q: Which refactoring matches the “long parameter list” smell?
- options: Inline variable | Replace conditional with polymorphism | Introduce parameter object | Move method
- correct: 2
- why: Smells point at specific refactorings: long method → extract method, large class → extract class, feature envy → move method.
- CORRECT ANSWER: Introduce parameter object

### 31

- q: 
      Trace the call. What value is printed?<pre class="code-sample"><code>interface Shape { int area(); }
      class Square implements Shape {
        public int area() { return 5 * 5; }
      }
      Shape s = new Square();
      System.out.println(s.area());</code></pre>
- options: 5 | 10 | 25 | The interface method is called and has no result
- correct: 2
- why: The variable is typed as Shape, but it refers to a Square object. Dynamic dispatch calls Square.area(), which returns 25.
- CORRECT ANSWER: 25

### 32

- q: 
      A client relies on width and height being independent. What is wrong with this result, and what is the soundest design fix?<pre class="code-sample"><code>Rectangle r = new Square();
      r.setWidth(5);
      r.setHeight(4);
      System.out.println(r.area()); // prints 16</code></pre>
- options: 
  0. No issue: 16 is the expected rectangle area
  1. Square breaks the Rectangle contract; use a common Shape abstraction instead of making Square a Rectangle
  2. The code violates SRP because it has two setters
  3. Add another setter to Rectangle
- correct: 1
- why: A caller expects independent dimensions and area 20. Square changes that behavior, so it is not safely substitutable for Rectangle (LSP). Model both as shapes with their own area behavior.
- CORRECT ANSWER: Square breaks the Rectangle contract; use a common Shape abstraction instead of making Square a Rectangle

### 33

- q: A single class changes whenever Finance changes pay rules, Operations changes hour reports, or a DBA changes persistence. Which refactoring best applies SRP?
- options: 
  0. Rename the class EmployeeManager
  1. Split pay calculation, hour reporting, and persistence into cohesive classes aligned with those change sources
  2. Move every method into a separate one-method class
  3. Make all methods static
- correct: 1
- why: SRP asks for one reason or actor to drive a module’s change. Keep related behavior together while separating the three independent change sources.
- CORRECT ANSWER: Split pay calculation, hour reporting, and persistence into cohesive classes aligned with those change sources

### 34

- q: 
      The next version must support a new shipping carrier without editing tested checkout logic. Which design is the best OCP fit?<pre class="code-sample"><code>if (carrier.equals("FAST")) ...
      else if (carrier.equals("POST")) ...</code></pre>
- options: 
  0. Add another else-if for every carrier
  1. Create a CarrierRate interface, implement it per carrier, and have checkout call the interface
  2. Put every carrier’s rules in a global utility class
  3. Use inheritance but keep the same growing type switch
- correct: 1
- why: A stable abstraction lets a new carrier be added as a new implementation while checkout remains closed to modification.
- CORRECT ANSWER: Create a CarrierRate interface, implement it per carrier, and have checkout call the interface

### 35

- q: OrderService directly creates MySqlOrderRepository inside its constructor. Which change most directly applies DIP?
- options: 
  0. Make MySqlOrderRepository public
  1. Have OrderService depend on an OrderRepository abstraction and receive an implementation from outside
  2. Move the SQL into OrderService
  3. Add a second concrete repository field
- correct: 1
- why: High-level order policy should depend on an abstraction it owns; the database adapter implements that abstraction and can be injected for tests or production.
- CORRECT ANSWER: Have OrderService depend on an OrderRepository abstraction and receive an implementation from outside

### 36

- q: 
      A BasicPrinter implements this interface but throws UnsupportedOperationException from scan(). What is the best fix?<pre class="code-sample"><code>interface Machine {
        void print();
        void scan();
      }</code></pre>
- options: 
  0. Keep the exception; every machine must implement every method
  1. Split the interface into capabilities such as Printable and Scannable, and implement only the needed one
  2. Make scan() return null
  3. Make BasicPrinter abstract
- correct: 1
- why: ISP keeps interfaces focused. A basic printer should not be forced to promise scanning behavior that it cannot provide.
- CORRECT ANSWER: Split the interface into capabilities such as Printable and Scannable, and implement only the needed one

### 37

- q: 
      What is printed by this loop?<pre class="code-sample"><code>Shape[] shapes = { new Circle(2), new Rectangle(3, 4) };
      int total = 0;
      for (Shape shape : shapes) {
        total += shape.area();
      }
      System.out.println(total);</code></pre><small>Assume Circle.area() returns 3 × radius × radius.</small>
- options: 12 | 20 | 24 | The loop cannot call area() through Shape
- correct: 2
- why: Circle.area() is 12 and Rectangle.area() is 12. Each call dispatches to the object’s implementation, so the total is 24.
- CORRECT ANSWER: 24

### 38

- q: 
      This getter lets callers clear the order’s internal items and bypass total recalculation. Which fix protects the object’s invariant?<pre class="code-sample"><code>List&lt;Item&gt; getItems() {
        return items;
      }</code></pre>
- options: 
  0. Return the internal list and document that callers should not change it
  1. Return an unmodifiable copy or read-only view, and mutate items only through invariant-preserving methods
  2. Make items public final
  3. Recalculate the total only when the object is constructed
- correct: 1
- why: Encapsulation protects rules as well as fields. A defensive unmodifiable copy prevents external mutation from silently breaking the order total.
- CORRECT ANSWER: Return an unmodifiable copy or read-only view, and mutate items only through invariant-preserving methods

### 39

- q: A NotificationService uses new EmailSender() directly. Later, tests need a fake sender and production may use SMS. What change makes this easier while following the design principles?
- options: 
  0. Add an if statement for test mode
  1. Define a MessageSender abstraction, depend on it, and inject EmailSender, SmsSender, or a fake
  2. Make EmailSender a superclass of NotificationService
  3. Copy NotificationService into a test-only class
- correct: 1
- why: Depending on an abstraction (DIP) and injecting the collaborator makes the implementation replaceable and the service testable.
- CORRECT ANSWER: Define a MessageSender abstraction, depend on it, and inject EmailSender, SmsSender, or a fake

### 40

- q: 
      The base method accepts any non-negative amount, but an override rejects zero. Which LSP rule does that violate?<pre class="code-sample"><code>// Base contract: amount &gt;= 0 is allowed
      void transfer(int amount) { ... }
      
      // Subtype override rejects amount == 0</code></pre>
- options: 
  0. A subtype strengthened the precondition
  1. A subtype weakened the postcondition
  2. The base class has too many methods
  3. The subtype added a harmless overload
- correct: 0
- why: The subtype accepts fewer inputs than the base contract promises. LSP says an override must not strengthen preconditions.
- CORRECT ANSWER: A subtype strengthened the precondition

### 41

- q: A class formats invoices, validates passwords, and parses CSV files. Which response best improves cohesion without over-splitting unrelated tiny methods?
- options: 
  0. Keep the class because each method is useful
  1. Group related behaviors into focused invoice, authentication, and CSV components
  2. Put all three methods in an interface
  3. Move all methods into the application’s main class
- correct: 1
- why: These responsibilities serve different purposes and change for different reasons. Focused components give each area stronger functional cohesion.
- CORRECT ANSWER: Group related behaviors into focused invoice, authentication, and CSV components

### 42

- q: 
      Which design lets a developer add a new payment type with the smallest change to stable code?<pre class="code-sample"><code>double pay(String type, double amount) {
        if (type.equals("CARD")) ...
        if (type.equals("WALLET")) ...
        // new types require another branch
      }</code></pre>
- options: 
  0. Add more conditionals to pay()
  1. Define a PaymentMethod contract and add a class for each payment method
  2. Put the conditions in a static utility
  3. Use a boolean flag to select the payment type
- correct: 1
- why: A PaymentMethod abstraction moves variation into implementations; adding a payment method no longer requires changing the stable checkout algorithm (OCP).
- CORRECT ANSWER: Define a PaymentMethod contract and add a class for each payment method

### 43

- q: Distinguish aggregation from composition with an example.
- keywords: lifetime | whole | part | composition | aggregation
- answer: Composition: the part dies with the whole (Invoice and InvoiceLine). Aggregation: the part outlives it (Department and Professor).

### 44

- q: Explain Parnas's information hiding criterion with an example.
- keywords: change | hide | decision | interface | module
- answer: Modularize around the decisions most likely to change and hide each in a module; for example Redis session storage behind a SessionStore interface.

### 45

- q: Name the strongest cohesion and weakest coupling and explain why they are preferred.
- keywords: functional | data coupling | cohesion | coupling | change
- answer: Functional cohesion (one well-defined purpose) and data coupling (only needed data passed) keep changes local and modules understandable.

### 46

- q: Explain the Liskov Substitution Principle using the Square/Rectangle example.
- keywords: subtype | behavior | area | precondition | substitut
- answer: Subtypes must keep client expectations. A Square that forces height = width returns area 16 when the client set 5×4 and expected 20, so it cannot substitute for Rectangle.

### 47

- q: What is the difference between dependency injection and dependency inversion?
- keywords: mechanism | goal | abstraction | high-level | inject
- answer: Injection supplies collaborators from outside (a mechanism). Inversion makes high-level policy own the abstraction that details implement (a design goal). You can inject without inverting.

### 48

- q: Why prefer composition over inheritance?
- keywords: run time | fragile base | decorator | compile time | reconfigur
- answer: Composition can be reconfigured at run time and avoids the fragile base class problem; inheritance binds to the superclass implementation at compile time.
