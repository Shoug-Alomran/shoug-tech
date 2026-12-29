# CYS402 · Chapter 4 Quiz: Secure Implementation

Course: CYS402  
Source: docs/academics/cybersecurity/cys402/exams/04-secure-implementation-quiz/secure-implementation-quiz.html

## Paper

### Chapter 4 practice quiz

 Chapter 4: Secure Implementation — exam-style practice covering multiple choice, true or false, fill in the blank, matching, short answer and scenarios, with instant feedback.

 31 questions

  5 question types

  Instant feedback

—

0 / 0 points

A

Multiple choice

Q1Input

Which of the following does NOT count as attacker-controllable input for a web app?

( )  Constants compiled into server code

( )  Hidden fields in an HTML form

( )  Cookies and HTTP request headers

( )  Query parameters in the URL

Q2Whitelist

Why is a whitelist preferred over a blacklist for input validation?

( )  It runs faster than any regex check

( )  It never needs to be updated again

( )  It rejects anything not known-good

( )  It works only on the client side

Q3Validate vs sanitize vs escape

Converting > into > so a browser displays it instead of running it is an example of:

( )  Validation

( )  Sanitization

( )  Whitelisting

( )  Escaping / encoding

Q4Validate vs sanitize vs escape

Stripping

## Questions with answers (31)

Answer numbers count from 0, matching the numbered options.

### 1

- type: mcq
- text: Which of the following does NOT count as attacker-controllable input for a web app?
- opts: 
  0. Constants compiled into server code
  1. Hidden fields in an HTML form
  2. Cookies and HTTP request headers
  3. Query parameters in the URL
- ans: 0
- exp: Anything from outside the trust boundary is input. Hidden fields, cookies, headers and URL parameters are all controllable by the user.
- tag: Input
- CORRECT ANSWER: Constants compiled into server code

### 2

- type: mcq
- text: Why is a whitelist preferred over a blacklist for input validation?
- opts: 
  0. It runs faster than any regex check
  1. It never needs to be updated again
  2. It rejects anything not known-good
  3. It works only on the client side
- ans: 2
- exp: A whitelist accepts only known-good input and fails safe; a blacklist fails open for anything you forgot.
- tag: Whitelist
- CORRECT ANSWER: It rejects anything not known-good

### 3

- type: mcq
- text: Converting > into > so a browser displays it instead of running it is an example of:
- opts: Validation | Sanitization | Whitelisting | Escaping / encoding
- ans: 3
- exp: Escaping transforms data so the target treats it as data, not code.
- tag: Validate vs sanitize vs escape
- CORRECT ANSWER: Escaping / encoding

### 4

- type: mcq
- text: Stripping tags from a comment before storing it is an example of:
- opts: Sanitization | Validation | Encoding | Parameterization
- ans: 0
- exp: Sanitization modifies input to remove or neutralize dangerous parts.
- tag: Validate vs sanitize vs escape
- CORRECT ANSWER: Sanitization

### 5

- type: mcq
- text: What is the root cause of SQL injection?
- opts: 
  0. User input concatenated into SQL
  1. Weak passwords on the database
  2. Missing TLS on the DB connection
  3. Too many indexes on the tables
- ans: 0
- exp: Concatenation lets a quote break out of the data so the input becomes part of the SQL code.
- tag: SQL injection
- CORRECT ANSWER: User input concatenated into SQL

### 6

- type: mcq
- text: Why do parameterized queries stop SQL injection?
- opts: 
  0. They escape every quote character
  1. The query is compiled before binding
  2. They hide the database from users
  3. They encrypt all user input first
- ans: 1
- exp: The database builds the query structure from placeholders before it sees the values, so bound data can never become code.
- tag: Parameterized queries
- CORRECT ANSWER: The query is compiled before binding

### 7

- type: mcq
- text: The payload ' UNION SELECT card_no FROM cards -- is used to:
- opts: 
  0. Bypass the login form
  1. Delete the users table
  2. Infer data from timing
  3. Read data from another table
- ans: 3
- exp: UNION SELECT appends a query to dump data from other tables.
- tag: SQL injection
- CORRECT ANSWER: Read data from another table

### 8

- type: mcq
- text: A forum post containing a script attacks everyone who views it. Which XSS type is this?
- opts: Reflected | DOM-based | Stored | Blind
- ans: 2
- exp: Stored XSS is saved on the server and served to every visitor.
- tag: XSS
- CORRECT ANSWER: Stored

### 9

- type: mcq
- text: Which cookie flag stops JavaScript, and so XSS, from reading the session cookie?
- opts: Secure | HttpOnly | SameSite | Domain
- ans: 1
- exp: HttpOnly hides the cookie from JavaScript; Secure forces HTTPS; SameSite helps against CSRF.
- tag: XSS
- CORRECT ANSWER: HttpOnly

### 10

- type: mcq
- text: Which defense targets CSRF rather than XSS?
- opts: 
  0. A per-session anti-CSRF token
  1. Context-aware output encoding
  2. A Content Security Policy header
  3. HTML-encoding user comments
- ans: 0
- exp: Anti-CSRF tokens (and SameSite cookies) stop forged requests; the other three defend against XSS.
- tag: CSRF
- CORRECT ANSWER: A per-session anti-CSRF token

### 11

- type: mcq
- text: A logged-in user changes /invoice?id=1043 to id=1044 and sees another customer's invoice. This is:
- opts: CSRF | Reflected XSS | Session fixation | IDOR
- ans: 3
- exp: An insecure direct object reference: the server authenticated the user but never checked ownership of object 1044.
- tag: Access control
- CORRECT ANSWER: IDOR

### 12

- type: mcq
- text: Which C function is the safe, length-limited replacement for gets()?
- opts: strlcpy | snprintf | fgets | strlcat
- ans: 2
- exp: fgets(buf, n, stdin) takes a length limit; gets() should never be used.
- tag: Buffer overflow
- CORRECT ANSWER: fgets

### 13

- type: mcq
- text: In the OWASP Top 10 (2021), which risk is ranked A01?
- opts: Injection | Broken Access Control | Cryptographic Failures | Insecure Design
- ans: 1
- exp: Broken Access Control is #1; Injection (now including XSS) is A03.
- tag: OWASP Top 10
- CORRECT ANSWER: Broken Access Control

### 14

- type: tf
- text: Client-side JavaScript validation is enough to protect an application.
- ans: false
- exp: The attacker controls the client and can bypass it; security validation must happen on the server.
- tag: Client vs server

### 15

- type: tf
- text: A blacklist fails open: anything you forgot to list gets through.
- ans: true
- exp: That is why blacklists are used only as a secondary layer.
- tag: Whitelist

### 16

- type: tf
- text: mysql_real_escape_string is the recommended modern defense against SQL injection.
- ans: false
- exp: Manual escaping is unreliable and removed from modern PHP; use parameterized queries or an ORM.
- tag: Parameterized queries

### 17

- type: tf
- text: In DOM-based XSS, client-side JavaScript writes untrusted data into the page unsafely.
- ans: true
- exp: That is the definition of DOM-based XSS.
- tag: XSS

### 18

- type: tf
- text: CSRF works because the browser automatically attaches the session cookie to the forged request.
- ans: true
- exp: The server sees a valid cookie and treats the request as intended.
- tag: CSRF

### 19

- type: tf
- text: Hiding an admin URL from the menu is enough to protect it.
- ans: false
- exp: That is security through obscurity; forceful browsing reaches it. Check authorization on the server.
- tag: Access control

### 20

- type: tf
- text: Stack canaries, ASLR and non-executable stacks make buffer-overflow exploits harder.
- ans: true
- exp: These compiler and OS defenses are listed on the slides.
- tag: Buffer overflow

### 21

- type: tf
- text: Developers should write their own session management to keep full control.
- ans: false
- exp: The golden rule is never to build your own; use the framework's and store only a random session ID.
- tag: Sessions

### 22

- type: fill
- text: The unifying idea of the chapter is: never trust ________.
- ans: input
- kw: input
- exp: Almost every attack is untrusted input reaching code that assumed it was safe.
- tag: Foundations

### 23

- type: fill
- text: Best practice is to validate on input and ________ on output.
- ans: encode
- kw: encode | escape
- exp: Validate in, escape/encode out.
- tag: Validation

### 24

- type: fill
- text: A response header that blocks inline or untrusted scripts is a Content Security ________.
- ans: Policy
- kw: policy
- exp: CSP is a strong second layer against XSS.
- tag: XSS

### 25

- type: fill
- text: Setting SameSite=Lax or Strict on a cookie helps defend against ________.
- ans: CSRF
- kw: csrf | cross-site request forgery
- exp: SameSite stops the cookie being sent on cross-site requests.
- tag: CSRF

### 26

- type: fill
- text: In a stack-based buffer overflow, the attacker overwrites the function's return ________.
- ans: address
- kw: address
- exp: Pointing it at shellcode in the buffer.
- tag: Buffer overflow

### 27

- type: match
- text: Match each attack to its primary defense.
- tag: Defenses
- pairs: 
  0. - term: SQL injection
     - def: Parameterized queries
  1. - term: Command injection
     - def: Use a language API instead of the shell
  2. - term: Stored XSS
     - def: Context-aware output encoding
  3. - term: CSRF
     - def: Anti-CSRF token in state-changing forms
  4. - term: IDOR
     - def: Server-side ownership check on the object

### 28

- type: match
- text: Match each unsafe C function to its safe replacement.
- tag: Buffer overflow
- pairs: 
  0. - term: strcpy
     - def: strlcpy
  1. - term: strcat
     - def: strlcat
  2. - term: sprintf
     - def: snprintf
  3. - term: gets
     - def: fgets

### 29

- type: short
- text: Explain how the input ' OR '1'='1 bypasses a login that builds its SQL by concatenation, and give the correct fix.
- kw: quote | always true | where | parameterized | placeholder | bind
- modelAns: The quote closes the password string, so the input becomes SQL code: pass='' OR '1'='1'. Since '1'='1' is always true, the WHERE clause matches every row and the attacker logs in as the first user. The fix is a parameterized query: send the query with ? placeholders, then bind the values separately so they can never change the query's structure.
- tag: SQL injection

### 30

- type: short
- text: Distinguish XSS from CSRF and give one defense for each.
- kw: script | browser | action | encoding | token | samesite
- modelAns: XSS injects the attacker's script so it runs in the victim's browser in the site's origin; defend with context-aware output encoding (plus CSP and HttpOnly cookies). CSRF tricks a logged-in user's browser into sending an unintended request with the auto-attached cookie; defend with anti-CSRF tokens or SameSite cookies.
- tag: XSS vs CSRF

### 31

- type: short
- text: Scenario: a sign-up form checks the email format with JavaScript only. Explain the flaw and how to fix it.
- kw: client | bypass | server | disable | raw request | validate
- modelAns: Client-side validation is only UX: the attacker controls the client and can disable JavaScript or send raw requests, bypassing the check. The fix is to validate on the server (ideally with a whitelist), keeping the client check only for instant feedback.
- tag: Client vs server
