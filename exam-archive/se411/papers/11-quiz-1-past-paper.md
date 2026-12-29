# SE411 | Quiz 1 (Past Paper)

Course: SE411  
Source: docs/academics/software-engineering/se411/exams/11-quiz-1-past-paper/quiz-1-past-paper.html

## Paper

SE411 · Software Construction · Past paper

### Quiz 1 (Past Paper)

 A real SE411 Quiz 1: ten multiple choice, one lambda and one generic class. Use Check answer on any question to see its answer and explanation straight away, or submit at the end for your total.

Marks5

Questions10 MCQ, 2 code

CoversChapters 1 and 2

 Written and code answers are checked for the key points the question asks for, and you can mark them yourself after reading the model answer.

### Question 1: Multiple choice
2.5 marks

Choose one option. Every question is worth 0.25 points.

0.25 mark

1.Roughly what percentage of project time does construction typically consume?

( ) A10–20%

( ) B20–30%

( ) C50–80%

( ) D90–100%

0.25 mark

2.According to the “recurring rule” for AI-generated code, what should a developer always do before accepting it?

( ) AAsk the AI to double-check itself

( ) BRead and test it

( ) CReformat it automatically

( ) DDeploy it directly to production

0.25 mark

3.What does the “git commit” command do?

( ) ADownloads a repository to your computer

( ) BUploads changes to the remote repository

( ) CSaves the staged changes as a new version in your local repository

( ) DDeletes a branch

0.25 mark

4.Which of the following is NOT one of the four detailed processes of software construction?

( ) ACoding

( ) BVerifying

( ) CRequirements gathering

( ) DDebugging

0.25 mark

5.What is the main trade-off between complexity and simplicity in software design?

( ) AComplexity always produces better software

( ) BSimplicity always reduces performance

( ) CMore complexity may provide flexibility, but simplicity usually improves understanding and maintainability

( ) DComplexity and simplicity have no relationship

0.25 mark

6.Which of these is listed as a technique for “Writing Simple Code”?

( ) AMaximize code duplication for clarity

( ) BDivide the code into meaningful small blocks and avoid duplication

( ) CAvoid refactoring once code is written

( ) DAdd as many classes and methods as possible

0.25 mark

7.What should you do if a variable or method name needs a comment to explain it?

( ) AAdd a longer comment

( ) BLeave it as is, comments fix unclear names

( ) CImprove the name itself

( ) DRename it using an abbreviation

0.25 mark

8.What is a parser generator?

( ) AA program that accepts a grammar definition and generates a parser program

( ) BAn executable program that takes (other) program source code as input and translates it to determine what computation it describes

( ) CA program that parses and transforms source code into machine-executable binary code

( ) DA program that takes a piece of text and transforms it in an organized structure

0.25 mark

9.What is the primary purpose of branching in Git?

( ) ATo permanently separate a project into unrelated repositories

( ) BTo work on different versions of a repository at the same time, without affecting the main codebase

( ) CTo delete old commits automatically

( ) DTo compile source code into binary

0.25 mark

10.What is emphasized as a key safety rule when using AI in a Git workflow?

( ) ACommit all changes in one large batch for efficiency

( ) BNever commit secrets (like API keys or passwords) that an AI assistant may echo back

( ) CLet AI push directly to the remote repository without review

( ) DDisable .gitignore when using AI tools

### Question 2: Lambda
0.5 marks

0.5 mark

11.Complete the lambda expression below to print the given message.

```
interface Printer {
  void print(String message);
}
public class Main {
  public static void main(String[] args) {
    // TODO: Create a lambda expression
    Printer printer = ____________________
    printer.print("Hello Java");
  }
}
```

Printer printer =

### Question 3: Generic class
2 marks

2 marks

12.Create a generic class Container<A, B> that stores two items of different generic types.

1. Implement setItems(A first, B second).

2. Implement a method display() that prints both items in the format First: <first>, Second: <second>.

____

0 of 12 answered. Answers are saved in this browser.

SE411 · Quiz 1 (Past Paper) · 5 marks

## Questions with answers (3)

Answer numbers count from 0, matching the numbered options.

### 1

- title: Question 1: Multiple choice
- intro: Choose one option. Every question is worth 0.25 points.
- items: 
  0. - type: mcq
     - q: Roughly what percentage of project time does construction typically consume?
     - pts: 0.25
     - c: What construction is
     - ch: Ch 1
     - opts: 10–20% | 20–30% | 50–80% | 90–100%
     - a: 2
     - why: Construction takes most of a project's time, about 50 to 80%, so improving how you build improves the whole project.
     - CORRECT ANSWER: 50–80%
  1. - type: mcq
     - q: According to the “recurring rule” for AI-generated code, what should a developer always do before accepting it?
     - pts: 0.25
     - c: AI in construction
     - ch: Ch 1
     - opts: 
       0. Ask the AI to double-check itself
       1. Read and test it
       2. Reformat it automatically
       3. Deploy it directly to production
     - a: 1
     - why: You own the code you accept, so read it and test it yourself. An AI checking its own answer can repeat the same mistake with confidence.
     - CORRECT ANSWER: Read and test it
  2. - type: mcq
     - q: What does the “git commit” command do?
     - pts: 0.25
     - c: Git commit
     - ch: Ch 1
     - opts: 
       0. Downloads a repository to your computer
       1. Uploads changes to the remote repository
       2. Saves the staged changes as a new version in your local repository
       3. Deletes a branch
     - a: 2
     - why: Commit is local: it saves what you staged with git add . Uploading is git push , and downloading a repository is git clone .
     - CORRECT ANSWER: Saves the staged changes as a new version in your local repository
  3. - type: mcq
     - q: Which of the following is NOT one of the four detailed processes of software construction?
     - pts: 0.25
     - c: What construction is
     - ch: Ch 1
     - opts: Coding | Verifying | Requirements gathering | Debugging
     - a: 2
     - why: The four are coding, verifying, testing and debugging. Requirements are gathered before construction starts.
     - CORRECT ANSWER: Requirements gathering
  4. - type: mcq
     - q: What is the main trade-off between complexity and simplicity in software design?
     - pts: 0.25
     - c: Managing complexity
     - ch: Ch 1
     - opts: 
       0. Complexity always produces better software
       1. Simplicity always reduces performance
       2. More complexity may provide flexibility, but simplicity usually improves understanding and maintainability
       3. Complexity and simplicity have no relationship
     - a: 2
     - why: Extra layers and options can make a design flexible, but every one of them has to be understood later. The two “always” options are too strong.
     - CORRECT ANSWER: More complexity may provide flexibility, but simplicity usually improves understanding and maintainability
  5. - type: mcq
     - q: Which of these is listed as a technique for “Writing Simple Code”?
     - pts: 0.25
     - c: Simple code
     - ch: Ch 1
     - opts: 
       0. Maximize code duplication for clarity
       1. Divide the code into meaningful small blocks and avoid duplication
       2. Avoid refactoring once code is written
       3. Add as many classes and methods as possible
     - a: 1
     - why: Small blocks with one clear job, and no copy-paste. Refactoring is encouraged, and extra classes add complexity.
     - CORRECT ANSWER: Divide the code into meaningful small blocks and avoid duplication
  6. - type: mcq
     - q: What should you do if a variable or method name needs a comment to explain it?
     - pts: 0.25
     - c: Readable code
     - ch: Ch 1
     - opts: 
       0. Add a longer comment
       1. Leave it as is, comments fix unclear names
       2. Improve the name itself
       3. Rename it using an abbreviation
     - a: 2
     - why: A good name follows the variable everywhere it's used; a comment stays on one line. Rename d to daysLate and the comment isn't needed.
     - CORRECT ANSWER: Improve the name itself
  7. - type: mcq
     - q: What is a parser generator?
     - pts: 0.25
     - c: Parsers and compilers
     - ch: Ch 1
     - opts: 
       0. A program that accepts a grammar definition and generates a parser program
       1. An executable program that takes (other) program source code as input and translates it to determine what computation it describes
       2. A program that parses and transforms source code into machine-executable binary code
       3. A program that takes a piece of text and transforms it in an organized structure
     - a: 0
     - why: Grammar in, parser out. B describes an interpreter, C a compiler and D a parser.
     - CORRECT ANSWER: A program that accepts a grammar definition and generates a parser program
  8. - type: mcq
     - q: What is the primary purpose of branching in Git?
     - pts: 0.25
     - c: Branching
     - ch: Ch 1
     - opts: 
       0. To permanently separate a project into unrelated repositories
       1. To work on different versions of a repository at the same time, without affecting the main codebase
       2. To delete old commits automatically
       3. To compile source code into binary
     - a: 1
     - why: You work on your branch while main stays stable, then merge when the work is ready.
     - CORRECT ANSWER: To work on different versions of a repository at the same time, without affecting the main codebase
  9. - type: mcq
     - q: What is emphasized as a key safety rule when using AI in a Git workflow?
     - pts: 0.25
     - c: AI in Git
     - ch: Ch 1
     - opts: 
       0. Commit all changes in one large batch for efficiency
       1. Never commit secrets (like API keys or passwords) that an AI assistant may echo back
       2. Let AI push directly to the remote repository without review
       3. Disable .gitignore when using AI tools
     - a: 1
     - why: A secret in a commit stays in the history even after you delete the line. Small, reviewed commits and a working .gitignore are the good habits.
     - CORRECT ANSWER: Never commit secrets (like API keys or passwords) that an AI assistant may echo back

### 2

- title: Question 2: Lambda
- items: 
  0. - type: code
     - q: Complete the lambda expression below to print the given message.
     - pts: 0.5
     - c: Lambda expressions
     - ch: Ch 2
     - code: 
           interface Printer {
             void print(String message);
           }
           public class Main {
             public static void main(String[] args) {
               // TODO: Create a lambda expression
               Printer printer = ____________________
               printer.print("Hello Java");
             }
           }
     - groups: 
       0. 0. A lambda with one parameter
          1. re:\(?\s*(String\s+)?\w+\s*\)?\s*->
       1. 0. It prints that parameter
          1. re:(\w+)\s*\)?\s*->.*print(ln)?\s*\(\s*\1\s*\) | re:System\.out::print
     - model: Printer printer = (message) -> System.out.println(message); Printer has one abstract method, print(String message) , so the lambda takes one String and prints it. System.out::println is the short form of the same thing.
     - start: Printer printer =

### 3

- title: Question 3: Generic class
- items: 
  0. - type: code
     - q: Create a generic class Container<A, B> that stores two items of different generic types. 1. Implement setItems(A first, B second) . 2. Implement a method display() that prints both items in the format First: <first>, Second: <second> .
     - pts: 2
     - c: Generic classes
     - ch: Ch 2
     - groups: 
       0. 0. class Container
          1. re:class\s+Container\s*
          2. 2
       1. 0. A field of type A and a field of type B
          1. re:\bA\s+\w+\s*;[\s\S]*\bB\s+\w+\s*;
       2. 0. setItems(A first, B second) stores both
          1. re:void\s+setItems\s*\(\s*A\s+\w+\s*,\s*B\s+\w+\s*\)
          2. 2
       3. 0. display() prints First and Second
          1. re:void\s+display\s*\(\s*\)[\s\S]*First:[\s\S]*Second:
          2. 2
       4. 0. The methods aren't static, because they use the object's A and B
          1. re:^(?![\s\S]*static\s+void\s+(setItems|display))[\s\S]*void
     - model: 
           <pre><code>public class Container&lt;A, B&gt; {
             private A first;
             private B second;
           
             public void setItems(A first, B second) {
               this.first = first;
               this.second = second;
             }
           
             public void display() {
               System.out.println("First: " + first + ", Second: " + second);
             }
           }
           
           // Using it:
           Container&lt;String, Integer&gt; c = new Container&lt;&gt;();
           c.setItems("Apples", 3);
           c.display();                 // First: Apples, Second: 3</code></pre><p>Don't make the methods <code>static</code>: a static method belongs to the class, so it can't use the object's fields or the types A and B.</p>
