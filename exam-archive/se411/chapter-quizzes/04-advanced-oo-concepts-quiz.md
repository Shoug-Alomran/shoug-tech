# SE411 Chapter 4 Quiz: Advanced OO Concepts | Shoug's Digital Garden

Course: SE411  
Source: docs/academics/software-engineering/se411/exams/04-advanced-oo-concepts-quiz/advanced-oo-concepts-quiz.html

## Paper

SELF-GRADED · COMPREHENSIVE PRACTICE

### Advanced OO Concepts

 Apply the chapter’s definitions, distinctions, techniques, and quality implications. Submit for instant grading; every item includes an explanation or model answer.

 21 questions18 MCQ + 3 short answer24 points35 minutes

### Multiple Choice — Concept Application

Q1
A Library holds Books that can exist without the library. This is:

( )  A. Aggregation

( )  B. Inheritance

( )  C. Composition

( )  D. No relationship

Q2
A House and its Rooms, where rooms can't exist without the house, is:

( )  A. Inheritance

( )  B. Composition

( )  C. Association

( )  D. Aggregation

Q3
Which statement about constructors is true?

( )  A. A subclass constructor never calls a superclass constructor

( )  B. Subclasses inherit all superclass constructors

( )  C. Superclass constructors are not inherited

( )  D. super() may appear anywhere in a constructor

Q4
`class Vehicle { Vehicle(String b){} }` and `class Car extends Vehicle { Car(){} }`. What happens?

( )  A. Compile error: Vehicle() is undefined

( )  B. Prints "Vehicle constructor"

( )  C. Compiles with no output

( )  D. Runtime exception

Q5
In the Person, Employee, Faculty chain, which line prints first?

( )  A. Employee's no-arg constructor

( )  B. Person's no-arg constructor

( )  C. Employee's overloaded constructor

( )  D. Faculty's no-arg constructor

Q6
B has `p(double)`; A extends B with `p(int)`. `a.p(10.0)` calls:

( )  A. A's p(int)

( )  B. B's p(double), because A overloads rather than overrides

( )  C. Both methods

( )  D. A compile error

Q7
A static method redefined in a subclass is:

( )  A. Overridden, chosen by the object's type

( )  B. A compile error

( )  C. Made final automatically

( )  D. Hidden, chosen by the variable's declared type

Q8
`C3 x = new C1(); x.p();` where C1, C2 and C3 all define p(). Which runs?

( )  A. C1's p()

( )  B. C2's p()

( )  C. A compile error

( )  D. C3's p()

Q9
Runtime polymorphism is achieved through:

( )  A. Private constructors

( )  B. Method overriding

( )  C. Static methods

( )  D. Method overloading

Q10
A final class:

( )  A. Must have abstract methods

( )  B. Can only have static methods

( )  C. Can't be extended

( )  D. Can't be instantiated

Q11
Fields declared in an interface are implicitly:

( )  A. private

( )  B. instance variables

( )  C. public static final

( )  D. protected abstract

Q12
Why were default methods added to interfaces in Java 8?

( )  A. To add methods without breaking existing implementing classes

( )  B. To allow interfaces to have constructors

( )  C. To let interfaces hold instance variables

( )  D. To replace abstract classes completely

Q13
"A String can be compared" is a weak is-a relationship, so it is best modelled as:

( )  A. An interface (Comparable)

( )  B. A final class

( )  C. Composition

( )  D. A superclass

Q14
In the redesigned payroll, promoting an employee means:

( )  A. Deleting the Employee

( )  B. Changing the Employee superclass

( )  C. Calling setCompensationModel with a new model

( )  D. Creating an object of a different Employee subclass

Q15
A class with only static helper methods should:

( )  A. Implement Cloneable

( )  B. Be abstract with an abstract method

( )  C. Have a public setter for every field

( )  D. Have a private constructor

Q16
A class has private fields and no setters but returns its int[] field directly. Is it immutable?

( )  A. Yes, because the fields are private

( )  B. No, callers can change the array through the returned reference

( )  C. Only if the class is final

( )  D. Yes, because there are no setters

Q17
Cloneable is called a marker interface because:

( )  A. It has no methods or constants

( )  B. It marks methods as final

( )  C. It can only be used with Strings

( )  D. It has exactly one abstract method

Q18
The default Object.clone() makes:

( )  A. No copy

( )  B. A shallow copy

( )  C. A deep copy

( )  D. A serialized copy

### Short Answer — Explain and Connect

Q19
Trace `new Faculty()` for Person, Employee (no-arg calls this("(2)...")) and Faculty, and give the output order.

____

Q20
Explain why the slides redesign the Employee hierarchy using composition and an interface.

____

Q21
List the conditions for a class to be immutable, and explain why a class with no setters may still be mutable.

____

## Questions with answers (21)

Answer numbers count from 0, matching the numbered options.

### 1

- q: A Library holds Books that can exist without the library. This is:
- options: Aggregation | Inheritance | Composition | No relationship
- correct: 0
- why: Parts' lifetime doesn't depend on the whole.
- CORRECT ANSWER: Aggregation

### 2

- q: A House and its Rooms, where rooms can't exist without the house, is:
- options: Inheritance | Composition | Association | Aggregation
- correct: 1
- why: Strong ownership.
- CORRECT ANSWER: Composition

### 3

- q: Which statement about constructors is true?
- options: 
  0. A subclass constructor never calls a superclass constructor
  1. Subclasses inherit all superclass constructors
  2. Superclass constructors are not inherited
  3. super() may appear anywhere in a constructor
- correct: 2
- why: Slide 15.
- CORRECT ANSWER: Superclass constructors are not inherited

### 4

- q: `class Vehicle { Vehicle(String b){} }` and `class Car extends Vehicle { Car(){} }`. What happens?
- options: 
  0. Compile error: Vehicle() is undefined
  1. Prints "Vehicle constructor"
  2. Compiles with no output
  3. Runtime exception
- correct: 0
- why: Car() implicitly calls super().
- CORRECT ANSWER: Compile error: Vehicle() is undefined

### 5

- q: In the Person, Employee, Faculty chain, which line prints first?
- options: 
  0. Employee's no-arg constructor
  1. Person's no-arg constructor
  2. Employee's overloaded constructor
  3. Faculty's no-arg constructor
- correct: 1
- why: Calls go up first; printing comes back down.
- CORRECT ANSWER: Person's no-arg constructor

### 6

- q: B has `p(double)`; A extends B with `p(int)`. `a.p(10.0)` calls:
- options: 
  0. A's p(int)
  1. B's p(double), because A overloads rather than overrides
  2. Both methods
  3. A compile error
- correct: 1
- why: Overloading: different parameter types.
- CORRECT ANSWER: B's p(double), because A overloads rather than overrides

### 7

- q: A static method redefined in a subclass is:
- options: 
  0. Overridden, chosen by the object's type
  1. A compile error
  2. Made final automatically
  3. Hidden, chosen by the variable's declared type
- correct: 3
- why: Slide 43.
- CORRECT ANSWER: Hidden, chosen by the variable's declared type

### 8

- q: `C3 x = new C1(); x.p();` where C1, C2 and C3 all define p(). Which runs?
- options: C1's p() | C2's p() | A compile error | C3's p()
- correct: 0
- why: Dynamic binding starts at the actual class.
- CORRECT ANSWER: C1's p()

### 9

- q: Runtime polymorphism is achieved through:
- options: Private constructors | Method overriding | Static methods | Method overloading
- correct: 1
- why: Slide 50.
- CORRECT ANSWER: Method overriding

### 10

- q: A final class:
- options: 
  0. Must have abstract methods
  1. Can only have static methods
  2. Can't be extended
  3. Can't be instantiated
- correct: 2
- why: String is final.
- CORRECT ANSWER: Can't be extended

### 11

- q: Fields declared in an interface are implicitly:
- options: private | instance variables | public static final | protected abstract
- correct: 2
- why: Slide 104.
- CORRECT ANSWER: public static final

### 12

- q: Why were default methods added to interfaces in Java 8?
- options: 
  0. To add methods without breaking existing implementing classes
  1. To allow interfaces to have constructors
  2. To let interfaces hold instance variables
  3. To replace abstract classes completely
- correct: 0
- why: Slide 125.
- CORRECT ANSWER: To add methods without breaking existing implementing classes

### 13

- q: "A String can be compared" is a weak is-a relationship, so it is best modelled as:
- options: An interface (Comparable) | A final class | Composition | A superclass
- correct: 0
- why: Slide 163.
- CORRECT ANSWER: An interface (Comparable)

### 14

- q: In the redesigned payroll, promoting an employee means:
- options: 
  0. Deleting the Employee
  1. Changing the Employee superclass
  2. Calling setCompensationModel with a new model
  3. Creating an object of a different Employee subclass
- correct: 2
- why: Composition plus interfaces.
- CORRECT ANSWER: Calling setCompensationModel with a new model

### 15

- q: A class with only static helper methods should:
- options: 
  0. Implement Cloneable
  1. Be abstract with an abstract method
  2. Have a public setter for every field
  3. Have a private constructor
- correct: 3
- why: Prevents instantiation.
- CORRECT ANSWER: Have a private constructor

### 16

- q: A class has private fields and no setters but returns its int[] field directly. Is it immutable?
- options: 
  0. Yes, because the fields are private
  1. No, callers can change the array through the returned reference
  2. Only if the class is final
  3. Yes, because there are no setters
- correct: 1
- why: Return a clone instead.
- CORRECT ANSWER: No, callers can change the array through the returned reference

### 17

- q: Cloneable is called a marker interface because:
- options: 
  0. It has no methods or constants
  1. It marks methods as final
  2. It can only be used with Strings
  3. It has exactly one abstract method
- correct: 0
- why: Slide 184.
- CORRECT ANSWER: It has no methods or constants

### 18

- q: The default Object.clone() makes:
- options: No copy | A shallow copy | A deep copy | A serialized copy
- correct: 1
- why: Slide 187.
- CORRECT ANSWER: A shallow copy

### 19

- q: Trace `new Faculty()` for Person, Employee (no-arg calls this("(2)...")) and Faculty, and give the output order.
- keywords: super | this | Person | chain | (1) (2) (3) (4)
- answer: Faculty() calls super(), meaning Employee(), which calls this(...), meaning Employee(String), which calls super(), meaning Person(). Person prints (1), Employee(String) prints (2), Employee() prints (3), and Faculty prints (4).

### 20

- q: Explain why the slides redesign the Employee hierarchy using composition and an interface.
- keywords: CompensationModel | has-a | flexible | promotion | coupling
- answer: Employees differ only in how they're paid, so each Employee has a CompensationModel interface instead of being a subclass. This reduces coupling: a pay rule changes in one class, new capabilities such as retirement plans become new interfaces, and a promotion just calls setCompensationModel.

### 21

- q: List the conditions for a class to be immutable, and explain why a class with no setters may still be mutable.
- keywords: private | no mutators | reference | mutable field | clone
- answer: All fields must be private, there must be no mutator methods, and no accessor may return a reference to a mutable field. Without setters, a getter that returns an array or Date object still lets callers change the internal state, so return a copy instead.
