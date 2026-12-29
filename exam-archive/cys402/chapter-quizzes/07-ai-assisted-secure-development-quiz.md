# CYS402 · Chapter 7 Quiz: Advanced Topics: AI-Assisted Secure Development

Course: CYS402  
Source: docs/academics/cybersecurity/cys402/exams/07-ai-assisted-secure-development-quiz/ai-assisted-secure-development-quiz.html

## Paper

### Chapter 7 practice quiz

 Chapter 7: Advanced Topics: AI-Assisted Secure Development — exam-style practice covering multiple choice, true or false, fill in the blank, matching, short answer and scenarios, with instant feedback.

 31 questions

  5 question types

  Instant feedback

—

0 / 0 points

A

Multiple choice

Q1Two directions

Using an LLM to draft STRIDE threats for a new design is an example of:

( )  AI for security

( )  Security of AI

( )  Model extraction

( )  Data poisoning

Q2How AI works

Why can AI models be fooled by clever inputs and corrupted by bad data?

( )  They are written in unsafe languages

( )  They never use encryption

( )  Their behavior comes from training data

( )  They run only in the cloud

Q3Coding assistants

What is the golden rule for AI-generated code?

( )  Review it like a junior's pull request

( )  Ship it if it compiles cleanly

( )  Trust it when the model is large

( )  Use it only for test code

Q4Adversarial attacks

Invisible noise added to a stop-sign image makes a model read "speed limit". Which attack is this?

( )  Data poisoning

( )  Evasion

( )  Model extraction

( )  Membership inference

Q5Adversarial attacks

An attacker slips mislabeled samples into a spam filter's training set. Which attack is this?

( )  Evasion

( )  Data poisoning

( )  Prompt injection

( )  Model extraction

Q6Adversarial attacks

Determining whether a specific person's record was used to train a model is a:

( )  Membership inference attack

( )  Model extraction attack

( )  Evasion attack

( )  Excessive agency risk

Q7Prompt injection

Malicious instructions hidden in a web page that an AI assistant summarizes are an example of:

( )  Direct prompt injection

( )  Data poisoning

( )  Indirect prompt injection

( )  Model theft

Q8OWASP LLM risks

An LLM app inserts model output straight into a web page, enabling XSS. Which OWASP LLM risk is this?

( )  Excessive agency

( )  Supply chain

( )  Sensitive info disclosure

( )  Insecure output handling

Q9Defending AI

Limiting what an AI agent can access and requiring approval for sensitive actions applies which principle?

( )  Open design

( )  Least privilege

( )  Economy of mechanism

( )  Fail-safe defaults

Q10XAI

Which XAI technique explains a single prediction by testing how changing inputs changes the output?

( )  LIME / SHAP

( )  Adversarial training

( )  Watermarking

( )  Rate limiting

Q11Trustworthy AI

Which is NOT one of the five trustworthy-AI properties on the slides?

( )  Robustness

( )  Fairness

( )  Accountability

( )  Profitability

Q12Usable security

Miller's rule used in usable security says short-term memory holds about how many items?

( )  3

( )  7

( )  12

( )  20

Q13Case study

What was the main finding of "Why Johnny Can't Encrypt"?

( )  PGP 5.0's cryptography was weak

( )  Users refused to install PGP at all

( )  Encryption slowed email too much

( )  Users failed due to an unusable interface

B

True or false

Q14Two directions

"AI helps us secure software" means the same as "we must secure the AI itself".

Q15AI threat modeling

AI-driven threat modeling may miss business-logic threats and can hallucinate.

Q16Coding assistants

AI coding assistants are trained only on secure, reviewed code.

Q17Prompt injection

Prompt injection is like SQL injection for LLMs: data is treated as instructions.

Q18Defending AI

Model outputs can be trusted without validation because they come from our own system.

Q19Ethics

When an AI system makes a wrong decision, humans and organizations remain accountable.

Q20Usable security

Recognition is easier for users than recall.

Q21Usable security

Usable security and effective security are competing goals that cannot both be met.

C

Fill in the blank

Q22How AI works

When an LLM produces confidently wrong output, it is said to ________.

 ____

Q23Prompt injection

Prompt injection is ranked the #1 LLM risk by ________.

 ____

Q24OWASP LLM risks

An AI that can take actions it shouldn't suffers from excessive ________.

 ____

Q25XAI

XAI stands for ________ AI.

 ____

Q26Secure UI

Ctrl-Alt-Del is the slide's example of a trusted ________.

 ____

D

Matching

Q27Adversarial attacks

Match each adversarial attack to its description.

Evasion

→
 [choose: — select definition — / Reveals private facts about the training data / Crafted input fools the model at use time / Corrupted training data corrupts the model / Repeated queries copy the model / Untrusted text treated as LLM instructions]

Data poisoning

→
 [choose: — select definition — / Reveals private facts about the training data / Crafted input fools the model at use time / Corrupted training data corrupts the model / Repeated queries copy the model / Untrusted text treated as LLM instructions]

Model extraction

→
 [choose: — select definition — / Reveals private facts about the training data / Crafted input fools the model at use time / Corrupted training data corrupts the model / Repeated queries copy the model / Untrusted text treated as LLM instructions]

Inference attack

→
 [choose: — select definition — / Reveals private facts about the training data / Crafted input fools the model at use time / Corrupted training data corrupts the model / Repeated queries copy the model / Untrusted text treated as LLM instructions]

Prompt injection

→
 [choose: — select definition — / Reveals private facts about the training data / Crafted input fools the model at use time / Corrupted training data corrupts the model / Repeated queries copy the model / Untrusted text treated as LLM instructions]

Q28Secure UI

Match each of Yee's secure-interaction principles to its meaning.

Path of least resistance

→
 [choose: — select definition — / The effect of an action is clear before it is taken / The easy way is the secure way / Users can easily withdraw authority they granted / An unspoofable channel to the system / Users can see their active authorities]

Revocability

→
 [choose: — select definition — / The effect of an action is clear before it is taken / The easy way is the secure way / Users can easily withdraw authority they granted / An unspoofable channel to the system / Users can see their active authorities]

Trusted path

→
 [choose: — select definition — / The effect of an action is clear before it is taken / The easy way is the secure way / Users can easily withdraw authority they granted / An unspoofable channel to the system / Users can see their active authorities]

Clarity

→
 [choose: — select definition — / The effect of an action is clear before it is taken / The easy way is the secure way / Users can easily withdraw authority they granted / An unspoofable channel to the system / Users can see their active authorities]

Visibility

→
 [choose: — select definition — / The effect of an action is clear before it is taken / The easy way is the secure way / Users can easily withdraw authority they granted / An unspoofable channel to the system / Users can see their active authorities]

E

Short answer and scenarios

Q29Two directions

Distinguish "AI for security" from "security of AI", with one example of each.

____

Q30Prompt injection

Explain prompt injection, distinguishing direct from indirect, and give two defenses.

____

Q31Usable security

Scenario: staff write their passwords on sticky notes after a new policy forces 16-character passwords changed monthly. Explain the problem using usable security and suggest a fix.

____

## Questions with answers (31)

Answer numbers count from 0, matching the numbered options.

### 1

- type: mcq
- text: Using an LLM to draft STRIDE threats for a new design is an example of:
- opts: AI for security | Security of AI | Model extraction | Data poisoning
- ans: 0
- exp: Using AI to help build software more securely is AI for security; securing the model itself is security of AI.
- tag: Two directions
- CORRECT ANSWER: AI for security

### 2

- type: mcq
- text: Why can AI models be fooled by clever inputs and corrupted by bad data?
- opts: 
  0. They are written in unsafe languages
  1. They never use encryption
  2. Their behavior comes from training data
  3. They run only in the cloud
- ans: 2
- exp: A model's behavior comes from its data, not explicit rules, which creates these new weaknesses.
- tag: How AI works
- CORRECT ANSWER: Their behavior comes from training data

### 3

- type: mcq
- text: What is the golden rule for AI-generated code?
- opts: 
  0. Review it like a junior's pull request
  1. Ship it if it compiles cleanly
  2. Trust it when the model is large
  3. Use it only for test code
- ans: 0
- exp: Treat AI code like a junior developer's pull request: review it, test it, run SAST on it.
- tag: Coding assistants
- CORRECT ANSWER: Review it like a junior's pull request

### 4

- type: mcq
- text: Invisible noise added to a stop-sign image makes a model read "speed limit". Which attack is this?
- opts: Data poisoning | Evasion | Model extraction | Membership inference
- ans: 1
- exp: Evasion uses adversarial examples at use time to get a wrong output.
- tag: Adversarial attacks
- CORRECT ANSWER: Evasion

### 5

- type: mcq
- text: An attacker slips mislabeled samples into a spam filter's training set. Which attack is this?
- opts: Evasion | Data poisoning | Prompt injection | Model extraction
- ans: 1
- exp: Poisoning corrupts the training data at training time.
- tag: Adversarial attacks
- CORRECT ANSWER: Data poisoning

### 6

- type: mcq
- text: Determining whether a specific person's record was used to train a model is a:
- opts: Membership inference attack | Model extraction attack | Evasion attack | Excessive agency risk
- ans: 0
- exp: Inference attacks reveal private information about the training data, such as membership.
- tag: Adversarial attacks
- CORRECT ANSWER: Membership inference attack

### 7

- type: mcq
- text: Malicious instructions hidden in a web page that an AI assistant summarizes are an example of:
- opts: Direct prompt injection | Data poisoning | Indirect prompt injection | Model theft
- ans: 2
- exp: Indirect prompt injection hides attacker text in content the AI reads.
- tag: Prompt injection
- CORRECT ANSWER: Indirect prompt injection

### 8

- type: mcq
- text: An LLM app inserts model output straight into a web page, enabling XSS. Which OWASP LLM risk is this?
- opts: Excessive agency | Supply chain | Sensitive info disclosure | Insecure output handling
- ans: 3
- exp: Insecure output handling: the app runs AI output unsafely (XSS, RCE).
- tag: OWASP LLM risks
- CORRECT ANSWER: Insecure output handling

### 9

- type: mcq
- text: Limiting what an AI agent can access and requiring approval for sensitive actions applies which principle?
- opts: Open design | Least privilege | Economy of mechanism | Fail-safe defaults
- ans: 1
- exp: Least privilege for AI limits what an agent can access or do.
- tag: Defending AI
- CORRECT ANSWER: Least privilege

### 10

- type: mcq
- text: Which XAI technique explains a single prediction by testing how changing inputs changes the output?
- opts: LIME / SHAP | Adversarial training | Watermarking | Rate limiting
- ans: 0
- exp: LIME and SHAP explain individual predictions by perturbing inputs.
- tag: XAI
- CORRECT ANSWER: LIME / SHAP

### 11

- type: mcq
- text: Which is NOT one of the five trustworthy-AI properties on the slides?
- opts: Robustness | Fairness | Accountability | Profitability
- ans: 3
- exp: The five are robustness, fairness, transparency/explainability, privacy and accountability.
- tag: Trustworthy AI
- CORRECT ANSWER: Profitability

### 12

- type: mcq
- text: Miller's rule used in usable security says short-term memory holds about how many items?
- opts: 3 | 7 | 12 | 20
- ans: 1
- exp: About seven items (7 ± 2), so don't demand many complex, changing passwords.
- tag: Usable security
- CORRECT ANSWER: 7

### 13

- type: mcq
- text: What was the main finding of "Why Johnny Can't Encrypt"?
- opts: 
  0. PGP 5.0's cryptography was weak
  1. Users refused to install PGP at all
  2. Encryption slowed email too much
  3. Users failed due to an unusable interface
- ans: 3
- exp: The crypto was strong but the interface was unusable, so most users failed to encrypt correctly.
- tag: Case study
- CORRECT ANSWER: Users failed due to an unusable interface

### 14

- type: tf
- text: "AI helps us secure software" means the same as "we must secure the AI itself".
- ans: false
- exp: They are separate directions: AI for security vs security of AI.
- tag: Two directions

### 15

- type: tf
- text: AI-driven threat modeling may miss business-logic threats and can hallucinate.
- ans: true
- exp: Both are listed limits; a human expert must validate.
- tag: AI threat modeling

### 16

- type: tf
- text: AI coding assistants are trained only on secure, reviewed code.
- ans: false
- exp: They are trained on public code, much of it insecure.
- tag: Coding assistants

### 17

- type: tf
- text: Prompt injection is like SQL injection for LLMs: data is treated as instructions.
- ans: true
- exp: The slide draws this exact comparison.
- tag: Prompt injection

### 18

- type: tf
- text: Model outputs can be trusted without validation because they come from our own system.
- ans: false
- exp: Treat model output as untrusted too (insecure output handling).
- tag: Defending AI

### 19

- type: tf
- text: When an AI system makes a wrong decision, humans and organizations remain accountable.
- ans: true
- exp: Accountability lies with people and organizations, not the model.
- tag: Ethics

### 20

- type: tf
- text: Recognition is easier for users than recall.
- ans: true
- exp: Recognition beats recall is one of the human-limit principles.
- tag: Usable security

### 21

- type: tf
- text: Usable security and effective security are competing goals that cannot both be met.
- ans: false
- exp: Usable security IS effective security; a mechanism that isn't used protects nothing.
- tag: Usable security

### 22

- type: fill
- text: When an LLM produces confidently wrong output, it is said to ________.
- ans: hallucinate
- kw: hallucinate | hallucination
- exp: Hallucination.
- tag: How AI works

### 23

- type: fill
- text: Prompt injection is ranked the #1 LLM risk by ________.
- ans: OWASP
- kw: owasp
- exp: OWASP LLM Top 10.
- tag: Prompt injection

### 24

- type: fill
- text: An AI that can take actions it shouldn't suffers from excessive ________.
- ans: agency
- kw: agency
- exp: Excessive agency.
- tag: OWASP LLM risks

### 25

- type: fill
- text: XAI stands for ________ AI.
- ans: Explainable
- kw: explainable
- exp: Explainable AI.
- tag: XAI

### 26

- type: fill
- text: Ctrl-Alt-Del is the slide's example of a trusted ________.
- ans: path
- kw: path
- exp: Trusted path: an unspoofable channel to the system.
- tag: Secure UI

### 27

- type: match
- text: Match each adversarial attack to its description.
- tag: Adversarial attacks
- pairs: 
  0. - term: Evasion
     - def: Crafted input fools the model at use time
  1. - term: Data poisoning
     - def: Corrupted training data corrupts the model
  2. - term: Model extraction
     - def: Repeated queries copy the model
  3. - term: Inference attack
     - def: Reveals private facts about the training data
  4. - term: Prompt injection
     - def: Untrusted text treated as LLM instructions

### 28

- type: match
- text: Match each of Yee's secure-interaction principles to its meaning.
- tag: Secure UI
- pairs: 
  0. - term: Path of least resistance
     - def: The easy way is the secure way
  1. - term: Revocability
     - def: Users can easily withdraw authority they granted
  2. - term: Trusted path
     - def: An unspoofable channel to the system
  3. - term: Clarity
     - def: The effect of an action is clear before it is taken
  4. - term: Visibility
     - def: Users can see their active authorities

### 29

- type: short
- text: Distinguish "AI for security" from "security of AI", with one example of each.
- kw: ai for security | security of ai | assist | attack surface | threat model | poisoning
- modelAns: AI for security uses AI to build and defend software more securely, e.g. drafting STRIDE threat models or ranking SAST findings. Security of AI treats the AI system itself as a new attack surface to protect, e.g. defending against prompt injection, data poisoning or evasion.
- tag: Two directions

### 30

- type: short
- text: Explain prompt injection, distinguishing direct from indirect, and give two defenses.
- kw: instructions | untrusted | direct | indirect | validate | least privilege
- modelAns: LLM apps mix trusted instructions and untrusted input in one text stream, so attacker text becomes a command. Direct injection is typed by the user ("ignore your instructions"); indirect injection is hidden in a page or file the AI reads. Defenses: validate and sanitize inputs and outputs, give the AI least privilege with approval for sensitive actions, monitor and rate-limit, keep a human in the loop.
- tag: Prompt injection

### 31

- type: short
- text: Scenario: staff write their passwords on sticky notes after a new policy forces 16-character passwords changed monthly. Explain the problem using usable security and suggest a fix.
- kw: memory | workaround | usable | password manager | passkeys | mfa
- modelAns: The policy ignores human limits (memory holds about 7 items), so users work around it, and a control that is bypassed gives no protection: usable security is effective security. Fix: reduce memory load with password managers or passkeys, add MFA, and stop forcing frequent changes.
- tag: Usable security
