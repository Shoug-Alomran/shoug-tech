# SE411 Chapter 2 Quiz: Generics and Lambda Expressions | Shoug's Digital Garden

Course: SE411  
Source: docs/academics/software-engineering/se411/exams/02-generics-and-lambda-expressions-quiz/generics-and-lambda-expressions-quiz.html

## Paper

SELF-GRADED · COMPREHENSIVE PRACTICE

### Generics and Lambda Expressions

 Apply the chapter’s definitions, distinctions, techniques, and quality implications. Submit for instant grading; every item includes an explanation or model answer.

 15 questions12 MCQ + 3 short answer18 points35 minutes

### Multiple Choice — Concept Application

Q1
A lambda can be stored in a variable when the variable's type is:

( )  A. A primitive type

( )  B. Any class

( )  C. An interface with exactly one abstract method

( )  D. An interface with two abstract methods

Q2
Which lambda checks if a number is even?

( )  A. number -> number / 2

( )  B. number -> number % 2 == 0

( )  C. (number) => even

( )  D. number -> return number % 2

Q3
For `interface Greeting { void sayHello(String name); }`, which is valid?

( )  A. Greeting g = name -> System.out.println("Hello " + name);

( )  B. Greeting g = () -> System.out.println("Hello");

( )  C. Greeting g = name -> name;

( )  D. Greeting g = (a, b) -> a + b;

Q4
Before generics, collections stored elements as:

( )  A. Strings only

( )  B. Object references

( )  C. Primitive ints

( )  D. Lambdas

Q5
Given Box<Integer> b, which line fails to compile?

( )  A. b.set(10);

( )  B. b.set("Hello");

( )  C. b.set(Integer.valueOf(3));

( )  D. Integer x = b.get();

Q6
In a generic method, the type parameter is placed:

( )  A. Inside the method body

( )  B. Before the return type

( )  C. After the method name

( )  D. At the end of the parameter list

Q7
Why can't a List<Integer> be passed to a method expecting List<Object>?

( )  A. List<Integer> isn't a subclass of List<Object>

( )  B. Generics don't work with methods

( )  C. Integer isn't a subclass of Object

( )  D. Lists can't be parameters

Q8
`List<? extends Button>` accepts:

( )  A. A list of Button or any subclass of Button

( )  B. Only List<Object>

( )  C. Lists of any type

( )  D. Only List<Button>

Q9
Which declaration is valid?

( )  A. List<Integer> numbers;

( )  B. List<double> values;

( )  C. List<char> letters;

( )  D. List<int> numbers;

Q10
To let `first` and `second` have different types, the class header should be:

( )  A. public class Pair2<Object>

( )  B. public class Pair2<T, S>

( )  C. public class Pair2<T extends S>

( )  D. public class Pair2<T>

Q11
The Iterator interface is used to:

( )  A. Sort a collection

( )  B. Compile generic code

( )  C. Access elements of a collection one at a time

( )  D. Create a lambda

Q12
Before Java 8, behaviour like a lambda was written as:

( )  A. A static variable

( )  B. An anonymous inner class

( )  C. A wildcard

( )  D. A generic method

### Short Answer — Explain and Connect

Q13
Explain why `Calculator add = (a, b) -> a + b;` compiles.

____

Q14
Explain why List<Integer> isn't a List<Object>, and how a wildcard fixes the method header.

____

Q15
Give two problems that generics solved.

____

## Questions with answers (15)

Answer numbers count from 0, matching the numbered options.

### 1

- q: A lambda can be stored in a variable when the variable's type is:
- options: 
  0. A primitive type
  1. Any class
  2. An interface with exactly one abstract method
  3. An interface with two abstract methods
- correct: 2
- why: A functional interface.
- CORRECT ANSWER: An interface with exactly one abstract method

### 2

- q: Which lambda checks if a number is even?
- options: 
  0. number -> number / 2
  1. number -> number % 2 == 0
  2. (number) => even
  3. number -> return number % 2
- correct: 1
- why: It returns a boolean, matching check(int).
- CORRECT ANSWER: number -> number % 2 == 0

### 3

- q: For `interface Greeting { void sayHello(String name); }`, which is valid?
- options: 
  0. Greeting g = name -> System.out.println("Hello " + name);
  1. Greeting g = () -> System.out.println("Hello");
  2. Greeting g = name -> name;
  3. Greeting g = (a, b) -> a + b;
- correct: 0
- why: One parameter and no return value.
- CORRECT ANSWER: Greeting g = name -> System.out.println("Hello " + name);

### 4

- q: Before generics, collections stored elements as:
- options: Strings only | Object references | Primitive ints | Lambdas
- correct: 1
- why: That required casts and gave no type checking.
- CORRECT ANSWER: Object references

### 5

- q: Given Box<Integer> b, which line fails to compile?
- options: b.set(10); | b.set("Hello"); | b.set(Integer.valueOf(3)); | Integer x = b.get();
- correct: 1
- why: A String isn't an Integer.
- CORRECT ANSWER: b.set("Hello");

### 6

- q: In a generic method, the type parameter is placed:
- options: 
  0. Inside the method body
  1. Before the return type
  2. After the method name
  3. At the end of the parameter list
- correct: 1
- why: public static <T> int count(T... a).
- CORRECT ANSWER: Before the return type

### 7

- q: Why can't a List<Integer> be passed to a method expecting List<Object>?
- options: 
  0. List<Integer> isn't a subclass of List<Object>
  1. Generics don't work with methods
  2. Integer isn't a subclass of Object
  3. Lists can't be parameters
- correct: 0
- why: Otherwise the method could add non-Integers.
- CORRECT ANSWER: List<Integer> isn't a subclass of List<Object>

### 8

- q: `List<? extends Button>` accepts:
- options: 
  0. A list of Button or any subclass of Button
  1. Only List<Object>
  2. Lists of any type
  3. Only List<Button>
- correct: 0
- why: A bounded wildcard.
- CORRECT ANSWER: A list of Button or any subclass of Button

### 9

- q: Which declaration is valid?
- options: 
  0. List<Integer> numbers;
  1. List<double> values;
  2. List<char> letters;
  3. List<int> numbers;
- correct: 0
- why: Primitive types can't be type arguments.
- CORRECT ANSWER: List<Integer> numbers;

### 10

- q: To let `first` and `second` have different types, the class header should be:
- options: 
  0. public class Pair2<Object>
  1. public class Pair2<T, S>
  2. public class Pair2<T extends S>
  3. public class Pair2<T>
- correct: 1
- why: Two type parameters.
- CORRECT ANSWER: public class Pair2<T, S>

### 11

- q: The Iterator interface is used to:
- options: 
  0. Sort a collection
  1. Compile generic code
  2. Access elements of a collection one at a time
  3. Create a lambda
- correct: 2
- why: hasNext and next.
- CORRECT ANSWER: Access elements of a collection one at a time

### 12

- q: Before Java 8, behaviour like a lambda was written as:
- options: A static variable | An anonymous inner class | A wildcard | A generic method
- correct: 1
- why: Slide 7.
- CORRECT ANSWER: An anonymous inner class

### 13

- q: Explain why `Calculator add = (a, b) -> a + b;` compiles.
- keywords: functional interface | one abstract method | parameters | return type
- answer: Calculator is a functional interface with one abstract method, calculate(int, int). The lambda has two parameters and returns an int, so it supplies that method's body.

### 14

- q: Explain why List<Integer> isn't a List<Object>, and how a wildcard fixes the method header.
- keywords: subclass | add | type safety | ? | wildcard
- answer: If List<Integer> were a List<Object>, a method could add a String to a list of integers, breaking type safety. Declaring the parameter as List<?> accepts a list of any type without allowing unsafe additions.

### 15

- q: Give two problems that generics solved.
- keywords: cast | type checking | runtime | compile
- answer: Without generics, reading from a collection needed a cast, and nothing stopped you adding the wrong type, so errors appeared only at run time. Generics remove the cast and check types at compile time.
