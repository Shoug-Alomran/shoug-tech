"""Versions A-D for the SE411 mock exam: new questions in the format and tone of the instructors' papers.

A follows Final 262 (12 MCQs, 12 true/false, 5 written and code questions, a case study).
B follows Final 251 (10 MCQs, 10 true/false, a design scenario, a REST API for the same system).
C follows Midterm 261 (5 MCQs, 5 true/false, 3 coding questions, a case study).
D follows Midterm 251 (10 MCQs, 10 true/false, a case study).
Everything comes from the course slides. The first option of every MCQ is the right one: the exam page shuffles
them. scripts/build_se411_mock_papers.py checks and converts this file. The first number is the chapter.
Text uses the markup of kit.py: `code`, **bold**, ```blocks```.
"""


def M(c, q, opts, why, code=''):
    return {'t': 'mcq', 'c': c, 'q': q, 'o': opts, 'a': 0, 'e': why, 'code': code}


def T(c, q, a, why, code=''):
    return {'t': 'tf', 'c': c, 'q': q, 'o': ['True', 'False'], 'a': 0 if a else 1, 'e': why, 'code': code}


def W(c, q, k, model, n=None, code=''):
    """k = [[point the answer needs, [words that show it]], ...]; n = points needed when fewer than all."""
    it = {'t': 'written', 'c': c, 'q': q, 'k': k, 'm': model, 'code': code}
    if n:
        it['n'] = n
    return it


def G(ctx, items):
    """Questions that share a scenario."""
    return {'ctx': ctx, 'items': items}


# ---------------------------------------------------------------- Version A: format of Final 262
CLINIC = """**Scenario.** A veterinary clinic needs a system to bill its visits. Every visit has a visit number, an animal name and a base fee.

There are three kinds of visits. A **check-up** costs the base fee. A **surgery** costs the base fee plus 500 SAR for every hour in the operating room. A **vaccination** costs the base fee plus the price of the vaccine, and clinic members get 20% off the total."""

A = [
    M(5, "Which statement creates a new thread that executes `task.run()`?", ["`new Thread(task).start();`", "`new Thread(task).run();`", "`new Runnable(task).start();`", "`task.start();`"], "`start()` asks the JVM for a new thread, which then calls `run()`. Calling `run()` yourself runs the code in the current thread."),
    M(5, "Two threads must both hold lock A and lock B. What prevents a deadlock between them?", ["Both take A first, then B", "One takes A first, one takes B", "Both sleep before taking a lock", "Both have the same priority"], "With one global order, no thread can hold B while it waits for A, so there is no circular wait."),
    M(1, "Which Git command sends your local commits to the remote repository?", ["`git push`", "`git pull`", "`git commit`", "`git clone`"], "`commit` saves to your local repository only. `push` uploads those commits."),
    M(1, "Which of the following CORRECTLY describes an interpreter?", ["It executes the source statement by statement", "It translates the whole program before running it", "It only checks the syntax of the source code", "It joins compiled files into one executable"], "A compiler translates everything first. An interpreter reads and runs one statement after another."),
    M(3, "Which of the following is an UNCHECKED exception?", ["NumberFormatException", "FileNotFoundException", "ClassNotFoundException", "SQLException"], "It is under RuntimeException, so the compiler doesn't force you to handle it."),
    M(2, "With reference to the code, which interface can be the type of `check`?", ["`interface Rule { boolean test(String s); }`", "`interface Rule { void test(String s); }`", "`interface Rule { boolean test(); }`", "`interface Rule { String test(boolean b); }`"], "The lambda takes one String and returns a boolean, so the interface's only method must do the same.", code='Rule check = s -> s.length() > 8;'),
    M(3, "What does the following method print?", ["A C", "A B C", "B C", "A B"], "`parseInt` throws before `B` is printed. The catch is empty of output, and finally prints C.", code='try {\n  System.out.print("A ");\n  Integer.parseInt("x");\n  System.out.print("B ");\n} catch (NumberFormatException e) {\n} finally {\n  System.out.print("C");\n}'),
    M(4, "Which class can NOT be extended?", ["`public final class Token`", "`public abstract class Token`", "`class Token`", "`public class Token<T>`"], "`final` on a class forbids subclasses. An abstract class is made to be extended."),
    M(4, "What is the output of the code?", ["Cat Animal", "Animal Cat", "Cat Cat", "Animal Animal"], "`sound()` is an instance method, so the real object (Cat) decides. `kind()` is static, so the declared type (Animal) decides.", code='class Animal {\n  void sound() { System.out.print("Animal "); }\n  static void kind() { System.out.print("Animal"); }\n}\nclass Cat extends Animal {\n  void sound() { System.out.print("Cat "); }\n  static void kind() { System.out.print("Cat"); }\n}\n// in main:\nAnimal a = new Cat();\na.sound();\na.kind();'),
    M(6, "A client asks for `GET /v1/books/88`, but book 88 does not exist. Which status code should the API return?", ["404 NOT FOUND", "400 BAD REQUEST", "204 NO CONTENT", "403 FORBIDDEN"], "The request is well formed, but the resource isn't there: 404."),
    M(6, "Which annotation turns the JSON body of a POST request into a Java object?", ["`@RequestBody`", "`@PathVariable`", "`@RequestParam`", "`@ResponseBody`"], "`@RequestBody` reads the body. `@PathVariable` reads part of the URI, and `@RequestParam` reads what follows the question mark."),
    M(7, "In which part of a JWT is the user's name usually found?", ["The payload", "The header", "The signature", "The secret key"], "The payload carries the claims, such as the subject and the expiry. The header names the algorithm."),

    T(5, "Calling `Thread.sleep(1000)` inside a synchronized block releases the lock for one second.", False, "A sleeping thread keeps every lock it holds. `await()` and `wait()` are the ones that release it."),
    T(5, "A `ReentrantLock` should be released in a `finally` block.", True, "If the code between lock and unlock throws, finally still unlocks. Otherwise the other threads wait forever."),
    T(1, "In JUnit, a test method that contains no assertion passes as long as no exception is thrown.", True, "A test fails only when an assertion fails or an exception escapes, so a test without assertions proves very little."),
    T(2, "`List<Integer>` is a subtype of `List<Number>`, because Integer is a subclass of Number.", False, "Generic types are not related this way. You need `List<? extends Number>` to accept both."),
    T(3, "Assertions are a good way to check the arguments that a user types in.", False, "Assertions are for errors in your own logic and can be switched off. User input needs exceptions."),
    T(3, "The `finally` block runs even when the catch block throws a new exception.", True, "Finally runs first, and then the new exception travels to the caller."),
    T(4, "A class can implement several interfaces but extend only one class.", True, "Java has single inheritance for classes and multiple inheritance for interfaces."),
    T(4, "If a subclass constructor does not call `super(...)`, no superclass constructor runs.", False, "Java adds a call to the no-argument constructor `super()`. If that constructor doesn't exist, the code doesn't compile."),
    T(6, "Sending the same DELETE request twice leaves the server in the same state as sending it once.", True, "That is what idempotent means. The second reply may be a 404, but the resource stays deleted."),
    T(6, "With HATEOAS, a response includes links to related actions or resources.", True, "The client can follow the links instead of building every URI by itself."),
    T(7, "The Same Origin Policy treats `http://shop.com` and `https://shop.com` as the same origin.", False, "An origin is scheme, host and port together. The schemes differ, so the origins differ."),
    T(7, "In a stateless API with JWT, the server keeps a session for every logged-in user.", False, "The token carries what the server needs to know, so no session is stored."),

    W(6, "1- A REST API manages the courses of a university. Give, for each operation, the HTTP method, the endpoint URI and the status code returned on success. Operations: list all courses; retrieve course 15; create a course; delete course 15.", [
        ["List: GET /v1/courses", ["get v1 courses", "get courses", "get api v1 courses"]], ["Retrieve: GET /v1/courses/15", ["courses 15", "courses id", "courses courseid"]],
        ["Create: POST with 201", ["201"]], ["Delete: DELETE with 204", ["204"]], ["200 for the two reads", ["200"]]],
      "- List: `GET /v1/courses`, 200 OK\n- Retrieve: `GET /v1/courses/15`, 200 OK\n- Create: `POST /v1/courses`, 201 CREATED, with a Location header\n- Delete: `DELETE /v1/courses/15`, 204 NO CONTENT"),
    W(7, "2- Explain the difference between authentication and authorization, and give the HTTP status code returned when each one fails.", [
        ["Authentication: who the user is", ["who you are", "who user", "identity", "who are you", "who they are", "who he", "who she"]], ["Authorization: what the user may do", ["allowed", "permission", "what user can", "may do", "access"]],
        ["401 when authentication fails", ["401"]], ["403 when authorization fails", ["403"]]],
      "**Authentication** checks who the user is, for example with a user name and password. If it fails, the API returns 401 Unauthorized.\n\n**Authorization** checks what that user is allowed to do. If a known user asks for something they have no permission for, the API returns 403 Forbidden."),
    W(3, "3- Identify THREE problems in this code with respect to exception handling and logging best practices, then rewrite the method.", [
        ["It catches Exception instead of the specific IOException", ["specific", "ioexception", "too general", "generic exception"]],
        ["The exception is swallowed: the caller never learns about it", ["swallow", "caller", "rethrow", "throws", "returns null", "return null", "hides"]],
        ["System.out.println instead of a logger, with no cause", ["logger", "log "]],
        ["The reader is never closed", ["close", "try with resources", "finally", "resource"]]],
      "Problems:\n\n- It catches the general `Exception`, which also hides programming errors.\n- It swallows the exception: `return null` tells the caller nothing.\n- It prints with `System.out.println` and drops the cause, instead of logging it.\n- The reader is never closed.\n\n```\npublic String firstLine(String path) throws IOException {\n  try (BufferedReader in = new BufferedReader(new FileReader(path))) {\n    return in.readLine();\n  } catch (IOException e) {\n    logger.log(Level.SEVERE, \"Could not read \" + path, e);\n    throw e;\n  }\n}\n```",
      n=3, code='public String firstLine(String path) {\n  try {\n    BufferedReader in = new BufferedReader(new FileReader(path));\n    return in.readLine();\n  } catch (Exception e) {\n    System.out.println("error");\n    return null;\n  }\n}'),
    W(2, "4- Write a generic class `Pair<K, V>` with a constructor, a getter for each value, and a method `swap()` that returns a new pair with the two values exchanged.", [
        ["class Pair<K, V>", ["class pair k v"]], ["Two private fields, one of each type", ["private k", "private final k", "k key", "k first"]],
        ["A constructor that sets both", ["public pair k", "pair k"]], ["Two getters", ["get"]], ["swap() returns Pair<V, K>", ["pair v k swap", "pair v k"]], ["It builds a new object", ["return new pair"]]],
      "```\npublic class Pair<K, V> {\n  private final K first;\n  private final V second;\n\n  public Pair(K first, V second) {\n    this.first = first;\n    this.second = second;\n  }\n\n  public K getFirst() { return first; }\n  public V getSecond() { return second; }\n\n  public Pair<V, K> swap() {\n    return new Pair<>(second, first);\n  }\n}\n```", n=5),
    W(5, "5- The class below is used by many threads at the same time. Explain what can go wrong, then rewrite the class so that it is correct.", [
        ["Name the problem: a race condition", ["race condition", "race"]], ["Why: count++ is not one step (read, add, write)", ["read", "steps", "atomic", "three operations"]],
        ["The result: updates are lost", ["lost", "wrong", "less than", "overwrite", "same value"]], ["The fix: synchronized, a lock or an atomic", ["synchronized", "reentrantlock", "lock", "atomicinteger"]]],
      "`count++` reads the value, adds 1 and writes it back. Two threads can read the same value, so one update is lost. This is a **race condition**.\n\n```\npublic class Counter {\n  private int count = 0;\n\n  public synchronized void increment() { count++; }\n  public synchronized int getCount() { return count; }\n}\n```", n=3,
      code='public class Counter {\n  private int count = 0;\n  public void increment() { count++; }\n  public int getCount() { return count; }\n}'),
    G(CLINIC, [
        W(4, "1- Should `Visit` be an abstract class or an interface? Clearly explain your reason.", [
            ["An abstract class", ["abstract class"]], ["The visits share data and code", ["share", "common", "visit number", "same attributes", "fields", "state"]],
            ["Is-a: every kind really is a visit", ["is a visit", "is a", "kind of", "type of"]], ["The cost differs, so that method is abstract", ["abstract method", "calculate", "each subclass", "own cost", "different"]]],
          "An **abstract class**. A check-up, a surgery and a vaccination each *is a* visit, and they share the same data (visit number, animal name, base fee), which an interface can't hold as instance fields. The cost is worked out differently for each one, so the class declares `calculateCost()` as abstract and every subclass writes its own.", n=3),
        W(4, "2- Create ALL the classes needed to model the visits. For each one, write its declaration, its attributes and its constructor.", [
            ["abstract class Visit", ["abstract class visit"]], ["Private shared fields in Visit", ["private"]], ["Three subclasses that extend Visit", ["extends visit"]],
            ["The subclasses call the superclass constructor", ["super"]], ["Surgery has its hours", ["hours"]], ["Vaccination has the vaccine price", ["price", "vaccine"]], ["Vaccination knows if the owner is a member", ["member"]]],
          "```\npublic abstract class Visit {\n  private String visitNumber;\n  private String animalName;\n  private double baseFee;\n\n  public Visit(String visitNumber, String animalName, double baseFee) {\n    this.visitNumber = visitNumber;\n    this.animalName = animalName;\n    this.baseFee = baseFee;\n  }\n\n  public double getBaseFee() { return baseFee; }\n  public abstract double calculateCost();\n}\n\npublic class CheckUp extends Visit {\n  public CheckUp(String visitNumber, String animalName, double baseFee) {\n    super(visitNumber, animalName, baseFee);\n  }\n}\n\npublic class Surgery extends Visit {\n  private double hours;\n\n  public Surgery(String visitNumber, String animalName, double baseFee, double hours) {\n    super(visitNumber, animalName, baseFee);\n    this.hours = hours;\n  }\n}\n\npublic class Vaccination extends Visit {\n  private double vaccinePrice;\n  private boolean member;\n\n  public Vaccination(String visitNumber, String animalName, double baseFee, double vaccinePrice, boolean member) {\n    super(visitNumber, animalName, baseFee);\n    this.vaccinePrice = vaccinePrice;\n    this.member = member;\n  }\n}\n```\n\nEach subclass also needs its `calculateCost()`, which is the next question.", n=6),
        W(4, "3- Write `calculateCost()` for each kind of visit, and a method `totalIncome` that receives a list of visits and returns the sum of their costs.", [
            ["The subclasses override calculateCost()", ["override", "double calculatecost"]], ["Surgery adds 500 for each hour", ["500"]], ["Members pay 80% of the vaccination", ["0 8", "0 2", "20 100", "80 100"]],
            ["totalIncome takes a List<Visit>", ["list visit", "list extends visit", "arraylist visit"]], ["It adds up the costs in a loop", ["total", "sum"]], ["Polymorphism: one call, no instanceof", ["calculatecost"]]],
          "```\n// CheckUp\n@Override\npublic double calculateCost() { return getBaseFee(); }\n\n// Surgery\n@Override\npublic double calculateCost() { return getBaseFee() + 500 * hours; }\n\n// Vaccination\n@Override\npublic double calculateCost() {\n  double cost = getBaseFee() + vaccinePrice;\n  return member ? cost * 0.8 : cost;\n}\n\npublic static double totalIncome(List<Visit> visits) {\n  double total = 0;\n  for (Visit v : visits) {\n    total += v.calculateCost();   // the real object decides which version runs\n  }\n  return total;\n}\n```", n=5),
    ]),
]

# ---------------------------------------------------------------- Version B: format of Final 251
GYM = """**Scenario.** A gym needs a system to manage its subscriptions. Every subscription has an ID, the name of the subscriber and a start date.

A **monthly** subscription costs 250 SAR a month and has a number of months. A **yearly** subscription costs 2400 SAR. A **family** subscription costs 200 SAR a month for each family member, and has a number of members and a number of months. The price of a subscription is never negative, and a subscription with zero months or zero members must be refused."""

B = [
    M(1, "Managing complexity includes the following EXCEPT", ["Writing the shortest code possible", "Breaking long methods into smaller ones", "Replacing magic numbers by constants", "Removing code that is duplicated"], "Short isn't the goal, readable is. A clever one-liner can be harder to change than five clear lines."),
    M(1, "Which of the following BEST describes the red step in Test-Driven Development?", ["Write a test that fails", "Write code that passes the test", "Clean up the code and names", "Delete the tests that fail"], "Red: a failing test. Green: just enough code to pass it. Then refactor."),
    M(2, "Which method can receive both a `List<Integer>` and a `List<Double>`, and read the elements as numbers?", ["`void show(List<? extends Number> list)`", "`void show(List<Number> list)`", "`void show(List<? super Number> list)`", "`void show(List<Object> list)`"], "`? extends Number` accepts a list of any subclass of Number. `List<Number>` accepts only exactly that type."),
    M(2, "Which collection keeps each element once and has no index?", ["Set", "List", "ArrayList", "LinkedList"], "A Set refuses duplicates. ArrayList and LinkedList are both Lists, which allow them."),
    M(3, "In a Maven project, where are the external libraries declared?", ["In `pom.xml`, under dependencies", "In `src/main/resources`", "In `target/classes`", "In the class that uses them"], "Maven reads pom.xml and downloads what is listed there, with the libraries those need."),
    M(3, "Which of the following statements about `throw` and `throws` is CORRECT?", ["`throw` raises an exception, `throws` declares it", "`throws` raises an exception, `throw` declares it", "Both raise an exception inside a method body", "Both are written in the method's signature"], "`throw new X()` is a statement in the body. `throws X` is part of the method header."),
    M(5, "A thread calls `condition.await()`. What happens?", ["It releases the lock and waits", "It keeps the lock and waits for a signal", "It ends, and another thread takes over", "It moves to the front of the ready queue"], "Releasing the lock is the point: another thread can get in, change the state and signal."),
    M(6, "Which of the following URIs follows REST best practices?", ["`GET /v1/customers/7/orders`", "`GET /v1/getOrdersByCustomer/7`", "`POST /v1/customers/7/readOrders`", "`GET /v1/order_list_of_7`"], "Nouns, plural, with logical nesting. The HTTP method already says what to do."),
    M(7, "A page on `evil.com` makes a logged-in user's browser send a transfer request to their bank. What is this attack called?", ["Cross-Site Request Forgery", "Cross-Site Scripting (XSS)", "Man-in-the-middle attack", "SQL injection attack"], "The browser adds the bank's cookie by itself, so the forged request looks real. XSS runs a script inside the bank's own page."),
    M(7, "What does CORS allow a server to do?", ["Accept requests from trusted origins", "Block every request from another origin", "Encrypt the requests that cross origins", "Move its cookies to another origin"], "The Same Origin Policy blocks by default. CORS is how a server opens the door to chosen origins."),

    T(1, "In a centralized version control system, a developer needs the server to commit a change.", True, "There is only one repository, on the server. With Git you commit to your own clone, even offline."),
    T(4, "An abstract class must contain at least one abstract method.", False, "It can have none. The word abstract only means that you can't create objects of it."),
    T(4, "Two methods with the same name and parameters but different return types are overloaded correctly.", False, "Overloading needs a different parameter list. This doesn't compile."),
    T(2, "The code below compiles.", False, "A type argument can't be a primitive. Use `List<Double>`.", code='List<double> prices = new ArrayList<>();'),
    T(3, "When several catch blocks follow a try, the more specific exception must come first.", True, "If the superclass came first, the later block could never be reached, and the compiler refuses it."),
    T(3, "The Maven `package` phase runs the `compile` and `test` phases first.", True, "The phases run in order, so asking for one runs every phase before it."),
    T(5, "Each thread has its own heap and shares its stack with the other threads.", False, "It's the other way round: the heap is shared and each thread has its own stack."),
    T(5, "A Fork/Join task that returns a result extends `RecursiveTask`.", True, "`RecursiveAction` is the one for tasks that return nothing."),
    T(6, "The code 200 OK is the best reply when a POST request has created a new resource.", False, "201 CREATED says that something new exists, and the Location header says where."),
    T(7, "Disabling CSRF protection is reasonable for an API that uses JWT in the Authorization header and no cookies.", True, "CSRF depends on the browser sending a cookie by itself. It never adds an Authorization header on its own."),

    G(GYM, [
        W(4, "1- Create ALL the classes needed for this scenario, with proper visibility modifiers, constructors and the calculation of the price. Refuse invalid values with a suitable exception.", [
            ["An abstract superclass or an interface for subscriptions", ["abstract class", "interface"]], ["The shared data is private", ["private"]], ["Three subclasses", ["extends", "implements"]],
            ["The subclasses reuse the superclass constructor", ["super"]], ["The right prices: 250, 2400 and 200", ["2400"]], ["The family price multiplies months and members", ["members"]], ["Zero months or members are refused with an exception", ["throw new"]]],
          "```\npublic abstract class Subscription {\n  private String id;\n  private String subscriberName;\n  private LocalDate startDate;\n\n  public Subscription(String id, String subscriberName, LocalDate startDate) {\n    this.id = id;\n    this.subscriberName = subscriberName;\n    this.startDate = startDate;\n  }\n\n  public String getId() { return id; }\n  public String getSubscriberName() { return subscriberName; }\n  public LocalDate getStartDate() { return startDate; }\n\n  public abstract double calculatePrice();\n\n  protected static int requirePositive(int value, String name) {\n    if (value <= 0) throw new IllegalArgumentException(name + \" must be more than 0\");\n    return value;\n  }\n}\n\npublic class MonthlySubscription extends Subscription {\n  private int months;\n\n  public MonthlySubscription(String id, String name, LocalDate start, int months) {\n    super(id, name, start);\n    this.months = requirePositive(months, \"months\");\n  }\n\n  @Override\n  public double calculatePrice() { return 250 * months; }\n}\n\npublic class YearlySubscription extends Subscription {\n  public YearlySubscription(String id, String name, LocalDate start) { super(id, name, start); }\n\n  @Override\n  public double calculatePrice() { return 2400; }\n}\n\npublic class FamilySubscription extends Subscription {\n  private int members;\n  private int months;\n\n  public FamilySubscription(String id, String name, LocalDate start, int members, int months) {\n    super(id, name, start);\n    this.members = requirePositive(members, \"members\");\n    this.months = requirePositive(months, \"months\");\n  }\n\n  @Override\n  public double calculatePrice() { return 200 * members * months; }\n}\n```", n=6),
        W(4, "2- Subscribers often change from one kind of subscription to another. Explain why inheritance makes this hard, suggest an improved design, and write its main classes.", [
            ["Why: an object can't change its class", ["cannot change", "can t change", "change its class", "change class", "new object", "at runtime", "run time"]], ["Composition: the subscription has a plan", ["composition", "has a", "has plan"]],
            ["An interface for the plan", ["interface"]], ["A field of that interface type", ["private plan", "private pricingplan", "private subscriptionplan", "private pricing", "plan plan"]], ["A setter to change the plan", ["set", "changeplan"]]],
          "An object can't change its class after it is created. With inheritance, moving from monthly to yearly means creating a new object and copying the data.\n\nUse **composition**: a subscription *has a* plan, and the plan can be replaced.\n\n```\npublic interface Plan {\n  double calculatePrice();\n}\n\npublic class YearlyPlan implements Plan {\n  @Override\n  public double calculatePrice() { return 2400; }\n}\n\npublic class Subscription {\n  private String id;\n  private Plan plan;\n\n  public Subscription(String id, Plan plan) {\n    this.id = id;\n    this.plan = plan;\n  }\n\n  public void setPlan(Plan plan) { this.plan = plan; }\n  public double calculatePrice() { return plan.calculatePrice(); }\n}\n```", n=4),
    ]),
    G("**Problem.** The gym also needs a REST Web API, built with Spring, to manage its subscriptions. The class `SubscriptionRepository` extends `CrudRepository<Subscription, Long>`.", [
        W(6, "1- Design the endpoints to create a subscription, retrieve one by its ID, and delete one. For each one, give the HTTP method, the URI and the status codes for success and failure.", [
            ["Create: POST, 201", ["201"]], ["Retrieve: GET with the ID in the path, 200", ["200"]], ["Delete: DELETE, 204", ["204"]], ["404 when the ID isn't found", ["404"]], ["400 or 401 for a request that is refused", ["400", "401", "403"]], ["URIs with the plural noun", ["subscriptions"]]],
          "- Create: `POST /v1/subscriptions`. Success 201 CREATED, failure 400 BAD REQUEST or 401 UNAUTHORIZED.\n- Retrieve: `GET /v1/subscriptions/{id}`. Success 200 OK, failure 404 NOT FOUND.\n- Delete: `DELETE /v1/subscriptions/{id}`. Success 204 NO CONTENT, failure 404 NOT FOUND.", n=5),
        W(6, "2- State any TWO of the four codes that a client can receive for a GET request on this API, and say what the client should do for each.", [
            ["200: use the data", ["200"]], ["404: the ID is wrong or deleted", ["404"]], ["401: log in or send credentials", ["401"]], ["403: the user has no permission, so repeating it won't help", ["403"]], ["500: the server failed, try later", ["500"]]],
          "Any two of these:\n\n- **200 OK**: the data is in the body, so use it.\n- **404 NOT FOUND**: no such subscription. Check the ID.\n- **401 UNAUTHORIZED**: log in and send the credentials or the token.\n- **403 FORBIDDEN**: the user is known but has no permission. Sending it again won't help.\n- **500 INTERNAL SERVER ERROR**: the server failed. Try again later.", n=2),
        W(6, "3- Explain how the controller gets its `SubscriptionRepository` object, although the code never creates one with `new`.", [
            ["Dependency injection", ["dependency injection", "injects", "injection", "injected"]], ["Inversion of control, done by the Spring container", ["container", "inversion of control", "ioc"]], ["Through the constructor (or @Autowired)", ["constructor", "autowired"]]],
          "Spring creates the repository at start-up and keeps it in its container. The controller asks for one in its constructor, and Spring passes it in. This is **dependency injection**, Spring's way of doing **Inversion of Control**: the framework creates and connects the objects, not our code."),
        W(6, "4- Implement the controller method that deletes a subscription by its ID. Return the right code when it does not exist.", [
            ["@DeleteMapping with the ID", ["deletemapping"]], ["@PathVariable", ["pathvariable"]], ["It checks that the subscription exists", ["existsbyid", "findbyid", "ispresent"]], ["It deletes from the repository", ["deletebyid", "repository delete", "delete subscription"]],
            ["204 after deleting", ["nocontent", "no content"]], ["404 when it isn't there", ["notfound", "not found"]]],
          "```\n@DeleteMapping(\"/v1/subscriptions/{id}\")\npublic ResponseEntity<Void> delete(@PathVariable Long id) {\n  if (!subscriptionRepository.existsById(id)) {\n    return ResponseEntity.notFound().build();\n  }\n  subscriptionRepository.deleteById(id);\n  return ResponseEntity.noContent().build();\n}\n```", n=5),
        W(6, "5- Implement the controller method that returns one page of subscriptions, using the page and size sent by the client.", [
            ["@GetMapping on the collection", ["getmapping"]], ["It receives a Pageable", ["pageable"]], ["findAll with a page request", ["findall"]], ["It passes on the page number and size", ["pagerequest", "getpagenumber", "findall pageable"]], ["200 with the content of the page", ["getcontent", "responseentity ok"]]],
          "```\n@GetMapping(\"/v1/subscriptions\")\npublic ResponseEntity<List<Subscription>> findAll(Pageable pageable) {\n  Page<Subscription> page = subscriptionRepository.findAll(\n      PageRequest.of(pageable.getPageNumber(), pageable.getPageSize()));\n  return ResponseEntity.ok(page.getContent());\n}\n```\n\nThe repository must also extend `PagingAndSortingRepository`. The client calls `/v1/subscriptions?page=0&size=10`.", n=4),
    ]),
]

# ---------------------------------------------------------------- Version C: format of Midterm 261
CAR = """**Scenario.** A company rents vehicles and wants a **Vehicle Rental System**. Every vehicle has a plate number, a model and a price per day.

A **Car** adds a daily insurance fee. A **Truck** adds 2 SAR for every kilometre driven. Each vehicle can also use a price policy: no discount, or a weekend policy that takes 15% off the total. The policy of a vehicle can be replaced at any time."""

C = [
    M(1, "What does the following method need MOST to become readable, without changing what it does?", ["Clear names for its method and values", "Fewer lines, by using nested conditions", "A comment above every line of code", "A loop in place of the conditions"], "Nobody can tell what `f`, `x` or `3.75` mean. `toRiyals(dollars)` with a constant for the rate explains itself.", code='double f(double x) {\n  if (x < 0) return 0;\n  return x * 3.75;\n}'),
    M(1, "You changed two files, but the commit must contain only `Order.java`. Which command comes first?", ["`git add Order.java`", "`git commit Order.java`", "`git push Order.java`", "`git clone Order.java`"], "Only what is in the staging area goes into the commit, so add that one file."),
    M(1, "The rule says: “a discount applies to orders of 100 or more”. The code uses `total > 100`. Which input exposes the bug?", ["100", "99", "101", "0"], "Only at the limit itself do `>` and `>=` give different answers."),
    M(3, "Which of the following methods compiles?", ["`void a() throws IOException { throw new IOException(); }`", "`void b() { throw new IOException(\"The file is missing\"); }`", "`void c() { throw new Exception(\"The file is missing\"); }`", "`void d() { throw IOException; }`"], "A checked exception must be caught or declared. `d` also forgets `new`."),
    M(3, "Which log level fits the message “Payment service started on port 8080”?", ["INFO", "SEVERE", "WARNING", "FINEST"], "It is normal, useful information about the application. Nothing is wrong."),
    T(4, "A subclass can call a private method of its superclass directly.", False, "Private members are only visible inside their own class. Use protected or public if the subclass needs them."),
    T(3, "A method that calls another method declaring `throws IOException` must catch it or declare it too.", True, "IOException is checked, so the compiler insists on one of the two."),
    T(4, "The following code compiles successfully:", True, "An interface can be the type of a variable. The object belongs to a class that implements it.", code='interface Shape { double area(); }\nclass Square implements Shape {\n  public double area() { return 4; }\n}\n// in main:\nShape s = new Square();'),
    T(1, "Two developers who edit the same line of the same file can get a merge conflict in Git.", True, "Git can't choose between two versions of one line, so a person has to decide."),
    T(4, "After a shallow copy, changing an ArrayList inside the clone leaves the original unchanged.", False, "Both objects point to the same list, so the original changes too. A deep copy avoids it."),
    W(2, "1- Correct each of the following lines of code, and explain the mistake in a few words.", [
        ["a. The right side can't be a list of another type", ["list string names new arraylist string", "new arraylist string", "arraylist"]], ["b. A primitive can't be a type argument: Integer", ["integer"]], ["Why: generics are not covariant, or primitives are not objects", ["primitive", "object", "same type", "must match", "wrapper"]]],
      "```\nList<Object> names = new ArrayList<>();   // or List<String> on both sides\nMap<String, Integer> ages = new HashMap<>();\n```\n\na. Both sides must use the same type argument. `ArrayList<String>` isn't a `List<Object>`.\n\nb. A type argument can't be a primitive, so use the wrapper class `Integer`.",
      code='a.  List<Object> names = new ArrayList<String>();\nb.  Map<String, int> ages = new HashMap<>();'),
    W(3, "2- The code below does not compile. Correct it so that the caller of `load` learns about the problem, and say why it failed.", [
        ["Declare it: throws FileNotFoundException", ["throws filenotfoundexception", "throws ioexception"]], ["Why: it is a checked exception", ["checked"]]],
      "```\npublic void load(String path) throws FileNotFoundException {\n  Scanner in = new Scanner(new File(path));\n}\n```\n\n`new Scanner(File)` can throw FileNotFoundException, which is **checked**. It must be caught or declared, and declaring it passes the problem to the caller.",
      code='public void load(String path) {\n  Scanner in = new Scanner(new File(path));\n}'),
    W(4, "3- What is the output of the following code?", [
        ["Vehicle is printed first", ["vehicle car", "vehicle 1 car", "vehicle n car"]], ["Then Car, then Taxi", ["car taxi"]]],
      "```\nVehicle\nCar\nTaxi\n```\n\nEach constructor first calls the constructor of its superclass, so the output goes from the top of the hierarchy down.",
      code='class Vehicle { Vehicle() { System.out.println("Vehicle"); } }\nclass Car extends Vehicle { Car() { System.out.println("Car"); } }\nclass Taxi extends Car { Taxi() { System.out.println("Taxi"); } }\n// in main:\nnew Taxi();'),
    G(CAR, [
        W(4, "a. Design the classes needed. Use an abstract class for the vehicles, and an interface with composition for the price policies. The method `rentalPrice` receives the number of days and applies the policy.", [
            ["abstract class Vehicle", ["abstract class vehicle"]], ["Private shared fields", ["private"]], ["Car and Truck extend Vehicle", ["extends vehicle"]], ["super(...) in their constructors", ["super"]], ["An interface for the policy", ["interface"]],
            ["Two classes implement it", ["implements"]], ["The weekend policy takes 15% off", ["0 85", "0 15", "15 100", "85 100"]], ["A setter to replace the policy", ["setpolicy", "setpricepolicy", "set"]]],
          "```\npublic interface PricePolicy {\n  double apply(double amount);\n}\npublic class NoDiscount implements PricePolicy {\n  public double apply(double amount) { return amount; }\n}\npublic class WeekendPolicy implements PricePolicy {\n  public double apply(double amount) { return amount * 0.85; }\n}\n\npublic abstract class Vehicle {\n  private String plate;\n  private String model;\n  private double pricePerDay;\n  private PricePolicy policy;\n\n  public Vehicle(String plate, String model, double pricePerDay, PricePolicy policy) {\n    this.plate = plate;\n    this.model = model;\n    this.pricePerDay = pricePerDay;\n    this.policy = policy;\n  }\n\n  public double getPricePerDay() { return pricePerDay; }\n  public void setPolicy(PricePolicy policy) { this.policy = policy; }\n\n  protected abstract double basePrice(int days);\n  public double rentalPrice(int days) { return policy.apply(basePrice(days)); }\n}\n\npublic class Car extends Vehicle {\n  private double insurancePerDay;\n\n  public Car(String plate, String model, double pricePerDay, PricePolicy policy, double insurancePerDay) {\n    super(plate, model, pricePerDay, policy);\n    this.insurancePerDay = insurancePerDay;\n  }\n\n  @Override\n  protected double basePrice(int days) { return days * (getPricePerDay() + insurancePerDay); }\n}\n\npublic class Truck extends Vehicle {\n  private double kilometres;\n\n  public Truck(String plate, String model, double pricePerDay, PricePolicy policy, double kilometres) {\n    super(plate, model, pricePerDay, policy);\n    this.kilometres = kilometres;\n  }\n\n  @Override\n  protected double basePrice(int days) { return days * getPricePerDay() + 2 * kilometres; }\n}\n```", n=7),
        W(3, "b. Create a custom checked exception `InvalidVehicleException`, thrown when the plate number is null or empty or the price per day is not positive. Show the check in the constructor, and a client that catches the exception and logs it.", [
            ["It extends Exception, so it is checked", ["extends exception"]], ["It passes the message to super", ["super message", "super"]], ["The constructor declares it", ["throws invalidvehicleexception"]], ["It checks the values and throws", ["throw new invalidvehicleexception"]],
            ["The client uses try and catch", ["catch invalidvehicleexception", "catch"]], ["The client logs it", ["logger", "log "]]],
          "```\npublic class InvalidVehicleException extends Exception {\n  public InvalidVehicleException(String message) { super(message); }\n}\n\n// in the constructor of Vehicle, which now declares: throws InvalidVehicleException\nif (plate == null || plate.isEmpty())\n  throw new InvalidVehicleException(\"The plate number is missing\");\nif (pricePerDay <= 0)\n  throw new InvalidVehicleException(\"The price per day must be more than 0\");\n\n// the client\ntry {\n  Vehicle v = new Car(\"\", \"Sedan\", 120, new NoDiscount(), 20);\n} catch (InvalidVehicleException e) {\n  logger.log(Level.WARNING, \"Vehicle refused\", e);\n}\n```\n\nThe constructors of Car and Truck must declare the exception too.", n=5),
        W(2, "c. Using generics, write a method `countCheaper(vehicles, days, limit)` that accepts a list of any kind of vehicle and returns how many cost less than the limit for that number of days.", [
            ["It accepts any kind of vehicle", ["extends vehicle"]], ["It takes a List", ["list"]], ["It goes through the list", ["for ", "stream", "foreach"]], ["It compares the rental price with the limit", ["rentalprice"]], ["It returns the count", ["return"]]],
          "```\npublic static <T extends Vehicle> int countCheaper(List<T> vehicles, int days, double limit) {\n  int count = 0;\n  for (T v : vehicles) {\n    if (v.rentalPrice(days) < limit) count++;\n  }\n  return count;\n}\n```\n\n`List<Vehicle>` would refuse a `List<Car>`. `List<? extends Vehicle>` works as well as the bounded T."),
    ]),
]

# ---------------------------------------------------------------- Version D: format of Midterm 251
STREAM = """**Case Study: Course Library.** A training company offers learning items. Every item has a code (String), a title (String), a price (double) and a list of `Review` objects. A Review has a comment and a rating that can be changed.

There are two kinds of items. A **VideoCourse** has a number of minutes. A **LiveWorkshop** has a city and a number of seats. Some items, but not all, can be downloaded, and those must offer a method `download()`."""

D = [
    M(1, "Which activity belongs to software construction?", ["Unit testing", "Requirements analysis", "Project budgeting", "User acceptance sign-off"], "Construction covers detailed design, coding, unit testing, integration and debugging."),
    M(1, "What does `git pull` do?", ["Brings and merges remote changes", "Sends local commits to the remote", "Saves staged files in a new commit", "Shows which files have changed"], "`pull` is fetch and merge in one step. `push` goes the other way."),
    M(1, "Which method name follows Java conventions best?", ["`calculateTotalPrice()`", "`CalculateTotalPrice()`", "`totalpricecalc()`", "`calculate_total_price()`"], "Methods are verbs in camelCase, starting with a small letter."),
    M(2, "Which lambda fits an interface with the single method `int apply(int a, int b)`?", ["`(a, b) -> a * b`", "`a, b -> a * b`", "`(a, b) -> { a * b; }`", "`(a) -> a * 2`"], "Two parameters need brackets. With braces you would also need `return`."),
    M(2, "What is the main benefit of declaring a `List<String>` and not a raw `List`?", ["Wrong types are refused when compiling", "The list can then store any kind of object", "The list becomes faster to read", "The list can no longer be changed"], "The compiler refuses `add(5)`. With a raw list you find out at run time, with a ClassCastException."),
    M(3, "Which block should close a file, whether or not reading it failed?", ["`finally`", "`catch`", "`try`", "`throws`"], "Finally runs in both cases. The end of the try is skipped when an exception is thrown."),
    M(3, "What should you extend to create an exception that callers are forced to handle?", ["Exception", "RuntimeException", "Error", "IllegalArgumentException"], "Subclasses of Exception outside RuntimeException are checked."),
    M(4, "A `Bird` can fly and a `Drone` can fly, but they share no data. How should “can fly” be modelled?", ["With an interface `Flyable`", "With a superclass `FlyingThing`", "With a copy of `fly()` in each", "With a static method `fly()`"], "It is an ability, not a family. Unrelated classes can implement the same interface."),
    M(4, "What does `super.describe();` do inside an overriding method?", ["Runs the superclass version", "Runs the same method again", "Creates a superclass object", "Calls the superclass constructor"], "It reuses the inherited work, and the subclass can then add to it."),
    M(4, "Which change keeps an immutable class with a `Date` field safe?", ["Return a copy from the getter", "Make the getter protected", "Add a setter that checks it", "Declare the getter as final"], "Whoever gets the real Date can call `setTime()` on it. A copy protects the object."),
    T(1, "Code is read more often than it is written, so readability saves time.", True, "Every fix and every change starts with reading the code."),
    T(1, "In TDD, the refactoring step adds new behaviour to the program.", False, "Refactoring improves the structure while all the tests stay green."),
    T(2, "A lambda expression can implement an interface that has two abstract methods.", False, "Java couldn't tell which method the lambda is for, so the interface must have exactly one."),
    T(2, "The unbounded wildcard `List<?>` accepts a `List<String>` and a `List<Integer>`.", True, "`?` stands for any type. You can read the elements as Object."),
    T(3, "Catching an exception and leaving the catch block empty is acceptable if the error is rare.", False, "A swallowed exception hides the problem. At least log it."),
    T(3, "NullPointerException is a checked exception.", False, "It is under RuntimeException, so it is unchecked."),
    T(4, "A `protected` field is visible to the subclasses of the class.", True, "Also to the classes of the same package."),
    T(4, "Overriding is resolved at compile time and overloading at run time.", False, "The opposite: the compiler picks the overload, and the real object decides the override."),
    T(4, "Methods of an interface with no body are public and abstract by default.", True, "You can leave both words out. The class that implements them must write `public`."),
    T(4, "A class that implements `Comparable` must define `compareTo`.", True, "The interface has that one method, and sorting uses it to compare two objects."),
    G(STREAM, [
        W(4, "1. Design the classes of the system. Use abstract classes and interfaces where appropriate.", [
            ["An abstract class for the items", ["abstract class"]], ["Private shared fields: code, title, price", ["private string", "private double", "private"]], ["A list of Review objects", ["list review"]], ["VideoCourse and LiveWorkshop extend it", ["extends"]], ["super(...) in their constructors", ["super"]],
            ["An interface for what can be downloaded", ["interface"]], ["A class implements it", ["implements"]]],
          "```\npublic interface Downloadable {\n  void download();\n}\n\npublic abstract class LearningItem {\n  private String code;\n  private String title;\n  private double price;\n  private List<Review> reviews = new ArrayList<>();\n\n  public LearningItem(String code, String title, double price) {\n    this.code = code;\n    this.title = title;\n    this.price = price;\n  }\n\n  public void addReview(Review review) { reviews.add(review); }\n}\n\npublic class VideoCourse extends LearningItem implements Downloadable {\n  private int minutes;\n\n  public VideoCourse(String code, String title, double price, int minutes) {\n    super(code, title, price);\n    this.minutes = minutes;\n  }\n\n  @Override\n  public void download() { System.out.println(\"Downloading the video\"); }\n}\n\npublic class LiveWorkshop extends LearningItem {\n  private String city;\n  private int seats;\n\n  public LiveWorkshop(String code, String title, double price, String city, int seats) {\n    super(code, title, price);\n    this.city = city;\n    this.seats = seats;\n  }\n}\n```", n=6),
        W(4, "2. Why should `download()` be in an interface and not in the superclass?", [
            ["Not every item can be downloaded", ["not all", "not every", "some items", "only some", "workshop"]], ["It is an ability, or unrelated classes can use it too", ["ability", "can do", "capability", "behaviour", "behavior", "other classes", "unrelated"]]],
          "Not every item can be downloaded: a live workshop can't. In the superclass, every item would inherit a method that makes no sense for it. Downloading is an *ability* (can-do), so an interface lets only the right classes promise it."),
        W(4, "3. Items must be sorted by price, from the cheapest. Write what the item class needs so that `Collections.sort(items)` works.", [
            ["Implements Comparable<LearningItem>", ["implements comparable", "comparable"]], ["public int compareTo(LearningItem other)", ["int compareto"]], ["It compares the prices", ["double compare", "price"]]],
          "```\npublic abstract class LearningItem implements Comparable<LearningItem> {\n  // ...\n  @Override\n  public int compareTo(LearningItem other) {\n    return Double.compare(this.price, other.price);\n  }\n}\n```\n\nA negative number means that this item comes first."),
        W(4, "4. A copy of an item must not share its reviews with the original. Write the `clone()` method that does this.", [
            ["It calls super.clone()", ["super clone"]], ["It creates a new list for the copy", ["new arraylist"]], ["It copies every Review too, because reviews can change", ["review clone", "r clone", "new review", "getcomment"]], ["It implements Cloneable, or handles CloneNotSupportedException", ["cloneable", "clonenotsupportedexception"]]],
          "```\n// LearningItem implements Cloneable, and Review has its own public clone()\n@Override\npublic LearningItem clone() throws CloneNotSupportedException {\n  LearningItem copy = (LearningItem) super.clone();\n  copy.reviews = new ArrayList<>();\n  for (Review r : reviews) {\n    copy.reviews.add(r.clone());\n  }\n  return copy;\n}\n```\n\nThis is a **deep copy**. A new list with the same Review objects would not be enough, because a review's rating can change.", n=3),
    ]),
]

VERSIONS = [("A", "final, in the format of Final 262", A), ("B", "final, in the format of Final 251", B),
            ("C", "midterm, in the format of Midterm 261", C), ("D", "midterm, in the format of Midterm 251", D)]
