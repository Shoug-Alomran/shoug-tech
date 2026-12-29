# SE411 | Midterm Exam (261)

Course: SE411  
Source: docs/academics/software-engineering/se411/exams/10-midterm-261/midterm-261.html

## Paper

SE411 · Software Construction · Past paper

### Midterm Exam (261)

 The real SE411 midterm from term 261, with the Event Ticketing System. Use Check answer on any question to see its answer and explanation straight away, or submit at the end for your total.

Date4 October 2026

Time60 minutes

Marks15

CoversChapters 1 to 4

 Answers follow the instructors' own solution. The same questions also went around as “Major 262”. Written and code answers are checked for the key points the question asks for, and you can mark them yourself after reading the model answer.

### Part 1: Multiple choice
2.5 marks

Circle the correct answer.

0.5 mark

1.Which change to the following method best reduces its complexity and improves its readability without changing its behavior?

```
public double calc(double a, int t) {
  if (t == 1) {
    return a * 0.8;
  } else {
    if (t == 2) {
      return a * 0.9;
    } else {
      return a;
    }
  }
}
```

( ) AAdd a comment above each line explaining what the line does

( ) BRewrite the whole method body as a single nested ternary expression ( exp ? outputA : outputB )

( ) CRename the method to c and the parameters to x and y to make the code shorter

( ) DUse meaningful names and replace 0.8 and 0.9 with named constants

0.5 mark

2.In Git, which step must be performed before “git commit” so that a modified file is included in the new commit?

( ) Agit push, to send the file to the remote repository

( ) Bgit pull, to get the latest version from the remote repository

( ) Cgit add, to place the file in the staging area

( ) Dgit clone, to create a new copy of the repository

0.5 mark

3.The specification says: “a number is valid if it is even and greater than or equal to 10”. An AI assistant generated the following code. Which test input exposes the bug?

```
public boolean isValid(int number) {
  return number > 10 && number % 2 == 0;
}
```

( ) AisValid(12)

( ) BisValid(10)

( ) CisValid(7)

( ) DisValid(11)

0.5 mark

4.Which of the following methods does NOT compile?

( ) Avoid a() { throw new IllegalArgumentException("bad"); }

( ) Bvoid b() { throw new IOException("bad"); }

( ) Cvoid c() throws IOException { throw new IOException("bad"); }

( ) Dvoid d() { try { throw new IOException("bad"); } catch (IOException e) { log(e); } }

0.5 mark

5.Which of the following logging statements violates logging best practices?

( ) Alogger.info("User login: " + username + ", password=" + password);

( ) Blogger.severe("Payment failed for order " + orderId);

( ) Clogger.info("Application started");

( ) Dlogger.warning("Deprecated API called: " + apiName);

### Part 2: True or false
2.5 marks

Say if the statement is True or False.

0.5 mark

6.The constructors of a superclass are inherited by its subclasses, just like its public methods.

( ) ATrue

( ) BFalse

0.5 mark

7.RuntimeException, Error, and their subclasses are unchecked exceptions, so the compiler does not force the programmer to catch or declare them.

( ) ATrue

( ) BFalse

0.5 mark

8.The following code compiles successfully:

```
class Person {
  public Person (String name) { }
}
public class Student extends Person { }
```

( ) ATrue

( ) BFalse

0.5 mark

9.In a distributed version control system such as Git, each developer has a full local clone of the repository and can keep committing locally even when the network is unavailable.

( ) ATrue

( ) BFalse

0.5 mark

10.The default clone() method inherited from Object performs a deep copy, so the reference fields of the cloned object point to new, independent objects.

( ) ATrue

( ) BFalse

### Part 3: Coding questions
3 marks

1 mark

11.1. Correct the following lines of code:

a. List<Object> objects = new ArrayList<String>();

List<Object> objects = new ArrayList<String>();

1 mark

12.1b. Correct the following code:

```
public static int parseAge(String input) {
  assert input != null : "Input cannot be null";
  assert !input.isEmpty() : "Input cannot be empty";
  int age = Integer.parseInt(input);
  assert age >= 0 && age <= 150 : "Age must be between 0 and 150";
  return age;
}
```

____

1 mark

13.2. What is the output of the following code?

```
class Account {
  public static void print() { System.out.println("Account"); }
}
class WalletAccount extends Account {
  public static void print() { System.out.println("WalletAccount"); }
}
// in main code
Account a = new WalletAccount();
a.print();
```

____

0 words

### Part 4: Event Ticketing System
7 marks

Scenario. An events company wants to build an Event Ticketing System (ETS) to sell tickets for holiday gatherings and conferences. The system sells two kinds of tickets: StandardTicket and VipTicket. All tickets share the following attributes: a ticket ID (String), an event name (String), a seat number (int), and a base price (double).

A VipTicket additionally has a boolean indicating whether it includes backstage access (hasBackstageAccess).

The price before discount of a StandardTicket is its base price. The price before discount of a VipTicket is 1.5 × the base price, plus 200 if the ticket includes backstage access.

The marketing team changes its discount rules frequently. Currently there are three discount policies: NoDiscount (0%), StudentDiscount (20% off), and EarlyBirdDiscount (10% off). Any kind of ticket can use any discount policy, and the policy of a ticket can be changed after the ticket is created (e.g., when a customer shows a student card). The final price of a ticket is its price before discount after applying its current discount policy.

3 marks

14.a. Design all the classes needed to support this system using proper OO principles. Use an abstract class for the ticket hierarchy, and model the discount policies using an interface and composition (a ticket has a DiscountPolicy). Include constructors, getters and setters, a setDiscountPolicy method, and the finalPrice() method.

____

2 marks

15.b. Create a custom checked exception called InvalidTicketException that is thrown when a ticket is created with a null or empty ticket ID, a seat number less than or equal to zero, or a base price less than or equal to zero. Integrate this exception into your constructors. Then show how client code that creates a ticket should handle this exception, logging the problem at the appropriate log level instead of silently ignoring it.

____

2 marks

16.c. Using generics, write a utility method with the following signature: public static <T extends Ticket> T findMostExpensive(List<T> tickets)

The method returns the ticket with the highest final price and throws an IllegalArgumentException if the list is null or empty. Explain what advantage this signature gives the caller compared to: public static Ticket findMostExpensive(List<Ticket> tickets)

____

0 of 16 answered. Answers are saved in this browser.

SE411 · Midterm Exam (261) · 15 marks

## Questions with answers (4)

Answer numbers count from 0, matching the numbered options.

### 1

- title: Part 1: Multiple choice
- intro: Circle the correct answer.
- items: 
  0. - type: mcq
     - q: Which change to the following method best reduces its complexity and improves its readability without changing its behavior?
     - pts: 0.5
     - c: Readable code
     - ch: Ch 1
     - code: 
           public double calc(double a, int t) {
             if (t == 1) {
               return a * 0.8;
             } else {
               if (t == 2) {
                 return a * 0.9;
               } else {
                 return a;
               }
             }
           }
     - opts: 
       0. Add a comment above each line explaining what the line does
       1. Rewrite the whole method body as a single nested ternary expression ( exp ? outputA : outputB )
       2. Rename the method to c and the parameters to x and y to make the code shorter
       3. Use meaningful names and replace 0.8 and 0.9 with named constants
     - a: 3
     - why: Good names and named constants make the code explain itself. Comments on each line repeat what the code says, a nested ternary is harder to read, and one-letter names hide the meaning.
     - CORRECT ANSWER: Use meaningful names and replace 0.8 and 0.9 with named constants
  1. - type: mcq
     - q: In Git, which step must be performed before “git commit” so that a modified file is included in the new commit?
     - pts: 0.5
     - c: Git commands
     - ch: Ch 1
     - opts: 
       0. git push, to send the file to the remote repository
       1. git pull, to get the latest version from the remote repository
       2. git add, to place the file in the staging area
       3. git clone, to create a new copy of the repository
     - a: 2
     - why: git commit saves only what is staged, and git add is what stages a file. Push comes after the commit.
     - CORRECT ANSWER: git add, to place the file in the staging area
  2. - type: mcq
     - q: The specification says: “a number is valid if it is even and greater than or equal to 10”. An AI assistant generated the following code. Which test input exposes the bug?
     - pts: 0.5
     - c: Testing AI code
     - ch: Ch 1
     - code: 
           public boolean isValid(int number) {
             return number > 10 && number % 2 == 0;
           }
     - opts: isValid(12) | isValid(10) | isValid(7) | isValid(11)
     - a: 1
     - why: The code wrote > where the specification says >= . Only the boundary value 10 shows it: the spec says valid, the code returns false. The other three inputs give the same result either way.
     - CORRECT ANSWER: isValid(10)
  3. - type: mcq
     - q: Which of the following methods does NOT compile?
     - pts: 0.5
     - c: Checked exceptions
     - ch: Ch 3
     - opts: 
       0. void a() { throw new IllegalArgumentException("bad"); }
       1. void b() { throw new IOException("bad"); }
       2. void c() throws IOException { throw new IOException("bad"); }
       3. void d() { try { throw new IOException("bad"); } catch (IOException e) { log(e); } }
     - a: 1
     - why: IOException is checked, so it must be caught or declared, and b does neither. c declares it, d catches it, and a throws an unchecked exception, which needs nothing.
     - CORRECT ANSWER: void b() { throw new IOException("bad"); }
  4. - type: mcq
     - q: Which of the following logging statements violates logging best practices?
     - pts: 0.5
     - c: Logging
     - ch: Ch 3
     - opts: 
       0. logger.info("User login: " + username + ", password=" + password);
       1. logger.severe("Payment failed for order " + orderId);
       2. logger.info("Application started");
       3. logger.warning("Deprecated API called: " + apiName);
     - a: 0
     - why: Never log sensitive data: anyone who can read the log file would read the password. The other three use a level that fits the event.
     - CORRECT ANSWER: logger.info("User login: " + username + ", password=" + password);

### 2

- title: Part 2: True or false
- intro: Say if the statement is True or False.
- items: 
  0. - type: mcq
     - q: The constructors of a superclass are inherited by its subclasses, just like its public methods.
     - pts: 0.5
     - c: Constructors
     - ch: Ch 4
     - opts: True | False
     - a: 1
     - why: Constructors are never inherited. They run when the subclass constructor calls super(...) , written by you or added by Java.
     - CORRECT ANSWER: False
  1. - type: mcq
     - q: RuntimeException, Error, and their subclasses are unchecked exceptions, so the compiler does not force the programmer to catch or declare them.
     - pts: 0.5
     - c: Checked exceptions
     - ch: Ch 3
     - opts: True | False
     - a: 0
     - why: Everything else under Exception is checked, and the compiler makes you catch it or declare it.
     - CORRECT ANSWER: True
  2. - type: mcq
     - q: The following code compiles successfully:
     - pts: 0.5
     - c: Constructors
     - ch: Ch 4
     - code: 
           class Person {
             public Person (String name) { }
           }
           public class Student extends Person { }
     - opts: True | False
     - a: 1
     - why: Student gets a default constructor that calls super() , but Person has no no-argument constructor any more, because writing Person(String) removed the default one.
     - CORRECT ANSWER: False
  3. - type: mcq
     - q: In a distributed version control system such as Git, each developer has a full local clone of the repository and can keep committing locally even when the network is unavailable.
     - pts: 0.5
     - c: Distributed version control
     - ch: Ch 1
     - opts: True | False
     - a: 0
     - why: Commits go to your own copy of the whole history. You only need the network for push and pull.
     - CORRECT ANSWER: True
  4. - type: mcq
     - q: The default clone() method inherited from Object performs a deep copy, so the reference fields of the cloned object point to new, independent objects.
     - pts: 0.5
     - c: Shallow copy
     - ch: Ch 4
     - opts: True | False
     - a: 1
     - why: The default is a shallow copy: references are copied as they are, so the original and the clone point to the same inner objects.
     - CORRECT ANSWER: False

### 3

- title: Part 3: Coding questions
- items: 
  0. - type: code
     - q: 1. Correct the following lines of code: a. List<Object> objects = new ArrayList<String>();
     - pts: 1
     - c: Generic subclassing
     - ch: Ch 2
     - groups: 
       0. 0. Both sides use the same type argument
          1. 0. re:List\s* \s*\w+\s*=\s*new\s+ArrayList\s*
             1. re:List\s* \s*\w+\s*=\s*new\s+ArrayList\s*
             2. re:List\s* ]*>\s*\w+\s*=\s*new\s+ArrayList
          2. 1
     - model: 
           <pre><code>List&lt;Object&gt; objects = new ArrayList&lt;Object&gt;();
           // or
           List&lt;String&gt; objects = new ArrayList&lt;String&gt;();</code></pre><p>Generics are invariant: <code>ArrayList&lt;String&gt;</code> is not a <code>List&lt;Object&gt;</code>, even though a String is an Object. Use the same type on both sides (or <code>&lt;&gt;</code> on the right).</p>
     - start: List objects = new ArrayList ();
  1. - type: code
     - q: 1b. Correct the following code:
     - pts: 1
     - c: Assertions or exceptions
     - ch: Ch 3
     - code: 
           public static int parseAge(String input) {
             assert input != null : "Input cannot be null";
             assert !input.isEmpty() : "Input cannot be empty";
             int age = Integer.parseInt(input);
             assert age >= 0 && age <= 150 : "Age must be between 0 and 150";
             return age;
           }
     - groups: 
       0. 0. An if check replaces each assert
          1. if
       1. 0. Bad input is rejected by throwing an exception
          1. throw new illegalargumentexception | throw new
          2. 2
       2. 0. Null and empty input are checked
          1. input null | isempty | isblank
       3. 0. The age range 0 to 150 is checked
          1. age 0 | age 150
     - model: 
           <pre><code>public static int parseAge(String input) {
             if (input == null) {
               throw new IllegalArgumentException("Input cannot be null");
             }
             if (input.isEmpty()) {
               throw new IllegalArgumentException("Input cannot be empty");
             }
             int age;
             try {
               age = Integer.parseInt(input);
             } catch (NumberFormatException e) {
               throw new IllegalArgumentException("Input must be a valid integer", e);
             }
             if (age &lt; 0 || age &gt; 150) {
               throw new IllegalArgumentException("Age must be between 0 and 150");
             }
             return age;
           }</code></pre><p><code>assert</code> is for checking the programmer's own assumptions, and it's switched off when the program runs normally, so user input would go unchecked. Input from outside needs exceptions.</p>
  2. - type: short
     - q: 2. What is the output of the following code?
     - pts: 1
     - c: Static methods
     - ch: Ch 4
     - code: 
           class Account {
             public static void print() { System.out.println("Account"); }
           }
           class WalletAccount extends Account {
             public static void print() { System.out.println("WalletAccount"); }
           }
           // in main code
           Account a = new WalletAccount();
           a.print();
     - groups: 
       0. 0. Account
          1. re:^\W*account\W*$ | re:\baccount\b(?!.*walletaccount\W*$)
     - model: Account Static methods are hidden, not overridden, so there's no dynamic binding. The compiler picks the method from the declared type of a , which is Account. If print() weren't static, the output would be WalletAccount.
     - brief: true

### 4

- title: Part 4: Event Ticketing System
- intro: Scenario. An events company wants to build an Event Ticketing System (ETS) to sell tickets for holiday gatherings and conferences. The system sells two kinds of tickets: StandardTicket and VipTicket. All tickets share the following attributes: a ticket ID (String), an event name (String), a seat number (int), and a base price (double). A VipTicket additionally has a boolean indicating whether it includes backstage access (hasBackstageAccess). The price before discount of a StandardTicket is its base price. The price before discount of a VipTicket is 1.5 × the base price, plus 200 if the ticket includes backstage access. The marketing team changes its discount rules frequently. Currently there are three discount policies: NoDiscount (0%), StudentDiscount (20% off), and EarlyBirdDiscount (10% off). Any kind of ticket can use any discount policy, and the policy of a ticket can be changed after the ticket is created (e.g., when a customer shows a student card). The final price of a ticket is its price before discount after applying its current discount policy.
- items: 
  0. - type: code
     - q: a. Design all the classes needed to support this system using proper OO principles. Use an abstract class for the ticket hierarchy, and model the discount policies using an interface and composition (a ticket has a DiscountPolicy). Include constructors, getters and setters, a setDiscountPolicy method, and the finalPrice() method.
     - pts: 3
     - c: Composition over inheritance
     - ch: Ch 4
     - groups: 
       0. 0. interface DiscountPolicy
          1. interface discountpolicy
       1. 0. Three classes implement it
          1. implements discountpolicy
       2. 0. The 20% and 10% discounts
          1. 0 20 | 0 2 | 0 8 | 0 80
       3. 0. abstract class Ticket
          1. abstract class ticket
       4. 0. Ticket has a DiscountPolicy field
          1. private discountpolicy | discountpolicy
       5. 0. StandardTicket and VipTicket extend Ticket
          1. extends ticket
       6. 0. Each ticket defines its own price before discount
          1. abstract double | override
       7. 0. VIP price: 1.5 × base, plus 200 with backstage access
          1. 1 5
       8. 0. finalPrice() applies the current policy
          1. finalprice
       9. 0. setDiscountPolicy()
          1. setdiscountpolicy
       10. 0. Constructors reuse Ticket's with super
          1. super
     - model: 
           <pre><code>public interface DiscountPolicy {
             double apply(double price);          // returns the price after the discount
           }
           
           public class NoDiscount implements DiscountPolicy {
             @Override
             public double apply(double price) { return price; }
           }
           
           public class StudentDiscount implements DiscountPolicy {
             private static final double RATE = 0.20;
             @Override
             public double apply(double price) { return price * (1 - RATE); }
           }
           
           public class EarlyBirdDiscount implements DiscountPolicy {
             private static final double RATE = 0.10;
             @Override
             public double apply(double price) { return price * (1 - RATE); }
           }
           
           public abstract class Ticket {
             private final String ticketId;       // an ID should not change after creation
             private String eventName;
             private int seatNumber;
             private double basePrice;
             private DiscountPolicy discountPolicy;   // composition: a ticket HAS-A policy
           
             public Ticket(String ticketId, String eventName, int seatNumber, double basePrice)
                 throws InvalidTicketException {      // the checks are part (b)
               if (ticketId == null || ticketId.trim().isEmpty()) {
                 throw new InvalidTicketException("Ticket ID cannot be null or empty");
               }
               validateSeat(seatNumber);
               validatePrice(basePrice);
               this.ticketId = ticketId;
               this.eventName = eventName;
               this.seatNumber = seatNumber;
               this.basePrice = basePrice;
               this.discountPolicy = new NoDiscount();   // sensible default
             }
           
             public abstract double priceBeforeDiscount();   // each kind has its own pricing
           
             public double finalPrice() {                    // the same for all tickets
               return discountPolicy.apply(priceBeforeDiscount());
             }
           
             public void setDiscountPolicy(DiscountPolicy policy) {
               if (policy == null) {
                 throw new IllegalArgumentException("Discount policy cannot be null");
               }
               this.discountPolicy = policy;
             }
           
             private static void validateSeat(int seat) throws InvalidTicketException {
               if (seat &lt;= 0) throw new InvalidTicketException("Seat number must be &gt; 0: " + seat);
             }
           
             private static void validatePrice(double price) throws InvalidTicketException {
               if (price &lt;= 0) throw new InvalidTicketException("Base price must be &gt; 0: " + price);
             }
           
             public String getTicketId() { return ticketId; }
             public String getEventName() { return eventName; }
             public int getSeatNumber() { return seatNumber; }
             public double getBasePrice() { return basePrice; }
             public DiscountPolicy getDiscountPolicy() { return discountPolicy; }
           
             public void setEventName(String eventName) { this.eventName = eventName; }
             public void setSeatNumber(int seatNumber) throws InvalidTicketException {
               validateSeat(seatNumber);
               this.seatNumber = seatNumber;
             }
             public void setBasePrice(double basePrice) throws InvalidTicketException {
               validatePrice(basePrice);
               this.basePrice = basePrice;
             }
           }
           
           public class StandardTicket extends Ticket {
             public StandardTicket(String ticketId, String eventName, int seatNumber, double basePrice)
                 throws InvalidTicketException {
               super(ticketId, eventName, seatNumber, basePrice);
             }
           
             @Override
             public double priceBeforeDiscount() { return getBasePrice(); }
           }
           
           public class VipTicket extends Ticket {
             private static final double VIP_MULTIPLIER = 1.5;
             private static final double BACKSTAGE_FEE = 200;
             private boolean hasBackstageAccess;
           
             public VipTicket(String ticketId, String eventName, int seatNumber, double basePrice,
                 boolean hasBackstageAccess) throws InvalidTicketException {
               super(ticketId, eventName, seatNumber, basePrice);
               this.hasBackstageAccess = hasBackstageAccess;
             }
           
             @Override
             public double priceBeforeDiscount() {
               double price = getBasePrice() * VIP_MULTIPLIER;
               if (hasBackstageAccess) price += BACKSTAGE_FEE;
               return price;
             }
           
             public boolean hasBackstageAccess() { return hasBackstageAccess; }
             public void setBackstageAccess(boolean access) { this.hasBackstageAccess = access; }
           }</code></pre><p>Why composition for the discounts: the policy can change while the ticket lives, and any ticket can use any policy. With inheritance you'd need a class for every pair (StudentVipTicket, EarlyBirdStandardTicket...) and a ticket could never switch.</p>
  1. - type: code
     - q: b. Create a custom checked exception called InvalidTicketException that is thrown when a ticket is created with a null or empty ticket ID, a seat number less than or equal to zero, or a base price less than or equal to zero. Integrate this exception into your constructors. Then show how client code that creates a ticket should handle this exception, logging the problem at the appropriate log level instead of silently ignoring it.
     - pts: 2
     - c: Custom exceptions
     - ch: Ch 3
     - groups: 
       0. 0. InvalidTicketException extends Exception, so it is checked
          1. invalidticketexception extends exception
          2. 2
       1. 0. The message goes to super(message)
          1. super message | super
       2. 0. The constructor throws it for a bad ID, seat number or price
          1. throw new invalidticketexception
       3. 0. The constructor declares it
          1. throws invalidticketexception
       4. 0. The client catches it
          1. catch invalidticketexception
       5. 0. The client logs it (warning or severe)
          1. warning | warn | severe | error | log level
     - model: 
           <pre><code>public class InvalidTicketException extends Exception {   // extends Exception: checked
             public InvalidTicketException(String message) {
               super(message);
             }
             public InvalidTicketException(String message, Throwable cause) {
               super(message, cause);
             }
           }
           
           // In the Ticket constructor (StandardTicket and VipTicket declare it too):
           public Ticket(String ticketId, String eventName, int seatNumber, double basePrice)
               throws InvalidTicketException {
             if (ticketId == null || ticketId.trim().isEmpty())
               throw new InvalidTicketException("Ticket ID cannot be null or empty");
             if (seatNumber &lt;= 0)
               throw new InvalidTicketException("Seat number must be &gt; 0: " + seatNumber);
             if (basePrice &lt;= 0)
               throw new InvalidTicketException("Base price must be &gt; 0: " + basePrice);
             // ... assign the fields
           }
           
           // Client code
           public class TicketOffice {
             private static final Logger logger = Logger.getLogger(TicketOffice.class.getName());
           
             public static void main(String[] args) {
               try {
                 Ticket t = new VipTicket("T-100", "Eid Gathering", 0, 300, true);
                 System.out.println("Final price: " + t.finalPrice());
               } catch (InvalidTicketException ex) {
                 logger.log(Level.WARNING, "Ticket was not created: " + ex.getMessage(), ex);
               }
             }
           }</code></pre><p>WARNING fits: one ticket was refused, but the application carries on. SEVERE is for failures that stop the application working. (The printed solution leaves out the client code, so that part is ours.)</p>
  2. - type: code
     - q: c. Using generics, write a utility method with the following signature: public static <T extends Ticket> T findMostExpensive(List<T> tickets) The method returns the ticket with the highest final price and throws an IllegalArgumentException if the list is null or empty. Explain what advantage this signature gives the caller compared to: public static Ticket findMostExpensive(List<Ticket> tickets)
     - pts: 2
     - c: Bounded generics
     - ch: Ch 2
     - groups: 
       0. 0. Rejects a null or empty list
          1. isempty | size 0
       1. 0. Throws IllegalArgumentException
          1. throw new illegalargumentexception
       2. 0. Loops over the tickets
          1. for | stream | while
       3. 0. Compares final prices
          1. finalprice
       4. 0. Advantage: accepts a list of a subtype such as List
          1. list vipticket | list standardticket | subtype | subclass | invariant
       5. 0. Advantage: returns the exact type, so no cast
          1. cast | casting | specific type | exact type | same type
     - model: 
           <pre><code>public static &lt;T extends Ticket&gt; T findMostExpensive(List&lt;T&gt; tickets) {
             if (tickets == null || tickets.isEmpty()) {
               throw new IllegalArgumentException("Ticket list cannot be null or empty");
             }
             T mostExpensive = tickets.get(0);
             for (T t : tickets) {
               if (t.finalPrice() &gt; mostExpensive.finalPrice()) {
                 mostExpensive = t;
               }
             }
             return mostExpensive;
           }</code></pre><p><strong>Advantages.</strong> 1. It accepts lists of subtypes. Generics are invariant, so a <code>List&lt;VipTicket&gt;</code> is not a <code>List&lt;Ticket&gt;</code>, and the other version won't compile with one.</p><p>2. It returns the exact type you passed in, so no cast is needed:</p><pre><code>List&lt;VipTicket&gt; vips = ...;
           VipTicket top = findMostExpensive(vips);   // no cast
           top.hasBackstageAccess();                  // a VipTicket-only method</code></pre>
