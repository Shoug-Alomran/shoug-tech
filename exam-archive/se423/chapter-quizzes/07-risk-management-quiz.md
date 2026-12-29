# SE423 · Chapter 5 Quiz — Risk Management

Course: SE423  
Source: docs/academics/software-engineering/se423/exams/07-risk-management-quiz/07-risk-management-quiz.html

## Paper

### Multiple choice
7 points

Pick the best answer.

Q11 ptRisk types

The same developer has owned the payment module for three releases and nobody else understands its code. What kind of risk is this, and what is the best response?

( ) A) Predictable risk → mitigate with cross-training or a reserve

( ) B) Business risk → transfer it to an outside third-party vendor

( ) C) Known risk → avoid it by removing the payment module from scope

( ) D) Unknowable risk → handle it through crisis or disaster management

Q21 ptCategories

The risk that the market rejects the finished product belongs to which category?

( ) A) Technical risk

( ) B) Process risk

( ) C) Business risk

( ) D) Project risk

Q31 ptResponses

Legal counsel says the app's data-retention policy may break new regional rules, and the company has no in-house compliance expertise. What is the best classification and response?

( ) A) Business risk → avoid it by dropping the data-retention feature

( ) B) Business risk → transfer it to hired compliance experts

( ) C) Business risk → accept it passively, as legal risk is unavoidable

( ) D) Technical risk → mitigate it by adding more QA and testing cycles

Q41 ptResidual vs secondary

Hiring an outside expert to reduce a technical risk creates the new risk that the expert leaves mid-project. What is this new risk called?

( ) A) A residual risk

( ) B) A business risk

( ) C) A known risk

( ) D) A secondary risk

Q51 ptProbability scale

A risk is estimated at 65% probability. Which band of the five-point scale is it in?

( ) A) Highly likely

( ) B) About even

( ) C) Likely

( ) D) Unlikely

Q61 ptIdentification

Experts give anonymous estimates over several rounds, seeing a summary each time, until their answers converge. Which identification technique is this?

( ) A) Brainstorming

( ) B) SWOT analysis

( ) C) Root cause analysis

( ) D) Delphi technique

Q71 ptOpportunities

A firm puts its best developers on a feature to make sure it earns an early-delivery bonus. Which opportunity strategy is this?

( ) A) Share

( ) B) Exploit

( ) C) Accept

( ) D) Enhance

### True or false
5 points

Decide whether each statement is true or false.

Q81 ptDefinition

A risk is an uncertain event that can have either a positive or a negative effect on the project.

( ) True

( ) False

Q91 ptResponses

Avoiding a risk means reducing its probability or impact.

( ) True

( ) False

Q101 ptExposure

Risk exposure is the probability of the risk multiplied by the size of the loss.

( ) True

( ) False

Q111 ptPrioritization

A risk response plan should try to handle every identified risk with the same effort.

( ) True

( ) False

Q121 ptPlans

A fallback plan is used when the planned response to a risk does not work.

( ) True

( ) False

### Matching
2 points

Choose the matching item for each row.

Q132 ptsResponses

Match each threat response to an example.

Avoid
 [choose: Choose… / Set aside a contingency reserve and move on / Hold a sprint retrospective / Sign a fixed-price contract with a vendor / Drop the risky feature from scope / Add testing to lower the chance of defects]

Transfer
 [choose: Choose… / Set aside a contingency reserve and move on / Hold a sprint retrospective / Sign a fixed-price contract with a vendor / Drop the risky feature from scope / Add testing to lower the chance of defects]

Mitigate
 [choose: Choose… / Set aside a contingency reserve and move on / Hold a sprint retrospective / Sign a fixed-price contract with a vendor / Drop the risky feature from scope / Add testing to lower the chance of defects]

Accept
 [choose: Choose… / Set aside a contingency reserve and move on / Hold a sprint retrospective / Sign a fixed-price contract with a vendor / Drop the risky feature from scope / Add testing to lower the chance of defects]

One option on the right is not used.

### Ordering
2 points

Q142 ptsProcess

Put the risk management process in order.

 [choose: # / 1 / 2 / 3 / 4]
Analysis

 [choose: # / 1 / 2 / 3 / 4]
Identification

 [choose: # / 1 / 2 / 3 / 4]
Planning

 [choose: # / 1 / 2 / 3 / 4]
Monitoring

Number the steps 1 to 4.

### Calculations
1 points

Type the number, or the calculation itself.

Q151 ptExposure

A risk has a 30% probability and would delay the project by 10 weeks. What is its risk exposure?

 ____ weeks

A number or the calculation itself (like 100/10). Small rounding differences are accepted.

### Scenarios
4 points

Read each case, then answer its parts.

Q16 · Scenario · Exposure

CloudCart risks

CloudCart's risk register has three entries:

• Vendor API changes: probability 40%, impact 5 weeks

• A senior developer leaves: probability 20%, impact 8 weeks

• A new privacy law applies: probability 10%, impact 15 weeks

Q16a1 pt

What is the risk exposure of the vendor API risk?

 ____ weeks

A number or the calculation itself (like 100/10). Small rounding differences are accepted.

Q16b1 pt

Ranked by exposure, which risk should be handled first?

( ) A) The vendor API change

( ) B) All three are equal

( ) C) The new privacy law

( ) D) The developer leaving

Q16c · 2 pts

For the developer risk, name a response strategy and one concrete action for it.

____

Model answer
Mitigate: cross-train a second developer, pair on the critical code and document it, so losing one person costs much less.

### Short answer
5 points

Answer only what the question asks. Each point it asks for is worth marks.

Q17 · 2 pts

What is the difference between a residual risk and a secondary risk?

____

Model answer
Residual risk is what is left of the original risk after the response. A secondary risk is a new risk that the response itself creates.

Q18 · 3 pts

Name the three risk categories and what each one threatens.

____

Model answer
Project risks threaten the plan (schedule, cost). Technical risks threaten the quality and timeliness of the software. Business risks threaten the product's viability (market, strategy, sales, budget).

0

## Questions with answers (7)

Answer numbers count from 0, matching the numbered options.

### 1

- title: Multiple choice
- short: MCQ
- note: Pick the best answer.
- items: 
  0. - type: mcq
     - q: The same developer has owned the payment module for three releases and nobody else understands its code. What kind of risk is this, and what is the best response?
     - options: 
       0. Predictable risk → mitigate with cross-training or a reserve
       1. Known risk → avoid it by removing the payment module from scope
       2. Unknowable risk → handle it through crisis or disaster management
       3. Business risk → transfer it to an outside third-party vendor
     - why: Staff turnover is a predictable risk from past projects. Cross-training, pairing and documentation reduce its impact.
     - tag: Risk types
     - wrong: 
     - CORRECT ANSWER: Predictable risk → mitigate with cross-training or a reserve
  1. - type: mcq
     - q: The risk that the market rejects the finished product belongs to which category?
     - options: Business risk | Project risk | Technical risk | Process risk
     - why: Business risks threaten the product's viability: market, strategy, sales, management or budget.
     - tag: Categories
     - wrong: 
     - CORRECT ANSWER: Business risk
  2. - type: mcq
     - q: Legal counsel says the app's data-retention policy may break new regional rules, and the company has no in-house compliance expertise. What is the best classification and response?
     - options: 
       0. Business risk → transfer it to hired compliance experts
       1. Technical risk → mitigate it by adding more QA and testing cycles
       2. Business risk → avoid it by dropping the data-retention feature
       3. Business risk → accept it passively, as legal risk is unavoidable
     - why: It is a legal (business) risk, and contracting outside experts transfers the work to people who can handle it.
     - tag: Responses
     - wrong: 
     - CORRECT ANSWER: Business risk → transfer it to hired compliance experts
  3. - type: mcq
     - q: Hiring an outside expert to reduce a technical risk creates the new risk that the expert leaves mid-project. What is this new risk called?
     - options: A secondary risk | A residual risk | A known risk | A business risk
     - why: Secondary risks are caused by the response itself. Residual risk is what is left of the original risk.
     - tag: Residual vs secondary
     - wrong: 
     - CORRECT ANSWER: A secondary risk
  4. - type: mcq
     - q: A risk is estimated at 65% probability. Which band of the five-point scale is it in?
     - options: Likely | About even | Highly likely | Unlikely
     - why: Likely covers 60–80%. About even is 40–60%; highly likely is above 80%.
     - tag: Probability scale
     - wrong: 
     - CORRECT ANSWER: Likely
  5. - type: mcq
     - q: Experts give anonymous estimates over several rounds, seeing a summary each time, until their answers converge. Which identification technique is this?
     - options: Delphi technique | Brainstorming | SWOT analysis | Root cause analysis
     - why: The Delphi technique uses anonymous rounds so no single voice dominates.
     - tag: Identification
     - wrong: 
     - CORRECT ANSWER: Delphi technique
  6. - type: mcq
     - q: A firm puts its best developers on a feature to make sure it earns an early-delivery bonus. Which opportunity strategy is this?
     - options: Exploit | Share | Enhance | Accept
     - why: Exploit makes sure the opportunity happens. Enhance only raises its probability or impact; share brings in a partner.
     - tag: Opportunities
     - wrong: 
     - CORRECT ANSWER: Exploit

### 2

- title: True or false
- short: True/false
- note: Decide whether each statement is true or false.
- items: 
  0. - type: tf
     - q: A risk is an uncertain event that can have either a positive or a negative effect on the project.
     - a: true
     - why: Negative risks are threats, positive risks are opportunities.
     - tag: Definition
  1. - type: tf
     - q: Avoiding a risk means reducing its probability or impact.
     - a: false
     - why: That is mitigation. Avoiding removes the cause, for example by cutting the risky scope.
     - tag: Responses
  2. - type: tf
     - q: Risk exposure is the probability of the risk multiplied by the size of the loss.
     - a: true
     - why: RE = P × L, for example 25% × 4 weeks = 1 week.
     - tag: Exposure
  3. - type: tf
     - q: A risk response plan should try to handle every identified risk with the same effort.
     - a: false
     - why: Use the 80/20 rule and urgency: actively manage the top risks and keep a watch list for the rest.
     - tag: Prioritization
  4. - type: tf
     - q: A fallback plan is used when the planned response to a risk does not work.
     - a: true
     - why: Fallback plans are the backup for responses that fail.
     - tag: Plans

### 3

- title: Matching
- short: Matching
- note: Choose the matching item for each row.
- items: 
  0. - type: match
     - q: Match each threat response to an example.
     - pairs: 
       0. Avoid | Drop the risky feature from scope
       1. Transfer | Sign a fixed-price contract with a vendor
       2. Mitigate | Add testing to lower the chance of defects
       3. Accept | Set aside a contingency reserve and move on
     - extra: Hold a sprint retrospective
     - tag: Responses
     - each: 0.5

### 4

- title: Ordering
- short: Ordering
- items: 
  0. - type: order
     - q: Put the risk management process in order.
     - items: Identification | Analysis | Planning | Monitoring
     - tag: Process
     - pts: 2

### 5

- title: Calculations
- short: Calculations
- note: Type the number, or the calculation itself.
- items: 
  0. - type: num
     - q: A risk has a 30% probability and would delay the project by 10 weeks. What is its risk exposure?
     - answer: 3
     - unit: weeks
     - work: RE = 0.30 × 10 = 3 weeks.
     - tol: 0.01
     - tag: Exposure
     - pts: 1

### 6

- title: Scenarios
- short: Scenarios
- note: Read each case, then answer its parts.
- items: 
  0. - type: scenario
     - title: CloudCart risks
     - text: 
           CloudCart's risk register has three entries:
           • Vendor API changes: probability 40%, impact 5 weeks
           • A senior developer leaves: probability 20%, impact 8 weeks
           • A new privacy law applies: probability 10%, impact 15 weeks
     - parts: 
       0. - type: num
          - q: What is the risk exposure of the vendor API risk?
          - answer: 2
          - unit: weeks
          - work: 0.40 × 5 = 2 weeks.
          - tol: 0.01
          - pts: 1
       1. - type: mcq
          - q: Ranked by exposure, which risk should be handled first?
          - options: The vendor API change | The developer leaving | The new privacy law | All three are equal
          - why: Exposures: vendor 2.0, developer 1.6, privacy law 1.5 weeks.
          - wrong: 
          - CORRECT ANSWER: The vendor API change
       2. - type: short
          - q: For the developer risk, name a response strategy and one concrete action for it.
          - rubric: 
            0. 0. A strategy: mitigate, accept or transfer
               1. mitigat | accept | transfer | reduce
            1. 0. A concrete action
               1. 0. cross-train
                  1. cross train
                  2. document
                  3. pair
                  4. knowledge transfer
                  5. backup
                  6. back-up
                  7. shadow
                  8. retention
                  9. bonus
                  10. contingency
                  11. reserve
                  12. hire
          - model: Mitigate: cross-train a second developer, pair on the critical code and document it, so losing one person costs much less.
          - rows: 3
     - tag: Exposure

### 7

- title: Short answer
- short: Short answer
- note: Answer only what the question asks. Each point it asks for is worth marks.
- items: 
  0. - type: short
     - q: What is the difference between a residual risk and a secondary risk?
     - rubric: 
       0. 0. Residual: what remains of the risk after the response
          1. remain | left | leftover | after the response | still exist
       1. 0. Secondary: a new risk caused by the response
          1. new risk | caused by | created by | arise | result of | because of the response | from the response
     - model: Residual risk is what is left of the original risk after the response. A secondary risk is a new risk that the response itself creates.
     - rows: 3
  1. - type: short
     - q: Name the three risk categories and what each one threatens.
     - rubric: 
       0. 0. Project risk: the plan, schedule or cost
          1. project risk | project
       1. 0. Technical risk: quality or timeliness of the software
          1. technical
       2. 0. Business risk: the product's viability
          1. business
     - model: Project risks threaten the plan (schedule, cost). Technical risks threaten the quality and timeliness of the software. Business risks threaten the product's viability (market, strategy, sales, budget).
     - rows: 3
