# CYS401 | Chapter 10 Quiz

Course: CYS401  
Source: docs/academics/cybersecurity/cys401/exams/19-chapter-10-quiz/chapter-10-quiz.html

## Paper

CYS401 · Fundamentals of Cybersecurity

### Chapter 10 Quiz

 Practice quiz · Authentication and Access Control · 28 questions

 Identification, authentication and authorization, biometrics, passwords and tokens, single sign-on, access control models and techniques, RADIUS and TACACS, and accountability.

 Answered 0 of 28 · Correct 0

### Part A · Identification and authentication
 Choose the best option

Q1

Match each action to the function it performs.

A user types their username
  [choose: Choose… / Identification / Authentication / Authorization]

The user enters the correct password
  [choose: Choose… / Identification / Authentication / Authorization]

The system decides whether the user may open a file
  [choose: Choose… / Identification / Authentication / Authorization]

Q2

 In access control vocabulary, which is the subject?

( )  a)An active entity requesting access

( )  b)The flow of information between entities

( )  c)The rules applied to a file

( )  d)A passive entity containing information

Q3

 Which is a requirement for identification values?

( )  a)They should be unique and non-descriptive

( )  b)They should reveal the user's job title

( )  c)They should stay secret like a password

( )  d)They should be shared by each department

Q4

 A user signs in with a password and then a smart card. Why is this stronger authentication?

( )  a)It combines identification with authorization

( )  b)It uses two ownership factors

( )  c)It combines two factors: knowledge and ownership

( )  d)It uses two knowledge factors

Q5

 A fingerprint system refuses an authorized employee. What is this error?

( )  a)Type II, false acceptance

( )  b)Crossover error

( )  c)Type I, false rejection

( )  d)Authorization creep

Q6

 Which biometric error is described as the important one to avoid?

( )  a)Dictionary error

( )  b)Type I, false rejection

( )  c)The equal error of Type I and II

( )  d)Type II, false acceptance

Q7

 Two biometric systems have crossover error rates of 2% and 5%. Which is better, and why?

( )  a)The 2% system, because a lower rate means more accuracy

( )  b)Neither, because CER measures only cost

( )  c)The 5% system, because higher rates reject more people

( )  d)The 2% system, because it never rejects anyone

Q8

 An attacker tries every word from a list against a password. Which technique is this?

( )  a)Scrubbing

( )  b)Electronic monitoring

( )  c)A dictionary attack

( )  d)Social engineering

Q9

 A server sends a value, the user enters it into a token, and the token generates a one-time password. What type of token is this?

( )  a)Asynchronous, challenge-based

( )  b)Biometric reader

( )  c)Synchronous, time-based

( )  d)Static password token

Q10

 A one-time password is also known as a ______ password.

  ____

### Part B · Authorization and access models
 Choose or match

Q11

 An employee moves through three departments and keeps all earlier permissions. What is this?

( )  a)Scrubbing

( )  b)Default to zero

( )  c)Authorization creep

( )  d)Need to know

Q12

 Which is listed as a disadvantage of single sign-on?

( )  a)Administration becomes decentralized

( )  b)Users must remember many more passwords

( )  c)Logging on becomes less efficient

( )  d)One compromised sign-in exposes all authorized resources

Q13

Which is an SSO technology named in the slides?

( )  a)Diameter

( )  b)Degaussing

( )  c)Modbus

( )  d)Kerberos

Q14

 Match each scenario to the access control model it describes.

A file's owner decides who else can read it
  [choose: Choose… / DAC / MAC / RBAC]

 Users with clearances access documents by security label, as in the military
  [choose: Choose… / DAC / MAC / RBAC]

 A hospital with high staff turnover assigns rights by job function
  [choose: Choose… / DAC / MAC / RBAC]

Q15

 A firewall allows or blocks traffic using configured conditions, without considering who the user is. Which technique applies?

( )  a)Constrained User Interface

( )  b)Discretionary Access Control

( )  c)Rule Based Access Control

( )  d)Role Based Access Control

Q16

 A bank teller's application shows only the menu options for their tasks. Which technique is this?

( )  a)Access control matrix

( )  b)Rule based access control

( )  c)Mandatory access control

( )  d)Constrained user interface

Q17

 In an access control matrix, what is a capability table bound to?

( )  a)An object

( )  b)An audit log

( )  c)A subject

( )  d)A protocol

Q18

 Which access criterion would stop administrators from reconfiguring a server remotely?

( )  a)Time

( )  b)Transaction type

( )  c)Groups

( )  d)Location

Q19

 The principle stating that people should only get the information they absolutely require for their job is ______.

  ____

### Part C · Administration and accountability
 Choose or answer in your own words

Q20

Match each statement to the protocol.

Uses UDP and encrypts only the user's password
  [choose: Choose… / RADIUS / TACACS / Diameter]

Uses TCP and encrypts all user data
  [choose: Choose… / RADIUS / TACACS / Diameter]

 IETF standard built to overcome RADIUS's limitations, in RFC 3588
  [choose: Choose… / RADIUS / TACACS / Diameter]

Q21

 An ISP needs simple username and password checks with only an accept or deny result. Which protocol is appropriate?

( )  a)Kerberos

( )  b)Modbus

( )  c)RADIUS

( )  d)TACACS

Q22

 Which is a weakness of decentralized access control administration?

( )  a)It has no methods for consistent control

( )  b)It relies on RADIUS and Diameter

( )  c)Control sits too far from the resources

( )  d)One entity oversees access to everything

Q23

 An attacker removes specific entries from audit logs to hide their activity. What is this called?

( )  a)Audit reduction

( )  b)Scrubbing

( )  c)Keystroke monitoring

( )  d)Variance detection

Q24

 Why must an organization be careful with keystroke monitoring?

( )  a)It stops audit logs from being written

( )  b)It may have privacy implications

( )  c)It only works with biometric devices

( )  d)It removes the need for authentication

Q25

 Which of these is a listed access control best practice?

( )  a)Allowing anonymous accounts

( )  b)Suspending inactive accounts

( )  c)Leaving audit logs open for editing

( )  d)Keeping default passwords for faster support

Q26

 Define identification, authentication and authorization, using a single login as your example.

____

Q27

 Compare FRR and FAR, and explain what CER tells you.

____

Q28

 Compare RADIUS and TACACS on transport protocol, encryption and AAA support.

____

 ____ 0/0

## Questions with answers (9)

Answer numbers count from 0, matching the numbered options.

### 1

0. A user types their username
1. Identification
2. Establishing the identity using public information.

### 2
The user enters the correct password | Authentication | Proving that identity.

### 3

0. The system decides whether the user may open a file
1. Authorization
2. Determining the rights of the proven identity.

### 4

0. A file's owner decides who else can read it
1. DAC
2. Access control is at the discretion of the owner.

### 5

0. Users with clearances access documents by security label, as in the military
1. MAC
2. Access is based on a labelling system.

### 6

0. A hospital with high staff turnover assigns rights by job function
1. RBAC
2. RBAC suits organizations with high turnover.

### 7

0. Uses UDP and encrypts only the user's password
1. RADIUS
2. RADIUS suits simple accept or deny decisions.

### 8
Uses TCP and encrypts all user data | TACACS | It also presents true AAA architecture.

### 9

0. IETF standard built to overcome RADIUS's limitations, in RFC 3588
1. Diameter
2. Applications can define their own extensions.

## Answer key

- q1: 
  - type: match
  - options: Identification | Authentication | Authorization
  - items: 
    0. 0. A user types their username
       1. Identification
       2. Establishing the identity using public information.
    1. The user enters the correct password | Authentication | Proving that identity.
    2. 0. The system decides whether the user may open a file
       1. Authorization
       2. Determining the rights of the proven identity.
- q2: 
  - type: mcq
  - options: 
    0. An active entity requesting access
    1. The flow of information between entities
    2. The rules applied to a file
    3. A passive entity containing information
  - correct: 0
  - why: A subject is an active entity that requests access to an object or its data.
  - wrong: 
    - 1: That is access itself.
    - 2: Those are access controls.
    - 3: That is an object.
- q3: 
  - type: mcq
  - options: 
    0. They should be unique and non-descriptive
    1. They should reveal the user's job title
    2. They should stay secret like a password
    3. They should be shared by each department
  - correct: 0
  - why: Each value should be unique, a standard naming scheme should be followed, and the value should not describe the user's position or tasks.
  - wrong: 
    - 1: They should be non-descriptive of position or tasks.
    - 2: Identification uses a user name or other public information.
    - 3: Values must be unique for accountability.
- q4: 
  - type: mcq
  - options: 
    0. It combines identification with authorization
    1. It uses two ownership factors
    2. It combines two factors: knowledge and ownership
    3. It uses two knowledge factors
  - correct: 2
  - why: Multi-factor authentication combines something you know, something you have and something you are.
  - wrong: 
    - 0: Both steps here are authentication.
    - 1: A password is knowledge, not ownership.
    - 3: A smart card is ownership, not knowledge.
- q5: 
  - type: mcq
  - options: Type II, false acceptance | Crossover error | Type I, false rejection | Authorization creep
  - correct: 2
  - why: Type I is the false rejection rate, when a biometric system rejects an authorized individual.
  - wrong: 
    - 0: False acceptance lets in someone who should be rejected.
    - 1: The crossover rate is where the two errors are equal.
    - 3: That is the build-up of access rights.
- q6: 
  - type: mcq
  - options: 
    0. Dictionary error
    1. Type I, false rejection
    2. The equal error of Type I and II
    3. Type II, false acceptance
  - correct: 3
  - why: A Type II error accepts an individual who should have been rejected, so an unauthorized person gets in.
  - wrong: 
    - 0: This is not a biometric term.
    - 1: False rejection is inconvenient but does not admit an intruder.
    - 2: That point is a comparison measure, not the error to avoid.
- q7: 
  - type: mcq
  - options: 
    0. The 2% system, because a lower rate means more accuracy
    1. Neither, because CER measures only cost
    2. The 5% system, because higher rates reject more people
    3. The 2% system, because it never rejects anyone
  - correct: 0
  - why: The crossover error rate is the percentage at which FRR equals FAR. A lower CER means the system is more accurate.
  - wrong: 
    - 1: The CER is a stated accuracy rating.
    - 2: The rate marks where the errors meet. A lower one is better.
    - 3: A low CER does not remove errors altogether.
- q8: 
  - type: mcq
  - options: Scrubbing | Electronic monitoring | A dictionary attack | Social engineering
  - correct: 2
  - why: A dictionary attack is one of the listed techniques for attacking passwords, along with electronic monitoring, accessing the password file, brute force and social engineering.
  - wrong: 
    - 0: Scrubbing removes data from audit logs.
    - 1: That captures passwords as they travel.
    - 3: That tricks a person into handing it over.
- q9: 
  - type: mcq
  - options: Asynchronous, challenge-based | Biometric reader | Synchronous, time-based | Static password token
  - correct: 0
  - why: Asynchronous tokens use a challenge from the server, while synchronous tokens are time-based.
  - wrong: 
    - 1: This uses a challenge rather than a body measurement.
    - 2: A synchronous token generates the password in sync with the server, with no challenge.
    - 3: The result here is a one-time password.
- q10: 
  - type: fill
  - accept: dynamic
  - answer: dynamic
  - why: One-time passwords are not vulnerable to electronic eavesdropping, sniffing or password guessing.
- q11: 
  - type: mcq
  - options: Scrubbing | Default to zero | Authorization creep | Need to know
  - correct: 2
  - why: Authorization creep occurs when new rights are assigned without the old permissions being reviewed and removed.
  - wrong: 
    - 0: Scrubbing removes data from audit logs.
    - 1: Default to zero is the good practice of starting with no access.
    - 3: This is a limiting principle, the opposite of accumulation.
- q12: 
  - type: mcq
  - options: 
    0. Administration becomes decentralized
    1. Users must remember many more passwords
    2. Logging on becomes less efficient
    3. One compromised sign-in exposes all authorized resources
  - correct: 3
  - why: The cons are a single point of compromise, legacy interoperability problems and implementation difficulties.
  - wrong: 
    - 0: SSO centralizes administration, which is a listed benefit.
    - 1: SSO reduces passwords to manage.
    - 2: Efficient log-on is a listed benefit.
- q13: 
  - type: mcq
  - options: Diameter | Degaussing | Modbus | Kerberos
  - correct: 3
  - why: SSO technologies listed are Kerberos, SESAME, security domains, directory services and dumb terminals.
  - wrong: 
    - 0: Diameter is an AAA protocol rather than an SSO technology.
    - 1: Degaussing sanitizes magnetic media.
    - 2: Modbus is an industrial protocol.
- q14: 
  - type: match
  - options: DAC | MAC | RBAC
  - items: 
    0. 0. A file's owner decides who else can read it
       1. DAC
       2. Access control is at the discretion of the owner.
    1. 0. Users with clearances access documents by security label, as in the military
       1. MAC
       2. Access is based on a labelling system.
    2. 0. A hospital with high staff turnover assigns rights by job function
       1. RBAC
       2. RBAC suits organizations with high turnover.
- q15: 
  - type: mcq
  - options: 
    0. Constrained User Interface
    1. Discretionary Access Control
    2. Rule Based Access Control
    3. Role Based Access Control
  - correct: 2
  - why: Rule based access control uses specific rules and is not necessarily identity based. The slides name the firewall as the example.
  - wrong: 
    - 0: That restricts what the interface offers a user.
    - 1: DAC relies on the resource owner's choices.
    - 3: Roles are tied to job functions, which is about identity.
- q16: 
  - type: mcq
  - options: 
    0. Access control matrix
    1. Rule based access control
    2. Mandatory access control
    3. Constrained user interface
  - correct: 3
  - why: Constrained user interfaces restrict user abilities through menus and shells, database views and physically constrained interfaces.
  - wrong: 
    - 0: A matrix is a table of subjects, objects and actions.
    - 1: That applies conditions rather than limiting the interface.
    - 2: MAC depends on labels and clearances.
- q17: 
  - type: mcq
  - options: An object | An audit log | A subject | A protocol
  - correct: 2
  - why: A capability table is bound to a subject, while an ACL is bound to an object.
  - wrong: 
    - 0: An access control list is bound to an object.
    - 1: An audit log is for accountability.
    - 3: The matrix relates subjects to objects.
- q18: 
  - type: mcq
  - options: Time | Transaction type | Groups | Location
  - correct: 3
  - why: Location restricts unauthorized individuals from getting in and reconfiguring a server remotely.
  - wrong: 
    - 0: Time limits when something can be accessed, not from where.
    - 1: Transaction types control what is done with data during functions.
    - 2: Groups give several users the same access.
- q19: 
  - type: fill
  - accept: need to know | need-to-know
  - answer: need to know
  - why: Need to know sits alongside default to zero as one of the authorization concepts to keep in mind.
- q20: 
  - type: match
  - options: RADIUS | TACACS | Diameter
  - items: 
    0. 0. Uses UDP and encrypts only the user's password
       1. RADIUS
       2. RADIUS suits simple accept or deny decisions.
    1. Uses TCP and encrypts all user data | TACACS | It also presents true AAA architecture.
    2. 0. IETF standard built to overcome RADIUS's limitations, in RFC 3588
       1. Diameter
       2. Applications can define their own extensions.
- q21: 
  - type: mcq
  - options: Kerberos | Modbus | RADIUS | TACACS
  - correct: 2
  - why: Most ISPs use RADIUS, and it is appropriate when simple authentication is needed with an accept or deny result.
  - wrong: 
    - 0: Kerberos is listed as an SSO technology, not for this ISP case.
    - 1: Modbus is an industrial protocol.
    - 3: TACACS is stronger, but the slide names RADIUS for simple accept or deny needs.
- q22: 
  - type: mcq
  - options: 
    0. It has no methods for consistent control
    1. It relies on RADIUS and Diameter
    2. Control sits too far from the resources
    3. One entity oversees access to everything
  - correct: 0
  - why: Decentralized administration gives control to people closer to the resources but lacks consistency.
  - wrong: 
    - 1: Those are centralized protocols.
    - 2: Decentralized control sits closer to the resources.
    - 3: That describes centralized administration.
- q23: 
  - type: mcq
  - options: Audit reduction | Scrubbing | Keystroke monitoring | Variance detection
  - correct: 1
  - why: Scrubbing is removing specific incriminating data within audit logs, which is one reason to protect them.
  - wrong: 
    - 0: Audit reduction tools condense logs for legitimate review.
    - 2: That records a user's keystrokes during a session.
    - 3: That finds deviation from normal patterns.
- q24: 
  - type: mcq
  - options: 
    0. It stops audit logs from being written
    1. It may have privacy implications
    2. It only works with biometric devices
    3. It removes the need for authentication
  - correct: 1
  - why: Keystroke monitoring reviews and records user entries in an active session, and the slides warn that it may have privacy implications.
  - wrong: 
    - 0: Nothing in the slides says so.
    - 2: It records keyboard entries.
    - 3: It records activity and does not authenticate anyone.
- q25: 
  - type: mcq
  - options: 
    0. Allowing anonymous accounts
    1. Suspending inactive accounts
    2. Leaving audit logs open for editing
    3. Keeping default passwords for faster support
  - correct: 1
  - why: Best practices include denying anonymous accounts, enforcing strict access criteria, suspending inactive accounts, replacing default passwords, rotating passwords, and auditing and protecting logs.
  - wrong: 
    - 0: Anonymous accounts should be denied access.
    - 2: Audit logs must be protected.
    - 3: Default passwords should be replaced.
- q26: 
  - type: short
  - concepts: 
    0. identification | username | user name | claim
    1. authentication | password | prove | proving
    2. authorization | right | permission | access
  - answer: Identification establishes who the subject claims to be, such as entering a username. Authentication proves it, such as with a password. Authorization then decides whether the proven identity has the right to access the requested resource.
  - why: Keep the three functions distinct and apply each to the same login.
- q27: 
  - type: short
  - concepts: 
    0. frr | false rejection | type i
    1. far | false acceptance | type ii
    2. cer | crossover | equal
    3. accura | lower | compare
  - answer: FRR, a Type I error, is when an authorized person is rejected. FAR, a Type II error, is when someone who should be rejected is accepted. The crossover error rate is the point where FRR equals FAR, and a lower value means a more accurate system.
  - why: Define both errors, name which type each is, then state how CER is used to compare systems.
- q28: 
  - type: short
  - concepts: 
    0. udp
    1. tcp
    2. password
    3. all | entire
    4. aaa | accounting
  - answer: RADIUS uses UDP and encrypts only the password as it travels from client to server. TACACS uses TCP, encrypts all user data and presents a true AAA architecture of authentication, authorization and accounting.
  - why: Cover all three points for both protocols.
