# FIN472 Practice Major Exam | Shoug's Digital Garden

Course: FIN472  
Source: docs/academics/business/fin472/exams/practice-major/practice-major.html

## Paper

### Multiple choice
5 points

Pick the best answer.

Q11 ptRisk

A stock's variance is 0.10 and its systematic variance is 0.08. What does this say about it?

( ) A) Its risk can be fully diversified

( ) B) Most of its risk comes from the market

( ) C) Its beta must be below 0

( ) D) Most of its risk is specific to the firm

Q21 ptBeta

A portfolio's beta is best described as which of these?

( ) A) The simple sum of all of its betas

( ) B) The square root of its variance

( ) C) The highest beta that it contains

( ) D) The weighted average of its betas

Q31 ptRolling beta

A gold fund's rolling beta falls close to zero in a crisis. Which use of rolling beta does this support?

( ) A) Transaction reporting

( ) B) Data entry

( ) C) Diversification strategy

( ) D) Model interpretability

Q41 ptFrontier

Two portfolios have the same volatility. Which one can be on the efficient frontier?

( ) A) The one with more return

( ) B) The one with more bonds

( ) C) Either one of them

( ) D) The one with fewer assets

Q51 ptAI

Which input would an AI model add that a traditional mean-variance model lacks?

( ) A) News and social media data

( ) B) Average returns from the past

( ) C) Asset weights

( ) D) Past variances

### True or false
3 points

Decide whether each statement is true or false.

Q61 ptFormulas

If two stocks both have a beta of zero, the single-index model gives them zero covariance.

( ) True

( ) False

Q71 ptSharpe

A higher Sharpe ratio always means a higher return.

( ) True

( ) False

Q81 ptRolling beta

Missing return data can make a beta estimate unreliable.

( ) True

( ) False

### Matching
2 points

Choose the matching item for each row.

Q92 ptsFormulas

Match each formula to what it gives.

βi²σM²
 [choose: Choose… / Sharpe ratio / Systematic variance / Complete portfolio risk / Covariance of two stocks]

βiβjσM²
 [choose: Choose… / Sharpe ratio / Systematic variance / Complete portfolio risk / Covariance of two stocks]

(E(rp) − rf) ÷ σp
 [choose: Choose… / Sharpe ratio / Systematic variance / Complete portfolio risk / Covariance of two stocks]

y × σp
 [choose: Choose… / Sharpe ratio / Systematic variance / Complete portfolio risk / Covariance of two stocks]

### Ordering
2 points

Q102 ptsRolling beta

Put the rolling beta procedure in order.

 [choose: # / 1 / 2 / 3 / 4 / 5]
Plot the series of betas

 [choose: # / 1 / 2 / 3 / 4 / 5]
Shift the window forward

 [choose: # / 1 / 2 / 3 / 4 / 5]
Calculate beta in the first window

 [choose: # / 1 / 2 / 3 / 4 / 5]
Choose the window length

 [choose: # / 1 / 2 / 3 / 4 / 5]
Recalculate beta

Number the steps 1 to 5.

### Scenarios
10 points

Read each case, then answer its parts.

Q11 · Scenario · Beta

Lab data

Over five days a stock returned 3, −1, 5, 0 and 3 percent. The market returned 1, −1, 3, 0 and 2 percent. Use sample statistics (divide by n − 1).

Q11a1 pt

What is the stock's mean return, in percent?

 ____ %

A number or the calculation itself (like 100/10). Small rounding differences are accepted.

Q11b1 pt

What is the market's sample variance?

 ____

A number or the calculation itself (like 100/10). Small rounding differences are accepted.

Q11c1 pt

What is the sample covariance?

 ____

A number or the calculation itself (like 100/10). Small rounding differences are accepted.

Q11d1 pt

What is beta?

 ____

A number or the calculation itself (like 100/10). Small rounding differences are accepted.

Q11e1 pt

The stock's sample variance is 6. What is its unsystematic variance?

 ____

A number or the calculation itself (like 100/10). Small rounding differences are accepted.

Q12 · Scenario · Portfolio

Build a client portfolio

Fund S: expected return 14%, volatility 25%. Fund B: expected return 6%, volatility 8%. Covariance 0.004. The risk-free rate is 3%. The manager holds 50% in each fund.

Q12a1 pt

What is the portfolio's expected return, in percent?

 ____ %

A number or the calculation itself (like 100/10). Small rounding differences are accepted.

Q12b1 pt

What is its variance, as a decimal?

 ____

A number or the calculation itself (like 100/10). Small rounding differences are accepted.

Q12c1 pt

What is its Sharpe ratio?

 ____

A number or the calculation itself (like 100/10). Small rounding differences are accepted.

Q12d · 2 pts

The client accepts only 7% volatility. What should the manager do with the risk-free asset, and what happens to the Sharpe ratio?

____

Model answer
Hold about half (7 ÷ 13.87 = 50%) in the risky portfolio and the rest in the risk-free asset. The Sharpe ratio stays the same.

### Short answer
5 points

Answer only what the question asks. Each point it asks for is worth marks.

Q13 · Risk · 2 pts

A company has a low beta but its stock swings widely. Explain how this is possible.

____

Model answer
Beta measures only systematic risk. The swings come from high unsystematic, firm-specific risk.

Q14 · AI · 3 pts

Name three challenges of AI-augmented portfolio optimization.

____

Model answer
Any three of: data quality and consistency, model interpretability, regulatory compliance, infrastructure requirements, talent acquisition and retention.

0

## Questions with answers (6)

Answer numbers count from 0, matching the numbered options.

### 1

- title: Multiple choice
- short: MCQ
- note: Pick the best answer.
- items: 
  0. - type: mcq
     - q: A stock's variance is 0.10 and its systematic variance is 0.08. What does this say about it?
     - options: 
       0. Most of its risk comes from the market
       1. Most of its risk is specific to the firm
       2. Its beta must be below 0
       3. Its risk can be fully diversified
     - why: 0.08 ÷ 0.10 = 80% is systematic.
     - tag: Risk
     - wrong: 
     - CORRECT ANSWER: Most of its risk comes from the market
  1. - type: mcq
     - q: A portfolio's beta is best described as which of these?
     - options: 
       0. The weighted average of its betas
       1. The simple sum of all of its betas
       2. The highest beta that it contains
       3. The square root of its variance
     - why: Portfolio beta depends on the average beta of the securities.
     - tag: Beta
     - wrong: 
     - CORRECT ANSWER: The weighted average of its betas
  2. - type: mcq
     - q: A gold fund's rolling beta falls close to zero in a crisis. Which use of rolling beta does this support?
     - options: Diversification strategy | Model interpretability | Data entry | Transaction reporting
     - why: It shows when the asset offers diversification benefits.
     - tag: Rolling beta
     - wrong: 
     - CORRECT ANSWER: Diversification strategy
  3. - type: mcq
     - q: Two portfolios have the same volatility. Which one can be on the efficient frontier?
     - options: 
       0. The one with more return
       1. The one with fewer assets
       2. The one with more bonds
       3. Either one of them
     - why: At each volatility, only the maximum return is efficient.
     - tag: Frontier
     - wrong: 
     - CORRECT ANSWER: The one with more return
  4. - type: mcq
     - q: Which input would an AI model add that a traditional mean-variance model lacks?
     - options: News and social media data | Average returns from the past | Past variances | Asset weights
     - why: Alternative data is one of AI's additions.
     - tag: AI
     - wrong: 
     - CORRECT ANSWER: News and social media data

### 2

- title: True or false
- short: True/false
- note: Decide whether each statement is true or false.
- items: 
  0. - type: tf
     - q: If two stocks both have a beta of zero, the single-index model gives them zero covariance.
     - a: true
     - why: Cov = βi × βj × σM² = 0.
     - tag: Formulas
  1. - type: tf
     - q: A higher Sharpe ratio always means a higher return.
     - a: false
     - why: It means a higher excess return per unit of risk.
     - tag: Sharpe
  2. - type: tf
     - q: Missing return data can make a beta estimate unreliable.
     - a: true
     - why: Data quality is one of the listed challenges.
     - tag: Rolling beta

### 3

- title: Matching
- short: Matching
- note: Choose the matching item for each row.
- items: 
  0. - type: match
     - q: Match each formula to what it gives.
     - pairs: 
       0. βi²σM² | Systematic variance
       1. βiβjσM² | Covariance of two stocks
       2. (E(rp) − rf) ÷ σp | Sharpe ratio
       3. y × σp | Complete portfolio risk
     - extra: 
     - tag: Formulas
     - each: 0.5

### 4

- title: Ordering
- short: Ordering
- items: 
  0. - type: order
     - q: Put the rolling beta procedure in order.
     - items: 
       0. Choose the window length
       1. Calculate beta in the first window
       2. Shift the window forward
       3. Recalculate beta
       4. Plot the series of betas
     - tag: Rolling beta
     - pts: 2

### 5

- title: Scenarios
- short: Scenarios
- note: Read each case, then answer its parts.
- items: 
  0. - type: scenario
     - title: Lab data
     - text: Over five days a stock returned 3, −1, 5, 0 and 3 percent. The market returned 1, −1, 3, 0 and 2 percent. Use sample statistics (divide by n − 1).
     - parts: 
       0. - type: num
          - q: What is the stock's mean return, in percent?
          - answer: 2
          - unit: %
          - work: (3 − 1 + 5 + 0 + 3) ÷ 5 = 2
          - pts: 1
       1. - type: num
          - q: What is the market's sample variance?
          - answer: 2.5
          - work: Mean 1. Squares 0 + 4 + 4 + 1 + 1 = 10; 10 ÷ 4 = 2.5
          - tol: 0.03
          - pts: 1
       2. - type: num
          - q: What is the sample covariance?
          - answer: 3.75
          - work: Products: (1)(0) + (−3)(−2) + (3)(2) + (−2)(−1) + (1)(1) = 15; 15 ÷ 4 = 3.75
          - tol: 0.04
          - pts: 1
       3. - type: num
          - q: What is beta?
          - answer: 1.5
          - work: 3.75 ÷ 2.5 = 1.5
          - tol: 0.02
          - pts: 1
       4. - type: num
          - q: The stock's sample variance is 6. What is its unsystematic variance?
          - answer: 0.375
          - work: 6 − 1.5² × 2.5 = 6 − 5.625 = 0.375
          - tol: 0.01
          - pts: 1
     - tag: Beta
  1. - type: scenario
     - title: Build a client portfolio
     - text: Fund S: expected return 14%, volatility 25%. Fund B: expected return 6%, volatility 8%. Covariance 0.004. The risk-free rate is 3%. The manager holds 50% in each fund.
     - parts: 
       0. - type: num
          - q: What is the portfolio's expected return, in percent?
          - answer: 10
          - unit: %
          - work: 0.5 × 14 + 0.5 × 6 = 10%
          - tol: 0.05
          - pts: 1
       1. - type: num
          - q: What is its variance, as a decimal?
          - answer: 0.0192
          - work: 0.25 × 0.0625 + 0.25 × 0.0064 + 2 × 0.25 × 0.004 = 0.015625 + 0.0016 + 0.002 = 0.019225
          - tol: 0.0004
          - pts: 1
       2. - type: num
          - q: What is its Sharpe ratio?
          - answer: 0.505
          - work: √0.019225 = 13.87%; (10 − 3) ÷ 13.87 = 0.50
          - tol: 0.015
          - pts: 1
       3. - type: short
          - q: The client accepts only 7% volatility. What should the manager do with the risk-free asset, and what happens to the Sharpe ratio?
          - rubric: 
            0. 0. Put part of the money in the risk-free asset (about half)
               1. risk-free | risk free | half | 50 | lower y | reduce
            1. 0. Sharpe ratio stays the same
               1. same | unchanged | not change | constant
          - model: Hold about half (7 ÷ 13.87 = 50%) in the risky portfolio and the rest in the risk-free asset. The Sharpe ratio stays the same.
          - rows: 3
     - tag: Portfolio

### 6

- title: Short answer
- short: Short answer
- note: Answer only what the question asks. Each point it asks for is worth marks.
- items: 
  0. - type: short
     - q: A company has a low beta but its stock swings widely. Explain how this is possible.
     - rubric: 
       0. 0. Beta measures only market risk
          1. market risk | systematic | only the market | market part
       1. 0. Firm-specific risk is high
          1. unsystematic | specific | company | firm
     - model: Beta measures only systematic risk. The swings come from high unsystematic, firm-specific risk.
     - tag: Risk
     - rows: 3
  1. - type: short
     - q: Name three challenges of AI-augmented portfolio optimization.
     - rubric: 
       0. 0. Data quality
          1. data
       1. 0. Interpretability
          1. interpret | explain | black box
       2. 0. Regulation
          1. regulat | complian
       3. 0. Infrastructure
          1. infrastruct | computing | system
       4. 0. Talent
          1. talent | staff | skill | people
     - model: Any three of: data quality and consistency, model interpretability, regulatory compliance, infrastructure requirements, talent acquisition and retention.
     - need: 3
     - tag: AI
     - rows: 3
