"""SE411 midterms and quizzes, typed from the papers. See kit.py for the markup."""
from .kit import C, M, T, W, part

# ------------------------------------------------------------ Midterm 242
TRAVEL = """**Scenario.** We want to create an information management system for an online Travel agency. The company manages information of different travel packages. The company offers different kinds of travel packages (one day trips or multi-day trips).

Both travel packages are identified by an ID, a commercial name, a description and a price.

One day trip includes a flight and a day tour (program of visit). Multi-day trips have a flight, a day tour and also have a hotel included.

(You do not need to create classes Flight, DayTour and Hotel, we consider we already have these classes.)"""


def midterm242():
    p1 = [
        M("What is software construction primarily concerned with?", ["Only writing code", "The detailed creation of working, meaningful software through a combination of coding, verification, unit testing, integration testing, and debugging", "Only testing the software", "Only documenting the software"], "B", "This is the definition on the slide: construction is the detailed creation of working software, and it combines coding with verification, testing and debugging. The three “only” options each keep just one part of it.", "What construction is", (1, 4, 1)),
        M("Which of the following is NOT a key activity in software construction?", ["Managing dependencies", "Coding", "Marketing", "Unit testing"], "C", "Marketing sells the product, it doesn't build it. Coding, unit testing and managing dependencies are all part of building the software.", "What construction is", (1, 6, 1)),
        M("What is the relationship between software construction and other software development activities?", ["Software construction is independent of other activities", "Software construction is the only important activity", "Software construction is a central activity that includes coding and testing", "Software construction comes before all other activities"], "C", "Construction sits in the middle of the life cycle: it uses the results of requirements and design, and feeds system testing. It's never independent, and it can't come first.", "What construction is", (1, 5, 1)),
        M("What is the primary purpose of coding standards in software construction?", ["To make the code look pretty", "To ensure consistency, readability, and maintainability of the code", "To make the code run faster", "To reduce the amount of code written"], "B", "A shared standard lets everyone read everyone else's code the same way, which makes it easier to maintain. It has no effect on speed.", "Readable code", (1, 19, 2)),
        M("What is the main purpose of version control in software construction?", ["To track changes in source code over time", "To compile code faster", "To automatically fix bugs", "To generate documentation"], "A", "Version control records who changed what and when, so you can see the history and go back. Compiling, fixing and documenting are other tools' jobs.", "Version control", (1, 30, 4)),
        M("Which of the following is NOT a benefit of using version control?", ["Ability to revert to previous versions", "Automatic code optimization", "Collaboration between team members", "Tracking changes and history"], "B", "Version control stores and merges versions of your code. It never rewrites the code to make it faster.", "Version control", (1, 29, 4)),
        M("What is a ‘commit’ in version control?", ["A way to delete code", "A method to compile code", "A way to share code on social media", "A snapshot of changes made to the codebase"], "D", "A commit saves the staged changes as one snapshot in the local history, with a message and an ID you can return to.", "Git commit", (1, 45, 4)),
        M("What is a ‘branch’ in version control?", ["A separate line of development", "A way to delete files", "A method to optimize code", "A tool for code formatting"], "A", "A branch lets you work on a feature or fix on its own line, without touching the main code until you merge.", "Branching", (1, 42, 4)),
        M("What is the purpose of a ‘pull request’ in version control?", ["To request deletion of code", "To pull a list of comments from a branch", "To propose changes to be merged into the main codebase", "To format code"], "C", "A pull request asks the team to review a branch and then merge it into the main code. Reviewers' comments are a result of it, not its purpose.", "Code review", (1, 49, 4)),
        M("Which of the following is a best practice for commit messages in version control?", ["Writing long, detailed messages about every small change", "Using clear, concise messages that describe the purpose of the changes", "Not writing any messages", "Leave messages to be edited by the reviewer"], "B", "A short message that says why the change was made lets a teammate understand the history without opening every diff.", "Git commit", (1, 50, 4)),
    ]
    p2 = [
        T("Encapsulation in object-oriented programming means hiding the internal state of an object and requiring all interaction to be performed through an object's methods.", True, "Fields are private and other classes go through public methods, so the class controls every change to its own data.", "Encapsulation", (4, 4, 1)),
        T("Design patterns are reusable solutions to common software design problems.", True, "A pattern (Adapter, Factory Method, Singleton) is a known design you adapt to your own problem. It isn't ready-made code.", "Design patterns", (4, 140, 7)),
        T("Code organization and modularity have no impact on software maintainability.", False, "They have a large impact: small, well-organized modules are easier to understand, test and change.", "Maintainability", (1, 15, 2)),
        T("Inheritance allows a class to inherit properties and methods from another class.", True, "The subclass gets the superclass's accessible fields and methods. Constructors are the exception: they aren't inherited.", "Inheritance", (4, 13, 2)),
        T("Lambda expressions in Java can only be used with functional interfaces.", True, "A lambda gives the body of one method, so its target type must have exactly one abstract method. That is a functional interface.", "Lambda expressions", (2, 6, 1)),
        T("In Java, the following class can be used as a linked list node of any type:", True, "`T` stands for whatever type you choose, for example `Node<String>` or `Node<Integer>`, and `next` points to another node of the same type.", "Generic classes", (2, 16, 2),
          code="class Node<T> {\n  T data;\n  Node<T> next;\n  Node(T d, Node<T> n) {\n    data = d; next = n;\n  }\n}"),
        T("In a software project that is using github to share source code, a good branching strategy consists of creating a unique branch on which all the teams adds their contributions.", False, "With one shared branch, everyone's unfinished work mixes and conflicts. A good strategy (GitFlow) gives each feature, release and hotfix its own branch and merges when it's ready.", "Branching", (1, 44, 4)),
        T("If we have the following method:", False, "`List<? extends Button>` accepts a list of Button or of one of its subclasses. `String` isn't a Button, so `createItems(textList)` doesn't compile.", "Wildcards", (2, 22, 3),
          code="private void createItems(List<? extends Button> myItems)\n{\n  ....\n}\n\n// Then we can use the method this way:\nList<String> textList = new ArrayList<>();\ncreateItems(textList);"),
        T("This class is immutable:", True, "All fields are private, there are no setters, and no method hands out the BirthDate object itself: it only returns its text. So nothing outside can change a Student. (The paper prints `birthdate.toString()`; read it as `birthDate`.)", "Immutable objects", (4, 174, 8),
          code="public class Student {\n  private int id;\n  private BirthDate birthDate;\n\n  public Student(int id, int year, int month, int day) {\n    this.id = id;\n    this.birthDate = new BirthDate(year, month, day);\n  }\n\n  public int getId() {\n    return id;\n  }\n\n  public String getBirthDateAsString() {\n    return birthdate.toString();\n  }\n}"),
        T("A final method in a superclass cannot be overridden in a subclass.", True, "`final` on a method fixes its implementation, so every subclass uses the same one. Trying to override it is a compile error.", "final", (4, 93, 5)),
    ]
    model = """**(a), (b) and (c)** What both packages share goes in one abstract class, and each kind of trip adds only what is different.

```
public abstract class TravelPackage {
  private final int id;
  private String commercialName;
  private String description;
  private double price;
  private Flight flight;      // both kinds include a flight
  private DayTour dayTour;    // and a day tour

  public TravelPackage(int id, String commercialName, String description,
      double price, Flight flight, DayTour dayTour) throws InvalidPackageException {
    if (id <= 0)
      throw new InvalidPackageException("ID must be positive: " + id);
    if (commercialName == null || commercialName.isBlank())
      throw new InvalidPackageException("Commercial name is required");
    if (price < 0)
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
}
```

**(d)** The exception is thrown inside the constructors, so an invalid package is never created.

```
public class InvalidPackageException extends Exception {
  public InvalidPackageException(String message) {
    super(message);
  }
}
```

Polymorphism: `for (TravelPackage p : packages) System.out.println(p);` prints the right details for each kind of trip.

The instructor's sample uses the same three classes and throws `IllegalArgumentException` for a negative price. It checks the price in `setPrice()`, after the object exists; question (d) asks for the check when creating the object, so it belongs in the constructor."""
    p3 = [C("Questions:\na. Create all the classes needed to support this system.\nb. Use object-oriented principles accordingly: inheritance, polymorphism.\nc. Maximize code reuse.\nd. Create the needed exceptions to handle invalid arguments when creating objects of the two types (one day trip and multi-day trip).", 5, [
        ["An abstract superclass for the travel packages", ["abstract class"]],
        ["The shared data in the superclass: ID, commercial name, description, price", ["name", "desc", "description"]],
        ["Two subclasses that extend it (one day and multi-day)", ["extends"]],
        ["Reuse: the subclasses call the superclass constructor", ["super"]],
        ["Flight and DayTour as fields", ["flight"]],
        ["Hotel in the multi-day trip only", ["hotel"]],
        ["Polymorphism: a method overridden in the subclasses", ["override"]],
        ["Invalid arguments are rejected by throwing an exception", ["throw new"]],
    ], model, "Class design", (4, 58, 5))]
    return [part("Part 1: Multiple choice", p1, 0.5, "Choose the correct answer for each question."), part("Part 2: True or false", p2, 0.5, "Say if the statement is true or false."), part("Part 3: Travel agency", p3, None, TRAVEL)]


# ------------------------------------------------------------ Midterm 251
CATALOG = """**Case Study: E-commerce Product Catalog System.** An e-commerce company is developing a new **Product Catalog System (PCS)** to manage its diverse inventory. The system must effectively model different types of products and their associated features.

The core system must accommodate various product classifications:
• **PhysicalProduct:** Requires tracking of weight and inventory (no. of available units).
• **DigitalProduct:** Requires a downloadURL.
• **ServiceProduct:** Requires a durationInHours and a description.

**Core Product Data:** Every product must have a unique ID (String), a Name (String), a Price (double), and a collection of product features.

The product features contain a list of individual **KeySpecification** items that describe the product. A **KeySpecification** represents critical technical data (e.g., “RAM: 16GB”, “Screen Size: 6.7 inches”) and requires a specName and a specValue."""


def midterm251():
    p1 = [
        M("Which of the following is TRUE about the usage of lambda expressions in place of a given method argument `methodA((a) -> b)`?", ["Can be assigned to an argument of any type", "Should have only the same number of arguments as the method they implement", "The method argument's type should be an interface with only one abstract method", "The method argument's type should be a pure function."], "C", "A lambda needs a functional interface as its target type: one abstract method, so Java knows which method the lambda implements. B is only part of the story: the parameter types and the return type must match too.", "Lambda expressions", (2, 6, 1)),
        M("HBox layout in JavaFX", ["arranges a series of nodes in a single column", "places elements on top of each other", "arranges a series of nodes in a single row", "None of the above"], "C", "H is for horizontal: HBox puts nodes side by side in one row. VBox makes one column, and StackPane stacks nodes on top of each other. (JavaFX layouts were in an older version of the course; the current slides only add JavaFX as a Maven dependency.)", "JavaFX", (3, 10, 1)),
        M("Which of the following is NOT an advantage of Generics in Java?", ["Same code can be used on different data types", "Type casting is not needed", "Can store more than one type of object", "Type safety is ensured"], "C", "Mixing types in one collection is what raw, pre-generics lists did, and it's the problem generics solve. `List<String>` holds Strings only, so no cast is needed and wrong types fail at compile time.", "Generics", (2, 14, 2)),
        M("Choose the CORRECT and most complete pom.xml file,", [
            "<build>\n  <plugins>\n    <plugin>\n      <groupId>org.codehaus.mojo</groupId>\n      <version>3.5.0</version>\n    </plugin>\n  </plugins>\n</build>",
            "<build>\n  <plugins>\n    <plugin>\n      <groupId>org.codehaus.mojo</groupId>\n      <artefactId>exec-maven-plugin</artifactId>\n      <version>3.5.0</version>\n  </plugins>\n</build>",
            "<build>\n  <plugins>\n    <plugin>\n      <groupId>org.codehaus.mojo</groupId>\n      <artifactId>exec-maven-plugin</artifactId>\n      <version>3.5.0</version>\n    </plugin>\n  </plugins>\n</build>",
            "<plugins>\n  <plugin>\n    <groupId>org.codehaus.mojo</groupId>\n    <artefactId>exec-maven-plugin</artifactId>\n    <version>3.5.0</version>\n  </plugin>\n</plugins>"], "C", "A plugin needs groupId, artifactId and version, inside `<build><plugins>`. A has no artifactId. B misspells the opening tag (`artefactId`) and never closes `</plugin>`. D has the same misspelling and no `<build>`.", "Maven", (3, 24, 1)),
        M("__________ is used for throwing an exception and __________ is used for declaring an exception", ["throws/throw", "throw/throws", "try/catch", "throw/catch"], "B", "`throw new X()` inside the method body throws one exception. `throws X` in the method header warns callers that it may happen.", "throw and throws", (3, 45, 3)),
        M("Structured logs are used for", ["logging sensitive data", "asynchronous logging", "easy parsing and analysis", "avoiding performance overheads"], "C", "A structured log (JSON, for example) has named fields, so a tool can search and filter it. Asynchronous logging is what helps performance, and sensitive data should never be logged.", "Logging", (3, 104, 7)),
        M("Generics in Java can be tricky. Choose the INCORRECT statement.", ["`Set<double>` can contain only non-duplicate double values", "`List<? extends Person>` can contain any Person, Employee or Client if Employee and Client are subclasses of Person", "`List<?>` can contain objects of any type", "`ArrayList<String>` is a subclass of `List<Object>`"], "D", "Generics are invariant: String is a subclass of Object, but `ArrayList<String>` is not a subclass of `List<Object>`. (A is worded loosely too: Java needs `Set<Double>`, because generics don't take primitives. D is the statement the slides call wrong.)", "Generic subclassing", (2, 21, 3)),
        M("Which of the following features is exclusive to interfaces and not available in abstract classes?", ["Abstract methods", "Concrete methods", "Default methods", "Private methods"], "C", "`default` methods exist only in interfaces: a body that every implementing class gets for free. Abstract classes can have abstract, concrete and private methods.", "Interfaces", (4, 124, 6)),
        M("In method overloading, what must be different between the overloaded methods in the same class?", ["The method name", "The return type", "The access modifier", "The number or type of parameters"], "D", "Overloading keeps the name and changes the parameter list. A different return type or access modifier alone doesn't compile as an overload.", "Overloading", (4, 45, 4)),
        M("Assuming negative deposits are invalid, what exception is typically thrown when executing the statement `account.deposit(-100);`", ["NullPointerException", "ClassNotFoundException", "IllegalArgumentException", "NoSuchElementException"], "C", "The argument has the right type but a value the method can't accept, which is exactly what IllegalArgumentException says.", "Throwing exceptions", (3, 50, 3)),
    ]
    p2 = [
        T("As a result of *abstraction* in object-oriented programming, the user of a class does not need to know how the class is implemented in order to use it.".replace("*", ""), True, "Abstraction separates using a class from how it's built. You call `list.add(x)` without knowing how the array grows inside.", "Abstraction", (4, 4, 1)),
        T("Aggregation relationship between classes is also known as the has-a relationship.", True, "A Student has an Address: one object owns or uses another. Is-a is inheritance.", "Class relationships", (4, 8, 1)),
        T("A subclass can inherit the properties, methods as well as the constructor of its superclass.", False, "Constructors aren't inherited. The subclass calls one with `super(...)`, or Java inserts `super()` for it.", "Constructors", (4, 15, 2)),
        T("When a class realizes an interface class, it uses the extends keyword in its class declaration.", False, "A class `implements` an interface. `extends` is for a class extending a class, or an interface extending an interface.", "Interfaces", (4, 102, 6)),
        T("Consider the following class. If you want to instantiate an object from this class, this instantiation is possible: `Mapping<String, String> m1 = new Mapping<String, String>();`", True, "S and T are independent placeholders, so nothing stops you from giving both the same type.", "Generic classes", (2, 18, 2),
          code="public class Mapping<S, T> {\n  public Mapping() {}\n}"),
        T("When a method is declared final in a superclass, all of its subclasses will use the same implementation of the method.", True, "Nobody can override it, so the superclass's version is the only one.", "final", (4, 93, 5)),
        T("Method overriding is a form of polymorphism that allows the creation of multiple methods that have the same name but with different number and/or type of parameters.", False, "That describes overloading. Overriding keeps the same signature and gives it a new body in the subclass.", "Overriding and overloading", (4, 45, 4)),
        T("An abstract class in Java is a class that cannot be instantiated on its own i.e. it must have subclass(es).", True, "`new Shape()` on an abstract class doesn't compile. You create objects of its concrete subclasses.", "Abstract classes", (4, 58, 5)),
        T("Generics can work with both primitive and reference data types.", False, "Type arguments must be reference types: write `List<Integer>`, not `List<int>`. Autoboxing converts for you.", "Generics and primitives", (2, 41, 4)),
        T("Given the following definition of a method that adds two numbers, the test method below is correct to test the add method where calculator is an instance of the Calc class.", True, "`assertEquals(expected, actual)`: 8 is expected, and `add(3,5)` returns 8. The method has `@Test`, so JUnit runs it.", "JUnit", (1, 57, 5),
          code="public class Calc {\n  public int add(int a, int b){\n    return a + b;\n  }\n}\n\n@Test\nvoid testAdd(){\n  assertEquals(8, calculator.add(3,5));\n}"),
    ]
    p3 = [
        C("1. Abstraction and Hierarchy Design\na- Design the Object-Oriented design of the system. Use **abstract classes** and/or **interfaces** where appropriate.", 2.5, [
            ["An abstract Product class", ["abstract class product"]],
            ["ID, name and price in Product", ["price"]],
            ["Product holds a list of KeySpecification", ["list keyspec", "list keyspecification", "arraylist keyspecification", "arraylist keyspec"]],
            ["KeySpecification class with a name and a value", ["class keyspec", "class keyspecification"]],
            ["The three products extend Product", ["extends product"]],
            ["PhysicalProduct: weight and inventory", ["weight"]],
            ["DigitalProduct: downloadURL", ["downloadurl", "url"]],
            ["ServiceProduct: durationInHours and description", ["durationinhours", "duration"]],
            ["The subclass constructors reuse Product's with super", ["super"]],
        ], """```
public abstract class Product {
  private String id;
  private String name;
  private double price;
  private List<KeySpecification> features;

  public Product(String id, String name, double price, List<KeySpecification> features) {
    this.id = id;
    this.name = name;
    this.price = price;
    this.features = features;
  }

  public String getId() { return id; }
  public String getName() { return name; }
  public double getPrice() { return price; }
  public List<KeySpecification> getFeatures() { return features; }
}

public class PhysicalProduct extends Product {
  private double weight;
  private int inventory;      // number of available units

  public PhysicalProduct(String id, String name, double price,
      List<KeySpecification> features, double weight, int inventory) {
    super(id, name, price, features);
    this.weight = weight;
    this.inventory = inventory;
  }
}

public class DigitalProduct extends Product {
  private String downloadURL;

  public DigitalProduct(String id, String name, double price,
      List<KeySpecification> features, String downloadURL) {
    super(id, name, price, features);
    this.downloadURL = downloadURL;
  }
}

public class ServiceProduct extends Product {
  private int durationInHours;
  private String description;

  public ServiceProduct(String id, String name, double price,
      List<KeySpecification> features, int durationInHours, String description) {
    super(id, name, price, features);
    this.durationInHours = durationInHours;
    this.description = description;
  }
}

public class KeySpecification {
  private String specName;
  private String specValue;

  public KeySpecification(String specName, String specValue) {
    this.specName = specName;
    this.specValue = specValue;
  }

  public String getSpecName() { return specName; }
  public String getSpecValue() { return specValue; }
  public void setSpecValue(String specValue) { this.specValue = specValue; }
}
```

A Product **has** KeySpecifications (composition), and a PhysicalProduct **is a** Product (inheritance).""", "Class design", (4, 58, 5)),
        W("1b- Justify your choice between using an **interface** versus an **abstract class** for the top-level Product entity, considering the core data fields they must share (ID, Name, et cetera).", 0.5, [
            ["An abstract class", ["abstract"]],
            ["It can hold the shared instance fields (and constructor); an interface can't", ["field", "attribute", "data", "state", "constructor", "variable"]],
        ], "An abstract class. Every product shares real data (ID, name, price, features), and an abstract class can hold those instance fields once, with a constructor and getters that all three subclasses reuse. An interface can only declare constants and methods, so each class would have to repeat the fields. The relationship is also a strong is-a: a physical product is a product.", "Interface or abstract class", (4, 162, 6)),
        C("2. Modeling Relationships and Cloning. A critical function of the PCS is to **clone** an existing product (e.g., a Laptop V1 product) to create a new product version (e.g., Laptop V2), which starts with identical features but must be editable independently.\na- Implement the `java.lang.Cloneable` interface for the Product class.", 1, [
            ["Product implements Cloneable", ["implements cloneable"]],
            ["It overrides clone()", ["clone"]],
            ["It calls super.clone()", ["super clone"]],
            ["It deals with CloneNotSupportedException", ["clonenotsupportedexception"]],
        ], """```
public abstract class Product implements Cloneable {
  // fields, constructor and getters as before

  @Override
  public Product clone() {
    try {
      return (Product) super.clone();   // copies every field, including the subclass's
    } catch (CloneNotSupportedException ex) {
      throw new AssertionError(ex);     // can't happen: Product is Cloneable
    }
  }
}
```

`Cloneable` has no methods: it's a marker that allows `Object.clone()` to work. Without it, `super.clone()` throws CloneNotSupportedException.""", "Cloneable", (4, 186, 9)),
        C("2b- Ensure a **deep Copy of the** product is created when cloning.".replace("**deep Copy of the**", "**deep Copy** of the"), 1, [
            ["The clone gets its own new list", ["new arraylist"]],
            ["Each KeySpecification is copied too", ["new keyspec", "new keyspecification"]],
            ["The new list is stored in the clone", ["copy features", "clone features", "features copy", "prodspecs", "features"]],
        ], """```
@Override
public Product clone() {
  try {
    Product copy = (Product) super.clone();        // shallow: both share one list
    copy.features = new ArrayList<>();             // give the copy its own list...
    for (KeySpecification s : this.features) {     // ...and its own items
      copy.features.add(new KeySpecification(s.getSpecName(), s.getSpecValue()));
    }
    return copy;
  } catch (CloneNotSupportedException ex) {
    throw new AssertionError(ex);
  }
}
```

`super.clone()` alone is shallow: V1 and V2 would share one feature list, so editing V2 would change V1. The String and double fields need nothing extra.

The instructor's sample stops at `new ArrayList<KeySpec>(prodSpecs)`. That gives V2 its own list, but both lists still hold the same KeySpec objects, so changing one spec's value would show in both. Copying each item makes the copy fully deep.""", "Deep copy", (4, 188, 9)),
    ]
    return [part("Part 1: Multiple choice", p1, 0.5, "Choose the BEST answer for each question."), part("Part 2: True or false", p2, 0.5, "Indicate whether the following statements are TRUE or FALSE."), part("Part 3: Product Catalog System", p3, None, CATALOG)]


# ------------------------------------------------------------ Midterm 261 (= Major 262)
TICKETS = """**Scenario.** An events company wants to build an **Event Ticketing System (ETS)** to sell tickets for holiday gatherings and conferences. The system sells two kinds of tickets: StandardTicket and VipTicket. All tickets share the following attributes: a ticket ID (String), an event name (String), a seat number (int), and a base price (double).

A VipTicket additionally has a boolean indicating whether it includes backstage access (hasBackstageAccess).

The price before discount of a StandardTicket is its base price. The price before discount of a VipTicket is 1.5 × the base price, plus 200 if the ticket includes backstage access.

The marketing team changes its discount rules frequently. Currently there are three discount policies: NoDiscount (0%), StudentDiscount (20% off), and EarlyBirdDiscount (10% off). Any kind of ticket can use any discount policy, and the policy of a ticket can be changed after the ticket is created (e.g., when a customer shows a student card). The final price of a ticket is its price before discount after applying its current discount policy."""


def midterm261():
    p1 = [
        M("Which change to the following method best reduces its complexity and improves its readability without changing its behavior?", ["Add a comment above each line explaining what the line does", "Rewrite the whole method body as a single nested ternary expression ( exp ? outputA : outputB )", "Rename the method to c and the parameters to x and y to make the code shorter", "Use meaningful names and replace 0.8 and 0.9 with named constants"], "D", "Good names and named constants make the code explain itself. Comments on each line repeat what the code says, a nested ternary is harder to read, and one-letter names hide the meaning.", "Readable code", (1, 20, 2),
          code="public double calc(double a, int t) {\n  if (t == 1) {\n    return a * 0.8;\n  } else {\n    if (t == 2) {\n      return a * 0.9;\n    } else {\n      return a;\n    }\n  }\n}"),
        M("In Git, which step must be performed before “git commit” so that a modified file is included in the new commit?", ["git push, to send the file to the remote repository", "git pull, to get the latest version from the remote repository", "git add, to place the file in the staging area", "git clone, to create a new copy of the repository"], "C", "`git commit` saves only what is staged, and `git add` is what stages a file. Push comes after the commit.", "Git commands", (1, 37, 4)),
        M("The specification says: “a number is valid if it is even and greater than or equal to 10”. An AI assistant generated the following code. Which test input exposes the bug?", ["isValid(12)", "isValid(10)", "isValid(7)", "isValid(11)"], "B", "The code wrote `>` where the specification says `>=`. Only the boundary value 10 shows it: the spec says valid, the code returns false. The other three inputs give the same result either way.", "Testing AI code", (1, 59, 5),
          code="public boolean isValid(int number) {\n  return number > 10 && number % 2 == 0;\n}"),
        M("Which of the following methods does NOT compile?", ["`void a() { throw new IllegalArgumentException(\"bad\"); }`", "`void b() { throw new IOException(\"bad\"); }`", "`void c() throws IOException { throw new IOException(\"bad\"); }`", "`void d() { try { throw new IOException(\"bad\"); } catch (IOException e) { log(e); } }`"], "B", "IOException is checked, so it must be caught or declared, and b does neither. c declares it, d catches it, and a throws an unchecked exception, which needs nothing.", "Checked exceptions", (3, 55, 3)),
        M("Which of the following logging statements violates logging best practices?", ["`logger.info(\"User login: \" + username + \", password=\" + password);`", "`logger.severe(\"Payment failed for order \" + orderId);`", "`logger.info(\"Application started\");`", "`logger.warning(\"Deprecated API called: \" + apiName);`"], "A", "Never log sensitive data: anyone who can read the log file would read the password. The other three use a level that fits the event.", "Logging", (3, 104, 7)),
    ]
    p2 = [
        T("The constructors of a superclass are inherited by its subclasses, just like its public methods.", False, "Constructors are never inherited. They run when the subclass constructor calls `super(...)`, written by you or added by Java.", "Constructors", (4, 15, 2)),
        T("RuntimeException, Error, and their subclasses are unchecked exceptions, so the compiler does not force the programmer to catch or declare them.", True, "Everything else under Exception is checked, and the compiler makes you catch it or declare it.", "Checked exceptions", (3, 42, 2)),
        T("The following code compiles successfully:", False, "Student gets a default constructor that calls `super()`, but Person has no no-argument constructor any more, because writing `Person(String)` removed the default one.", "Constructors", (4, 30, 2),
          code="class Person {\n  public Person (String name) { }\n}\npublic class Student extends Person { }"),
        T("In a distributed version control system such as Git, each developer has a full local clone of the repository and can keep committing locally even when the network is unavailable.", True, "Commits go to your own copy of the whole history. You only need the network for push and pull.", "Distributed version control", (1, 36, 4)),
        T("The default clone() method inherited from Object performs a deep copy, so the reference fields of the cloned object point to new, independent objects.", False, "The default is a shallow copy: references are copied as they are, so the original and the clone point to the same inner objects.", "Shallow copy", (4, 187, 9)),
    ]
    p3 = [
        C("1. Correct the following lines of code:\na. `List<Object> objects = new ArrayList<String>();`", 1, [
            ["Both sides use the same type argument", ["re:List\\s*<\\s*Object\\s*>\\s*\\w+\\s*=\\s*new\\s+ArrayList\\s*<\\s*(Object)?\\s*>", "re:List\\s*<\\s*String\\s*>\\s*\\w+\\s*=\\s*new\\s+ArrayList\\s*<\\s*(String)?\\s*>", "re:List\\s*<\\s*\\?[^>]*>\\s*\\w+\\s*=\\s*new\\s+ArrayList"], 1],
        ], """```
List<Object> objects = new ArrayList<Object>();
// or
List<String> objects = new ArrayList<String>();
```

Generics are invariant: `ArrayList<String>` is not a `List<Object>`, even though a String is an Object. Use the same type on both sides (or `<>` on the right).""", "Generic subclassing", (2, 21, 3), start="List<Object> objects = new ArrayList<String>();"),
        C("1b. Correct the following code:", 1, [
            ["An if check replaces each assert", ["if"]],
            ["Bad input is rejected by throwing an exception", ["throw new illegalargumentexception", "throw new"], 2],
            ["Null and empty input are checked", ["input null", "isempty", "isblank"]],
            ["The age range 0 to 150 is checked", ["age 0", "age 150"]],
        ], """```
public static int parseAge(String input) {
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
  if (age < 0 || age > 150) {
    throw new IllegalArgumentException("Age must be between 0 and 150");
  }
  return age;
}
```

`assert` is for checking the programmer's own assumptions, and it's switched off when the program runs normally, so user input would go unchecked. Input from outside needs exceptions.""", "Assertions or exceptions", (3, 91, 6),
          code="public static int parseAge(String input) {\n  assert input != null : \"Input cannot be null\";\n  assert !input.isEmpty() : \"Input cannot be empty\";\n  int age = Integer.parseInt(input);\n  assert age >= 0 && age <= 150 : \"Age must be between 0 and 150\";\n  return age;\n}"),
        dict(W("2. What is the output of the following code?", 1, [["Account", ["re:^\\W*account\\W*$", "re:\\baccount\\b(?!.*walletaccount\\W*$)"]]],
          "**`Account`**\n\nStatic methods are hidden, not overridden, so there's no dynamic binding. The compiler picks the method from the declared type of `a`, which is Account. If `print()` weren't static, the output would be WalletAccount.", "Static methods", (4, 44, 4),
          code="class Account {\n  public static void print() { System.out.println(\"Account\"); }\n}\nclass WalletAccount extends Account {\n  public static void print() { System.out.println(\"WalletAccount\"); }\n}\n// in main code\nAccount a = new WalletAccount();\na.print();"), brief=True),
    ]
    p4 = [
        C("a. Design all the classes needed to support this system using proper OO principles. Use an abstract class for the ticket hierarchy, and model the discount policies using an interface and composition (a ticket has a DiscountPolicy). Include constructors, getters and setters, a setDiscountPolicy method, and the finalPrice() method.", 3, [
            ["interface DiscountPolicy", ["interface discountpolicy"]],
            ["Three classes implement it", ["implements discountpolicy"]],
            ["The 20% and 10% discounts", ["0 20", "0 2", "0 8", "0 80"]],
            ["abstract class Ticket", ["abstract class ticket"]],
            ["Ticket has a DiscountPolicy field", ["private discountpolicy", "discountpolicy"]],
            ["StandardTicket and VipTicket extend Ticket", ["extends ticket"]],
            ["Each ticket defines its own price before discount", ["abstract double", "override"]],
            ["VIP price: 1.5 × base, plus 200 with backstage access", ["1 5"]],
            ["finalPrice() applies the current policy", ["finalprice"]],
            ["setDiscountPolicy()", ["setdiscountpolicy"]],
            ["Constructors reuse Ticket's with super", ["super"]],
        ], """```
public interface DiscountPolicy {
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
    if (seat <= 0) throw new InvalidTicketException("Seat number must be > 0: " + seat);
  }

  private static void validatePrice(double price) throws InvalidTicketException {
    if (price <= 0) throw new InvalidTicketException("Base price must be > 0: " + price);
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
}
```

Why composition for the discounts: the policy can change while the ticket lives, and any ticket can use any policy. With inheritance you'd need a class for every pair (StudentVipTicket, EarlyBirdStandardTicket...) and a ticket could never switch.""", "Composition over inheritance", (4, 153, 6)),
        C("b. Create a custom checked exception called InvalidTicketException that is thrown when a ticket is created with a null or empty ticket ID, a seat number less than or equal to zero, or a base price less than or equal to zero. Integrate this exception into your constructors. Then show how client code that creates a ticket should handle this exception, logging the problem at the appropriate log level instead of silently ignoring it.", 2, [
            ["InvalidTicketException extends Exception, so it is checked", ["invalidticketexception extends exception"], 2],
            ["The message goes to super(message)", ["super message", "super"]],
            ["The constructor throws it for a bad ID, seat number or price", ["throw new invalidticketexception"]],
            ["The constructor declares it", ["throws invalidticketexception"]],
            ["The client catches it", ["catch invalidticketexception"]],
            ["The client logs it (warning or severe)", ["warning", "warn", "severe", "error", "log level"]],
        ], """```
public class InvalidTicketException extends Exception {   // extends Exception: checked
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
  if (seatNumber <= 0)
    throw new InvalidTicketException("Seat number must be > 0: " + seatNumber);
  if (basePrice <= 0)
    throw new InvalidTicketException("Base price must be > 0: " + basePrice);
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
}
```

WARNING fits: one ticket was refused, but the application carries on. SEVERE is for failures that stop the application working. (The printed solution leaves out the client code, so that part is ours.)""", "Custom exceptions", (3, 77, 5)),
        C("c. Using generics, write a utility method with the following signature: `public static <T extends Ticket> T findMostExpensive(List<T> tickets)`\nThe method returns the ticket with the highest final price and throws an IllegalArgumentException if the list is null or empty. Explain what advantage this signature gives the caller compared to: `public static Ticket findMostExpensive(List<Ticket> tickets)`", 2, [
            ["Rejects a null or empty list", ["isempty", "size 0"]],
            ["Throws IllegalArgumentException", ["throw new illegalargumentexception"]],
            ["Loops over the tickets", ["for", "stream", "while"]],
            ["Compares final prices", ["finalprice"]],
            ["Advantage: accepts a list of a subtype such as List<VipTicket>", ["list vipticket", "list standardticket", "subtype", "subclass", "invariant"]],
            ["Advantage: returns the exact type, so no cast", ["cast", "casting", "specific type", "exact type", "same type"]],
        ], """```
public static <T extends Ticket> T findMostExpensive(List<T> tickets) {
  if (tickets == null || tickets.isEmpty()) {
    throw new IllegalArgumentException("Ticket list cannot be null or empty");
  }
  T mostExpensive = tickets.get(0);
  for (T t : tickets) {
    if (t.finalPrice() > mostExpensive.finalPrice()) {
      mostExpensive = t;
    }
  }
  return mostExpensive;
}
```

**Advantages.** 1. It accepts lists of subtypes. Generics are invariant, so a `List<VipTicket>` is not a `List<Ticket>`, and the other version won't compile with one.

2. It returns the exact type you passed in, so no cast is needed:

```
List<VipTicket> vips = ...;
VipTicket top = findMostExpensive(vips);   // no cast
top.hasBackstageAccess();                  // a VipTicket-only method
```""", "Bounded generics", (2, 72, 3)),
    ]
    return [part("Part 1: Multiple choice", p1, 0.5, "Circle the correct answer."), part("Part 2: True or false", p2, 0.5, "Say if the statement is True or False."), part("Part 3: Coding questions", p3), part("Part 4: Event Ticketing System", p4, None, TICKETS)]


# ------------------------------------------------------------ Quiz 1
def quiz1():
    q1 = [
        M("Roughly what percentage of project time does construction typically consume?", ["10–20%", "20–30%", "50–80%", "90–100%"], "C", "Construction takes most of a project's time, about 50 to 80%, so improving how you build improves the whole project.", "What construction is", (1, 4, 1)),
        M("According to the “recurring rule” for AI-generated code, what should a developer always do before accepting it?", ["Ask the AI to double-check itself", "Read and test it", "Reformat it automatically", "Deploy it directly to production"], "B", "You own the code you accept, so read it and test it yourself. An AI checking its own answer can repeat the same mistake with confidence.", "AI in construction", (1, 7, 1)),
        M("What does the “git commit” command do?", ["Downloads a repository to your computer", "Uploads changes to the remote repository", "Saves the staged changes as a new version in your local repository", "Deletes a branch"], "C", "Commit is local: it saves what you staged with `git add`. Uploading is `git push`, and downloading a repository is `git clone`.", "Git commit", (1, 45, 4)),
        M("Which of the following is NOT one of the four detailed processes of software construction?", ["Coding", "Verifying", "Requirements gathering", "Debugging"], "C", "The four are coding, verifying, testing and debugging. Requirements are gathered before construction starts.", "What construction is", (1, 4, 1)),
        M("What is the main trade-off between complexity and simplicity in software design?", ["Complexity always produces better software", "Simplicity always reduces performance", "More complexity may provide flexibility, but simplicity usually improves understanding and maintainability", "Complexity and simplicity have no relationship"], "C", "Extra layers and options can make a design flexible, but every one of them has to be understood later. The two “always” options are too strong.", "Managing complexity", (1, 14, 2)),
        M("Which of these is listed as a technique for “Writing Simple Code”?", ["Maximize code duplication for clarity", "Divide the code into meaningful small blocks and avoid duplication", "Avoid refactoring once code is written", "Add as many classes and methods as possible"], "B", "Small blocks with one clear job, and no copy-paste. Refactoring is encouraged, and extra classes add complexity.", "Simple code", (1, 16, 2)),
        M("What should you do if a variable or method name needs a comment to explain it?", ["Add a longer comment", "Leave it as is, comments fix unclear names", "Improve the name itself", "Rename it using an abbreviation"], "C", "A good name follows the variable everywhere it's used; a comment stays on one line. Rename `d` to `daysLate` and the comment isn't needed.", "Readable code", (1, 20, 2)),
        M("What is a parser generator?", ["A program that accepts a grammar definition and generates a parser program", "An executable program that takes (other) program source code as input and translates it to determine what computation it describes", "A program that parses and transforms source code into machine-executable binary code", "A program that takes a piece of text and transforms it in an organized structure"], "A", "Grammar in, parser out. B describes an interpreter, C a compiler and D a parser.", "Parsers and compilers", (1, 27, 3)),
        M("What is the primary purpose of branching in Git?", ["To permanently separate a project into unrelated repositories", "To work on different versions of a repository at the same time, without affecting the main codebase", "To delete old commits automatically", "To compile source code into binary"], "B", "You work on your branch while main stays stable, then merge when the work is ready.", "Branching", (1, 43, 4)),
        M("What is emphasized as a key safety rule when using AI in a Git workflow?", ["Commit all changes in one large batch for efficiency", "Never commit secrets (like API keys or passwords) that an AI assistant may echo back", "Let AI push directly to the remote repository without review", "Disable .gitignore when using AI tools"], "B", "A secret in a commit stays in the history even after you delete the line. Small, reviewed commits and a working .gitignore are the good habits.", "AI in Git", (1, 50, 4)),
    ]
    q2 = [C("Complete the lambda expression below to print the given message.", 0.5, [
        ["A lambda with one parameter", ["re:\\(?\\s*(String\\s+)?\\w+\\s*\\)?\\s*->"]],
        ["It prints that parameter", ["re:(\\w+)\\s*\\)?\\s*->.*print(ln)?\\s*\\(\\s*\\1\\s*\\)", "re:System\\.out::print"]],
    ], """```
Printer printer = (message) -> System.out.println(message);
```

`Printer` has one abstract method, `print(String message)`, so the lambda takes one String and prints it. `System.out::println` is the short form of the same thing.""", "Lambda expressions", (2, 5, 1),
        code="interface Printer {\n  void print(String message);\n}\npublic class Main {\n  public static void main(String[] args) {\n    // TODO: Create a lambda expression\n    Printer printer = ____________________\n    printer.print(\"Hello Java\");\n  }\n}", start="Printer printer = ")]
    q3 = [C("Create a generic class `Container<A, B>` that stores two items of different generic types.\n1. Implement `setItems(A first, B second)`.\n2. Implement a method `display()` that prints both items in the format `First: <first>, Second: <second>`.", 2, [
        ["class Container<A, B>", ["re:class\\s+Container\\s*<\\s*A\\s*,\\s*B\\s*>"], 2],
        ["A field of type A and a field of type B", ["re:\\bA\\s+\\w+\\s*;[\\s\\S]*\\bB\\s+\\w+\\s*;"]],
        ["setItems(A first, B second) stores both", ["re:void\\s+setItems\\s*\\(\\s*A\\s+\\w+\\s*,\\s*B\\s+\\w+\\s*\\)"], 2],
        ["display() prints First and Second", ["re:void\\s+display\\s*\\(\\s*\\)[\\s\\S]*First:[\\s\\S]*Second:"], 2],
        ["The methods aren't static, because they use the object's A and B", ["re:^(?![\\s\\S]*static\\s+void\\s+(setItems|display))[\\s\\S]*void"]],
    ], """```
public class Container<A, B> {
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
Container<String, Integer> c = new Container<>();
c.setItems("Apples", 3);
c.display();                 // First: Apples, Second: 3
```

Don't make the methods `static`: a static method belongs to the class, so it can't use the object's fields or the types A and B.""", "Generic classes", (2, 18, 2))]
    return [part("Question 1: Multiple choice", q1, 0.25, "Choose one option. Every question is worth 0.25 points."), part("Question 2: Lambda", q2), part("Question 3: Generic class", q3)]


# ------------------------------------------------------------ Quiz 2 (15 MCQ)
def quiz2mcq():
    q = [
        M("Which statement about superclass constructors is TRUE?", ["They are inherited like ordinary methods.", "They can be called from a subclass by their name, e.g. Person();.", "The super(...) call may appear anywhere in the subclass constructor.", "They are not inherited; a subclass constructor calls them with super(...), which must be its first statement."], "D", "The superclass part of the object has to be built first, so `super(...)` is the first statement. Calling `Person();` by name is a syntax error.", "Constructors", (4, 17, 2)),
        M("What is printed by the following code?", ["Person", "GraduateStudent", "Student", "Compilation error: Object has no toString() method."], "C", "Dynamic binding: Java starts at the object's real class, GraduateStudent, finds no `toString()` there, and moves up to Student, which has one.", "Dynamic binding", (4, 47, 4),
          code="class Person { public String toString() { return \"Person\"; } }\nclass Student extends Person { public String toString() { return \"Student\"; } }\nclass GraduateStudent extends Student { }\n// in main:\nObject x = new GraduateStudent();\nSystem.out.println(x.toString());"),
        M("A functional interface (SAM interface), such as Runnable or Comparator, is an interface that:", ["Contains exactly one abstract method.", "Contains no methods at all.", "Contains only static methods.", "Can only be implemented by a final class."], "A", "SAM means Single Abstract Method. It may also have default and static methods. An interface with no methods is a marker interface, like Cloneable.", "Functional interfaces", (4, 129, 6)),
        M("Class Math contains only static constants and static methods. Why is its constructor declared private?", ["To make Math thread-safe.", "To prevent client code from creating Math objects, which are not needed.", "To allow subclasses to override its static methods.", "Because static methods require a private constructor to compile."], "B", "You call `Math.sqrt(9)` on the class, so an object would be useless. A private constructor makes `new Math()` a compile error.", "Private constructors", (4, 132, 7)),
        M("How do the threads of the same process communicate, compared with separate processes?", ["Threads must use pipes and sockets; processes share variables directly.", "Both threads and processes can only communicate through files.", "Threads read and write shared variables in the process memory; processes need IPC (pipes, sockets, ...).", "Threads cannot communicate with each other."], "C", "Threads live inside one process and share its heap. Processes have separate memory, so they need inter-process communication. A has them the wrong way round.", "Threads and processes", (5, 5, 1)),
        M("Compared with implementing Runnable, what is the trade-off of creating a task by extending Thread?", ["The class can still extend another class.", "The client code is cleaner, but the class is polluted with all the Thread methods.", "The task no longer needs a run() method.", "The task runs faster because it has a higher priority."], "B", "`new MyTask().start()` is shorter, but MyTask inherits everything in Thread and can't extend anything else, because Java allows one superclass.", "Runnable or Thread", (5, 29, 2)),
        M("Thread.sleep(long millis) is best described as:", ["An instance method declared in the Runnable interface.", "A method whose argument is given in seconds.", "A method that blocks forever until another thread wakes it.", "A static method of Thread; the time is in milliseconds and it may throw InterruptedException, which must be handled."], "D", "`Thread.sleep(1000)` pauses the current thread for one second. InterruptedException is checked, so you need a try/catch.", "Thread methods", (5, 31, 3)),
        M("The join() method is used to:", ["Force one thread to wait for another thread to finish.", "Merge two threads into a single thread.", "Start two threads at the same time.", "Temporarily release CPU time for other threads."], "A", "`t.join()` makes the calling thread wait until t ends. Nothing is merged, and giving up CPU time is `yield()`.", "Thread methods", (5, 30, 3)),
        M("Which of the following calls correctly gives thread t the highest priority?", ["t.setPriority(\"HIGH\");", "t.priority = Thread.MAX_PRIORITY;", "t.setPriority(Thread.MAX_PRIORITY);", "Thread.MAX_PRIORITY.set(t);"], "C", "`setPriority` takes an int from 1 to 10, and `Thread.MAX_PRIORITY` is the constant 10.", "Thread priority", (5, 24, 3)),
        M("Which statement about thread pools in Java is TRUE?", ["Executor is a subinterface of ExecutorService.", "Executors are created with new ExecutorService(3);.", "A thread pool always starts a new thread for every task.", "ExecutorService is a subinterface of Executor, and executors are created using static methods of the Executors class."], "D", "Create one with `Executors.newFixedThreadPool(3)`. ExecutorService is an interface, so `new` doesn't work on it, and a pool exists to reuse threads.", "Thread pools", (5, 37, 4)),
        M("The parts of a program that must not be executed by more than one thread at the same time, to avoid race conditions, are called:", ["Thread pools.", "Critical regions.", "Static blocks.", "Daemon regions."], "B", "A critical region touches shared data, so one thread at a time may be inside. `synchronized` or a lock protects it.", "Critical regions", (5, 47, 5)),
        M("deposit() is a synchronized instance method of Account. Two threads call it at the same time: one on account1, the other on account2 (two different objects). What happens?", ["Both calls can run at the same time, because each thread locks a different object.", "The second thread is blocked until the first one finishes, because the method is locked.", "A deadlock occurs.", "Both threads lock the Account class, so only one runs at a time."], "A", "A synchronized instance method locks the object it's called on, not the method. Two accounts mean two locks. Only a static synchronized method locks the class.", "synchronized methods", (5, 48, 5)),
        M("A thread reaches `synchronized (obj) { ... }` while obj is already locked by another thread. What happens?", ["The thread skips the block and continues.", "The thread acquires a second lock on obj.", "The thread is blocked until the lock on obj is released.", "An exception is thrown immediately."], "C", "It waits, then takes the lock and runs the block. One object has one lock, held by one thread at a time.", "synchronized statements", (5, 53, 5)),
        M("A ReentrantLock is created with the fairness policy set to false (default). Which statement is TRUE?", ["The lock is granted to a waiting thread without any access order, so lack of starvation is not guaranteed.", "The longest-waiting thread always gets the lock first.", "The lock can never be acquired twice.", "Only the main thread can acquire the lock."], "A", "Unfair means any waiting thread may get it, so one could wait a long time. B describes `new ReentrantLock(true)`. Reentrant means the thread that holds the lock can take it again.", "Fairness policy", (5, 59, 6)),
        M("Imposing a global, consistent order on lock acquisition prevents deadlock because it eliminates:", ["Race conditions.", "Circular wait.", "Thread priorities.", "Time slicing."], "B", "If everyone takes lock A before lock B, nobody can hold B while waiting for A, so the circle of waiting threads can't form.", "Preventing deadlock", (5, 65, 7)),
    ]
    for it in q:  # 15 questions share 5 marks
        it["pts"] = 1 / 3
    return [part("Quiz 02", q, None, "15 multiple-choice questions. Circle the right answer, select exactly one answer (A, B, C, or D) per question.")]


# ------------------------------------------------------------ Quiz 2 (5-mark version)
STOCK = """public class Warehouse {
  private int id;
  private int stock;
  private final ReentrantLock lock = new ReentrantLock();

  public Warehouse(int id, int stock) { this.id = id; this.stock = stock; }
  public int getId() { return id; }
  public int getStock() { return stock; }
  public void remove(int q) { stock -= q; }
  public void add(int q) { stock += q; }
  public ReentrantLock getLock() { return lock; }
}

public class StockTransfer implements Runnable {
  private Warehouse from, to;
  private int quantity;

  public StockTransfer(Warehouse from, Warehouse to, int quantity) {
    this.from = from; this.to = to; this.quantity = quantity;
  }

  @Override
  public void run() {
    from.getLock().lock();
    to.getLock().lock();
    if (from.getStock() >= quantity) {
      from.remove(quantity);
      to.add(quantity);
    }
    to.getLock().unlock();
    from.getLock().unlock();
  }
}"""


def quiz2code():
    q1 = [
        M("Thread 1 locks A and then tries to lock B. At the same time, Thread 2 locks B and then tries to lock A. Which change prevents deadlock, using the technique from the slides?", ["Give Thread 1 a higher priority than Thread 2", "Make both threads acquire the locks in the same global order, for example always A before B", "Call Thread.yield() between the two lock() calls", "Replace both locks with fair ReentrantLocks"], "B", "This is resource ordering. With A always first, a thread holding B never waits for A, so there's no circle. Priority, yield and fairness change who runs next, not who holds what.", "Preventing deadlock", (5, 66, 7)),
        M("A list is wrapped with `Collections.synchronizedList(new ArrayList<>())`. One thread iterates over it with a for-each loop while another thread adds elements. What is the most likely result?", ["The loop runs safely because every method of the wrapper is synchronized", "The iterator throws ConcurrentModificationException", "The new elements are added after the loop finishes", "The adding thread throws IllegalMonitorStateException"], "B", "The wrapper locks each single call, but the iterator is fail-fast: it fails when the list changes under it. Put the whole loop inside `synchronized (list) { ... }`.", "Fail-fast iterators", (5, 70, 8)),
        M("Which code is equivalent to `public synchronized void xMethod() { body }`?", ["`public void xMethod() { synchronized (xMethod) { body } }`", "`public void xMethod() { synchronized (this) { body } }`", "`public void xMethod() { synchronized (Object.class) { body } }`", "`public static void xMethod() { synchronized (this) { body } }`"], "B", "A synchronized instance method locks `this`. A method name isn't an object, `Object.class` is a different lock, and a static method has no `this`.", "synchronized statements", (5, 54, 5)),
        M("A ReentrantLock is created with new ReentrantLock(true). Compared with the default lock, which statement is correct?", ["The longest-waiting thread gets the lock first, so starvation is avoided, but overall performance may be lower", "The lock can be acquired by several threads at once", "The lock is released automatically when the thread leaves the method", "Performance is better, because fewer threads have to wait"], "A", "`true` turns the fairness policy on: first come, first served. Keeping that order costs time. You still have to call `unlock()` yourself.", "Fairness policy", (5, 59, 6)),
        M("A thread is blocked inside Thread.sleep(5000) when another thread calls interrupt() on it. What happens?", ["Nothing; the sleep always lasts the full 5 seconds", "The thread wakes up and an InterruptedException is thrown", "The thread finishes immediately and cannot be restarted", "Only the interrupted flag is set; the thread keeps sleeping"], "B", "Interrupting a sleeping thread wakes it with InterruptedException. The flag alone is set only when the thread is running or ready.", "Thread methods", (5, 34, 3)),
    ]
    q2 = [
        W("a) One thread runs StockTransfer(W1, W2, 5) and another runs StockTransfer(W2, W1, 3) at the same time. Describe the problem that can occur.", 0.5, [
            ["Deadlock", ["deadlock", "dead lock"]],
            ["Each thread holds one lock and waits for the lock the other holds (circular wait)", ["wait", "hold", "circular", "each other", "opposite"]],
        ], "**Deadlock.** The first thread locks W1 and the second locks W2. Then the first waits for W2 and the second waits for W1. Each holds what the other needs (circular wait), so neither ever continues.\n\nThe fix is resource ordering: always lock the warehouse with the smaller ID first.", "Deadlock", (5, 64, 7)),
        W("b) Identify a second weakness in how the locks are used in run().", 0.5, [
            ["unlock() isn't in a finally block", ["finally"], 2],
            ["If an exception is thrown, the locks are never released", ["exception", "never released", "not released", "stay locked", "error"]],
        ], """The `unlock()` calls are not in a `finally` block. If anything between `lock()` and `unlock()` throws an exception, both locks stay locked for ever and every other thread that needs those warehouses is stuck.

Both fixes together:

```
@Override
public void run() {
  Warehouse first  = from.getId() < to.getId() ? from : to;
  Warehouse second = from.getId() < to.getId() ? to : from;
  first.getLock().lock();
  try {
    second.getLock().lock();
    try {
      if (from.getStock() >= quantity) {
        from.remove(quantity);
        to.add(quantity);
      }
    } finally {
      second.getLock().unlock();
    }
  } finally {
    first.getLock().unlock();
  }
}
```""", "Explicit locks", (5, 58, 6)),
    ]
    return [part("Question 1: Multiple choice", q1, 0.5, "Circle the correct answer for each question."),
            part("Question 2: Stock Transfer", q2, None, "Stock moves between warehouses at the same time. Every Warehouse has a unique `int id` and its own lock.\n\n```\n" + STOCK + "\n```")]
