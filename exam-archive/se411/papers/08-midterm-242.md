# SE411 | Midterm Exam (242)

Course: SE411  
Source: docs/academics/software-engineering/se411/exams/08-midterm-242/midterm-242.html

## Paper

SE411 · Software Construction · Past paper

### Midterm Exam (242)

 The real SE411 midterm from term 242: ten multiple choice, ten true or false, and the travel agency design question. Use Check answer on any question to see its answer and explanation straight away, or submit at the end for your total.

Date17 April 2025

Time60 minutes

Marks15

CoversChapters 1, 2 and 4

 Written and code answers are checked for the key points the question asks for, and you can mark them yourself after reading the model answer.

### Part 1: Multiple choice
5 marks

Choose the correct answer for each question.

0.5 mark

1.What is software construction primarily concerned with?

( ) AOnly writing code

( ) BThe detailed creation of working, meaningful software through a combination of coding, verification, unit testing, integration testing, and debugging

( ) COnly testing the software

( ) DOnly documenting the software

0.5 mark

2.Which of the following is NOT a key activity in software construction?

( ) AManaging dependencies

( ) BCoding

( ) CMarketing

( ) DUnit testing

0.5 mark

3.What is the relationship between software construction and other software development activities?

( ) ASoftware construction is independent of other activities

( ) BSoftware construction is the only important activity

( ) CSoftware construction is a central activity that includes coding and testing

( ) DSoftware construction comes before all other activities

0.5 mark

4.What is the primary purpose of coding standards in software construction?

( ) ATo make the code look pretty

( ) BTo ensure consistency, readability, and maintainability of the code

( ) CTo make the code run faster

( ) DTo reduce the amount of code written

0.5 mark

5.What is the main purpose of version control in software construction?

( ) ATo track changes in source code over time

( ) BTo compile code faster

( ) CTo automatically fix bugs

( ) DTo generate documentation

0.5 mark

6.Which of the following is NOT a benefit of using version control?

( ) AAbility to revert to previous versions

( ) BAutomatic code optimization

( ) CCollaboration between team members

( ) DTracking changes and history

0.5 mark

7.What is a ‘commit’ in version control?

( ) AA way to delete code

( ) BA method to compile code

( ) CA way to share code on social media

( ) DA snapshot of changes made to the codebase

0.5 mark

8.What is a ‘branch’ in version control?

( ) AA separate line of development

( ) BA way to delete files

( ) CA method to optimize code

( ) DA tool for code formatting

0.5 mark

9.What is the purpose of a ‘pull request’ in version control?

( ) ATo request deletion of code

( ) BTo pull a list of comments from a branch

( ) CTo propose changes to be merged into the main codebase

( ) DTo format code

0.5 mark

10.Which of the following is a best practice for commit messages in version control?

( ) AWriting long, detailed messages about every small change

( ) BUsing clear, concise messages that describe the purpose of the changes

( ) CNot writing any messages

( ) DLeave messages to be edited by the reviewer

### Part 2: True or false
5 marks

Say if the statement is true or false.

0.5 mark

11.Encapsulation in object-oriented programming means hiding the internal state of an object and requiring all interaction to be performed through an object's methods.

( ) ATrue

( ) BFalse

0.5 mark

12.Design patterns are reusable solutions to common software design problems.

( ) ATrue

( ) BFalse

0.5 mark

13.Code organization and modularity have no impact on software maintainability.

( ) ATrue

( ) BFalse

0.5 mark

14.Inheritance allows a class to inherit properties and methods from another class.

( ) ATrue

( ) BFalse

0.5 mark

15.Lambda expressions in Java can only be used with functional interfaces.

( ) ATrue

( ) BFalse

0.5 mark

16.In Java, the following class can be used as a linked list node of any type:

```
class Node<T> {
  T data;
  Node<T> next;
  Node(T d, Node<T> n) {
    data = d; next = n;
  }
}
```

( ) ATrue

( ) BFalse

0.5 mark

17.In a software project that is using github to share source code, a good branching strategy consists of creating a unique branch on which all the teams adds their contributions.

( ) ATrue

( ) BFalse

0.5 mark

18.If we have the following method:

```
private void createItems(List<? extends Button> myItems)
{
  ....
}

// Then we can use the method this way:
List<String> textList = new ArrayList<>();
createItems(textList);
```

( ) ATrue

( ) BFalse

0.5 mark

19.This class is immutable:

```
public class Student {
  private int id;
  private BirthDate birthDate;

  public Student(int id, int year, int month, int day) {
    this.id = id;
    this.birthDate = new BirthDate(year, month, day);
  }

  public int getId() {
    return id;
  }

  public String getBirthDateAsString() {
    return birthdate.toString();
  }
}
```

( ) ATrue

( ) BFalse

0.5 mark

20.A final method in a superclass cannot be overridden in a subclass.

( ) ATrue

( ) BFalse

### Part 3: Travel agency
5 marks

Scenario. We want to create an information management system for an online Travel agency. The company manages information of different travel packages. The company offers different kinds of travel packages (one day trips or multi-day trips).

Both travel packages are identified by an ID, a commercial name, a description and a price.

One day trip includes a flight and a day tour (program of visit). Multi-day trips have a flight, a day tour and also have a hotel included.

(You do not need to create classes Flight, DayTour and Hotel, we consider we already have these classes.)

5 marks

21.Questions:

a. Create all the classes needed to support this system.

b. Use object-oriented principles accordingly: inheritance, polymorphism.

c. Maximize code reuse.

d. Create the needed exceptions to handle invalid arguments when creating objects of the two types (one day trip and multi-day trip).

____

0 of 21 answered. Answers are saved in this browser.

SE411 · Midterm Exam (242) · 15 marks

## Questions with answers (3)

Answer numbers count from 0, matching the numbered options.

### 1

- title: Part 1: Multiple choice
- intro: Choose the correct answer for each question.
- items: 
  0. - type: mcq
     - q: What is software construction primarily concerned with?
     - pts: 0.5
     - c: What construction is
     - ch: Ch 1
     - opts: 
       0. Only writing code
       1. The detailed creation of working, meaningful software through a combination of coding, verification, unit testing, integration testing, and debugging
       2. Only testing the software
       3. Only documenting the software
     - a: 1
     - why: This is the definition on the slide: construction is the detailed creation of working software, and it combines coding with verification, testing and debugging. The three “only” options each keep just one part of it.
     - CORRECT ANSWER: The detailed creation of working, meaningful software through a combination of coding, verification, unit testing, integration testing, and debugging
  1. - type: mcq
     - q: Which of the following is NOT a key activity in software construction?
     - pts: 0.5
     - c: What construction is
     - ch: Ch 1
     - opts: Managing dependencies | Coding | Marketing | Unit testing
     - a: 2
     - why: Marketing sells the product, it doesn't build it. Coding, unit testing and managing dependencies are all part of building the software.
     - CORRECT ANSWER: Marketing
  2. - type: mcq
     - q: What is the relationship between software construction and other software development activities?
     - pts: 0.5
     - c: What construction is
     - ch: Ch 1
     - opts: 
       0. Software construction is independent of other activities
       1. Software construction is the only important activity
       2. Software construction is a central activity that includes coding and testing
       3. Software construction comes before all other activities
     - a: 2
     - why: Construction sits in the middle of the life cycle: it uses the results of requirements and design, and feeds system testing. It's never independent, and it can't come first.
     - CORRECT ANSWER: Software construction is a central activity that includes coding and testing
  3. - type: mcq
     - q: What is the primary purpose of coding standards in software construction?
     - pts: 0.5
     - c: Readable code
     - ch: Ch 1
     - opts: 
       0. To make the code look pretty
       1. To ensure consistency, readability, and maintainability of the code
       2. To make the code run faster
       3. To reduce the amount of code written
     - a: 1
     - why: A shared standard lets everyone read everyone else's code the same way, which makes it easier to maintain. It has no effect on speed.
     - CORRECT ANSWER: To ensure consistency, readability, and maintainability of the code
  4. - type: mcq
     - q: What is the main purpose of version control in software construction?
     - pts: 0.5
     - c: Version control
     - ch: Ch 1
     - opts: 
       0. To track changes in source code over time
       1. To compile code faster
       2. To automatically fix bugs
       3. To generate documentation
     - a: 0
     - why: Version control records who changed what and when, so you can see the history and go back. Compiling, fixing and documenting are other tools' jobs.
     - CORRECT ANSWER: To track changes in source code over time
  5. - type: mcq
     - q: Which of the following is NOT a benefit of using version control?
     - pts: 0.5
     - c: Version control
     - ch: Ch 1
     - opts: 
       0. Ability to revert to previous versions
       1. Automatic code optimization
       2. Collaboration between team members
       3. Tracking changes and history
     - a: 1
     - why: Version control stores and merges versions of your code. It never rewrites the code to make it faster.
     - CORRECT ANSWER: Automatic code optimization
  6. - type: mcq
     - q: What is a ‘commit’ in version control?
     - pts: 0.5
     - c: Git commit
     - ch: Ch 1
     - opts: 
       0. A way to delete code
       1. A method to compile code
       2. A way to share code on social media
       3. A snapshot of changes made to the codebase
     - a: 3
     - why: A commit saves the staged changes as one snapshot in the local history, with a message and an ID you can return to.
     - CORRECT ANSWER: A snapshot of changes made to the codebase
  7. - type: mcq
     - q: What is a ‘branch’ in version control?
     - pts: 0.5
     - c: Branching
     - ch: Ch 1
     - opts: 
       0. A separate line of development
       1. A way to delete files
       2. A method to optimize code
       3. A tool for code formatting
     - a: 0
     - why: A branch lets you work on a feature or fix on its own line, without touching the main code until you merge.
     - CORRECT ANSWER: A separate line of development
  8. - type: mcq
     - q: What is the purpose of a ‘pull request’ in version control?
     - pts: 0.5
     - c: Code review
     - ch: Ch 1
     - opts: 
       0. To request deletion of code
       1. To pull a list of comments from a branch
       2. To propose changes to be merged into the main codebase
       3. To format code
     - a: 2
     - why: A pull request asks the team to review a branch and then merge it into the main code. Reviewers' comments are a result of it, not its purpose.
     - CORRECT ANSWER: To propose changes to be merged into the main codebase
  9. - type: mcq
     - q: Which of the following is a best practice for commit messages in version control?
     - pts: 0.5
     - c: Git commit
     - ch: Ch 1
     - opts: 
       0. Writing long, detailed messages about every small change
       1. Using clear, concise messages that describe the purpose of the changes
       2. Not writing any messages
       3. Leave messages to be edited by the reviewer
     - a: 1
     - why: A short message that says why the change was made lets a teammate understand the history without opening every diff.
     - CORRECT ANSWER: Using clear, concise messages that describe the purpose of the changes

### 2

- title: Part 2: True or false
- intro: Say if the statement is true or false.
- items: 
  0. - type: mcq
     - q: Encapsulation in object-oriented programming means hiding the internal state of an object and requiring all interaction to be performed through an object's methods.
     - pts: 0.5
     - c: Encapsulation
     - ch: Ch 4
     - opts: True | False
     - a: 0
     - why: Fields are private and other classes go through public methods, so the class controls every change to its own data.
     - CORRECT ANSWER: True
  1. - type: mcq
     - q: Design patterns are reusable solutions to common software design problems.
     - pts: 0.5
     - c: Design patterns
     - ch: Ch 4
     - opts: True | False
     - a: 0
     - why: A pattern (Adapter, Factory Method, Singleton) is a known design you adapt to your own problem. It isn't ready-made code.
     - CORRECT ANSWER: True
  2. - type: mcq
     - q: Code organization and modularity have no impact on software maintainability.
     - pts: 0.5
     - c: Maintainability
     - ch: Ch 1
     - opts: True | False
     - a: 1
     - why: They have a large impact: small, well-organized modules are easier to understand, test and change.
     - CORRECT ANSWER: False
  3. - type: mcq
     - q: Inheritance allows a class to inherit properties and methods from another class.
     - pts: 0.5
     - c: Inheritance
     - ch: Ch 4
     - opts: True | False
     - a: 0
     - why: The subclass gets the superclass's accessible fields and methods. Constructors are the exception: they aren't inherited.
     - CORRECT ANSWER: True
  4. - type: mcq
     - q: Lambda expressions in Java can only be used with functional interfaces.
     - pts: 0.5
     - c: Lambda expressions
     - ch: Ch 2
     - opts: True | False
     - a: 0
     - why: A lambda gives the body of one method, so its target type must have exactly one abstract method. That is a functional interface.
     - CORRECT ANSWER: True
  5. - type: mcq
     - q: In Java, the following class can be used as a linked list node of any type:
     - pts: 0.5
     - c: Generic classes
     - ch: Ch 2
     - code: 
           class Node<T> {
             T data;
             Node<T> next;
             Node(T d, Node<T> n) {
               data = d; next = n;
             }
           }
     - opts: True | False
     - a: 0
     - why: T stands for whatever type you choose, for example Node<String> or Node<Integer> , and next points to another node of the same type.
     - CORRECT ANSWER: True
  6. - type: mcq
     - q: In a software project that is using github to share source code, a good branching strategy consists of creating a unique branch on which all the teams adds their contributions.
     - pts: 0.5
     - c: Branching
     - ch: Ch 1
     - opts: True | False
     - a: 1
     - why: With one shared branch, everyone's unfinished work mixes and conflicts. A good strategy (GitFlow) gives each feature, release and hotfix its own branch and merges when it's ready.
     - CORRECT ANSWER: False
  7. - type: mcq
     - q: If we have the following method:
     - pts: 0.5
     - c: Wildcards
     - ch: Ch 2
     - code: 
           private void createItems(List<? extends Button> myItems)
           {
             ....
           }
           
           // Then we can use the method this way:
           List<String> textList = new ArrayList<>();
           createItems(textList);
     - opts: True | False
     - a: 1
     - why: List<? extends Button> accepts a list of Button or of one of its subclasses. String isn't a Button, so createItems(textList) doesn't compile.
     - CORRECT ANSWER: False
  8. - type: mcq
     - q: This class is immutable:
     - pts: 0.5
     - c: Immutable objects
     - ch: Ch 4
     - code: 
           public class Student {
             private int id;
             private BirthDate birthDate;
           
             public Student(int id, int year, int month, int day) {
               this.id = id;
               this.birthDate = new BirthDate(year, month, day);
             }
           
             public int getId() {
               return id;
             }
           
             public String getBirthDateAsString() {
               return birthdate.toString();
             }
           }
     - opts: True | False
     - a: 0
     - why: All fields are private, there are no setters, and no method hands out the BirthDate object itself: it only returns its text. So nothing outside can change a Student. (The paper prints birthdate.toString() ; read it as birthDate .)
     - CORRECT ANSWER: True
  9. - type: mcq
     - q: A final method in a superclass cannot be overridden in a subclass.
     - pts: 0.5
     - c: final
     - ch: Ch 4
     - opts: True | False
     - a: 0
     - why: final on a method fixes its implementation, so every subclass uses the same one. Trying to override it is a compile error.
     - CORRECT ANSWER: True

### 3

- title: Part 3: Travel agency
- intro: Scenario. We want to create an information management system for an online Travel agency. The company manages information of different travel packages. The company offers different kinds of travel packages (one day trips or multi-day trips). Both travel packages are identified by an ID, a commercial name, a description and a price. One day trip includes a flight and a day tour (program of visit). Multi-day trips have a flight, a day tour and also have a hotel included. (You do not need to create classes Flight, DayTour and Hotel, we consider we already have these classes.)
- items: 
  0. - type: code
     - q: Questions: a. Create all the classes needed to support this system. b. Use object-oriented principles accordingly: inheritance, polymorphism. c. Maximize code reuse. d. Create the needed exceptions to handle invalid arguments when creating objects of the two types (one day trip and multi-day trip).
     - pts: 5
     - c: Class design
     - ch: Ch 4
     - groups: 
       0. 0. An abstract superclass for the travel packages
          1. abstract class
       1. 0. The shared data in the superclass: ID, commercial name, description, price
          1. name | desc | description
       2. 0. Two subclasses that extend it (one day and multi-day)
          1. extends
       3. 0. Reuse: the subclasses call the superclass constructor
          1. super
       4. 0. Flight and DayTour as fields
          1. flight
       5. 0. Hotel in the multi-day trip only
          1. hotel
       6. 0. Polymorphism: a method overridden in the subclasses
          1. override
       7. 0. Invalid arguments are rejected by throwing an exception
          1. throw new
     - model: 
           <p><strong>(a), (b) and (c)</strong> What both packages share goes in one abstract class, and each kind of trip adds only what is different.</p><pre><code>public abstract class TravelPackage {
             private final int id;
             private String commercialName;
             private String description;
             private double price;
             private Flight flight;      // both kinds include a flight
             private DayTour dayTour;    // and a day tour
           
             public TravelPackage(int id, String commercialName, String description,
                 double price, Flight flight, DayTour dayTour) throws InvalidPackageException {
               if (id &lt;= 0)
                 throw new InvalidPackageException("ID must be positive: " + id);
               if (commercialName == null || commercialName.isBlank())
                 throw new InvalidPackageException("Commercial name is required");
               if (price &lt; 0)
                 throw new InvalidPackageException("Price cannot be negative: " + price);
               if (flight == null || dayTour == null)
                 throw new InvalidPackageException("A package needs a flight and a day tour");
               this.id = id;
               this.commercialName = commercialName;
               this.description = description;
               this.price = price;
               this.flight = flight;
               this.dayTour = dayTour;
             }
           
             public int getId() { return id; }
             public String getCommercialName() { return commercialName; }
             public String getDescription() { return description; }
             public double getPrice() { return price; }
           
             public abstract String getDetails();   // each kind of trip answers in its own way
           
             @Override
             public String toString() {
               return commercialName + " (SAR " + price + "): " + getDetails();
             }
           }
           
           public class OneDayTrip extends TravelPackage {
             public OneDayTrip(int id, String commercialName, String description, double price,
                 Flight flight, DayTour dayTour) throws InvalidPackageException {
               super(id, commercialName, description, price, flight, dayTour);
             }
           
             @Override
             public String getDetails() { return "one day: flight and day tour"; }
           }
           
           public class MultiDayTrip extends TravelPackage {
             private Hotel hotel;        // only multi-day trips have a hotel
           
             public MultiDayTrip(int id, String commercialName, String description, double price,
                 Flight flight, DayTour dayTour, Hotel hotel) throws InvalidPackageException {
               super(id, commercialName, description, price, flight, dayTour);
               if (hotel == null)
                 throw new InvalidPackageException("A multi-day trip needs a hotel");
               this.hotel = hotel;
             }
           
             public Hotel getHotel() { return hotel; }
           
             @Override
             public String getDetails() { return "several days: flight, day tour and hotel"; }
           }</code></pre><p><strong>(d)</strong> The exception is thrown inside the constructors, so an invalid package is never created.</p><pre><code>public class InvalidPackageException extends Exception {
             public InvalidPackageException(String message) {
               super(message);
             }
           }</code></pre><p>Polymorphism: <code>for (TravelPackage p : packages) System.out.println(p);</code> prints the right details for each kind of trip.</p><p>The instructor's sample uses the same three classes and throws <code>IllegalArgumentException</code> for a negative price. It checks the price in <code>setPrice()</code>, after the object exists; question (d) asks for the check when creating the object, so it belongs in the constructor.</p>
