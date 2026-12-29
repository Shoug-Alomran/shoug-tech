# FIN432 Topic 1 Quiz: AI: Types of Data and Learning | Shoug's Digital Garden

Course: FIN432  
Source: docs/academics/business/fin432/exams/01-ai-types-of-data-and-learning-quiz/ai-types-of-data-and-learning-quiz.html

## Paper

### Multiple choice
12 points

Pick the best answer.

Q11 ptData types

An analyst opens a file with 25 years of daily closing prices, one row per day. What type of data is it?

( ) A) Unlabelled audio

( ) B) Semi-structured

( ) C) Unstructured

( ) D) Structured

Q21 ptData types

A bank stores recordings of customer calls and wants to learn which callers sound angry. What type of data are the recordings?

( ) A) Semi-structured

( ) B) Unstructured

( ) C) Structured

( ) D) Relational

Q31 ptData types

A payment company receives each transaction as a JSON message with nested fields. What type of data is it?

( ) A) Semi-structured

( ) B) Continuous

( ) C) Structured

( ) D) Unstructured

Q41 ptLearning types

A lender has 10,000 past loans, each marked repaid or defaulted, and wants to predict new ones. Which learning fits?

( ) A) Association

( ) B) Unsupervised

( ) C) Supervised

( ) D) Reinforcement

Q51 ptLearning types

A broker wants to discover natural groups among its clients, with no groups decided in advance. Which method fits?

( ) A) Regression

( ) B) Clustering

( ) C) Reinforcement

( ) D) Classification

Q61 ptLearning types

A program changes its stock positions daily and is scored by the profit or loss each change produces. Which learning fits?

( ) A) Supervised

( ) B) Unsupervised

( ) C) Logistic

( ) D) Reinforcement

Q71 ptReinforcement learning

In a trading agent, inflation and the current market trend belong to which element?

( ) A) The goal

( ) B) The reward

( ) C) The state

( ) D) The action

Q81 ptCleaning

A firm was delisted six years ago, so its recent prices are all blank. What does the class recommend?

( ) A) Copy the last price

( ) B) Remove the firm

( ) C) Fill with zeros

( ) D) Fill with the mode

Q91 ptCleaning

Which method finds a value that lies unusually far from the mean?

( ) A) Imputation

( ) B) Z-score

( ) C) One-hot encoding

( ) D) Label encoding

Q101 ptModels

Which regression suits a target that can only be spam or not spam?

( ) A) Logistic

( ) B) Polynomial

( ) C) Simple linear

( ) D) Multiple linear

Q111 ptFit

A stock price model includes ten factors, several with no known link to prices, and does badly on new data. What is the problem?

( ) A) Underfitting

( ) B) Low bias in the news

( ) C) Overfitting

( ) D) Missing data

Q121 ptEvaluation

A hospital test must miss as few sick patients as possible. Which measure should it maximize?

( ) A) Precision

( ) B) Learning rate

( ) C) Recall

( ) D) R-squared

### True or false
6 points

Decide whether each statement is true or false.

Q131 ptAI family

Every deep learning model is also a machine learning model.

( ) True

( ) False

Q141 ptTransformation

Normalization rescales a feature to a mean of 0 and a standard deviation of 1.

( ) True

( ) False

Q151 ptFit

Pruning is the usual fix for an overfitted decision tree.

( ) True

( ) False

Q161 ptDeployment

Kubernetes packs one application into a container, and Docker manages many containers.

( ) True

( ) False

Q171 ptTuning

A larger learning rate can overshoot the best weights.

( ) True

( ) False

Q181 ptCleaning

Removing every row with a blank cell is always the best way to clean data.

( ) True

( ) False

### Matching
4 points

Choose the matching item for each row.

Q192 ptsLearning types

Match each task to the learning type.

Predict next year's house price
 [choose: Choose… / Supervised / Reinforcement / Supervised / Unsupervised]

Find products often bought together
 [choose: Choose… / Supervised / Reinforcement / Supervised / Unsupervised]

Teach a robot to walk by trial and error
 [choose: Choose… / Supervised / Reinforcement / Supervised / Unsupervised]

Sort emails into spam and not spam using past examples
 [choose: Choose… / Supervised / Reinforcement / Supervised / Unsupervised]

Q202 ptsPreprocessing

Match each problem to its fix.

Blank cells in a price column
 [choose: Choose… / Imputation / One-hot encoding / Scaling / Regularization / Clustering]

Income values far larger than age values
 [choose: Choose… / Imputation / One-hot encoding / Scaling / Regularization / Clustering]

Text categories such as male and female
 [choose: Choose… / Imputation / One-hot encoding / Scaling / Regularization / Clustering]

A regression with irrelevant variables
 [choose: Choose… / Imputation / One-hot encoding / Scaling / Regularization / Clustering]

One option on the right is not used.

### Ordering
2 points

Q212 ptsDeployment

Put the deployment steps from the class notes in order.

 [choose: # / 1 / 2 / 3 / 4 / 5 / 6]
Match the model to the data

 [choose: # / 1 / 2 / 3 / 4 / 5 / 6]
Cross-validate the result

 [choose: # / 1 / 2 / 3 / 4 / 5 / 6]
Train the model

 [choose: # / 1 / 2 / 3 / 4 / 5 / 6]
Test the model

 [choose: # / 1 / 2 / 3 / 4 / 5 / 6]
Set the hyperparameters

 [choose: # / 1 / 2 / 3 / 4 / 5 / 6]
Deploy the model

Number the steps 1 to 6.

### Calculations
6 points

Type the number, or the calculation itself.

Q222 ptsEvaluation

A fraud model flags 80 payments. 60 are really fraud. What is its precision, in percent?

 ____ %

A number or the calculation itself (like 100/10). Small rounding differences are accepted.

Q232 ptsEvaluation

There were 100 real fraud cases and the model caught 60. What is its recall, in percent?

 ____ %

A number or the calculation itself (like 100/10). Small rounding differences are accepted.

Q242 ptsCleaning

A return of 14% comes from data with a mean of 5% and a standard deviation of 4%. What is its z-score?

 ____

A number or the calculation itself (like 100/10). Small rounding differences are accepted.

### Scenarios
8 points

Read each case, then answer its parts.

Q25 · Scenario · Data + learning

Rimal Bank

Rimal Bank wants to know how the public feels about its new app. It collects 40,000 comments from social media. Nobody has labelled them as positive or negative.

Q25a1 pt

What type of data are the comments?

( ) A) Structured

( ) B) Semi-structured

( ) C) Numerical

( ) D) Unstructured

Q25b1 pt

Which learning type fits, given how the comments arrive?

( ) A) Unsupervised

( ) B) Regression

( ) C) Supervised

( ) D) Reinforcement

Q25c · 2 pts

Name the technique that reads the feeling in the comments, and the AI field it belongs to.

____

Model answer
Sentiment analysis, which is part of natural language processing (NLP).

Q26 · Scenario · Data + learning

Huda's portfolio

Huda is 24, wants high capital gains and accepts large losses. Her system monitors the market, trades daily and learns from each profit or loss. The market has started to fall and her small caps are losing money.

Q26a1 pt

Which risk profile does Huda have?

( ) A) Risk-taker

( ) B) Risk-free

( ) C) Risk-neutral

( ) D) Risk-averse

Q26b1 pt

What signal does the losing position give, under the rule from class?

( ) A) Hold

( ) B) Wait for a label

( ) C) Buy

( ) D) Sell

Q26c · 2 pts

Which learning type is this, and which data type does it mainly use?

____

Model answer
Reinforcement learning, which mainly uses structured data because buy, sell and hold decisions need clear numbers.

### Short answer
3 points

Answer only what the question asks. Each point it asks for is worth marks.

Q27 · Fit · 2 pts

A stock price model uses only one variable. Name the problem and the fix.

____

Model answer
It's underfitting: the model is too simple. Add the other relevant factors.

Q28 · Cleaning · 1 pt

Why might the median be a better fill than the mean when a column has extreme values?

____

Model answer
Extreme values pull the mean towards them, while the median, the middle value, barely changes.

0

## Questions with answers (7)

Answer numbers count from 0, matching the numbered options.

### 1

- title: Multiple choice
- short: MCQ
- note: Pick the best answer.
- items: 
  0. - type: mcq
     - q: An analyst opens a file with 25 years of daily closing prices, one row per day. What type of data is it?
     - options: Structured | Unstructured | Semi-structured | Unlabelled audio
     - why: Rows and columns of numbers are structured.
     - tag: Data types
     - wrong: 
     - CORRECT ANSWER: Structured
  1. - type: mcq
     - q: A bank stores recordings of customer calls and wants to learn which callers sound angry. What type of data are the recordings?
     - options: Unstructured | Structured | Semi-structured | Relational
     - why: Audio has no predefined model, so it needs AI tools to analyze.
     - tag: Data types
     - wrong: 
     - CORRECT ANSWER: Unstructured
  2. - type: mcq
     - q: A payment company receives each transaction as a JSON message with nested fields. What type of data is it?
     - options: Semi-structured | Unstructured | Structured | Continuous
     - why: JSON has tags that organize it, but not a fixed table.
     - tag: Data types
     - wrong: 
     - CORRECT ANSWER: Semi-structured
  3. - type: mcq
     - q: A lender has 10,000 past loans, each marked repaid or defaulted, and wants to predict new ones. Which learning fits?
     - options: Supervised | Unsupervised | Reinforcement | Association
     - why: The outcome of each past loan is known, so the data is labelled.
     - tag: Learning types
     - wrong: 
     - CORRECT ANSWER: Supervised
  4. - type: mcq
     - q: A broker wants to discover natural groups among its clients, with no groups decided in advance. Which method fits?
     - options: Clustering | Regression | Classification | Reinforcement
     - why: Clustering finds groups in unlabelled data.
     - tag: Learning types
     - wrong: 
     - CORRECT ANSWER: Clustering
  5. - type: mcq
     - q: A program changes its stock positions daily and is scored by the profit or loss each change produces. Which learning fits?
     - options: Reinforcement | Supervised | Unsupervised | Logistic
     - why: It learns from rewards and penalties after each action.
     - tag: Learning types
     - wrong: 
     - CORRECT ANSWER: Reinforcement
  6. - type: mcq
     - q: In a trading agent, inflation and the current market trend belong to which element?
     - options: The state | The action | The reward | The goal
     - why: The state describes the situation now.
     - tag: Reinforcement learning
     - wrong: 
     - CORRECT ANSWER: The state
  7. - type: mcq
     - q: A firm was delisted six years ago, so its recent prices are all blank. What does the class recommend?
     - options: Remove the firm | Fill with the mode | Copy the last price | Fill with zeros
     - why: Filling six years would invent data, so this is the case where removing is justified.
     - tag: Cleaning
     - wrong: 
     - CORRECT ANSWER: Remove the firm
  8. - type: mcq
     - q: Which method finds a value that lies unusually far from the mean?
     - options: Z-score | One-hot encoding | Label encoding | Imputation
     - why: The z-score counts standard deviations from the mean.
     - tag: Cleaning
     - wrong: 
     - CORRECT ANSWER: Z-score
  9. - type: mcq
     - q: Which regression suits a target that can only be spam or not spam?
     - options: Logistic | Simple linear | Multiple linear | Polynomial
     - why: Logistic regression handles a yes/no outcome coded 0 and 1.
     - tag: Models
     - wrong: 
     - CORRECT ANSWER: Logistic
  10. - type: mcq
     - q: A stock price model includes ten factors, several with no known link to prices, and does badly on new data. What is the problem?
     - options: Overfitting | Underfitting | Missing data | Low bias in the news
     - why: Irrelevant factors add noise that doesn't generalize.
     - tag: Fit
     - wrong: 
     - CORRECT ANSWER: Overfitting
  11. - type: mcq
     - q: A hospital test must miss as few sick patients as possible. Which measure should it maximize?
     - options: Recall | Precision | Learning rate | R-squared
     - why: Recall is the share of real cases that were caught.
     - tag: Evaluation
     - wrong: 
     - CORRECT ANSWER: Recall

### 2

- title: True or false
- short: True/false
- note: Decide whether each statement is true or false.
- items: 
  0. - type: tf
     - q: Every deep learning model is also a machine learning model.
     - a: true
     - why: Deep learning is a subset of machine learning.
     - tag: AI family
  1. - type: tf
     - q: Normalization rescales a feature to a mean of 0 and a standard deviation of 1.
     - a: false
     - why: That's standardization. Normalization gives a 0 to 1 range.
     - tag: Transformation
  2. - type: tf
     - q: Pruning is the usual fix for an overfitted decision tree.
     - a: true
     - why: It removes branches that add little predictive power.
     - tag: Fit
  3. - type: tf
     - q: Kubernetes packs one application into a container, and Docker manages many containers.
     - a: false
     - why: It's the other way round: Docker makes the container, Kubernetes orchestrates.
     - tag: Deployment
  4. - type: tf
     - q: A larger learning rate can overshoot the best weights.
     - a: true
     - why: Steps of 0.1 are faster than 0.01 but may jump past the optimum.
     - tag: Tuning
  5. - type: tf
     - q: Removing every row with a blank cell is always the best way to clean data.
     - a: false
     - why: Remove only when the missing values are minimal and non-critical.
     - tag: Cleaning

### 3

- title: Matching
- short: Matching
- note: Choose the matching item for each row.
- items: 
  0. - type: match
     - q: Match each task to the learning type.
     - pairs: 
       0. Predict next year's house price | Supervised
       1. Find products often bought together | Unsupervised
       2. Teach a robot to walk by trial and error | Reinforcement
       3. Sort emails into spam and not spam using past examples | Supervised
     - extra: 
     - tag: Learning types
     - each: 0.5
  1. - type: match
     - q: Match each problem to its fix.
     - pairs: 
       0. Blank cells in a price column | Imputation
       1. Income values far larger than age values | Scaling
       2. Text categories such as male and female | One-hot encoding
       3. A regression with irrelevant variables | Regularization
     - extra: Clustering
     - tag: Preprocessing
     - each: 0.5

### 4

- title: Ordering
- short: Ordering
- items: 
  0. - type: order
     - q: Put the deployment steps from the class notes in order.
     - items: 
       0. Match the model to the data
       1. Set the hyperparameters
       2. Train the model
       3. Test the model
       4. Cross-validate the result
       5. Deploy the model
     - tag: Deployment
     - pts: 2

### 5

- title: Calculations
- short: Calculations
- note: Type the number, or the calculation itself.
- items: 
  0. - type: num
     - q: A fraud model flags 80 payments. 60 are really fraud. What is its precision, in percent?
     - answer: 75
     - unit: %
     - work: 60 ÷ 80 = 75%
     - tag: Evaluation
     - pts: 2
  1. - type: num
     - q: There were 100 real fraud cases and the model caught 60. What is its recall, in percent?
     - answer: 60
     - unit: %
     - work: 60 ÷ 100 = 60%
     - tag: Evaluation
     - pts: 2
  2. - type: num
     - q: A return of 14% comes from data with a mean of 5% and a standard deviation of 4%. What is its z-score?
     - answer: 2.25
     - work: (14 − 5) ÷ 4 = 2.25
     - tol: 0.02
     - tag: Cleaning
     - pts: 2

### 6

- title: Scenarios
- short: Scenarios
- note: Read each case, then answer its parts.
- items: 
  0. - type: scenario
     - title: Rimal Bank
     - text: Rimal Bank wants to know how the public feels about its new app. It collects 40,000 comments from social media. Nobody has labelled them as positive or negative.
     - parts: 
       0. - type: mcq
          - q: What type of data are the comments?
          - options: Unstructured | Structured | Semi-structured | Numerical
          - why: They're free text with no predefined model.
          - wrong: 
          - CORRECT ANSWER: Unstructured
       1. - type: mcq
          - q: Which learning type fits, given how the comments arrive?
          - options: Unsupervised | Supervised | Reinforcement | Regression
          - why: The comments are unlabelled, so the system looks for patterns.
          - wrong: 
          - CORRECT ANSWER: Unsupervised
       2. - type: short
          - q: Name the technique that reads the feeling in the comments, and the AI field it belongs to.
          - rubric: 
            0. 0. Sentiment analysis
               1. sentiment
            1. 0. Natural language processing
               1. nlp | natural language
          - model: Sentiment analysis, which is part of natural language processing (NLP).
          - rows: 3
     - tag: Data + learning
  1. - type: scenario
     - title: Huda's portfolio
     - text: Huda is 24, wants high capital gains and accepts large losses. Her system monitors the market, trades daily and learns from each profit or loss. The market has started to fall and her small caps are losing money.
     - parts: 
       0. - type: mcq
          - q: Which risk profile does Huda have?
          - options: Risk-taker | Risk-averse | Risk-neutral | Risk-free
          - why: She accepts large losses for a chance at high gains.
          - wrong: 
          - CORRECT ANSWER: Risk-taker
       1. - type: mcq
          - q: What signal does the losing position give, under the rule from class?
          - options: Sell | Buy | Hold | Wait for a label
          - why: A loss is a penalty, and a penalty is a sell signal.
          - wrong: 
          - CORRECT ANSWER: Sell
       2. - type: short
          - q: Which learning type is this, and which data type does it mainly use?
          - rubric: 
            0. 0. Reinforcement learning
               1. reinforce
            1. 0. Structured data
               1. structured
          - model: Reinforcement learning, which mainly uses structured data because buy, sell and hold decisions need clear numbers.
          - rows: 3
     - tag: Data + learning

### 7

- title: Short answer
- short: Short answer
- note: Answer only what the question asks. Each point it asks for is worth marks.
- items: 
  0. - type: short
     - q: A stock price model uses only one variable. Name the problem and the fix.
     - rubric: 
       0. 0. Underfitting / too simple
          1. underfit | too simple
       1. 0. Add relevant factors
          1. add | include | more factor | more variable | relevant
     - model: It's underfitting: the model is too simple. Add the other relevant factors.
     - tag: Fit
     - rows: 3
  1. - type: short
     - q: Why might the median be a better fill than the mean when a column has extreme values?
     - rubric: 
       0. 0. The mean is pulled by outliers, the median isn't
          1. outlier | extreme | pull | skew | affected | resist | influenc
     - model: Extreme values pull the mean towards them, while the median, the middle value, barely changes.
     - tag: Cleaning
     - rows: 3
