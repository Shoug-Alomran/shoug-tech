# SE411 | Midterm Exam (251)

Course: SE411  
Source: docs/academics/software-engineering/se411/exams/09-midterm-251/midterm-251.html

## Paper

SE411 · Software Construction · Past paper

### Midterm Exam (251)

 The real SE411 midterm from term 251, with the Product Catalog case study. Use Check answer on any question to see its answer and explanation straight away, or submit at the end for your total.

Date14 October 2025

Time55 minutes

Marks15

CoversChapters 1 to 4

 Written and code answers are checked for the key points the question asks for, and you can mark them yourself after reading the model answer.

### Part 1: Multiple choice
5 marks

Choose the BEST answer for each question.

0.5 mark

1.Which of the following is TRUE about the usage of lambda expressions in place of a given method argument methodA((a) -> b)?

( ) ACan be assigned to an argument of any type

( ) BShould have only the same number of arguments as the method they implement

( ) CThe method argument's type should be an interface with only one abstract method

( ) DThe method argument's type should be a pure function.

0.5 mark

2.HBox layout in JavaFX

( ) Aarranges a series of nodes in a single column

( ) Bplaces elements on top of each other

( ) Carranges a series of nodes in a single row

( ) DNone of the above

0.5 mark

3.Which of the following is NOT an advantage of Generics in Java?

( ) ASame code can be used on different data types

( ) BType casting is not needed

( ) CCan store more than one type of object

( ) DType safety is ensured

0.5 mark

4.Choose the CORRECT and most complete pom.xml file,

( ) A
```
<build>
  <plugins>
    <plugin>
      <groupId>org.codehaus.mojo</groupId>
      <version>3.5.0</version>
    </plugin>
  </plugins>
</build>
```

( ) B
```
<build>
  <plugins>
    <plugin>
      <groupId>org.codehaus.mojo</groupId>
      <artefactId>exec-maven-plugin</artifactId>
      <version>3.5.0</version>
  </plugins>
</build>
```

( ) C
```
<build>
  <plugins>
    <plugin>
      <groupId>org.codehaus.mojo</groupId>
      <artifactId>exec-maven-plugin</artifactId>
      <version>3.5.0</version>
    </plugin>
  </plugins>
</build>
```

( ) D
```
<plugins>
  <plugin>
    <groupId>org.codehaus.mojo</groupId>
    <artefactId>exec-maven-plugin</artifactId>
    <version>3.5.0</version>
  </plugin>
</plugins>
```

0.5 mark

5.__________ is used for throwing an exception and __________ is used for declaring an exception

( ) Athrows/throw

( ) Bthrow/throws

( ) Ctry/catch

( ) Dthrow/catch

0.5 mark

6.Structured logs are used for

( ) Alogging sensitive data

( ) Basynchronous logging

( ) Ceasy parsing and analysis

( ) Davoiding performance overheads

0.5 mark

7.Generics in Java can be tricky. Choose the INCORRECT statement.

( ) ASet<double> can contain only non-duplicate double values

( ) BList<? extends Person> can contain any Person, Employee or Client if Employee and Client are subclasses of Person

( ) CList<?> can contain objects of any type

( ) DArrayList<String> is a subclass of List<Object>

0.5 mark

8.Which of the following features is exclusive to interfaces and not available in abstract classes?

( ) AAbstract methods

( ) BConcrete methods

( ) CDefault methods

( ) DPrivate methods

0.5 mark

9.In method overloading, what must be different between the overloaded methods in the same class?

( ) AThe method name

( ) BThe return type

( ) CThe access modifier

( ) DThe number or type of parameters

0.5 mark

10.Assuming negative deposits are invalid, what exception is typically thrown when executing the statement account.deposit(-100);

( ) ANullPointerException

( ) BClassNotFoundException

( ) CIllegalArgumentException

( ) DNoSuchElementException

### Part 2: True or false
5 marks

Indicate whether the following statements are TRUE or FALSE.

0.5 mark

11.As a result of abstraction in object-oriented programming, the user of a class does not need to know how the class is implemented in order to use it.

( ) ATrue

( ) BFalse

0.5 mark

12.Aggregation relationship between classes is also known as the has-a relationship.

( ) ATrue

( ) BFalse

0.5 mark

13.A subclass can inherit the properties, methods as well as the constructor of its superclass.

( ) ATrue

( ) BFalse

0.5 mark

14.When a class realizes an interface class, it uses the extends keyword in its class declaration.

( ) ATrue

( ) BFalse

0.5 mark

15.Consider the following class. If you want to instantiate an object from this class, this instantiation is possible: Mapping<String, String> m1 = new Mapping<String, String>();

```
public class Mapping<S, T> {
  public Mapping() {}
}
```

( ) ATrue

( ) BFalse

0.5 mark

16.When a method is declared final in a superclass, all of its subclasses will use the same implementation of the method.

( ) ATrue

( ) BFalse

0.5 mark

17.Method overriding is a form of polymorphism that allows the creation of multiple methods that have the same name but with different number and/or type of parameters.

( ) ATrue

( ) BFalse

0.5 mark

18.An abstract class in Java is a class that cannot be instantiated on its own i.e. it must have subclass(es).

( ) ATrue

( ) BFalse

0.5 mark

19.Generics can work with both primitive and reference data types.

( ) ATrue

( ) BFalse

0.5 mark

20.Given the following definition of a method that adds two numbers, the test method below is correct to test the add method where calculator is an instance of the Calc class.

```
public class Calc {
  public int add(int a, int b){
    return a + b;
  }
}

@Test
void testAdd(){
  assertEquals(8, calculator.add(3,5));
}
```

( ) ATrue

( ) BFalse

### Part 3: Product Catalog System
5 marks

Case Study: E-commerce Product Catalog System. An e-commerce company is developing a new Product Catalog System (PCS) to manage its diverse inventory. The system must effectively model different types of products and their associated features.

The core system must accommodate various product classifications:

• PhysicalProduct: Requires tracking of weight and inventory (no. of available units).

• DigitalProduct: Requires a downloadURL.

• ServiceProduct: Requires a durationInHours and a description.

Core Product Data: Every product must have a unique ID (String), a Name (String), a Price (double), and a collection of product features.

The product features contain a list of individual KeySpecification items that describe the product. A KeySpecification represents critical technical data (e.g., “RAM: 16GB”, “Screen Size: 6.7 inches”) and requires a specName and a specValue.

2.5 marks

21.1. Abstraction and Hierarchy Design

a- Design the Object-Oriented design of the system. Use abstract classes and/or interfaces where appropriate.

____

0.5 mark

22.1b- Justify your choice between using an interface versus an abstract class for the top-level Product entity, considering the core data fields they must share (ID, Name, et cetera).

____

0 words

1 mark

23.2. Modeling Relationships and Cloning. A critical function of the PCS is to clone an existing product (e.g., a Laptop V1 product) to create a new product version (e.g., Laptop V2), which starts with identical features but must be editable independently.

a- Implement the java.lang.Cloneable interface for the Product class.

____

1 mark

24.2b- Ensure a deep Copy of the product is created when cloning.

____

0 of 24 answered. Answers are saved in this browser.

SE411 · Midterm Exam (251) · 15 marks

## Questions with answers (3)

Answer numbers count from 0, matching the numbered options.

### 1

- title: Part 1: Multiple choice
- intro: Choose the BEST answer for each question.
- items: 
  0. - type: mcq
     - q: Which of the following is TRUE about the usage of lambda expressions in place of a given method argument methodA((a) -> b) ?
     - pts: 0.5
     - c: Lambda expressions
     - ch: Ch 2
     - opts: 
       0. Can be assigned to an argument of any type
       1. Should have only the same number of arguments as the method they implement
       2. The method argument's type should be an interface with only one abstract method
       3. The method argument's type should be a pure function.
     - a: 2
     - why: A lambda needs a functional interface as its target type: one abstract method, so Java knows which method the lambda implements. B is only part of the story: the parameter types and the return type must match too.
     - CORRECT ANSWER: The method argument's type should be an interface with only one abstract method
  1. - type: mcq
     - q: HBox layout in JavaFX
     - pts: 0.5
     - c: JavaFX
     - ch: Ch 3
     - opts: 
       0. arranges a series of nodes in a single column
       1. places elements on top of each other
       2. arranges a series of nodes in a single row
       3. None of the above
     - a: 2
     - why: H is for horizontal: HBox puts nodes side by side in one row. VBox makes one column, and StackPane stacks nodes on top of each other. (JavaFX layouts were in an older version of the course; the current slides only add JavaFX as a Maven dependency.)
     - CORRECT ANSWER: arranges a series of nodes in a single row
  2. - type: mcq
     - q: Which of the following is NOT an advantage of Generics in Java?
     - pts: 0.5
     - c: Generics
     - ch: Ch 2
     - opts: 
       0. Same code can be used on different data types
       1. Type casting is not needed
       2. Can store more than one type of object
       3. Type safety is ensured
     - a: 2
     - why: Mixing types in one collection is what raw, pre-generics lists did, and it's the problem generics solve. List<String> holds Strings only, so no cast is needed and wrong types fail at compile time.
     - CORRECT ANSWER: Can store more than one type of object
  3. - type: mcq
     - q: Choose the CORRECT and most complete pom.xml file,
     - pts: 0.5
     - c: Maven
     - ch: Ch 3
     - opts: 
       0. <pre><code>&lt;build&gt;
                &lt;plugins&gt;
                  &lt;plugin&gt;
                    &lt;groupId&gt;org.codehaus.mojo&lt;/groupId&gt;
                    &lt;version&gt;3.5.0&lt;/version&gt;
                  &lt;/plugin&gt;
                &lt;/plugins&gt;
              &lt;/build&gt;</code></pre>
       1. <pre><code>&lt;build&gt;
                &lt;plugins&gt;
                  &lt;plugin&gt;
                    &lt;groupId&gt;org.codehaus.mojo&lt;/groupId&gt;
                    &lt;artefactId&gt;exec-maven-plugin&lt;/artifactId&gt;
                    &lt;version&gt;3.5.0&lt;/version&gt;
                &lt;/plugins&gt;
              &lt;/build&gt;</code></pre>
       2. <pre><code>&lt;build&gt;
                &lt;plugins&gt;
                  &lt;plugin&gt;
                    &lt;groupId&gt;org.codehaus.mojo&lt;/groupId&gt;
                    &lt;artifactId&gt;exec-maven-plugin&lt;/artifactId&gt;
                    &lt;version&gt;3.5.0&lt;/version&gt;
                  &lt;/plugin&gt;
                &lt;/plugins&gt;
              &lt;/build&gt;</code></pre>
       3. <pre><code>&lt;plugins&gt;
                &lt;plugin&gt;
                  &lt;groupId&gt;org.codehaus.mojo&lt;/groupId&gt;
                  &lt;artefactId&gt;exec-maven-plugin&lt;/artifactId&gt;
                  &lt;version&gt;3.5.0&lt;/version&gt;
                &lt;/plugin&gt;
              &lt;/plugins&gt;</code></pre>
     - a: 2
     - why: A plugin needs groupId, artifactId and version, inside <build><plugins> . A has no artifactId. B misspells the opening tag ( artefactId ) and never closes </plugin> . D has the same misspelling and no <build> .
     - CORRECT ANSWER: 
           <pre><code>&lt;build&gt;
             &lt;plugins&gt;
               &lt;plugin&gt;
                 &lt;groupId&gt;org.codehaus.mojo&lt;/groupId&gt;
                 &lt;artifactId&gt;exec-maven-plugin&lt;/artifactId&gt;
                 &lt;version&gt;3.5.0&lt;/version&gt;
               &lt;/plugin&gt;
             &lt;/plugins&gt;
           &lt;/build&gt;</code></pre>
  4. - type: mcq
     - q: __________ is used for throwing an exception and __________ is used for declaring an exception
     - pts: 0.5
     - c: throw and throws
     - ch: Ch 3
     - opts: throws/throw | throw/throws | try/catch | throw/catch
     - a: 1
     - why: throw new X() inside the method body throws one exception. throws X in the method header warns callers that it may happen.
     - CORRECT ANSWER: throw/throws
  5. - type: mcq
     - q: Structured logs are used for
     - pts: 0.5
     - c: Logging
     - ch: Ch 3
     - opts: 
       0. logging sensitive data
       1. asynchronous logging
       2. easy parsing and analysis
       3. avoiding performance overheads
     - a: 2
     - why: A structured log (JSON, for example) has named fields, so a tool can search and filter it. Asynchronous logging is what helps performance, and sensitive data should never be logged.
     - CORRECT ANSWER: easy parsing and analysis
  6. - type: mcq
     - q: Generics in Java can be tricky. Choose the INCORRECT statement.
     - pts: 0.5
     - c: Generic subclassing
     - ch: Ch 2
     - opts: 
       0. Set<double> can contain only non-duplicate double values
       1. List<? extends Person> can contain any Person, Employee or Client if Employee and Client are subclasses of Person
       2. List<?> can contain objects of any type
       3. ArrayList<String> is a subclass of List<Object>
     - a: 3
     - why: Generics are invariant: String is a subclass of Object, but ArrayList<String> is not a subclass of List<Object> . (A is worded loosely too: Java needs Set<Double> , because generics don't take primitives. D is the statement the slides call wrong.)
     - CORRECT ANSWER: ArrayList<String> is a subclass of List<Object>
  7. - type: mcq
     - q: Which of the following features is exclusive to interfaces and not available in abstract classes?
     - pts: 0.5
     - c: Interfaces
     - ch: Ch 4
     - opts: Abstract methods | Concrete methods | Default methods | Private methods
     - a: 2
     - why: default methods exist only in interfaces: a body that every implementing class gets for free. Abstract classes can have abstract, concrete and private methods.
     - CORRECT ANSWER: Default methods
  8. - type: mcq
     - q: In method overloading, what must be different between the overloaded methods in the same class?
     - pts: 0.5
     - c: Overloading
     - ch: Ch 4
     - opts: The method name | The return type | The access modifier | The number or type of parameters
     - a: 3
     - why: Overloading keeps the name and changes the parameter list. A different return type or access modifier alone doesn't compile as an overload.
     - CORRECT ANSWER: The number or type of parameters
  9. - type: mcq
     - q: Assuming negative deposits are invalid, what exception is typically thrown when executing the statement account.deposit(-100);
     - pts: 0.5
     - c: Throwing exceptions
     - ch: Ch 3
     - opts: NullPointerException | ClassNotFoundException | IllegalArgumentException | NoSuchElementException
     - a: 2
     - why: The argument has the right type but a value the method can't accept, which is exactly what IllegalArgumentException says.
     - CORRECT ANSWER: IllegalArgumentException

### 2

- title: Part 2: True or false
- intro: Indicate whether the following statements are TRUE or FALSE.
- items: 
  0. - type: mcq
     - q: As a result of abstraction in object-oriented programming, the user of a class does not need to know how the class is implemented in order to use it.
     - pts: 0.5
     - c: Abstraction
     - ch: Ch 4
     - opts: True | False
     - a: 0
     - why: Abstraction separates using a class from how it's built. You call list.add(x) without knowing how the array grows inside.
     - CORRECT ANSWER: True
  1. - type: mcq
     - q: Aggregation relationship between classes is also known as the has-a relationship.
     - pts: 0.5
     - c: Class relationships
     - ch: Ch 4
     - opts: True | False
     - a: 0
     - why: A Student has an Address: one object owns or uses another. Is-a is inheritance.
     - CORRECT ANSWER: True
  2. - type: mcq
     - q: A subclass can inherit the properties, methods as well as the constructor of its superclass.
     - pts: 0.5
     - c: Constructors
     - ch: Ch 4
     - opts: True | False
     - a: 1
     - why: Constructors aren't inherited. The subclass calls one with super(...) , or Java inserts super() for it.
     - CORRECT ANSWER: False
  3. - type: mcq
     - q: When a class realizes an interface class, it uses the extends keyword in its class declaration.
     - pts: 0.5
     - c: Interfaces
     - ch: Ch 4
     - opts: True | False
     - a: 1
     - why: A class implements an interface. extends is for a class extending a class, or an interface extending an interface.
     - CORRECT ANSWER: False
  4. - type: mcq
     - q: Consider the following class. If you want to instantiate an object from this class, this instantiation is possible: Mapping<String, String> m1 = new Mapping<String, String>();
     - pts: 0.5
     - c: Generic classes
     - ch: Ch 2
     - code: 
           public class Mapping<S, T> {
             public Mapping() {}
           }
     - opts: True | False
     - a: 0
     - why: S and T are independent placeholders, so nothing stops you from giving both the same type.
     - CORRECT ANSWER: True
  5. - type: mcq
     - q: When a method is declared final in a superclass, all of its subclasses will use the same implementation of the method.
     - pts: 0.5
     - c: final
     - ch: Ch 4
     - opts: True | False
     - a: 0
     - why: Nobody can override it, so the superclass's version is the only one.
     - CORRECT ANSWER: True
  6. - type: mcq
     - q: Method overriding is a form of polymorphism that allows the creation of multiple methods that have the same name but with different number and/or type of parameters.
     - pts: 0.5
     - c: Overriding and overloading
     - ch: Ch 4
     - opts: True | False
     - a: 1
     - why: That describes overloading. Overriding keeps the same signature and gives it a new body in the subclass.
     - CORRECT ANSWER: False
  7. - type: mcq
     - q: An abstract class in Java is a class that cannot be instantiated on its own i.e. it must have subclass(es).
     - pts: 0.5
     - c: Abstract classes
     - ch: Ch 4
     - opts: True | False
     - a: 0
     - why: new Shape() on an abstract class doesn't compile. You create objects of its concrete subclasses.
     - CORRECT ANSWER: True
  8. - type: mcq
     - q: Generics can work with both primitive and reference data types.
     - pts: 0.5
     - c: Generics and primitives
     - ch: Ch 2
     - opts: True | False
     - a: 1
     - why: Type arguments must be reference types: write List<Integer> , not List<int> . Autoboxing converts for you.
     - CORRECT ANSWER: False
  9. - type: mcq
     - q: Given the following definition of a method that adds two numbers, the test method below is correct to test the add method where calculator is an instance of the Calc class.
     - pts: 0.5
     - c: JUnit
     - ch: Ch 1
     - code: 
           public class Calc {
             public int add(int a, int b){
               return a + b;
             }
           }
           
           @Test
           void testAdd(){
             assertEquals(8, calculator.add(3,5));
           }
     - opts: True | False
     - a: 0
     - why: assertEquals(expected, actual) : 8 is expected, and add(3,5) returns 8. The method has @Test , so JUnit runs it.
     - CORRECT ANSWER: True

### 3

- title: Part 3: Product Catalog System
- intro: Case Study: E-commerce Product Catalog System. An e-commerce company is developing a new Product Catalog System (PCS) to manage its diverse inventory. The system must effectively model different types of products and their associated features. The core system must accommodate various product classifications: • PhysicalProduct: Requires tracking of weight and inventory (no. of available units). • DigitalProduct: Requires a downloadURL. • ServiceProduct: Requires a durationInHours and a description. Core Product Data: Every product must have a unique ID (String), a Name (String), a Price (double), and a collection of product features. The product features contain a list of individual KeySpecification items that describe the product. A KeySpecification represents critical technical data (e.g., “RAM: 16GB”, “Screen Size: 6.7 inches”) and requires a specName and a specValue.
- items: 
  0. - type: code
     - q: 1. Abstraction and Hierarchy Design a- Design the Object-Oriented design of the system. Use abstract classes and/or interfaces where appropriate.
     - pts: 2.5
     - c: Class design
     - ch: Ch 4
     - groups: 
       0. 0. An abstract Product class
          1. abstract class product
       1. 0. ID, name and price in Product
          1. price
       2. 0. Product holds a list of KeySpecification
          1. list keyspec | list keyspecification | arraylist keyspecification | arraylist keyspec
       3. 0. KeySpecification class with a name and a value
          1. class keyspec | class keyspecification
       4. 0. The three products extend Product
          1. extends product
       5. 0. PhysicalProduct: weight and inventory
          1. weight
       6. 0. DigitalProduct: downloadURL
          1. downloadurl | url
       7. 0. ServiceProduct: durationInHours and description
          1. durationinhours | duration
       8. 0. The subclass constructors reuse Product's with super
          1. super
     - model: 
           <pre><code>public abstract class Product {
             private String id;
             private String name;
             private double price;
             private List&lt;KeySpecification&gt; features;
           
             public Product(String id, String name, double price, List&lt;KeySpecification&gt; features) {
               this.id = id;
               this.name = name;
               this.price = price;
               this.features = features;
             }
           
             public String getId() { return id; }
             public String getName() { return name; }
             public double getPrice() { return price; }
             public List&lt;KeySpecification&gt; getFeatures() { return features; }
           }
           
           public class PhysicalProduct extends Product {
             private double weight;
             private int inventory;      // number of available units
           
             public PhysicalProduct(String id, String name, double price,
                 List&lt;KeySpecification&gt; features, double weight, int inventory) {
               super(id, name, price, features);
               this.weight = weight;
               this.inventory = inventory;
             }
           }
           
           public class DigitalProduct extends Product {
             private String downloadURL;
           
             public DigitalProduct(String id, String name, double price,
                 List&lt;KeySpecification&gt; features, String downloadURL) {
               super(id, name, price, features);
               this.downloadURL = downloadURL;
             }
           }
           
           public class ServiceProduct extends Product {
             private int durationInHours;
             private String description;
           
             public ServiceProduct(String id, String name, double price,
                 List&lt;KeySpecification&gt; features, int durationInHours, String description) {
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
           }</code></pre><p>A Product <strong>has</strong> KeySpecifications (composition), and a PhysicalProduct <strong>is a</strong> Product (inheritance).</p>
  1. - type: short
     - q: 1b- Justify your choice between using an interface versus an abstract class for the top-level Product entity, considering the core data fields they must share (ID, Name, et cetera).
     - pts: 0.5
     - c: Interface or abstract class
     - ch: Ch 4
     - groups: 
       0. 0. An abstract class
          1. abstract
       1. 0. It can hold the shared instance fields (and constructor); an interface can't
          1. field | attribute | data | state | constructor | variable
     - model: An abstract class. Every product shares real data (ID, name, price, features), and an abstract class can hold those instance fields once, with a constructor and getters that all three subclasses reuse. An interface can only declare constants and methods, so each class would have to repeat the fields. The relationship is also a strong is-a: a physical product is a product.
  2. - type: code
     - q: 2. Modeling Relationships and Cloning. A critical function of the PCS is to clone an existing product (e.g., a Laptop V1 product) to create a new product version (e.g., Laptop V2), which starts with identical features but must be editable independently. a- Implement the java.lang.Cloneable interface for the Product class.
     - pts: 1
     - c: Cloneable
     - ch: Ch 4
     - groups: 
       0. 0. Product implements Cloneable
          1. implements cloneable
       1. 0. It overrides clone()
          1. clone
       2. 0. It calls super.clone()
          1. super clone
       3. 0. It deals with CloneNotSupportedException
          1. clonenotsupportedexception
     - model: 
           <pre><code>public abstract class Product implements Cloneable {
             // fields, constructor and getters as before
           
             @Override
             public Product clone() {
               try {
                 return (Product) super.clone();   // copies every field, including the subclass's
               } catch (CloneNotSupportedException ex) {
                 throw new AssertionError(ex);     // can't happen: Product is Cloneable
               }
             }
           }</code></pre><p><code>Cloneable</code> has no methods: it's a marker that allows <code>Object.clone()</code> to work. Without it, <code>super.clone()</code> throws CloneNotSupportedException.</p>
  3. - type: code
     - q: 2b- Ensure a deep Copy of the product is created when cloning.
     - pts: 1
     - c: Deep copy
     - ch: Ch 4
     - groups: 
       0. 0. The clone gets its own new list
          1. new arraylist
       1. 0. Each KeySpecification is copied too
          1. new keyspec | new keyspecification
       2. 0. The new list is stored in the clone
          1. copy features | clone features | features copy | prodspecs | features
     - model: 
           <pre><code>@Override
           public Product clone() {
             try {
               Product copy = (Product) super.clone();        // shallow: both share one list
               copy.features = new ArrayList&lt;&gt;();             // give the copy its own list...
               for (KeySpecification s : this.features) {     // ...and its own items
                 copy.features.add(new KeySpecification(s.getSpecName(), s.getSpecValue()));
               }
               return copy;
             } catch (CloneNotSupportedException ex) {
               throw new AssertionError(ex);
             }
           }</code></pre><p><code>super.clone()</code> alone is shallow: V1 and V2 would share one feature list, so editing V2 would change V1. The String and double fields need nothing extra.</p><p>The instructor's sample stops at <code>new ArrayList&lt;KeySpec&gt;(prodSpecs)</code>. That gives V2 its own list, but both lists still hold the same KeySpec objects, so changing one spec's value would show in both. Copying each item makes the copy fully deep.</p>
