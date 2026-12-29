"""SE411 final exams, typed from the papers. See kit.py for the markup."""
from .kit import C, M, T, W, part, table

BUTTONS = "private void styleListItems(List<? extends Button> myList){\n  //apply some style on all the elements of the list\n}\n\n// the following declaration will result in error.\nList<CancelButton> cancelList = new ArrayList<>();\nstyleListItems(cancelList);"

# ------------------------------------------------------------ Final 242
EVENTS = """**Scenario.** We are building an event management system. Your task is to develop a system that allows to manage various types of events (Conference, Online Workshop, Social gathering). The system should demonstrate core object-oriented programming principles including inheritance, polymorphism, encapsulation, and abstraction. Include proper visibility modifiers (private, protected, public) for all attributes and methods. Implement all classes with appropriate attributes and methods. Use proper encapsulation (getter/setter methods where appropriate). Include proper exception handling.

All events have a main topic, a date and a start time. Conferences have one or more speakers. Social gatherings have a capacity limit. Online workshops have a videoconference link."""


def final242():
    p1 = [
        M("Which of the following is NOT a benefit of using version control?", ["Ability to revert to previous versions", "Automatic code optimization", "Collaboration between team members", "Tracking changes and history"], "B", "Version control stores and merges versions of your code. It never rewrites the code to make it faster.", "Version control", (1, 29, 4)),
        M("In method overloading, what must be different between the overloaded methods in the same class?", ["The method name", "The return type", "The access modifier", "The number or type of parameters"], "D", "Overloading keeps the name and changes the parameter list. A different return type or access modifier alone isn't enough.", "Overloading", (4, 45, 4)),
        M("What is true about lambda expressions to be stored in a variable?", ["Can be stored in any type", "Should have only same number of parameters as the method it implements", "Variable of interface type with one abstract method.", "Require two or more abstract methods."], "C", "The variable's type must be a functional interface. With two abstract methods, Java couldn't tell which one the lambda implements.", "Lambda expressions", (2, 6, 1)),
        M("Which of the following is NOT an advantage of Generics in Java ?", ["Implementing abstractions.", "Type casting is not needed.", "Can store more than one type of object.", "Type safety is ensured"], "C", "Storing mixed types is what raw lists did before generics. `List<String>` holds Strings only, which is the point.", "Generics", (2, 14, 2)),
        M("An exception occurs in a method. If you want the exception to be processed by its caller, you should create an exception object and ------------- it.", ["Debug", "Compile", "Throw", "Try – Catch"], "C", "`throw new X(...)` hands the exception to the caller. A try-catch would deal with it in the same method.", "Throwing exceptions", (3, 74, 5)),
        M("Name the exception thrown when the following statement is executed `account.deposit(-100)`", ["NullPointerException", "ClassNotFound Exception", "IllegalArgument Exception", "MissingInformation Exception"], "C", "−100 is a number, so the type is right, but the value makes no sense for a deposit: IllegalArgumentException.", "Throwing exceptions", (3, 50, 3)),
        M("In synchronizing instance methods, the lock is on the__________ and in case of static methods, the lock is on____________", ["Object, Class", "Class, Class", "Class, Object", "Object, Object"], "A", "An instance method runs on one object, so that object is locked. A static method belongs to the class, so the class is locked.", "synchronized methods", (5, 48, 5)),
        M("A ___________ is ideal to manage a number of tasks executing concurrently.", ["Deadlock", "Synchronization", "Thread pool", "Critical Region"], "C", "A pool keeps a fixed set of threads and reuses them, so you don't pay to start one for every task.", "Thread pools", (5, 36, 4)),
        M("The line “ public record Person (String name, String address) { }” is___________", ["Mutable class", "Immutable class", "Hybrid class", "Both A & B"], "B", "A record's fields are private and final and it has no setters, so its data can't change after construction.", "Records", (6, 50, 5)),
        M("If we want to create a Table class that can display different kinds of objects, we can use the following class definition:", ["`public Table<T> {}`", "`public Table {} extends T`", "`public abstract Table {}`", "`public abstract<T> Table {}`"], "A", "The type parameter goes right after the class name. (The paper leaves out a word: in real code it's `public class Table<T> {}`.)", "Generic classes", (2, 16, 2)),
    ]
    p2 = [
        T("Inversion of Control (IoC) is commonly referred to as Dependency Injection (DI), where dependencies are provided to an application at runtime", True, "Your class doesn't create what it needs: the Spring container creates it and passes it in. DI is how Spring does IoC.", "Inversion of Control", (6, 6, 1)),
        T("All HTTP methods, including POST and PATCH, are idempotent if the API follows REST principles strictly.", False, "GET, PUT and DELETE are idempotent. POST isn't: sending it twice creates two resources. PATCH isn't guaranteed to be either.", "Idempotency", (6, 34, 3)),
        T("In the context of REST, “state” can be thought of as the “value” of a resource.", True, "REST means representational state transfer: a response carries the current value of the resource, for example a product's name and price.", "REST", (6, 13, 2)),
        T("In a REST API, Each resource should have a unique URI but multiple URIs can point to the same piece of data.", False, "A uniform interface means one piece of data, such as one product, belongs to only one URI.", "REST principles", (6, 22, 3)),
        T("Annotating a class with @RestController directs Spring to create an instance during the Component Scan phase", True, "Spring scans the packages at start-up, finds the annotation, creates the object (a Bean) and keeps it in its container.", "Spring controllers", (6, 36, 4)),
        T("A hard delete keeps the record in the database but marks it as deleted, typically using a IS_DELETED flag or DELETED_DATE", False, "That's a **soft** delete. A hard delete removes the row for good. **The printed key says True, but the slides say the opposite**, and Final 251 asks the same thing with False as the answer.", "Hard and soft delete", (6, 84, 7)),
        T("Spring Security implements a filter chain that checks if a user is authenticated and returns a 401 UNAUTHORIZED response if they are not.", True, "The filters run before your controller, so an unauthenticated request stops there with a 401.", "Spring Security", (7, 6, 1)),
        T("Spring Security returns a 401 Unauthorized response when the user is authenticated but is not allowed to perform the requested action.", False, "That is 403 Forbidden. 401 means the credentials are missing or wrong.", "401 and 403", (7, 38, 4)),
        T("With Spring Security enabled, even requests to non-existent endpoints return a 401 Unauthorized response instead of a 404 Not Found as adhering to The Principle of Least Privilege", True, "A 404 would tell a stranger which endpoints don't exist. A 401 for everything gives nothing away.", "Secure defaults", (7, 28, 4)),
        T("The default user's password is randomly generated every time the application starts and prevents unauthorized access if Spring Security defaults are accidentally deployed to production.", True, "Spring prints a new password in the console at each start, so there's no well-known default password to try.", "Secure defaults", (7, 37, 4)),
    ]
    m1 = """```
public abstract class Event {
  private String mainTopic;
  private Date date;
  private String startTime;
  private List<Attendee> attendees;

  public Event(String mainTopic, Date date, String startTime) {
    this.mainTopic = mainTopic;
    this.date = date;
    this.startTime = startTime;
    this.attendees = new ArrayList<>();
  }

  public boolean hasAvailability() { return true; }   // no limit by default

  public List<Attendee> getAttendees() { return attendees; }
  public void setAttendees(List<Attendee> attendees) { this.attendees = attendees; }
  public String getMainTopic() { return mainTopic; }
  public void setMainTopic(String mainTopic) { this.mainTopic = mainTopic; }
  public Date getDate() { return date; }
  public void setDate(Date date) { this.date = date; }
  public String getStartTime() { return startTime; }
  public void setStartTime(String startTime) { this.startTime = startTime; }
}

public class Conference extends Event {
  private List<Speaker> speakers;

  public Conference(String mainTopic, Date date, String startTime) {
    super(mainTopic, date, startTime);
    this.speakers = new ArrayList<>();
  }

  public List<Speaker> getSpeakers() { return speakers; }
  public void setSpeakers(List<Speaker> speakers) { this.speakers = speakers; }
}

public class OnlineWorkshop extends Event {
  private String videoConferenceLink;

  public OnlineWorkshop(String mainTopic, Date date, String startTime,
      String videoConferenceLink) {
    super(mainTopic, date, startTime);
    this.videoConferenceLink = videoConferenceLink;
  }

  public String getVideoConferenceLink() { return videoConferenceLink; }
  public void setVideoConferenceLink(String link) { this.videoConferenceLink = link; }
}

public class SocialGathering extends Event {
  private int capacityLimit;

  public SocialGathering(String mainTopic, Date date, String startTime, int capacityLimit) {
    super(mainTopic, date, startTime);
    this.capacityLimit = capacityLimit;
  }

  @Override
  public boolean hasAvailability() {                  // polymorphism
    return getAttendees().size() < capacityLimit;
  }

  public int getCapacityLimit() { return capacityLimit; }
  public void setCapacityLimit(int capacityLimit) { this.capacityLimit = capacityLimit; }
}

public class Attendee {
  private String id;
  private String name;

  public Attendee(String id, String name) {
    this.id = id;
    this.name = name;
  }

  public String getId() { return id; }
  public String getName() { return name; }
}

public class Speaker {
  private String name;

  public Speaker(String name) { this.name = name; }
  public String getName() { return name; }
}
```

This is the instructor's design. Only SocialGathering overrides `hasAvailability()`, because it's the only event with a limit."""
    m2 = """```
// Singleton class: one registration desk for the whole system
public class Registration {
  private static final Registration INSTANCE = new Registration();

  private Registration() { }

  public static Registration getInstance() { return INSTANCE; }

  public void register(Event e, Attendee a) throws NoAvailabilityException {
    if (e == null || a == null) {
      throw new IllegalArgumentException("Event and attendee are required");
    }
    if (!e.hasAvailability()) {                 // each event answers for itself
      throw new NoAvailabilityException("The event is full: " + e.getMainTopic());
    }
    e.getAttendees().add(a);
  }
}

public class NoAvailabilityException extends Exception {
  public NoAvailabilityException(String message) {
    super(message);
  }
}
```

There's no `if (e instanceof SocialGathering)`: `hasAvailability()` is polymorphic, so a new kind of event works without touching this class. The instructor's version makes `Register` a static method and throws the exception without a message; both are fine."""
    p3 = [
        C("1- Create all the classes needed for this scenario. Create a class hierarchy for the different types of events.", 7, [
            ["An abstract Event class", ["abstract class event", "abstract class"]],
            ["Main topic, date and start time in Event", ["date"]],
            ["Private fields (encapsulation)", ["private"]],
            ["Getters and setters", ["re:\\bget[A-Z]\\w*\\s*\\(", "get"]],
            ["Conference, online workshop and social gathering extend Event", ["extends event", "extends"]],
            ["Conference: a list of speakers", ["speaker", "speakers"]],
            ["Online workshop: a videoconference link", ["link", "videoconferencelink", "videolink", "url"]],
            ["Social gathering: a capacity limit", ["capacity", "capacitylimit", "limit", "maxcapacity"]],
            ["The subclass constructors call super", ["super"]],
            ["A method overridden in a subclass", ["override"]],
        ], m1, "Class design", (4, 58, 5)),
        C("2- Design a registration class that allows attendees to register for events and handles capacity limitations for social gatherings.", 3, [
            ["A registration class", ["class registration", "class registrationsystem", "class eventregistration", "class registrationmanager"]],
            ["A method that takes an event and an attendee", ["attendee"]],
            ["It checks the capacity before adding", ["hasavailability", "size", "isfull", "capacity", "getcapacitylimit"]],
            ["It adds the attendee to the event", ["add", "addattendee"]],
            ["It throws an exception when the event is full", ["throw new"]],
            ["A custom exception class", ["extends exception", "extends runtimeexception"]],
        ], m2, "Custom exceptions", (3, 78, 5)),
    ]
    errs = "403 or 401 can be added for security"
    p4 = [
        W("1- Design the REST Web API endpoints. For every API endpoint, specify the URL mapping, the HTTP method and the HTTP status codes that have to be sent to the client for success and for failure.\nOperations: create a new event, retrieve all events, retrieve an event by its id, update, delete.", 5, [
            ["Create: POST", ["post"]],
            ["Create succeeds with 201", ["201"]],
            ["Retrieve: GET", ["get"]],
            ["Retrieve succeeds with 200", ["200"]],
            ["Update: PUT (or PATCH)", ["put", "patch"]],
            ["Delete: DELETE", ["delete"]],
            ["Update and delete succeed with 204", ["204"]],
            ["404 when the id isn't found", ["404"]],
            ["500 for a server error", ["500"]],
            ["A plural noun URI, /events and /events/{id}", ["events"]],
        ], table(["Operation", "Endpoint", "Method", "Success", "Failure"], [
            ["Create a new event", "`/api/v1/events`", "POST", "201", "500"],
            ["Retrieve all events", "`/api/v1/events`", "GET", "200", "500"],
            ["Retrieve an event by its id", "`/api/v1/events/{id}`", "GET", "200", "404, 500"],
            ["Update", "`/api/v1/events/{id}`", "PUT (PATCH accepted)", "204", "404, 500"],
            ["Delete", "`/api/v1/events/{id}`", "DELETE", "204", "404, 500"]]) + "\n\n`/v1/api/events` is accepted too, and " + errs + ". The URI names the thing (`events`), never the action: `/createEvent` would be wrong.", "REST endpoints", (6, 35, 3)),
        C("2- Implement the API endpoint to get all events:", 2.5, [
            ["A controller mapped to the events URI", ["requestmapping", "restcontroller"]],
            ["A repository provided by Spring", ["repository", "eventrepository", "autowired"]],
            ["@GetMapping", ["getmapping"]],
            ["findAll()", ["findall"]],
            ["Returns ResponseEntity with 200 OK", ["responseentity ok", "ok"]],
        ], """```
@RestController
@RequestMapping("/api/v1/events")
public class EventController {

  @Autowired
  private EventRepository eventRepository;

  @GetMapping
  public ResponseEntity<Iterable<Event>> getAllEvents() {
    try {
      Iterable<Event> events = eventRepository.findAll();
      return ResponseEntity.ok(events);                        // 200
    } catch (Exception ex) {
      return ResponseEntity.internalServerError().build();     // 500
    }
  }
}
```

Event here is the REST resource with id, name and description, for example `record Event(@Id Long id, String name, String description)`. The printed solution writes `@Controller`; it works because the methods return ResponseEntity, but `@RestController` is what the slides use.""", "Get all", (6, 71, 6)),
        C("3- Implement the API endpoint to create a new event:", 2.5, [
            ["@PostMapping", ["postmapping"]],
            ["@RequestBody Event", ["requestbody"]],
            ["repository.save(event)", ["save"]],
            ["The new resource's location URI", ["uricomponentsbuilder", "location", "uri"]],
            ["Returns 201 Created", ["created"]],
        ], """```
@PostMapping
public ResponseEntity<Void> addEvent(@RequestBody Event event, UriComponentsBuilder ucb) {
  try {
    Event newEvent = eventRepository.save(event);
    URI location = ucb.path("/api/v1/events/{id}")
        .buildAndExpand(newEvent.id())
        .toUri();
    return ResponseEntity.created(location).build();           // 201 + Location header
  } catch (Exception ex) {
    return ResponseEntity.internalServerError().build();       // 500
  }
}
```

`save()` returns the event with the id the database gave it, and that id goes in the Location header so the client knows where to find it. (The printed solution uses `ucb.path("/{id}")`, which leaves out `/api/v1/events`, so its Location would point to the wrong address.)""", "POST handler", (6, 64, 6)),
    ]
    return [part("Part 1: Multiple choice", p1, 1), part("Part 2: True or false", p2, 1), part("Part 3: Event management system", p3, None, EVENTS),
            part("Part 4: REST Web API (Spring)", p4, None, "**Problem.** We want to create a REST web API using Spring to manage events. An event has the following properties: Id, name, description.")]


# ------------------------------------------------------------ Final 251
LMS = """**Scenario.** A new library management system (LMS) is required for a local library. You are requested to design and develop the LMS by following the object-oriented principles that include inheritance, polymorphism, encapsulation and abstraction where appropriate (make a wise usage of interfaces and/or abstract classes where appropriate). The LMS has four types of membership as shown in the table below.

""" + table(["Membership type", "Description", "Annual fee (SAR)"], [["Senior", "Members aged 65 years and above", "8.00"], ["Children", "Members between 2 and 18 years old inclusive", "3.00"], ["Student", "Members who are university students", "5.00"], ["Ordinary", "Members other than the above types", "10.00"]]) + """

Each member is allowed to borrow up to a maximum of three books at a time. For each borrowed book, its barcode number and due date will be stored. Late return penalty will be charged at 10% of the annual fee for each day late, capped at SAR50. Senior members are given 50% discount on the penalty charge."""


def final251():
    p1 = [
        M("A readable code has positive impact on the following EXCEPT", ["Comprehensibility", "Modifiability", "Accuracy", "Reviewability"], "C", "Readable code is easier to understand, change and review. It can still compute the wrong result: accuracy comes from correct logic and testing.", "Readable code", (1, 18, 2)),
        M("Which of the following BEST defines compilation?", ["Accepts a grammar definition and generates a parsing program", "Process by which human-readable source code is parsed and subsequently transformed into machine executable binary code", "Takes a piece of text and transforms it into an organized structure known as abstract syntax tree", "An executable program that reads program source code and subsequently simulates the execution of that program"], "B", "Source in, machine code out. A is a parser generator, C is a parser and D is an interpreter.", "Parsers and compilers", (1, 25, 3)),
        M("The following are CORRECT about Generics type parameters EXCEPT", ["Are placeholders for any type", "Set to specific concrete types at compile time", "Enforce consistent type requirements across the code", "Can be specified with some boundaries"], "B", "The slides say the concrete type is set when the object is constructed, for example `new Box<String>()`, so “at compile time” is the odd one out. The other three are on the slide: placeholders, consistency and bounds such as `<T extends Number>`.", "Generics", (2, 12, 2)),
        M("With reference to the following piece of code in Figure 1, which of the following is CORRECT?", ["Variable greet must be of type functional interface", "Greeting is an abstract class", "Running the lambda expression calls the sayHello method", "The lambda expression should not have any parameters"], "A", "A lambda can only be stored in a functional interface. C has it backwards: calling `sayHello` runs the lambda.", "Lambda expressions", (2, 6, 1),
          code="public static void main(String[] args) {\n  Greeting greet = (name) -> System.out.println(\"Hello, \" + name);\n  greet.sayHello(\"World\");\n}"),
        M("Which of the following Maven default lifecycle phases pushes the built archive into a remote repository for use by other team members?", ["install", "verify", "package", "deploy"], "D", "`deploy` goes to the remote repository. `install` only copies the archive to your own local repository, and `package` builds it.", "Maven", (3, 12, 1)),
        M("Which of the following BEST defines Exception Handling?", ["An event that disrupts the normal flow of a program", "A mechanism that handles runtime errors", "A block that is used to enclose code that might throw an Exception", "A user-defined Exception class that extends either Exception or RuntimeException"], "B", "Handling is the mechanism. A defines an exception, C a try block, and D a custom exception.", "Exceptions", (3, 28, 2)),
        M("In the context of multithreading, which of the following can cause a Deadlock to happen?", ["Two threads are accessing a common resource", "Fairness policy is set to false when creating a lock", "Two threads are waiting for the lock from each other in order to continue running", "Shared resource becomes corrupted when accessed simultaneously by multiple threads"], "C", "Each thread holds a lock the other needs, so neither moves. D is a race condition, and an unfair lock risks starvation.", "Deadlock", (5, 63, 7)),
        M("Listed below are the REST API design principles EXCEPT", ["All API requests for the same resource should look the same", "Allow filtering, sorting, and pagination of the returned data", "Each request needs to include all of the information necessary for processing it", "Client and server applications must be completely independent of each other"], "B", "Filtering, sorting and pagination is a **best practice**. The others are principles: uniform interface, statelessness, and client-server decoupling.", "REST principles", (6, 32, 3)),
        M("In the context of web security, the following are CORRECT about a Cookie EXCEPT", ["A set of data stored in the web server", "Can persist over a certain period of time after a web page is closed", "Automatically sent to the server with every request", "May be used to authenticate requests by systems"], "A", "A cookie is stored in the web client (the browser), which then sends it with every request.", "Cookies", (7, 5, 1)),
        M("Which of the following CORRECTLY defines the Same Origin Policy?", ["A policy that assigns an order on all the objects whose locks must be acquired and ensures that each thread acquires the locks in that order", "This policy says that you should offer only the information that the end user is privileged to know", "A policy that guarantees lack of starvation by giving the lock to the longest waiting thread", "Only scripts which are contained in a web page are allowed to send requests to the origin (URI) of the web page"], "D", "SOP lets a page's scripts call the page's own origin and no other, unless CORS allows it. A is resource ordering, B is least privilege, and C is a fair lock.", "Same Origin Policy", (7, 9, 2)),
    ]
    p2 = [
        T("Software construction is a core activity in most software development life cycles that comes before requirements analysis and design.", False, "It's a core activity, but it comes after requirements and design, because those say what to build.", "What construction is", (1, 6, 1)),
        T("An abstract class can contain both abstract methods and non-abstract (concrete) methods.", True, "It can also have fields and constructors. One abstract method is enough to force the class to be abstract.", "Abstract classes", (4, 58, 5)),
        T("Given the hierarchy (CancelButton is a subclass of Button) and the method declaration below,", False, "The code is fine. `? extends Button` accepts a list of Button or of any subclass, and CancelButton is one.", "Wildcards", (2, 22, 3), code=BUTTONS),
        T("Exception handling and assertion can be used interchangeably to improve robustness of our programs.", False, "Exception handling gives robustness and is always on. Assertions check correctness while you develop, and are off by default.", "Assertions or exceptions", (3, 90, 6)),
        T("SEVERE log level should be used to log general information such as during application startup.", False, "That's INFO. SEVERE is for critical failures, such as an application crash.", "Log levels", (3, 96, 7)),
        T("An immutable class is a class that produces an object which contents cannot be changed once created.", True, "String is one: `toUpperCase()` returns a new String and leaves the original alone.", "Immutable objects", (4, 170, 8)),
        T("With reference to the following definition of a test method, the following assertion is correct to be written in place of Assertion X: `assertEquals(2, list.size());`", True, "The list is emptied, gets A, B and C, then loses B. Two are left, A and C.", "JUnit", (1, 56, 5),
          code="@Test\npublic void testDeletion(){\n  list.clear();\n  assertTrue(list.isEmpty());\n  list.add(\"A\");\n  list.add(\"B\");\n  list.add(\"C\");\n  list.remove(\"B\");\n  Assertion X;\n}"),
        T("The yield() method will cause the scheduler to choose another thread to run.", True, "This is how the slides put it: the thread gives up its CPU time so another can run. (In real Java it's only a hint, and the scheduler may ignore it.)", "Thread methods", (5, 32, 3)),
        T("With reference to the piece of code below, the number 50 will only be printed after thread C has completed.", False, "50 is printed first, and then `join()` makes the loop wait. It's **51** that waits for thread C.", "Thread methods", (5, 30, 3),
          code="public void run(){\n  Thread threadC = new Thread(new AdditionTask(40));\n  threadC.start();\n  try {\n    for (int i = 1; i <= lastNum; i++) {\n      System.out.print(\" \" + i);\n      if (i == 50) threadC.join();\n    }\n  }catch (InterruptedException ex){\n  }"),
        T("If a hard delete is implemented, the deleted record will still be kept in the database but marked as deleted using either an IS_DELETED or DELETED_DATE field.", False, "That's a soft delete. After a hard delete the row is gone.", "Hard and soft delete", (6, 84, 7)),
    ]
    m1 = """```
public abstract class Member {
  private static final int MAX_BOOKS = 3;
  private static final double DAILY_RATE = 0.10;
  private static final double MAX_PENALTY = 50.0;

  private final String nationalId;
  private String firstName;
  private String lastName;
  private final List<Borrow> borrowed = new ArrayList<>();

  public Member(String nationalId, String firstName, String lastName) {
    this.nationalId = nationalId;
    this.firstName = firstName;
    this.lastName = lastName;
  }

  public abstract double getAnnualFee();        // each type has its own fee

  public double computePenalty(int daysLate) {  // the same rule for everyone
    if (daysLate <= 0) return 0;
    return Math.min(DAILY_RATE * getAnnualFee() * daysLate, MAX_PENALTY);
  }

  public void borrow(Borrow book) {
    if (borrowed.size() >= MAX_BOOKS) {
      throw new IllegalStateException("A member can borrow at most 3 books");
    }
    borrowed.add(book);
  }

  public void returnBook(Borrow book) { borrowed.remove(book); }

  public String getNationalId() { return nationalId; }
  public String getFirstName() { return firstName; }
  public void setFirstName(String firstName) { this.firstName = firstName; }
  public String getLastName() { return lastName; }
  public void setLastName(String lastName) { this.lastName = lastName; }
  public List<Borrow> getBorrowed() { return new ArrayList<>(borrowed); }
}

public class SeniorMember extends Member {
  public SeniorMember(String nationalId, String firstName, String lastName) {
    super(nationalId, firstName, lastName);
  }
  @Override
  public double getAnnualFee() { return 8.00; }
  @Override
  public double computePenalty(int daysLate) {   // 50% discount
    return super.computePenalty(daysLate) * 0.5;
  }
}

public class ChildMember extends Member {
  public ChildMember(String nationalId, String firstName, String lastName) {
    super(nationalId, firstName, lastName);
  }
  @Override
  public double getAnnualFee() { return 3.00; }
}

public class StudentMember extends Member {
  public StudentMember(String nationalId, String firstName, String lastName) {
    super(nationalId, firstName, lastName);
  }
  @Override
  public double getAnnualFee() { return 5.00; }
}

public class OrdinaryMember extends Member {
  public OrdinaryMember(String nationalId, String firstName, String lastName) {
    super(nationalId, firstName, lastName);
  }
  @Override
  public double getAnnualFee() { return 10.00; }
}

public class Borrow {                 // one borrowed book
  private final String barcode;
  private Date dueDate;

  public Borrow(String barcode, Date dueDate) {
    this.barcode = barcode;
    this.dueDate = dueDate;
  }

  public String getBarcode() { return barcode; }
  public Date getDueDate() { return dueDate; }
  public void setDueDate(Date dueDate) { this.dueDate = dueDate; }
}
```

Check it with numbers: a student 10 days late pays 0.10 × 5 × 10 = SAR 5. A senior 10 days late pays 0.10 × 8 × 10 = 8, then half of that: SAR 4.

The instructor's sample (one class shown) also uses an abstract Member. It calculates the student's penalty with 8.00, but the table says a student pays 5.00, so use 5."""
    m2 = """**Improvement.** Use composition instead of inheritance. An object can't change its class, so a StudentMember can never become an OrdinaryMember. Let every Member **have a** membership object behind an interface, and swap that object when the type changes.

```
public interface MembershipModel {
  double computeFee();
  double computePenalty(int daysLate);
}

public class StudentMembershipModel implements MembershipModel {
  private static final double FEE = 5.00;

  @Override
  public double computeFee() { return FEE; }

  @Override
  public double computePenalty(int daysLate) {
    return Math.min(0.10 * FEE * daysLate, 50.0);
  }
}
// SeniorMembershipModel, ChildrenMembershipModel and OrdinaryMembershipModel
// follow the same shape, each with its own fee (Senior also halves the penalty)

public class Member {                    // no longer abstract
  private final String nationalId;
  private String firstName;
  private String lastName;
  private MembershipModel membershipModel;   // has-a

  public Member(String nationalId, String firstName, String lastName,
      MembershipModel membershipModel) {
    this.nationalId = nationalId;
    this.firstName = firstName;
    this.lastName = lastName;
    this.membershipModel = membershipModel;
  }

  public void setMembershipModel(MembershipModel membershipModel) {
    this.membershipModel = membershipModel;
  }

  public double computeFee() { return membershipModel.computeFee(); }
  public double computePenalty(int daysLate) {
    return membershipModel.computePenalty(daysLate);
  }
}

// Student becomes Ordinary, and stays the same member:
member.setMembershipModel(new OrdinaryMembershipModel());
```

The member's name and borrowed books stay where they are. (The instructor's sample charges `day * 5.00`, which forgets the 10%.)"""
    p3 = [
        C("1- Create ALL the classes needed for this scenario. All classes should have appropriate attributes and methods as described in the scenario. Include proper visibility modifiers (private, protected, public) for all attributes and methods and use proper encapsulation (getter/setter methods where appropriate).", 8, [
            ["An abstract Member class (or interface)", ["abstract class member", "abstract class", "interface"]],
            ["Private fields", ["private"]],
            ["Getters and setters", ["re:\\bget[A-Z]\\w*\\s*\\("]],
            ["The four member types extend Member", ["extends member", "implements member", "extends"], 2],
            ["Constructors that call super", ["super"]],
            ["The right fees: 8, 3, 5 and 10", ["re:\\b3(\\.0+)?\\b[\\s\\S]*\\b10(\\.0+)?\\b", "re:\\b10(\\.0+)?\\b[\\s\\S]*\\b3(\\.0+)?\\b"]],
            ["Penalty: 10% of the fee per day late", ["0 1", "0 10", "10 100"]],
            ["Penalty capped at 50", ["50"]],
            ["Senior's 50% discount on the penalty", ["0 5", "0 50", "2"]],
            ["At most three borrowed books", ["size", "3"]],
            ["A borrowed book has a barcode and a due date", ["barcode", "barcodenumber"]],
        ], m1, "Class design", (4, 60, 5)),
        C("2- Membership type change is highly anticipated and can happen more than once for a member, e.g. from Children to Student and later from Student to Ordinary. Suggest an improved design that will facilitate such requirement. Subsequently, implement your suggestion.", 2, [
            ["Composition instead of inheritance", ["composition", "has a", "strategy"]],
            ["An interface for the membership type", ["interface"]],
            ["Classes that implement it", ["implements"]],
            ["Member holds it as a field and delegates to it", ["private"]],
            ["A setter to change the type", ["re:void\\s+(set|change)\\w*\\s*\\("]],
        ], m2, "Composition over inheritance", (4, 153, 6)),
    ]
    p4 = [
        W("1- Clearly describe the steps required to set up the web server, from the beginning, up until having the server running with populated initial data. You may assume implementation using embedded, in-memory database.", 2, [
            ["Create the project with Spring Initializr", ["initializr", "spring boot project", "start spring io", "create project", "create the project"]],
            ["Add the dependencies: Spring Web, Spring Data JDBC, H2", ["dependenc", "dependencies", "h2", "spring web"]],
            ["Declare the tables in schema.sql", ["schema"]],
            ["Put the initial data in data.sql", ["data sql", "initial data", "insert", "populate"]],
            ["Create the repository and controller", ["repository", "controller"]],
            ["Run the application", ["run", "start the", "localhost", "8080"]],
        ], "1. Generate a Spring Boot project with **Spring Initializr** (Maven, Java version, group and artifact).\n\n2. Add the **dependencies**: Spring Web, Spring Data JDBC and the H2 database.\n\n3. Create the entity (`record Member(@Id Long id, ...)`), a **repository** that extends `CrudRepository<Member, Long>`, and the **controller**.\n\n4. Declare the table in `src/main/resources/`**`schema.sql`**.\n\n5. Add `INSERT` statements in **`data.sql`** for the initial data. Spring Boot runs both files at start-up, because the database is embedded.\n\n6. **Run** the application class. Tomcat starts on port 8080, and a GET request returns the data.\n\nThe marking gives 0.5 for each of four correct steps.", "Spring setup", (6, 60, 5)),
        W("2- State any TWO REST API best practices and justify, using your own words, why they are considered best practices.", 2, [
            ["Two practices named, for example JSON, nouns in paths, nesting, error codes, filtering and pagination, versioning", ["json", "noun", "nouns", "nesting", "nested", "status code", "error code", "error handling", "pagination", "filter", "filtering", "version", "versioning", "sorting"], 2],
            ["A reason for each", ["because", "so that", "so", "easier", "makes", "allows", "helps", "without", "avoid"], 2],
        ], "Any two, each with a reason. For example:\n\n**Use nouns, not verbs, in the paths** (`/members`, not `/getMembers`). The HTTP method already says the action, so a verb repeats it, and every resource gets one predictable address.\n\n**Version the API** (`/v1/members`). You can release changes under `/v2` while existing clients keep working on `/v1`.\n\nAlso accepted: accept and respond with JSON (every language can read it), logical nesting (`/members/7/books` shows what belongs to what), proper error codes (the client learns what went wrong without reading text), and filtering, sorting and pagination (you don't send thousands of rows when ten are needed).", "REST best practices", (6, 28, 3)),
        W("3- Design the REST API endpoints required for these operations: create a new member, and retrieve a member by his/her ID. For every API endpoint, specify the URL mapping, the HTTP method and the HTTP status codes to be sent to the client for success and failure.", 2, [
            ["A plural noun URI: /members", ["members", "member"]],
            ["Create: POST", ["post"]],
            ["Create succeeds with 201", ["201"]],
            ["Retrieve: GET with the id in the path", ["get"]],
            ["Retrieve succeeds with 200", ["200"]],
            ["404 when the member doesn't exist", ["404"]],
            ["500 for a server error", ["500"]],
        ], table(["Operation", "Endpoint", "Method", "Success", "Failure"], [["Create a new member", "`/api/v1/members`", "POST", "201 Created", "500"], ["Retrieve a member by ID", "`/api/v1/members/{id}`", "GET", "200 OK", "404 if not found, 500"]]) + "\n\n401 or 403 can be added for security.", "REST endpoints", (6, 18, 2)),
        C("4- Implement the controller to create a new member.", 2, [
            ["@PostMapping", ["postmapping"]],
            ["@RequestBody Member", ["requestbody"]],
            ["repository.save(member)", ["save"]],
            ["Returns 201 Created with the location", ["created"]],
        ], """```
@RestController
@RequestMapping("/api/v1/members")
public class MemberController {

  private final MemberRepository memberRepository;

  public MemberController(MemberRepository memberRepository) {   // injected by Spring
    this.memberRepository = memberRepository;
  }

  @PostMapping
  public ResponseEntity<Void> addMember(@RequestBody Member member, UriComponentsBuilder ucb) {
    try {
      Member newMember = memberRepository.save(member);
      URI location = ucb.path("/api/v1/members/{id}")
          .buildAndExpand(newMember.id())
          .toUri();
      return ResponseEntity.created(location).build();          // 201
    } catch (Exception ex) {
      return ResponseEntity.internalServerError().build();      // 500
    }
  }
}
```

(The printed sample saves with `eventRepository`, left over from another exam. It should be the member repository.)""", "POST handler", (6, 66, 6)),
        C("5- Implement the controller to retrieve a member by his/her ID.", 2, [
            ["@GetMapping with the id in the path", ["re:GetMapping\\s*\\(.*\\{"]],
            ["@PathVariable", ["pathvariable"]],
            ["findById", ["findbyid"]],
            ["200 OK with the member", ["ok"]],
            ["404 when it isn't found", ["notfound", "not_found", "404"]],
        ], """```
@GetMapping("/{requestedId}")
public ResponseEntity<Member> findById(@PathVariable Long requestedId) {
  Optional<Member> member = memberRepository.findById(requestedId);
  if (member.isPresent()) {
    return ResponseEntity.ok(member.get());        // 200
  }
  return ResponseEntity.notFound().build();        // 404
}
```

The name in `{requestedId}` matches the parameter, so Spring knows what to bind. (The printed sample mixes `id` and `requestedId`, and calls `member.get()` without checking, which throws an exception instead of returning 404.)""", "GET by id", (6, 49, 4)),
    ]
    return [part("Part 1: Multiple choice", p1, 1), part("Part 2: True or false", p2, 1), part("Part 3: Library management system", p3, None, LMS),
            part("Part 4: REST Web API (Spring)", p4, None, "**Problem.** It is required that the LMS designed and developed in Part 3 above to be implemented as a web application.")]


# ------------------------------------------------------------ Final 262
HOSPITAL = """A system is required for a private hospital to manage the billing of its patients. The hospital currently handles two types of patients, outpatients and inpatients. For each patient, the following personal information is required: first name, last name, national ID number, date of birth, and insurance class and its respective level as shown in Table 1.

An outpatient pays, for each visit, a fixed consultation fee plus 150 SAR for every laboratory test performed during the visit; outpatient visits are not covered by insurance. An inpatient is charged 800 SAR per night of stay; the insurance pays the coverage percentage shown in Table 1 below for the nights up to the maximum number of covered nights, and any additional night is fully paid by the patient. The system is required to be designed and developed using object-oriented (OO) approach.

""" + table(["Insurance class", "Level", "Coverage (%)", "Maximum covered nights"], [["Basic", "1", "50", "5"], ["Silver", "2", "70", "10"], ["Gold", "3", "90", "15"]])


def final262():
    p1 = [
        M("Which of the following is CORRECT about threads and processes in Java?", ["Each thread has its own isolated heap that other threads cannot access", "Creating a thread is slower and consumes more resources than creating a process", "Threads of the same process share the heap and the static data regions", "Threads of the same process must communicate through IPC mechanisms such as pipes"], "C", "Threads share the heap and static data, and each has its own stack. They're lighter than processes, and it's processes that need IPC.", "Threads and processes", (5, 7, 1)),
        M("One hundred threads each deposit 1 SAR into a shared, unsynchronized account that is initially empty. At the end, the balance is less than 100. What is this problem called?", ["Deadlock", "Race condition", "Starvation", "Fail-fast"], "B", "Two threads read the same balance, both add 1, and one update overwrites the other. In a deadlock the program would hang instead of finishing with a wrong total.", "Race conditions", (5, 46, 5)),
        M("In Git, which command adds changes to the staging area so that they are included in the next commit?", ["git commit", "git add", "git push", "git pull"], "B", "Add stages, commit saves, push uploads.", "Git commands", (1, 37, 4)),
        M("Which of the following CORRECTLY describes compilation?", ["Simulating the execution of source code in order to process input data", "Generating a parser program from a grammar definition", "Parsing human-readable source code and transforming it into machine-executable binary code", "Transforming a piece of text into an Abstract Syntax Tree without producing any executable"], "C", "A compiler parses the source and outputs binary code. A is an interpreter, B is a parser generator and D is a parser.", "Parsers and compilers", (1, 25, 3)),
        M("Which of the following is a CHECKED exception that the compiler forces the programmer to catch or declare?", ["NullPointerException", "ArithmeticException", "IndexOutOfBoundsException", "IOException"], "D", "The other three are subclasses of RuntimeException, so they're unchecked. They usually mean a bug to fix.", "Checked exceptions", (3, 42, 2)),
        M("With reference to the piece of code in Figure 1, to which of the following interfaces MOST LIKELY the variable add belongs?", ["`interface Calculator {int compute(int a, int b);}`", "`interface Calculator {void compute(int a, int b);}`", "`interface Calculator {int compute(int a);}`", "`interface Calculator {int compute(int a, int b); int subtract(int a, int b);}`"], "A", "The lambda takes two parameters and its result is printed, so the method needs two ints and an int return type. D has two abstract methods, so it isn't a functional interface.", "Lambda expressions", (2, 9, 1),
          code="public static void main(String[] args) {\n  Calculator add = (a, b) -> a + b;\n  System.out.println(add.compute(3, 4));\n}"),
        M("Which of the following statements about the finally block is CORRECT?", ["It is executed only when an exception is thrown", "It is executed only when no exception is thrown", "It is executed whether or not an exception is thrown or caught", "It removes the need to write any catch block"], "C", "That's why clean-up code goes there: closing a file or releasing a lock happens in every case.", "finally", (3, 61, 4)),
        M("Which of the following keywords prevents a method from being overridden in a subclass?", ["abstract", "protected", "default", "final"], "D", "`final` locks the method. `abstract` does the opposite: it forces a subclass to override it.", "final", (4, 93, 5)),
        M("What is the output when the statement `new Faculty();` is executed, given the class definitions in Figure 2?", ["C B A", "A B C", "C", "Compilation error: Faculty has no explicit call to super()"], "B", "Each constructor calls `super()` first, even when you don't write it. So Person finishes first, then Employee, then Faculty.", "Constructor chaining", (4, 19, 2),
          code="class Person {\n  public Person() { System.out.print(\"A \"); } }\nclass Employee extends Person {\n  public Employee() { System.out.print(\"B \"); } }\nclass Faculty extends Employee {\n  public Faculty() { System.out.print(\"C \"); }\n}"),
        M("Following REST conventions, which HTTP method and success status code should be used to CREATE a new resource?", ["PUT – 200 OK", "GET – 201 CREATED", "DELETE – 204 NO CONTENT", "POST – 201 CREATED"], "D", "POST creates, and 201 says a new resource now exists. The response also carries its address in the Location header.", "REST endpoints", (6, 63, 6)),
        M("Which of the following security headers, added by default by Spring Security, protects an application against clickjacking?", ["X-Frame-Options: DENY", "X-Content-Type-Options: nosniff", "Cache-Control: no-cache, no-store", "Strict-Transport-Security"], "A", "Clickjacking hides your page in an invisible frame on another site. DENY stops any site from framing it. nosniff is about guessing content types, and HSTS forces HTTPS.", "Security headers", (7, 34, 4)),
        M("In a Spring REST controller, a method is mapped with `@GetMapping(\"/v1/products/{requestedId}\")`. Which annotation binds the {requestedId} part of the URI to a parameter of this method?", ["@RequestBody", "@PathVariable", "@RestController", "@Autowired"], "B", "`@PathVariable` takes a value from the path. `@RequestBody` reads the JSON body.", "Spring controllers", (6, 47, 4)),
    ]
    p2 = [
        T("Calling threadC.join() makes the current thread wait until threadC finishes.", True, "The thread that calls join is the one that waits; threadC carries on.", "Thread methods", (5, 30, 3)),
        T("Executors.newFixedThreadPool(3) runs at most three tasks at the same time.", True, "There are three threads. A fourth task waits in the queue until one is free.", "Thread pools", (5, 38, 4)),
        T("In TDD, the developer writes the code first, then writes a failing test for it.", False, "The failing test comes first, then the code that makes it pass, then refactoring: red, green, refactor.", "TDD", (1, 53, 5)),
        T("Primitive types such as int cannot be used as generic type arguments.", True, "Use the wrapper class: `List<Integer>`. `List<int>` doesn't compile.", "Generics and primitives", (2, 41, 4)),
        T("Exception handling addresses robustness, while assertions address correctness.", True, "Exceptions keep the program going when something unusual happens. Assertions confirm that your own logic is right.", "Assertions or exceptions", (3, 90, 6)),
        T("The SEVERE logging level is used for critical issues such as an application crash.", True, "From the most serious down: SEVERE, WARNING, INFO, then the debugging levels.", "Log levels", (3, 96, 7)),
        T("A static method of a superclass can be overridden to get runtime polymorphism.", False, "A static method is hidden, not overridden. The declared type picks it at compile time.", "Static methods", (4, 43, 4)),
        T("A class with only private fields and no setter methods is always immutable.", False, "A getter that returns a mutable object, such as a Date or an array, lets the caller change it. Return a copy.", "Immutable objects", (4, 172, 8)),
        T("In REST, PUT and DELETE are idempotent, while POST is not guaranteed to be.", True, "Repeating a PUT or DELETE leaves the server in the same state. Repeating a POST creates another resource.", "Idempotency", (6, 34, 3)),
        T("Spring Security returns 403 Forbidden when credentials are missing or wrong.", False, "That's 401. 403 means the credentials are good but the user isn't allowed.", "401 and 403", (7, 38, 4)),
        T("A JWT is encrypted, so it is safe to put secret information in its payload.", False, "It's signed, not encrypted. Anyone can decode the payload; the signature only shows it wasn't changed.", "JWT", (7, 91, 6)),
        T("The 401 Unauthorized HTTP status code is related to authorization not authentication issues.", False, "The name misleads: 401 is about authentication (who are you?). 403 is the authorization one.", "401 and 403", (7, 38, 4)),
    ]
    p3 = [
        W("1- A REST API manages the Book resources of a library. Give, for each operation, the HTTP method, the endpoint URI and the status code returned on success, following REST best practices (versioning, nouns, logical nesting).\nOperations: create a new book; update the book whose id is 7; delete the book whose id is 7; retrieve all the reviews of the book whose id is 7.", 3, [
            ["Create: POST to /v1/books", ["post"]],
            ["Create returns 201", ["201"]],
            ["Update: PUT", ["put", "patch"]],
            ["Delete: DELETE", ["delete"]],
            ["Update and delete return 204", ["204"]],
            ["The id in the path: /books/7", ["books 7"]],
            ["Reviews: GET", ["get"]],
            ["Nested URI: /books/7/reviews", ["7 reviews"]],
            ["Reviews return 200", ["200"]],
            ["A version in the path", ["v1", "v2"]],
        ], table(["Operation", "Method", "Endpoint URI", "Success status"], [["Create a new book", "POST", "`/v1/books`", "201 Created"], ["Update the book whose id is 7", "PUT", "`/v1/books/7`", "204 No Content"], ["Delete the book whose id is 7", "DELETE", "`/v1/books/7`", "204 No Content"], ["Retrieve all the reviews of the book whose id is 7", "GET", "`/v1/books/7/reviews`", "200 OK"]]) + "\n\nThe path has the version, plural nouns and nesting (reviews belong to a book). A PUT that returns the updated book with 200 is also correct REST; the course's PUT returns 204.", "REST endpoints", (6, 30, 3)),
        W("2- Explain the Inversion of Control (IoC) principle and how Spring implements it through Dependency Injection (DI). Illustrate your answer with an example, e.g., how a repository object is provided to a REST controller.", 2, [
            ["IoC: control over creating objects moves from your code to the framework", ["framework", "container", "spring creates", "instead of", "control"]],
            ["DI: the dependencies are passed in from outside", ["inject", "injected", "injection", "provide", "provided", "passed", "passes", "gives"]],
            ["Spring's container creates and keeps the objects (Beans)", ["bean", "beans", "container", "applicationcontext"]],
            ["Example: a repository given to a controller's constructor", ["constructor", "autowired"]],
        ], """**IoC**: normally a class creates the objects it needs. With Inversion of Control that job moves to a framework, and the class only says what it needs.

**DI** is how Spring does it. At start-up the container finds the annotated classes, creates their objects (Beans), and passes each one to the classes that need it.

```
@RestController
public class BookController {
  private final BookRepository repository;

  public BookController(BookRepository repository) {   // Spring passes it in
    this.repository = repository;
  }
}
```

The controller asks for a repository in its constructor and never writes `new`. So the two are loosely coupled: you can swap the database, or pass a fake repository in a test, without changing the controller.""", "Inversion of Control", (6, 8, 1)),
        C("3- Spot the anti-patterns (Exception and logging code review): Identify THREE problems in this code with respect to exception-handling and logging best practices, then rewrite the method to fix them.", 3, [
            ["The password is written to the log", ["password", "sensitive"]],
            ["It catches the general Exception", ["general", "generic", "specific", "broad", "too wide", "catch exception"]],
            ["The empty catch hides the error", ["empty", "swallow", "swallows", "swallowed", "ignore", "ignored", "ignores", "silent", "silently"]],
            ["Fix: catch NumberFormatException", ["numberformatexception"]],
            ["Fix: log the problem", ["warning", "warn", "severe", "error", "log"]],
            ["Fix: tell the caller instead of returning 0", ["throw new", "throw"]],
        ], """**Problems**

1. It logs the password. Sensitive data must never be in a log.

2. It catches `Exception`, which is too general. It hides other bugs, such as a NullPointerException.

3. The catch block is empty, so the error disappears. The method then returns 0, and the caller can't tell bad input from a real amount of 0.

```
public double readAmount(String text) {
  try {
    double amount = Double.parseDouble(text);
    logger.info("Amount read for user=" + username);
    return amount;
  } catch (NumberFormatException e) {
    logger.log(Level.WARNING, "Invalid amount entered", e);
    throw new IllegalArgumentException("Amount must be a number", e);
  }
}
```

If `text` can be null, check it first: `Double.parseDouble(null)` throws NullPointerException.""", "Exception best practices", (3, 82, 5),
          code="public double readAmount(String text) {\n  try {\n    double amount = Double.parseDouble(text);\n    logger.info(\"user=\" + username + \" password=\" + password + \" amount=\" + amount);\n    return amount;\n  } catch (Exception e) {\n  }\n  return 0;\n}"),
        W("4- Explain the difference between a Cross-Site Request Forgery (CSRF) attack and a Cross-Site Scripting (XSS) attack. For EACH attack, give one mechanism that protects a web application against it.", 3, [
            ["CSRF: another site makes the user's browser send a request the user didn't intend", ["forged", "unwanted", "another site", "malicious site", "malicious page", "other site", "without knowing", "trick", "tricks", "tricked", "on behalf"]],
            ["CSRF works because the browser sends the session cookie automatically", ["cookie", "cookies", "session", "logged in", "authenticated"]],
            ["XSS: malicious script runs inside the trusted site", ["script", "javascript", "inject", "injected", "code"]],
            ["Protection against CSRF: a CSRF token (or SameSite cookies)", ["csrf token", "token", "samesite"]],
            ["Protection against XSS: treat input as data, escape or sanitize it, or use a Content Security Policy", ["sanitize", "sanitise", "sanitizing", "escape", "escaping", "encode", "encoding", "validate", "validation", "content security", "csp", "untrusted"]],
        ], "**CSRF** uses the user's identity. The user is logged in to the bank and opens a malicious page. That page sends a request to the bank, and the browser attaches the session cookie by itself, so the bank thinks the user asked for it. The attacker never sees the data; they only make a request happen.\n\n**Protection:** a CSRF token. The server puts a random value in its own pages and refuses any POST, PUT or DELETE without it. The attacker's page can't know the value.\n\n**XSS** runs the attacker's code inside your site. Someone posts a comment that contains a `<script>`, and it runs in the browser of everyone who opens the page. It can read the page, steal data and act as the user.\n\n**Protection:** treat all external input as untrusted. Escape or sanitize it before showing it, so the browser prints it as text.\n\n**In one line:** CSRF abuses the site's trust in the user's browser, and XSS abuses the user's trust in the site.", "CSRF and XSS", (7, 16, 3)),
        C("5- Write a custom checked exception class InsufficientBalanceException that stores the missing amount. Then write a class BankAccount with a method withdraw(double amount) that throws this exception when the amount is greater than the balance. Finally, write a main method that calls withdraw, handles the exception by printing the missing amount, and uses a finally block to print the balance.", 4, [
            ["The exception extends Exception (checked)", ["insufficientbalanceexception extends exception"]],
            ["It stores the missing amount, with a getter", ["re:double\\s+get\\w*\\s*\\(\\s*\\)"]],
            ["withdraw declares it with throws", ["throws insufficientbalanceexception"]],
            ["It throws when amount > balance", ["re:amount\\s*>\\s*(this\\.)?balance", "re:balance\\s*<\\s*amount"]],
            ["throw new InsufficientBalanceException with the missing amount", ["throw new insufficientbalanceexception"]],
            ["The balance goes down when there's enough", ["re:balance\\s*-=", "re:balance\\s*=\\s*(this\\.)?balance\\s*-"]],
            ["main catches it and prints the missing amount", ["catch insufficientbalanceexception"]],
            ["finally prints the balance", ["finally"]],
        ], """```
public class InsufficientBalanceException extends Exception {
  private final double missingAmount;

  public InsufficientBalanceException(double missingAmount) {
    super("Insufficient balance, missing " + missingAmount);
    this.missingAmount = missingAmount;
  }

  public double getMissingAmount() { return missingAmount; }
}

public class BankAccount {
  private double balance;

  public BankAccount(double balance) { this.balance = balance; }

  public double getBalance() { return balance; }

  public void withdraw(double amount) throws InsufficientBalanceException {
    if (amount > balance) {
      throw new InsufficientBalanceException(amount - balance);
    }
    balance -= amount;
  }
}

public class Main {
  public static void main(String[] args) {
    BankAccount account = new BankAccount(100);
    try {
      account.withdraw(150);
    } catch (InsufficientBalanceException e) {
      System.out.println("Missing amount: " + e.getMissingAmount());
    } finally {
      System.out.println("Balance: " + account.getBalance());
    }
  }
}
```

It prints `Missing amount: 50.0`, then `Balance: 100.0`. `account` is declared before the try, so `finally` can use it.""", "Custom exceptions", (3, 79, 5)),
    ]
    p4 = [
        W("1- What is a suitable OO concept to be used to model the patients? Clearly explain your reason for using the concept.", 2, [
            ["Inheritance with an abstract superclass", ["inheritance", "abstract"]],
            ["Outpatients and inpatients share the same personal data", ["share", "shared", "common", "same"]],
            ["Each type calculates its payment differently (polymorphism)", ["different", "differently", "own", "polymorphism", "override"]],
        ], "**Inheritance, with an abstract class Patient.** Outpatients and inpatients are both patients (a strong is-a relationship) and share the same data: name, national ID, date of birth and insurance. Writing that once in Patient avoids duplicate code.\n\nPatient is **abstract** because nobody is just “a patient” here, and because each type pays in its own way. An abstract `calculatePayment()` makes every subclass supply its own formula, which gives us polymorphism.", "Abstract classes", (4, 163, 6)),
        C("2- Based on your answer above, create ALL the classes needed to model the patients and their types. For each class, write its declaration (including any abstract or inheritance relationship) and its attributes with appropriate types and access modifiers. Constructors, getters and setters are NOT required (you may assume default constructors).", 5, [
            ["abstract class Patient", ["abstract class patient"]],
            ["Personal data: names, national ID, date of birth", ["dateofbirth", "birthdate", "dob"]],
            ["private (or protected) attributes", ["private", "protected"]],
            ["The insurance class as its own type, held by Patient", ["insurance", "insuranceclass"]],
            ["Coverage percentage and maximum covered nights", ["coverage", "coveragepercentage", "coveragepercent", "coveragerate"]],
            ["Two subclasses extend Patient", ["extends patient"], 2],
            ["Outpatient: consultation fee and number of lab tests", ["consultationfee", "fee"]],
            ["Inpatient: number of nights", ["nights", "numberofnights", "nightsofstay", "nightsstayed"]],
        ], """```
public abstract class Patient {
  private String firstName;
  private String lastName;
  private String nationalId;
  private LocalDate dateOfBirth;
  private InsuranceClass insuranceClass;    // has-a
}

public class Outpatient extends Patient {
  private List<Visit> visits;
}

public class Visit {
  private double consultationFee;
  private int numberOfLabTests;
}

public class Inpatient extends Patient {
  private int numberOfNights;
}

public enum InsuranceClass {                // Table 1, in one place
  BASIC(1, 50, 5), SILVER(2, 70, 10), GOLD(3, 90, 15);

  private final int level;
  private final double coveragePercent;
  private final int maxCoveredNights;

  InsuranceClass(int level, double coveragePercent, int maxCoveredNights) {
    this.level = level;
    this.coveragePercent = coveragePercent;
    this.maxCoveredNights = maxCoveredNights;
  }

  public double getCoveragePercent() { return coveragePercent; }
  public int getMaxCoveredNights() { return maxCoveredNights; }
}
```

An ordinary `class InsuranceClass` with name, level, coverage and maxCoveredNights is fine too. Putting `consultationFee` and `numberOfLabTests` straight in Outpatient works if you model one visit at a time.""", "Class design", (4, 59, 5)),
        C("3- Demonstrate your understanding of the polymorphism concept by writing the method definitions that calculate the amount to be paid by each type of patient, and a method that receives a list of patients and returns the total amount to be paid by all of them.", 6, [
            ["An abstract payment method in Patient", ["abstract double"]],
            ["Both subclasses override it", ["override"]],
            ["Outpatient: consultation fee + 150 for each test", ["150"]],
            ["Inpatient: 800 for each night", ["800"]],
            ["Only nights up to the maximum are covered", ["min", "getmaxcoverednights", "maxcoverednights", "maxnights"]],
            ["The patient pays the uncovered share of covered nights", ["re:1\\s*-", "re:100(\\.0)?\\s*-", "re:-\\s*\\w*(nights|covered)\\w*\\s*\\*\\s*800"]],
            ["A method that takes a List<Patient>", ["list patient"]],
            ["It loops and adds up the polymorphic calls", ["for", "stream"]],
        ], """```
// in Patient
public abstract double calculatePayment();

// in Outpatient: insurance doesn't cover visits
@Override
public double calculatePayment() {
  double total = 0;
  for (Visit v : visits) {
    total += v.getConsultationFee() + 150 * v.getNumberOfLabTests();
  }
  return total;
}

// in Inpatient
@Override
public double calculatePayment() {
  InsuranceClass ins = getInsuranceClass();
  int covered = Math.min(numberOfNights, ins.getMaxCoveredNights());
  int extra = numberOfNights - covered;
  double patientShare = 1 - ins.getCoveragePercent() / 100;
  return covered * 800 * patientShare + extra * 800;
}

// in a Billing class
public static double totalPayment(List<Patient> patients) {
  double total = 0;
  for (Patient p : patients) {
    total += p.calculatePayment();   // Java picks the right version at runtime
  }
  return total;
}
```

**Check it:** a Silver inpatient stays 12 nights. 10 nights are covered at 70%, so the patient pays 10 × 800 × 0.30 = 2,400. The 2 extra nights cost 1,600. Total: SAR 4,000.

The loop has no `if` or `instanceof`. A new type of patient works as soon as it overrides `calculatePayment()`.""", "Polymorphism", (4, 47, 4)),
    ]
    return [part("Part 1: Multiple choice", p1, 0.5, "Choose the BEST answer for each question."), part("Part 2: True or false", p2, 0.5, "Indicate whether the following statements are TRUE or FALSE."),
            part("Part 3: Written and code questions", p3), part("Part 4: Hospital billing", p4, None, HOSPITAL)]
