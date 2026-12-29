# STAT101 · Chapter 4 Quiz — Introduction to Probability

Course: STAT101  
Source: docs/academics/math/stat101/exams/chapter-4-quiz/chapter-4-quiz.html

## Paper

### Multiple Choice
 10 points · 1 each

Q1A process that produces a single outcome whose result cannot be predicted with certainty is called a(n):§ 4.1

( )  a) Event

( )  b) Sample space

( )  c) Experiment

( )  d) Outcome

Q2Two events are ________ if the occurrence of one precludes the occurrence of the other.§ 4.1

( )  a) Independent

( )  b) Mutually exclusive

( )  c) Dependent but overlapping

( )  d) Complementary

Q3A weather forecaster says "I believe there is a 70% chance of rain tomorrow" based on years of experience reading patterns, with no formal count of outcomes. Which probability approach is this?§ 4.1

( )  a) Classical

( )  b) Relative frequency

( )  c) Subjective

( )  d) Complement

Q4If P(A) = 0.4, P(B) = 0.5, and P(A and B) = 0.2, what is P(A or B)?§ 4.2 · Rule 4

( )  a) 0.9

( )  b) 0.7

( )  c) 1.1

( )  d) 0.2

Q5If P(A) = 0.3, what is P(Ā), the complement of A?§ 4.2 · Complement Rule

( )  a) 0.3

( )  b) 1.3

( )  c) 0.7

( )  d) 0

Q6For independent events E1 and E2, P(E1 and E2) equals:§ 4.2 · Rule 9

( )  a) P(E1) + P(E2)

( )  b) P(E1) × P(E2)

( )  c) P(E1) × P(E2 | E1)

( )  d) P(E1) − P(E2)

Q7The phrase "given that" in a probability problem is your cue to use:§ 4.2 · Rule 6

( )  a) The complement rule

( )  b) The addition rule

( )  c) Conditional probability

( )  d) The classical approach only

Q8A bag has 4 red and 6 blue marbles. One marble is drawn at random. What is the probability it is red?§ 4.1 · Classical Probability

( )  a) 0.6

( )  b) 0.4

( )  c) 0.1

( )  d) 1.0

Q9A survey shows 120 of 300 shoppers used a coupon, and of those, 90 purchased. What is P(Purchased | Coupon)?§ 4.2 · Rule 6

( )  a) 0.30

( )  b) 0.50

( )  c) 0.75

( )  d) 0.90

Q10Which pair of formulas correctly distinguishes the two addition rules?§ 4.2 · Rules 4 & 5

( )  a) Rule 4 always subtracts; Rule 5 never subtracts anything at all, ever, for any pair of events

( )  b) Rule 4 subtracts the intersection (events may overlap); Rule 5 has no intersection term because mutually exclusive events cannot overlap

( )  c) Rule 4 is for independent events; Rule 5 is for dependent events

( )  d) Rule 4 uses conditional probability; Rule 5 uses joint probability

### Short Answer
 9 points

§ 4.2 Rule 6 — Conditional Probability · 3 pts

Of 200 employees, a contingency table shows 90 are managers and of those, 30 have an MBA. Overall, 60 employees (managers and non-managers combined) have an MBA. What is P(MBA | Manager)?

____

Answer Key
"Given Manager" restricts our sample space to the 90 managers. Of those, 30 have an MBA. P(MBA | Manager) = 30 / 90 = 1/3 ≈ 0.333.

§ 4.2 Rule 4 — Addition Rule · 3 pts

A deck of 52 cards. What is P(King or Spade)?

____

Answer Key
P(King) = 4/52. P(Spade) = 13/52. P(King and Spade) = 1/52 (the King of Spades — don't double count it). P(King or Spade) = 4/52 + 13/52 − 1/52 = 16/52 = 4/13 ≈ 0.308.

§ 4.2 Complement Rule + Rule 9 · 3 pts

Two fair coins are tossed. What is the probability of getting at least one head?

____

Answer Key
Use the complement rule. The only way to get zero heads is Tails-Tails: P(TT) = 0.5 × 0.5 = 0.25 (independent tosses, Rule 9). P(at least 1 head) = 1 − P(no heads) = 1 − 0.25 = 0.75.

0 / 19

 Review the answer key on each question above for anything you missed.

 0/10MCQ 0/9Short Answer

## Questions with answers (13)

Answer numbers count from 0, matching the numbered options.

### 1

- tag: 4.1
- q: A process that produces a single outcome whose result cannot be predicted with certainty is called a(n):
- options: Event | Sample space | Experiment | Outcome
- correct: 2
- explain: This is the definition of an experiment — a process (like rolling a die or surveying a customer) whose single result can't be known in advance. "Sample space" is wrong because that's the collection of all possible outcomes of the experiment, not the process itself; "event" is wrong because that's a subset of outcomes you're interested in measuring; and "outcome" is wrong because that's just one single result the experiment could produce, not the process that generates it.
- CORRECT ANSWER: Experiment

### 2

- tag: 4.1
- q: Two events are ________ if the occurrence of one precludes the occurrence of the other.
- options: Independent | Mutually exclusive | Dependent but overlapping | Complementary
- correct: 1
- explain: Mutually exclusive events cannot happen at the same time — if one occurs, the other is automatically ruled out (e.g., a coin flip can't land both heads and tails). "Independent" is wrong because independence is about one event's occurrence not changing the probability of the other, which is a completely different concept and independent events can still occur together. "Dependent but overlapping" contradicts the very idea of precluding one another, and "complementary" specifically refers to an event and its exact opposite (E and Ē), which is a narrower, distinct relationship from general mutual exclusivity.
- CORRECT ANSWER: Mutually exclusive

### 3

- tag: 4.1
- q: A weather forecaster says "I believe there is a 70% chance of rain tomorrow" based on years of experience reading patterns, with no formal count of outcomes. Which probability approach is this?
- options: Classical | Relative frequency | Subjective | Complement
- correct: 2
- explain: This is subjective probability — an assessment based on personal judgment, experience, and available information rather than any calculation. "Classical" requires counting equally likely outcomes from a known sample space (like a die or deck of cards), and "relative frequency" requires an actual historical count of how often rain occurred under similar past conditions — neither is being done here, since the forecaster is relying purely on experience-based belief. "Complement" isn't a probability-assessment approach at all; it's the rule P(Ē) = 1 − P(E).
- CORRECT ANSWER: Subjective

### 4

- tag: 4.2 · Rule 4
- q: If P(A) = 0.4, P(B) = 0.5, and P(A and B) = 0.2, what is P(A or B)?
- options: 0.9 | 0.7 | 1.1 | 0.2
- correct: 1
- explain: By the addition rule for any two events, P(A or B) = P(A) + P(B) − P(A and B) = 0.4 + 0.5 − 0.2 = 0.7. "0.9" comes from forgetting to subtract the overlap (mistakenly treating A and B as mutually exclusive and using Rule 5 instead of Rule 4). "1.1" comes from adding all three given numbers together (0.4 + 0.5 + 0.2) instead of subtracting the intersection. "0.2" is simply the joint probability P(A and B) itself, confusing it with the union.
- CORRECT ANSWER: 0.7

### 5

- tag: 4.2 · Complement Rule
- q: If P(A) = 0.3, what is P(Ā), the complement of A?
- options: 0.3 | 1.3 | 0.7 | 0
- correct: 2
- explain: The complement rule states P(Ā) = 1 − P(A) = 1 − 0.3 = 0.7. "0.3" wrongly repeats P(A) itself rather than computing its complement. "1.3" comes from adding instead of subtracting (1 + 0.3). "0" is not meaningful here — it would only occur if P(A) were already 1, i.e., a certain event with no complementary probability left over.
- CORRECT ANSWER: 0.7

### 6

- tag: 4.2 · Rule 9
- q: For independent events E1 and E2, P(E1 and E2) equals:
- options: P(E1) + P(E2) | P(E1) × P(E2) | P(E1) × P(E2 | E1) | P(E1) − P(E2)
- correct: 1
- explain: Rule 9, the multiplication rule for independent events, states P(E1 and E2) = P(E1) × P(E2) — since the events don't influence each other, you simply multiply their individual probabilities. "P(E1) + P(E2)" is the (mutually exclusive) addition rule for an "or" question, not an "and" question. "P(E1) × P(E2 | E1)" is Rule 8, the general multiplication rule for any two events (including dependent ones) — it reduces to Rule 9 only because independence means P(E2 | E1) = P(E2), but writing it with the conditional term is the formula for the dependent/general case. "P(E1) − P(E2)" is not a valid probability operation at all.
- CORRECT ANSWER: P(E1) × P(E2)

### 7

- tag: 4.2 · Rule 6
- q: The phrase "given that" in a probability problem is your cue to use:
- options: The complement rule | The addition rule | Conditional probability | The classical approach only
- correct: 2
- explain: "Given that" restricts the sample space to a specified condition, which is exactly what conditional probability, P(E1 | E2) = P(E1 and E2) / P(E2), is built to handle. The complement rule instead answers "what is the probability this does NOT happen," and the addition rule answers "or" questions about two events — neither restricts the sample space to a condition. "The classical approach only" is wrong because conditional probability can be computed regardless of which probability-assessment approach (classical, relative frequency, or subjective) was used to get the underlying probabilities.
- CORRECT ANSWER: Conditional probability

### 8

- tag: 4.1 · Classical Probability
- q: A bag has 4 red and 6 blue marbles. One marble is drawn at random. What is the probability it is red?
- options: 0.6 | 0.4 | 0.1 | 1.0
- correct: 1
- explain: By the classical approach, P(red) = (number of red marbles) / (total marbles) = 4 / 10 = 0.4. "0.6" is actually the probability of drawing blue (6/10), the complement of what was asked. "0.1" would only result from an arithmetic slip such as dividing 1/10 or 4/40. "1.0" would mean certainty, which is wrong since blue marbles are also present.
- CORRECT ANSWER: 0.4

### 9

- tag: 4.2 · Rule 6
- q: A survey shows 120 of 300 shoppers used a coupon, and of those, 90 purchased. What is P(Purchased | Coupon)?
- options: 0.30 | 0.50 | 0.75 | 0.90
- correct: 2
- explain: Conditioning on "Coupon" restricts the sample space to the 120 coupon users, of whom 90 purchased: P(Purchased | Coupon) = 90 / 120 = 0.75. "0.30" is the common mistake of dividing the joint cell by the grand total (90/300) instead of by the row total, which actually gives the joint probability P(Purchased and Coupon), not the conditional probability. "0.50" is 150/300, the overall (marginal) probability of purchasing regardless of coupon use — it ignores the "given coupon" condition entirely. "0.90" misreads the numerator 90 as if it were itself the answer, without dividing by anything.
- CORRECT ANSWER: 0.75

### 10

- tag: 4.2 · Rules 4 & 5
- q: Which pair of formulas correctly distinguishes the two addition rules?
- options: 
  0. Rule 4 always subtracts; Rule 5 never subtracts anything at all, ever, for any pair of events
  1. Rule 4 subtracts the intersection (events may overlap); Rule 5 has no intersection term because mutually exclusive events cannot overlap
  2. Rule 4 is for independent events; Rule 5 is for dependent events
  3. Rule 4 uses conditional probability; Rule 5 uses joint probability
- correct: 1
- explain: Rule 4, P(E1 or E2) = P(E1) + P(E2) − P(E1 and E2), applies to any two events and subtracts the intersection so the overlap isn't double-counted; Rule 5, P(E1 or E2) = P(E1) + P(E2), applies only to mutually exclusive events, which by definition cannot both occur, so there is no overlap to subtract. The first option is just an overly-absolute restatement that misses the actual reason (mutual exclusivity, not some blanket rule about "never subtracting"). The third option confuses mutual exclusivity with independence and dependence, which is a completely separate distinction about "and" probabilities, not "or" probabilities. The fourth option is wrong because neither addition rule uses a conditional-probability term or a joint-probability term in isolation — Rule 4 uses a joint probability as the term being subtracted, but that alone doesn't distinguish it the way the option claims.
- CORRECT ANSWER: Rule 4 subtracts the intersection (events may overlap); Rule 5 has no intersection term because mutually exclusive events cannot overlap

### 11

- qid: sa1
- topic: § 4.2 Rule 6 — Conditional Probability
- q: Of 200 employees, a contingency table shows 90 are managers and of those, 30 have an MBA. Overall, 60 employees (managers and non-managers combined) have an MBA. What is P(MBA | Manager)?
- max: 3
- required: 3
- groups: 
  0. - label: Restricts to the 90 managers
     - kws: restrict | 90 managers | given manager | given that | condition
  1. - label: Correct setup 30/90
     - kws: 30/90 | 30 / 90 | p(mba | manager) | p(mba|manager)
  2. - label: Final answer ≈ 0.333
     - kws: 1/3 | 0.333 | .333 | 33.3
- modelAnswer: "Given Manager" restricts our sample space to the 90 managers. Of those, 30 have an MBA. P(MBA | Manager) = 30 / 90 = 1/3 ≈ 0.333.

### 12

- qid: sa2
- topic: § 4.2 Rule 4 — Addition Rule
- q: A deck of 52 cards. What is P(King or Spade)?
- max: 3
- required: 3
- groups: 
  0. - label: Individual probabilities 4/52 and 13/52
     - kws: 4/52 | 13/52 | king | spade
  1. - label: Overlap: King of Spades = 1/52
     - kws: 1/52 | king of spades | double count | overlap | intersection
  2. - label: Final answer 4/13 ≈ 0.308
     - kws: 16/52 | 4/13 | 0.308 | .308 | 0.31
- modelAnswer: P(King) = 4/52. P(Spade) = 13/52. P(King and Spade) = 1/52 (the King of Spades — don't double count it). P(King or Spade) = 4/52 + 13/52 − 1/52 = 16/52 = 4/13 ≈ 0.308.

### 13

- qid: sa3
- topic: § 4.2 Complement Rule + Rule 9
- q: Two fair coins are tossed. What is the probability of getting at least one head?
- max: 3
- required: 3
- groups: 
  0. - label: Uses the complement rule
     - kws: complement | at least one head | 1 − | 1 - | 1-
  1. - label: P(no heads) = 0.25 via independence
     - kws: 0.25 | .25 | tails-tails | tt | 0.5 × 0.5 | 0.5 x 0.5
  2. - label: Final answer 0.75
     - kws: 0.75 | .75
- modelAnswer: Use the complement rule. The only way to get zero heads is Tails-Tails: P(TT) = 0.5 × 0.5 = 0.25 (independent tosses, Rule 9). P(at least 1 head) = 1 − P(no heads) = 1 − 0.25 = 0.75.
