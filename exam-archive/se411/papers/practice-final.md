# SE411 Practice Final Exam | Shoug's Digital Garden

Course: SE411  
Source: docs/academics/software-engineering/se411/exams/practice-final/practice-final.html

## Paper

SELF-GRADED · COMPREHENSIVE PRACTICE

### Practice Final Exam

 Apply the chapter’s definitions, distinctions, techniques, and quality implications. Submit for instant grading; every item includes an explanation or model answer.

 28 questions21 MCQ + 7 short answer35 points40 minutes

### Multiple Choice — Concept Application

Q1
Which is NOT one of the core activities of software construction?

( )  A. Coding

( )  B. Requirements gathering

( )  C. Verifying

( )  D. Debugging

Q2
Good comments should mainly explain:

( )  A. The name of each variable

( )  B. The date of each change

( )  C. What each line does

( )  D. Why the code does something

Q3
User B's push fails because User A pushed first. User B should:

( )  A. Clone the repository again

( )  B. Force the push without merging

( )  C. Delete the repository

( )  D. Pull and merge, then push again

Q4
A lambda can be stored in a variable when the variable's type is:

( )  A. A primitive type

( )  B. Any class

( )  C. An interface with exactly one abstract method

( )  D. An interface with two abstract methods

Q5
Given Box<Integer> b, which line fails to compile?

( )  A. b.set(10);

( )  B. b.set("Hello");

( )  C. b.set(Integer.valueOf(3));

( )  D. Integer x = b.get();

Q6
Which declaration is valid?

( )  A. List<Integer> numbers;

( )  B. List<double> values;

( )  C. List<char> letters;

( )  D. List<int> numbers;

Q7
Which is the correct order of Maven default phases?

( )  A. validate, test, compile, package, verify, deploy, install

( )  B. compile, validate, test, package, install, verify, deploy

( )  C. compile, test, validate, package, verify, install, deploy

( )  D. validate, compile, test, package, verify, install, deploy

Q8
The keyword used in a method signature to declare possible exceptions is:

( )  A. finally

( )  B. throw

( )  C. throws

( )  D. catch

Q9
To create a custom checked exception, extend:

( )  A. Exception

( )  B. RuntimeException

( )  C. AssertionError

( )  D. Error

Q10
A Library holds Books that can exist without the library. This is:

( )  A. Aggregation

( )  B. Inheritance

( )  C. Composition

( )  D. No relationship

Q11
A static method redefined in a subclass is:

( )  A. Overridden, chosen by the object's type

( )  B. A compile error

( )  C. Made final automatically

( )  D. Hidden, chosen by the variable's declared type

Q12
"A String can be compared" is a weak is-a relationship, so it is best modelled as:

( )  A. An interface (Comparable)

( )  B. A final class

( )  C. Composition

( )  D. A superclass

Q13
A thread is best defined as:

( )  A. A Maven plugin

( )  B. A running program with its own memory

( )  C. A type of exception

( )  D. The smallest unit of execution within a program

Q14
isAlive() returns false when the thread is:

( )  A. Blocked

( )  B. New or Finished

( )  C. Running

( )  D. Ready

Q15
When using ReentrantLock, unlock() should be called:

( )  A. Only if an exception occurs

( )  B. In a finally block

( )  C. Never; it's automatic

( )  D. Before lock()

Q16
Inversion of Control means:

( )  A. Objects create all their dependencies with new

( )  B. The framework calls your code instead of your code calling the library

( )  C. The client controls the server

( )  D. Your code calls every library routine directly

Q17
A successful POST that creates a resource should return:

( )  A. 204 NO CONTENT

( )  B. 200 OK with no body

( )  C. 201 CREATED with a Location header

( )  D. 302 FOUND

Q18
In `findById(@PathVariable Integer requestedId)` mapped to "/{requestedId}", the annotation:

( )  A. Reads the JSON body

( )  B. Sets the status code

( )  C. Reads a query parameter

( )  D. Takes the value from the URI path

Q19
Proving your identity to a system is called:

( )  A. Authentication

( )  B. Encryption

( )  C. Authorization

( )  D. Serialization

Q20
CSRF attacks work mainly because:

( )  A. Passwords are stored in plain text

( )  B. SOP blocks all requests

( )  C. Browsers automatically send cookies with requests to a site

( )  D. Servers use JSON

Q21
Spring Security's default user password:

( )  A. Is always "password"

( )  B. Is stored in pom.xml

( )  C. Never changes

( )  D. Is randomly generated on each startup

### Short Answer — Explain and Connect

Q22
Explain why boundary testing matters for AI-generated code, using the pass mark example.

____

Q23
Explain why `Calculator add = (a, b) -> a + b;` compiles.

____

Q24
Explain the difference between checked and unchecked exceptions, with one example of each.

____

Q25
Trace `new Faculty()` for Person, Employee (no-arg calls this("(2)...")) and Faculty, and give the output order.

____

Q26
Explain how 100 deposit threads can leave an account with less than 100, and how to fix it.

____

Q27
Give the HTTP method, endpoint and success status code for each CRUD operation on products.

____

Q28
Explain a CSRF attack and how a CSRF token prevents it.

____

## Questions with answers (28)

Answer numbers count from 0, matching the numbered options.

### 1

- q: Which is NOT one of the core activities of software construction?
- options: Coding | Requirements gathering | Verifying | Debugging
- correct: 1
- why: Requirements gathering happens before construction.
- CORRECT ANSWER: Requirements gathering

### 2

- q: Good comments should mainly explain:
- options: 
  0. The name of each variable
  1. The date of each change
  2. What each line does
  3. Why the code does something
- correct: 3
- why: Slide 21.
- CORRECT ANSWER: Why the code does something

### 3

- q: User B's push fails because User A pushed first. User B should:
- options: 
  0. Clone the repository again
  1. Force the push without merging
  2. Delete the repository
  3. Pull and merge, then push again
- correct: 3
- why: Slides 39 and 40.
- CORRECT ANSWER: Pull and merge, then push again

### 4

- q: A lambda can be stored in a variable when the variable's type is:
- options: 
  0. A primitive type
  1. Any class
  2. An interface with exactly one abstract method
  3. An interface with two abstract methods
- correct: 2
- why: A functional interface.
- CORRECT ANSWER: An interface with exactly one abstract method

### 5

- q: Given Box<Integer> b, which line fails to compile?
- options: b.set(10); | b.set("Hello"); | b.set(Integer.valueOf(3)); | Integer x = b.get();
- correct: 1
- why: A String isn't an Integer.
- CORRECT ANSWER: b.set("Hello");

### 6

- q: Which declaration is valid?
- options: 
  0. List<Integer> numbers;
  1. List<double> values;
  2. List<char> letters;
  3. List<int> numbers;
- correct: 0
- why: Primitive types can't be type arguments.
- CORRECT ANSWER: List<Integer> numbers;

### 7

- q: Which is the correct order of Maven default phases?
- options: 
  0. validate, test, compile, package, verify, deploy, install
  1. compile, validate, test, package, install, verify, deploy
  2. compile, test, validate, package, verify, install, deploy
  3. validate, compile, test, package, verify, install, deploy
- correct: 3
- why: Slide 12.
- CORRECT ANSWER: validate, compile, test, package, verify, install, deploy

### 8

- q: The keyword used in a method signature to declare possible exceptions is:
- options: finally | throw | throws | catch
- correct: 2
- why: throw raises one object inside the body.
- CORRECT ANSWER: throws

### 9

- q: To create a custom checked exception, extend:
- options: Exception | RuntimeException | AssertionError | Error
- correct: 0
- why: RuntimeException would make it unchecked.
- CORRECT ANSWER: Exception

### 10

- q: A Library holds Books that can exist without the library. This is:
- options: Aggregation | Inheritance | Composition | No relationship
- correct: 0
- why: Parts' lifetime doesn't depend on the whole.
- CORRECT ANSWER: Aggregation

### 11

- q: A static method redefined in a subclass is:
- options: 
  0. Overridden, chosen by the object's type
  1. A compile error
  2. Made final automatically
  3. Hidden, chosen by the variable's declared type
- correct: 3
- why: Slide 43.
- CORRECT ANSWER: Hidden, chosen by the variable's declared type

### 12

- q: "A String can be compared" is a weak is-a relationship, so it is best modelled as:
- options: An interface (Comparable) | A final class | Composition | A superclass
- correct: 0
- why: Slide 163.
- CORRECT ANSWER: An interface (Comparable)

### 13

- q: A thread is best defined as:
- options: 
  0. A Maven plugin
  1. A running program with its own memory
  2. A type of exception
  3. The smallest unit of execution within a program
- correct: 3
- why: Slide 4.
- CORRECT ANSWER: The smallest unit of execution within a program

### 14

- q: isAlive() returns false when the thread is:
- options: Blocked | New or Finished | Running | Ready
- correct: 1
- why: Slide 21.
- CORRECT ANSWER: New or Finished

### 15

- q: When using ReentrantLock, unlock() should be called:
- options: Only if an exception occurs | In a finally block | Never; it's automatic | Before lock()
- correct: 1
- why: Always release the lock.
- CORRECT ANSWER: In a finally block

### 16

- q: Inversion of Control means:
- options: 
  0. Objects create all their dependencies with new
  1. The framework calls your code instead of your code calling the library
  2. The client controls the server
  3. Your code calls every library routine directly
- correct: 1
- why: Slide 6.
- CORRECT ANSWER: The framework calls your code instead of your code calling the library

### 17

- q: A successful POST that creates a resource should return:
- options: 204 NO CONTENT | 200 OK with no body | 201 CREATED with a Location header | 302 FOUND
- correct: 2
- why: Slides 63-66.
- CORRECT ANSWER: 201 CREATED with a Location header

### 18

- q: In `findById(@PathVariable Integer requestedId)` mapped to "/{requestedId}", the annotation:
- options: 
  0. Reads the JSON body
  1. Sets the status code
  2. Reads a query parameter
  3. Takes the value from the URI path
- correct: 3
- why: Slide 47.
- CORRECT ANSWER: Takes the value from the URI path

### 19

- q: Proving your identity to a system is called:
- options: Authentication | Encryption | Authorization | Serialization
- correct: 0
- why: Slide 3.
- CORRECT ANSWER: Authentication

### 20

- q: CSRF attacks work mainly because:
- options: 
  0. Passwords are stored in plain text
  1. SOP blocks all requests
  2. Browsers automatically send cookies with requests to a site
  3. Servers use JSON
- correct: 2
- why: Slide 14.
- CORRECT ANSWER: Browsers automatically send cookies with requests to a site

### 21

- q: Spring Security's default user password:
- options: 
  0. Is always "password"
  1. Is stored in pom.xml
  2. Never changes
  3. Is randomly generated on each startup
- correct: 3
- why: Secure by default.
- CORRECT ANSWER: Is randomly generated on each startup

### 22

- q: Explain why boundary testing matters for AI-generated code, using the pass mark example.
- keywords: boundary | 50 | >= | fails | edge
- answer: AI code often gets the boundary condition wrong, such as using > instead of >=. Testing 49, 50 and 51 shows that 50 wrongly fails, which reveals the bug exactly at the boundary.

### 23

- q: Explain why `Calculator add = (a, b) -> a + b;` compiles.
- keywords: functional interface | one abstract method | parameters | return type
- answer: Calculator is a functional interface with one abstract method, calculate(int, int). The lambda has two parameters and returns an int, so it supplies that method's body.

### 24

- q: Explain the difference between checked and unchecked exceptions, with one example of each.
- keywords: compile time | catch or declare | RuntimeException | IOException | NullPointerException
- answer: Checked exceptions are checked at compile time and must be caught or declared, for example IOException. Unchecked exceptions are RuntimeException, Error and their subclasses, which reflect logic errors and aren't enforced by the compiler, for example NullPointerException.

### 25

- q: Trace `new Faculty()` for Person, Employee (no-arg calls this("(2)...")) and Faculty, and give the output order.
- keywords: super | this | Person | chain | (1) (2) (3) (4)
- answer: Faculty() calls super(), meaning Employee(), which calls this(...), meaning Employee(String), which calls super(), meaning Person(). Person prints (1), Employee(String) prints (2), Employee() prints (3), and Faculty prints (4).

### 26

- q: Explain how 100 deposit threads can leave an account with less than 100, and how to fix it.
- keywords: read | write | overwrite | race condition | synchronized | lock
- answer: Two threads read the same balance, both add 1, and the second write overwrites the first, so a deposit is lost. This race condition is fixed by making deposit synchronized, or by using a ReentrantLock, so only one thread runs the read-modify-write at a time.

### 27

- q: Give the HTTP method, endpoint and success status code for each CRUD operation on products.
- keywords: POST 201 | GET 200 | PUT 204 | DELETE 204 | /v1/products/{id}
- answer: Create: POST /v1/products, 201 CREATED. Read: GET /v1/products/{id}, 200 OK. Update: PUT /v1/products/{id}, 204 NO CONTENT. Delete: DELETE /v1/products/{id}, 204 NO CONTENT.

### 28

- q: Explain a CSRF attack and how a CSRF token prevents it.
- keywords: cookies | automatically | forged request | token | hidden field | SOP
- answer: A malicious page makes the victim's browser send a state-changing request, such as a transfer, to a site where they're logged in; the browser attaches the session cookie automatically. A CSRF token is embedded in the real page and must be sent with the request. It isn't sent automatically and SOP stops the attacker reading it, so forged requests fail.
