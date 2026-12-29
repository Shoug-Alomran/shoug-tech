# SE411 Chapter 6 Quiz: REST APIs and Spring Boot | Shoug's Digital Garden

Course: SE411  
Source: docs/academics/software-engineering/se411/exams/06-rest-apis-and-spring-boot-quiz/rest-apis-and-spring-boot-quiz.html

## Paper

SELF-GRADED · COMPREHENSIVE PRACTICE

### REST APIs and Spring Boot

 Apply the chapter’s definitions, distinctions, techniques, and quality implications. Submit for instant grading; every item includes an explanation or model answer.

 17 questions14 MCQ + 3 short answer20 points35 minutes

### Multiple Choice — Concept Application

Q1
Inversion of Control means:

( )  A. Objects create all their dependencies with new

( )  B. The framework calls your code instead of your code calling the library

( )  C. The client controls the server

( )  D. Your code calls every library routine directly

Q2
With dependency injection, an object:

( )  A. Receives its dependencies from an external container

( )  B. Has no dependencies

( )  C. Creates its dependencies itself

( )  D. Must extend Thread

Q3
The correct endpoint and method to create a product is:

( )  A. POST /v1/products/52

( )  B. GET /v1/products/create

( )  C. PUT /v1/products

( )  D. POST /v1/products

Q4
A successful PUT update should return:

( )  A. 201 CREATED

( )  B. 200 with the full list

( )  C. 204 NO CONTENT

( )  D. 404 NOT FOUND

Q5
A successful POST that creates a resource should return:

( )  A. 204 NO CONTENT

( )  B. 200 OK with no body

( )  C. 201 CREATED with a Location header

( )  D. 302 FOUND

Q6
"Each request must include all the information needed to process it" describes:

( )  A. Code on demand

( )  B. Layered system

( )  C. Statelessness

( )  D. Cacheability

Q7
Which endpoint follows REST best practice?

( )  A. POST /createArticle

( )  B. GET /articles/delete/5

( )  C. GET /getArticles

( )  D. GET /articles

Q8
A logged-in user tries to open an admin-only resource. The correct code is:

( )  A. 404 Not Found

( )  B. 401 Unauthorized

( )  C. 400 Bad Request

( )  D. 403 Forbidden

Q9
Which HTTP method is NOT idempotent?

( )  A. POST

( )  B. DELETE

( )  C. GET

( )  D. PUT

Q10
In `findById(@PathVariable Integer requestedId)` mapped to "/{requestedId}", the annotation:

( )  A. Reads the JSON body

( )  B. Sets the status code

( )  C. Reads a query parameter

( )  D. Takes the value from the URI path

Q11
`interface ProductRepository extends CrudRepository<Product, Integer> {}`. Where is findById implemented?

( )  A. You must write it in the interface

( )  B. Spring Data generates the implementation at startup

( )  C. In the Product record

( )  D. It isn't available

Q12
A Java record automatically provides:

( )  A. A constructor, accessors, equals, hashCode and toString

( )  B. A database table

( )  C. A REST controller

( )  D. Setters for every field

Q13
`/v1/products?page=1&size=10` returns:

( )  A. Product number 1

( )  B. The second page of 10 products

( )  C. 10 pages

( )  D. The first page of 10 products

Q14
Marking a record with an IS_DELETED flag instead of removing it is:

( )  A. Soft delete

( )  B. Pagination

( )  C. Hard delete

( )  D. An audit field

### Short Answer — Explain and Connect

Q15
Give the HTTP method, endpoint and success status code for each CRUD operation on products.

____

Q16
Define idempotency and explain why it matters for REST APIs.

____

Q17
Write a GET handler that returns a product by ID, or 404 if it doesn't exist.

____

## Questions with answers (17)

Answer numbers count from 0, matching the numbered options.

### 1

- q: Inversion of Control means:
- options: 
  0. Objects create all their dependencies with new
  1. The framework calls your code instead of your code calling the library
  2. The client controls the server
  3. Your code calls every library routine directly
- correct: 1
- why: Slide 6.
- CORRECT ANSWER: The framework calls your code instead of your code calling the library

### 2

- q: With dependency injection, an object:
- options: 
  0. Receives its dependencies from an external container
  1. Has no dependencies
  2. Creates its dependencies itself
  3. Must extend Thread
- correct: 0
- why: Slide 6.
- CORRECT ANSWER: Receives its dependencies from an external container

### 3

- q: The correct endpoint and method to create a product is:
- options: POST /v1/products/52 | GET /v1/products/create | PUT /v1/products | POST /v1/products
- correct: 3
- why: No ID: the server assigns it.
- CORRECT ANSWER: POST /v1/products

### 4

- q: A successful PUT update should return:
- options: 201 CREATED | 200 with the full list | 204 NO CONTENT | 404 NOT FOUND
- correct: 2
- why: Slide 78.
- CORRECT ANSWER: 204 NO CONTENT

### 5

- q: A successful POST that creates a resource should return:
- options: 204 NO CONTENT | 200 OK with no body | 201 CREATED with a Location header | 302 FOUND
- correct: 2
- why: Slides 63-66.
- CORRECT ANSWER: 201 CREATED with a Location header

### 6

- q: "Each request must include all the information needed to process it" describes:
- options: Code on demand | Layered system | Statelessness | Cacheability
- correct: 2
- why: Slide 24.
- CORRECT ANSWER: Statelessness

### 7

- q: Which endpoint follows REST best practice?
- options: POST /createArticle | GET /articles/delete/5 | GET /getArticles | GET /articles
- correct: 3
- why: Use nouns; the method is the verb.
- CORRECT ANSWER: GET /articles

### 8

- q: A logged-in user tries to open an admin-only resource. The correct code is:
- options: 404 Not Found | 401 Unauthorized | 400 Bad Request | 403 Forbidden
- correct: 3
- why: Authenticated but not allowed.
- CORRECT ANSWER: 403 Forbidden

### 9

- q: Which HTTP method is NOT idempotent?
- options: POST | DELETE | GET | PUT
- correct: 0
- why: Each POST creates a new resource.
- CORRECT ANSWER: POST

### 10

- q: In `findById(@PathVariable Integer requestedId)` mapped to "/{requestedId}", the annotation:
- options: 
  0. Reads the JSON body
  1. Sets the status code
  2. Reads a query parameter
  3. Takes the value from the URI path
- correct: 3
- why: Slide 47.
- CORRECT ANSWER: Takes the value from the URI path

### 11

- q: `interface ProductRepository extends CrudRepository<Product, Integer> {}`. Where is findById implemented?
- options: 
  0. You must write it in the interface
  1. Spring Data generates the implementation at startup
  2. In the Product record
  3. It isn't available
- correct: 1
- why: Slide 57.
- CORRECT ANSWER: Spring Data generates the implementation at startup

### 12

- q: A Java record automatically provides:
- options: 
  0. A constructor, accessors, equals, hashCode and toString
  1. A database table
  2. A REST controller
  3. Setters for every field
- correct: 0
- why: And it is immutable.
- CORRECT ANSWER: A constructor, accessors, equals, hashCode and toString

### 13

- q: `/v1/products?page=1&size=10` returns:
- options: Product number 1 | The second page of 10 products | 10 pages | The first page of 10 products
- correct: 1
- why: Page indexing starts at 0.
- CORRECT ANSWER: The second page of 10 products

### 14

- q: Marking a record with an IS_DELETED flag instead of removing it is:
- options: Soft delete | Pagination | Hard delete | An audit field
- correct: 0
- why: Slide 84.
- CORRECT ANSWER: Soft delete

### 15

- q: Give the HTTP method, endpoint and success status code for each CRUD operation on products.
- keywords: POST 201 | GET 200 | PUT 204 | DELETE 204 | /v1/products/{id}
- answer: Create: POST /v1/products, 201 CREATED. Read: GET /v1/products/{id}, 200 OK. Update: PUT /v1/products/{id}, 204 NO CONTENT. Delete: DELETE /v1/products/{id}, 204 NO CONTENT.

### 16

- q: Define idempotency and explain why it matters for REST APIs.
- keywords: same effect | duplicate requests | retry | cache | GET PUT DELETE
- answer: A request is idempotent if executing it once or many times has the same effect on the server. Clients may send duplicates after timeouts or network errors, so idempotent operations keep the system stable, and their results can be cached. GET, PUT and DELETE are idempotent; POST and PATCH are not.

### 17

- q: Write a GET handler that returns a product by ID, or 404 if it doesn't exist.
- keywords: @GetMapping | @PathVariable | findById | Optional | ResponseEntity.ok | notFound
- answer: @GetMapping("/{requestedId}") ResponseEntity<Product> findById(@PathVariable Integer requestedId) { Optional<Product> p = productRepository.findById(requestedId); if (p.isPresent()) return ResponseEntity.ok(p.get()); return ResponseEntity.notFound().build(); }
