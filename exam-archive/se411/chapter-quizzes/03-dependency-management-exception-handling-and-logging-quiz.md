# SE411 Chapter 3 Quiz: Dependency Management, Exception Handling and Logging | Shoug's Digital Garden

Course: SE411  
Source: docs/academics/software-engineering/se411/exams/03-dependency-management-exception-handling-and-logging-quiz/dependency-management-exception-handling-and-logging-quiz.html

## Paper

SELF-GRADED · COMPREHENSIVE PRACTICE

### Dependency Management, Exception Handling and Logging

 Apply the chapter’s definitions, distinctions, techniques, and quality implications. Submit for instant grading; every item includes an explanation or model answer.

 18 questions15 MCQ + 3 short answer21 points35 minutes

### Multiple Choice — Concept Application

Q1
Which is the correct order of Maven default phases?

( )  A. validate, test, compile, package, verify, deploy, install

( )  B. compile, validate, test, package, install, verify, deploy

( )  C. compile, test, validate, package, verify, install, deploy

( )  D. validate, compile, test, package, verify, install, deploy

Q2
Which Maven phase copies the packaged archive into the local repository?

( )  A. package

( )  B. deploy

( )  C. install

( )  D. verify

Q3
In Maven, groupId, artifactId and version together identify:

( )  A. A log level

( )  B. A project or library

( )  C. A test case

( )  D. A lifecycle phase

Q4
Which of these is a checked exception?

( )  A. IndexOutOfBoundsException

( )  B. ArithmeticException

( )  C. IOException

( )  D. NullPointerException

Q5
Unchecked exceptions are:

( )  A. Exception and all its subclasses

( )  B. RuntimeException, Error and their subclasses

( )  C. Only Error

( )  D. Any exception declared with throws

Q6
The keyword used in a method signature to declare possible exceptions is:

( )  A. finally

( )  B. throw

( )  C. throws

( )  D. catch

Q7
Method p2 declares `throws IOException`. A caller p1 must:

( )  A. Extend RuntimeException

( )  B. Do nothing

( )  C. Use an assertion

( )  D. Catch it in try/catch or declare throws IOException

Q8
When does the finally block run?

( )  A. Only if the exception is rethrown

( )  B. Only if an exception occurs

( )  C. Only if no exception occurs

( )  D. Always, whether or not an exception occurs

Q9
An exception is caught and rethrown in a catch block. What happens next?

( )  A. The program restarts the try block

( )  B. The next statement in the method runs

( )  C. finally runs, then control passes to the caller

( )  D. finally is skipped

Q10
For a possible null reference, the slides recommend:

( )  A. An assertion

( )  B. An if statement checking for null

( )  C. A custom checked exception

( )  D. Catching NullPointerException

Q11
To create a custom checked exception, extend:

( )  A. Exception

( )  B. RuntimeException

( )  C. AssertionError

( )  D. Error

Q12
Assertions should NOT be used to:

( )  A. Check arguments of public methods

( )  B. Mark impossible switch cases

( )  C. Check loop results

( )  D. Check internal assumptions

Q13
Assertions are enabled with:

( )  A. java -da

( )  B. They are always on

( )  C. mvn assert

( )  D. java -ea

Q14
SLF4J is best described as:

( )  A. A replacement for Maven

( )  B. A facade over logging frameworks such as Logback and Log4j

( )  C. A type of exception

( )  D. A unit-testing framework

Q15
Which is a logging best practice?

( )  A. Use empty catch blocks instead of logging

( )  B. Log everything at SEVERE

( )  C. Never log passwords or private keys

( )  D. Log inside every loop iteration

### Short Answer — Explain and Connect

Q16
Explain the difference between checked and unchecked exceptions, with one example of each.

____

Q17
In a try with statement1 to statement3, statement2 throws Exception2, which is caught and rethrown. Trace what executes.

____

Q18
Write a custom exception that carries the invalid radius back to the caller.

____

## Questions with answers (18)

Answer numbers count from 0, matching the numbered options.

### 1

- q: Which is the correct order of Maven default phases?
- options: 
  0. validate, test, compile, package, verify, deploy, install
  1. compile, validate, test, package, install, verify, deploy
  2. compile, test, validate, package, verify, install, deploy
  3. validate, compile, test, package, verify, install, deploy
- correct: 3
- why: Slide 12.
- CORRECT ANSWER: validate, compile, test, package, verify, install, deploy

### 2

- q: Which Maven phase copies the packaged archive into the local repository?
- options: package | deploy | install | verify
- correct: 2
- why: deploy pushes to a remote repository.
- CORRECT ANSWER: install

### 3

- q: In Maven, groupId, artifactId and version together identify:
- options: A log level | A project or library | A test case | A lifecycle phase
- correct: 1
- why: The GAV coordinates.
- CORRECT ANSWER: A project or library

### 4

- q: Which of these is a checked exception?
- options: IndexOutOfBoundsException | ArithmeticException | IOException | NullPointerException
- correct: 2
- why: The other three extend RuntimeException.
- CORRECT ANSWER: IOException

### 5

- q: Unchecked exceptions are:
- options: 
  0. Exception and all its subclasses
  1. RuntimeException, Error and their subclasses
  2. Only Error
  3. Any exception declared with throws
- correct: 1
- why: Slide 42.
- CORRECT ANSWER: RuntimeException, Error and their subclasses

### 6

- q: The keyword used in a method signature to declare possible exceptions is:
- options: finally | throw | throws | catch
- correct: 2
- why: throw raises one object inside the body.
- CORRECT ANSWER: throws

### 7

- q: Method p2 declares `throws IOException`. A caller p1 must:
- options: 
  0. Extend RuntimeException
  1. Do nothing
  2. Use an assertion
  3. Catch it in try/catch or declare throws IOException
- correct: 3
- why: Catch or declare.
- CORRECT ANSWER: Catch it in try/catch or declare throws IOException

### 8

- q: When does the finally block run?
- options: 
  0. Only if the exception is rethrown
  1. Only if an exception occurs
  2. Only if no exception occurs
  3. Always, whether or not an exception occurs
- correct: 3
- why: Slides 62-72.
- CORRECT ANSWER: Always, whether or not an exception occurs

### 9

- q: An exception is caught and rethrown in a catch block. What happens next?
- options: 
  0. The program restarts the try block
  1. The next statement in the method runs
  2. finally runs, then control passes to the caller
  3. finally is skipped
- correct: 2
- why: Slide 72.
- CORRECT ANSWER: finally runs, then control passes to the caller

### 10

- q: For a possible null reference, the slides recommend:
- options: 
  0. An assertion
  1. An if statement checking for null
  2. A custom checked exception
  3. Catching NullPointerException
- correct: 1
- why: Use exceptions for unexpected conditions only.
- CORRECT ANSWER: An if statement checking for null

### 11

- q: To create a custom checked exception, extend:
- options: Exception | RuntimeException | AssertionError | Error
- correct: 0
- why: RuntimeException would make it unchecked.
- CORRECT ANSWER: Exception

### 12

- q: Assertions should NOT be used to:
- options: 
  0. Check arguments of public methods
  1. Mark impossible switch cases
  2. Check loop results
  3. Check internal assumptions
- correct: 0
- why: Public argument checks must work even when assertions are off.
- CORRECT ANSWER: Check arguments of public methods

### 13

- q: Assertions are enabled with:
- options: java -da | They are always on | mvn assert | java -ea
- correct: 3
- why: Disabled by default.
- CORRECT ANSWER: java -ea

### 14

- q: SLF4J is best described as:
- options: 
  0. A replacement for Maven
  1. A facade over logging frameworks such as Logback and Log4j
  2. A type of exception
  3. A unit-testing framework
- correct: 1
- why: Slide 99.
- CORRECT ANSWER: A facade over logging frameworks such as Logback and Log4j

### 15

- q: Which is a logging best practice?
- options: 
  0. Use empty catch blocks instead of logging
  1. Log everything at SEVERE
  2. Never log passwords or private keys
  3. Log inside every loop iteration
- correct: 2
- why: Slide 104.
- CORRECT ANSWER: Never log passwords or private keys

### 16

- q: Explain the difference between checked and unchecked exceptions, with one example of each.
- keywords: compile time | catch or declare | RuntimeException | IOException | NullPointerException
- answer: Checked exceptions are checked at compile time and must be caught or declared, for example IOException. Unchecked exceptions are RuntimeException, Error and their subclasses, which reflect logic errors and aren't enforced by the compiler, for example NullPointerException.

### 17

- q: In a try with statement1 to statement3, statement2 throws Exception2, which is caught and rethrown. Trace what executes.
- keywords: statement3 skipped | catch | finally | caller | next statement
- answer: statement1 runs, statement2 throws, statement3 is skipped. The catch(Exception2) block runs and rethrows. finally runs. Control passes to the caller, so the next statement in the method does not run.

### 18

- q: Write a custom exception that carries the invalid radius back to the caller.
- keywords: extends Exception | field | constructor | super | getRadius
- answer: class InvalidRadiusException extends Exception { private double radius; public InvalidRadiusException(double r) { super("Invalid radius " + r); radius = r; } public double getRadius() { return radius; } }
