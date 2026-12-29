# SE411 Chapter 7 Quiz: Software Security | Shoug's Digital Garden

Course: SE411  
Source: docs/academics/software-engineering/se411/exams/07-software-security-quiz/software-security-quiz.html

## Paper

SELF-GRADED · COMPREHENSIVE PRACTICE

### Software Security

 Apply the chapter’s definitions, distinctions, techniques, and quality implications. Submit for instant grading; every item includes an explanation or model answer.

 17 questions14 MCQ + 3 short answer20 points35 minutes

### Multiple Choice — Concept Application

Q1
Proving your identity to a system is called:

( )  A. Authentication

( )  B. Encryption

( )  C. Authorization

( )  D. Serialization

Q2
A logged-in customer requests an admin-only endpoint. Spring Security returns:

( )  A. 404 Not Found

( )  B. 403 Forbidden

( )  C. 200 OK

( )  D. 401 Unauthorized

Q3
The Same Origin Policy prevents:

( )  A. All cookies from being stored

( )  B. Servers from using HTTPS

( )  C. Any cross-origin request from being sent

( )  D. A script from reading responses from another origin

Q4
CORS allows:

( )  A. An attacker to bypass CSRF tokens

( )  B. A browser to ignore all security

( )  C. A server to permit specific other origins to read its responses

( )  D. Servers to store sessions

Q5
CSRF attacks work mainly because:

( )  A. Passwords are stored in plain text

( )  B. SOP blocks all requests

( )  C. Browsers automatically send cookies with requests to a site

( )  D. Servers use JSON

Q6
The main defence against CSRF is:

( )  A. Storing tokens in localStorage

( )  B. Disabling HTTPS

( )  C. A CSRF token that the attacker can't read

( )  D. Using GET for all changes

Q7
Which best prevents an XSS attack from a stored `<script>` comment?

( )  A. Adding a CSRF token

( )  B. Returning 404

( )  C. Using a longer password

( )  D. Escaping special HTML characters when rendering

Q8
Why does Spring Security return 401 for a non-existent endpoint instead of 404?

( )  A. So attackers can't learn which endpoints exist

( )  B. To make caching work

( )  C. Because 404 is deprecated

( )  D. Because the controller crashed

Q9
The header `X-Frame-Options: DENY` protects against:

( )  A. MIME sniffing

( )  B. Clickjacking

( )  C. SQL injection

( )  D. Race conditions

Q10
Spring Security's default user password:

( )  A. Is always "password"

( )  B. Is stored in pom.xml

( )  C. Never changes

( )  D. Is randomly generated on each startup

Q11
UserPrincipal implements UserDetails and wraps a User. This is the:

( )  A. Factory pattern

( )  B. Builder pattern

( )  C. Singleton pattern

( )  D. Adapter pattern

Q12
The three parts of a JWT are:

( )  A. Username, password, role

( )  B. Request, response, status

( )  C. Header, payload, signature

( )  D. Key, value, expiry

Q13
Which statement about JWTs is true?

( )  A. They are encrypted, so passwords can be stored in them

( )  B. They must be stored in plain localStorage

( )  C. They are signed, not encrypted, so secrets must not be put in them

( )  D. They never expire

Q14
Storing a JWT in an HttpOnly cookie protects against XSS theft but requires protection against:

( )  A. MIME sniffing

( )  B. Deadlock

( )  C. Clickjacking only

( )  D. CSRF

### Short Answer — Explain and Connect

Q15
Explain a CSRF attack and how a CSRF token prevents it.

____

Q16
Compare CSRF and XSS, with one defence for each.

____

Q17
Describe how JWT authentication works in a Spring API.

____

## Questions with answers (17)

Answer numbers count from 0, matching the numbered options.

### 1

- q: Proving your identity to a system is called:
- options: Authentication | Encryption | Authorization | Serialization
- correct: 0
- why: Slide 3.
- CORRECT ANSWER: Authentication

### 2

- q: A logged-in customer requests an admin-only endpoint. Spring Security returns:
- options: 404 Not Found | 403 Forbidden | 200 OK | 401 Unauthorized
- correct: 1
- why: Good credentials, not authorized.
- CORRECT ANSWER: 403 Forbidden

### 3

- q: The Same Origin Policy prevents:
- options: 
  0. All cookies from being stored
  1. Servers from using HTTPS
  2. Any cross-origin request from being sent
  3. A script from reading responses from another origin
- correct: 3
- why: It blocks reading, not sending.
- CORRECT ANSWER: A script from reading responses from another origin

### 4

- q: CORS allows:
- options: 
  0. An attacker to bypass CSRF tokens
  1. A browser to ignore all security
  2. A server to permit specific other origins to read its responses
  3. Servers to store sessions
- correct: 2
- why: Slide 11.
- CORRECT ANSWER: A server to permit specific other origins to read its responses

### 5

- q: CSRF attacks work mainly because:
- options: 
  0. Passwords are stored in plain text
  1. SOP blocks all requests
  2. Browsers automatically send cookies with requests to a site
  3. Servers use JSON
- correct: 2
- why: Slide 14.
- CORRECT ANSWER: Browsers automatically send cookies with requests to a site

### 6

- q: The main defence against CSRF is:
- options: 
  0. Storing tokens in localStorage
  1. Disabling HTTPS
  2. A CSRF token that the attacker can't read
  3. Using GET for all changes
- correct: 2
- why: Slide 14.
- CORRECT ANSWER: A CSRF token that the attacker can't read

### 7

- q: Which best prevents an XSS attack from a stored `<script>` comment?
- options: 
  0. Adding a CSRF token
  1. Returning 404
  2. Using a longer password
  3. Escaping special HTML characters when rendering
- correct: 3
- why: Slide 16.
- CORRECT ANSWER: Escaping special HTML characters when rendering

### 8

- q: Why does Spring Security return 401 for a non-existent endpoint instead of 404?
- options: 
  0. So attackers can't learn which endpoints exist
  1. To make caching work
  2. Because 404 is deprecated
  3. Because the controller crashed
- correct: 0
- why: Prevents fingerprinting.
- CORRECT ANSWER: So attackers can't learn which endpoints exist

### 9

- q: The header `X-Frame-Options: DENY` protects against:
- options: MIME sniffing | Clickjacking | SQL injection | Race conditions
- correct: 1
- why: It stops your site being framed.
- CORRECT ANSWER: Clickjacking

### 10

- q: Spring Security's default user password:
- options: 
  0. Is always "password"
  1. Is stored in pom.xml
  2. Never changes
  3. Is randomly generated on each startup
- correct: 3
- why: Secure by default.
- CORRECT ANSWER: Is randomly generated on each startup

### 11

- q: UserPrincipal implements UserDetails and wraps a User. This is the:
- options: Factory pattern | Builder pattern | Singleton pattern | Adapter pattern
- correct: 3
- why: Slide 55.
- CORRECT ANSWER: Adapter pattern

### 12

- q: The three parts of a JWT are:
- options: 
  0. Username, password, role
  1. Request, response, status
  2. Header, payload, signature
  3. Key, value, expiry
- correct: 2
- why: Separated by dots.
- CORRECT ANSWER: Header, payload, signature

### 13

- q: Which statement about JWTs is true?
- options: 
  0. They are encrypted, so passwords can be stored in them
  1. They must be stored in plain localStorage
  2. They are signed, not encrypted, so secrets must not be put in them
  3. They never expire
- correct: 2
- why: Slide 91.
- CORRECT ANSWER: They are signed, not encrypted, so secrets must not be put in them

### 14

- q: Storing a JWT in an HttpOnly cookie protects against XSS theft but requires protection against:
- options: MIME sniffing | Deadlock | Clickjacking only | CSRF
- correct: 3
- why: Cookies are sent automatically.
- CORRECT ANSWER: CSRF

### 15

- q: Explain a CSRF attack and how a CSRF token prevents it.
- keywords: cookies | automatically | forged request | token | hidden field | SOP
- answer: A malicious page makes the victim's browser send a state-changing request, such as a transfer, to a site where they're logged in; the browser attaches the session cookie automatically. A CSRF token is embedded in the real page and must be sent with the request. It isn't sent automatically and SOP stops the attacker reading it, so forged requests fail.

### 16

- q: Compare CSRF and XSS, with one defence for each.
- keywords: request sent | script executes | token | escaping | CSP | HttpOnly
- answer: CSRF tricks the browser into sending a request with the user's cookies; it's defended with CSRF tokens or SameSite cookies. XSS gets an attacker's script to run on the victim site, where it can read tokens and cookies; it's defended by escaping or sanitizing external data, a Content Security Policy and HttpOnly cookies.

### 17

- q: Describe how JWT authentication works in a Spring API.
- keywords: login | generate | signature | Bearer | filter | validate | stateless
- answer: After a successful login, the server generates a signed JWT containing claims and an expiry and returns it. The client sends it in the Authorization: Bearer header with each request. A JwtFilter validates the signature and expiry and sets the user's authentication before the controller runs. No session is stored, so it is stateless.
