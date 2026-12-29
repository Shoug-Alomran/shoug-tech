@head Topic 1
@title AI: Types of Data and Learning
@sources topic-1-ai-types-of-data-and-learning
@count 40
@tldr AI learns from three types of data (structured, unstructured, semi-structured) in three ways (supervised, unsupervised, reinforcement), and a model is only as good as the cleaning, tuning, testing and evaluation around it.
@why This is the core of Major 1. The class notes at the end of the PDF (pages 26-40) record a clear exam alert: you'll get a **short story** and must say **which type of data** and **which type of learning** fit it. No "define X" questions, so practise explaining and applying.
@connect Topic 2 takes the same tools and connects them to finance theory (CAPM, utility, portfolio theory). Reinforcement learning's "state, action, reward" comes back in Topic 4, Algorithmic Trading.
@goals
- Classify any piece of financial information as structured, unstructured or semi-structured
- Choose supervised, unsupervised or reinforcement learning for a scenario and justify it
- Explain how to clean, transform and engineer features from data
- Choose between linear, multiple and logistic regression and decision trees
- Tell overfitting from underfitting and name the fix for each
- Calculate accuracy, precision and recall from counts
- Put the deployment steps in order
@vocab
Artificial intelligence (AI) | Machines simulating human intelligence: learning, reasoning and self-correction.
Machine learning (ML) | A subset of AI that learns from data and improves without being explicitly programmed.
Deep learning | A subset of ML that uses neural networks with many layers.
Natural language processing (NLP) | AI that works with human language, such as chatbots and sentiment analysis.
Sentiment analysis | Using AI to read words and decide whether the feeling is positive or negative.
Structured data | Data in rows and columns, such as a price table in Excel or SQL.
Unstructured data | Data with no predefined model, such as news text, images, audio or video.
Semi-structured data | Data that isn't a table but has tags or markers, such as JSON, XML, HTML or an email.
Labelled data | Examples where the correct output is already known and attached.
Supervised learning | Learning from labelled data to predict an outcome.
Unsupervised learning | Finding hidden patterns or groups in unlabelled data.
Reinforcement learning | An agent learning by trial and error from rewards and penalties.
Imputation | Filling a missing value with the mean, median, mode or a predicted value.
Outlier | A value far from the rest, often found with a z-score.
Feature engineering | Using domain knowledge to create or change input variables so the model predicts better.
Overfitting | The model is too complex and captures noise, so it generalizes poorly.
Underfitting | The model is too simple and misses the real trend.
Regularization | A penalty for complexity that reduces irrelevant variables in a regression.
Pruning | Cutting decision tree branches that add little predictive power.
Hyperparameter | A setting chosen before training, such as the learning rate or the number of trees.
Precision | Of everything flagged positive, the share that really is positive.
Recall | Of everything really positive, the share the model caught.
Cross-validation | Checking a model on several subsets of the data so the result is robust.
@map
2-3 | What AI is; machine learning, deep learning, NLP | MEMORIZE | How the terms nest inside each other
4-7 | Structured, unstructured, semi-structured data | MEMORIZE | Classify the data in a story
8-14 | Supervised, unsupervised, reinforcement learning | MEMORIZE | Choose the learning type in a story
15-16 | Preprocessing and data cleaning | MEMORIZE | Impute, remove, flag, z-score
17-18 | Scaling, encoding, feature engineering | MEMORIZE | Normalize vs. standardize
19 | Regression and decision trees | MEMORIZE | Which model for which target
20 | Accuracy, precision, recall, cross-validation | WRITE | Calculate from counts
21-22 | Overfitting, underfitting, hyperparameters | MEMORIZE | Problem and matching fix
23-25 | Deployment, challenges, ethics | MEMORIZE | Order of the steps
26-40 | Typed class notes with the exam alert | MEMORIZE | Scenario answers and finance examples

## The AI family | Slides 2-3 | know

**Artificial intelligence** is the simulation of human intelligence processes by machines, especially computer systems. Three processes are named on the slide: **learning, reasoning and self-correction**.

The other terms nest inside it:

::graph AI is the umbrella | directed
n A 250 20 Artificial intelligence *
n M 130 110 Machine learning
n N 400 110 Natural language\nprocessing
n D 130 200 Deep learning
e A M
e A N
e M D
::

- **Machine learning** learns patterns from data and improves over time without being explicitly programmed. Uses: image and speech recognition, predictive analytics, recommendation systems.
- **Deep learning** is a subset of machine learning that uses neural networks with **many layers**. Uses: image generation, language processing, gaming, autonomous driving.
- **NLP** handles the interaction between computers and human language. Uses: chatbots, virtual assistants, sentiment analysis, translation.

::example Chatbot vs. Erica
A basic company chatbot answers questions about product features. Bank of America's virtual assistant **Erica** was the class example of something deeper: you give it your risk profile, income and financial status, and it suggests what to invest in.
::
::trap Deep learning isn't a synonym for machine learning
All deep learning is machine learning, but not all machine learning is deep. A linear regression is machine learning with no neural network at all.
::
::key
- AI simulates learning, reasoning and self-correction
- ML sits inside AI, and deep learning sits inside ML
- NLP is the tool for words: news, comments, opinions
::

## The three types of data | Slides 4-7 | must

Ask one question: **is it numbers or values in neat rows and columns?**

| Type | What it looks like | Finance examples | How you analyze it |
| --- | --- | --- | --- |
| **Structured** | Rows and columns, easy to search with SQL | 20 years of stock prices, market cap, P/E history, dividends | Excel, SQL, traditional analysis, or AI |
| **Unstructured** | No predefined model: text, images, audio, video | A live merger alert, TV news, investor opinions, CEO comments, social posts | NLP, computer vision, deep learning |
| **Semi-structured** | Not a table, but has tags or markers; can be nested | An email, HTML pages, JSON and XML files, NoSQL databases | NLP and other AI tools |

::steps Class example: why one company email is semi-structured
The email says: "We will make a major acquisition in Q2 2027. The merged company's projected value is 100 million."
The **words** of the announcement are the unstructured part.
The **figures** (100 million, Q2 2027) are the structured part.
Words and figures together in one tagged message make it **semi-structured**.
::
::mnemonic "Table, Text, Tags"
**Table** = structured. **Text** (or image, audio) = unstructured. **Tags** = semi-structured.
::
::trap Numbers inside a sentence don't make it structured
A news alert "Company A will merge with Company B at 10:30" contains a time, but there's no table and no time series. It's an announcement in words, so it's **unstructured**.
::
::tip Emails appear in two places on the slides
Slide 6 lists emails under unstructured and slide 7 lists them under semi-structured. The free text of an email is unstructured; the whole message, with its sender, date and subject fields, is semi-structured. The class notes teach email as **semi-structured**, so use that and give the reason.
::
::check A bank collects customers' account balances, recorded phone calls and a JSON feed of card payments. Classify each one.
Balances: **structured** (rows and columns). Recorded calls: **unstructured** (audio). JSON feed: **semi-structured** (tags and nesting, but no fixed table).
::
::key
- Structured = rows and columns; Excel and SQL work
- Unstructured = text, images, audio, video; needs AI such as NLP
- Semi-structured = tags or markers without a strict table: email, HTML, JSON, XML
- In an answer, name the type **and** say what in the story proves it
::

## The three types of learning | Slides 8-14 | must

| | Supervised | Unsupervised | Reinforcement |
| --- | --- | --- | --- |
| **Goal** | Predict an outcome | Find hidden patterns and groups | Learn the best action |
| **Data** | **Labelled**: input paired with output | **Unlabelled** | Feedback from an environment |
| **Methods** | Classification, regression | Clustering, association | Trial and error with reward or penalty |
| **Slide examples** | Spam or not spam, house prices, image recognition | Customer segmentation, fraud anomalies, market basket | Chess and Go, robotics, self-driving cars, resource management |
| **Finance examples** | Will this loan default? Next year's stock price | Group 1,000 bank customers by risk | Buy, sell or hold in a portfolio |

::steps How to answer the scenario question
1. **Is there a known answer to predict?** A price, or yes/no: **supervised**.
2. **Is the goal to discover groups or patterns nobody labelled?** **Unsupervised**.
3. **Is something acting repeatedly and learning from profit or loss?** **Reinforcement**.
4. Name the data type and quote the words in the story that show it.
::
::example The loan pair used in class
"**How many borrowers will default?**" You know what you're predicting, so it's supervised. "**Who are the defaulters?**" You let the data show a pattern, for example under 30 with income below 10,000 a month, so it's unsupervised.
::

**Which data goes with which learning?** The class notes give this mapping:

- **Supervised**: mostly structured, labelled data. It can also use the other types once they're labelled.
- **Unsupervised**: structured or unstructured data. The second set of notes adds semi-structured.
- **Reinforcement**: mainly **structured** data, because a buy, sell or hold decision needs clear numbers.

::trap Fraud can be supervised or unsupervised
If past transactions are **labelled** fraud or not fraud, it's supervised classification. If the system looks for **unusual** transactions with no labels, it's anomaly detection, which slide 12 puts under unsupervised. Look for the word "labelled" or "past cases".
::
::trap Two regressions, two jobs
Linear regression predicts a **continuous** value. **Logistic** regression is for a **yes/no** task such as spam or not spam, so it's classification despite its name.
::
::check "A bank wants to analyze CEO comments in the news to see how investors feel about a company." Which data and which learning?
**Unstructured** data (comments are words) and **unsupervised** learning, using **NLP and sentiment analysis**. This is the practice scenario in the class notes. If the comments already came labelled positive or negative, supervised classification would fit instead.
::
::key
- Supervised = labelled data, predict
- Unsupervised = unlabelled data, find groups (clustering) or co-occurrence (association)
- Reinforcement = trial and error with rewards and penalties
- Reinforcement learning is the one for ongoing buy, sell or hold decisions
::

## Reinforcement learning in a portfolio | Slides 13-14, 30-31, 35-36 | must

The notes say the doctor repeated this part because it's "pretty important". Know the four pieces:

| Part | Meaning | Finance example |
| --- | --- | --- |
| **State** | The situation now | Market trend, inflation, interest rates |
| **Action** | What the agent can do | Buy, sell or hold |
| **Reward or penalty** | Was the result good or bad? | Profit is a reward, loss is a penalty |
| **Goal** | Why we do it | The best decision, with the highest cumulative reward |

::graph The learning loop | directed
n S 80 40 State:\nmarket now
n A 320 40 Action:\nbuy, sell, hold
n R 320 160 Reward or\npenalty *
n U 80 160 Update the\ndecision
e S A choose
e A R result
e R U feedback
e U S repeat
::

The signal rule from class: **reward (profit) means buy, penalty (loss) means sell, break-even means hold.**

Before the loop starts, you pick stocks that fit your **risk profile**. The class sorted stocks by **market capitalization** (share price × number of shares):

| Category | Risk | Suits |
| --- | --- | --- |
| Small cap | High; traded less often and hit hard in a downturn | Risk-takers who want capital gains |
| Mid cap | Medium | Investors in between |
| Big cap (blue chip) | Low | Risk-averse investors |

The **P/E ratio** is the second sorter: a **high** P/E suggests a **growth** stock, a **low** P/E suggests a **value** stock.

::check An investor holds 70% small caps and the market is falling. Which learning, which data, which signal?
**Reinforcement learning** on **structured** data. The state is a downtrend, small caps are losing money, so the result is a **penalty** and the signal is **sell**, moving towards blue chips or bonds.
::
::tip The process is dynamic
The slide says decisions are **interdependent**: today's state affects future states. That's why you keep monitoring and reallocating instead of deciding once.
::
::key
- State, action, reward or penalty, goal
- Profit: buy. Loss: sell. Break-even: hold
- Small cap = high risk, for risk-takers; blue chip = low risk, for the risk-averse
- Decisions are interdependent and continuously updated
::

## Preprocessing and data cleaning | Slides 15-16, 32 | must

**Preprocessing** turns raw data into a format a model can use. It has three steps: **data cleaning, data transformation, feature engineering**. It improves data quality and therefore model performance.

Cleaning methods:

- **Impute** missing values with the **mean, median or mode**, or with an algorithm that predicts them.
- **Remove** rows or columns with missing values, only if they are minimal and non-critical.
- **Flag** the missing data by adding a column or row that marks it.
- **Remove outliers** found with the **z-score** method.

::formula Z-score
z = (value − mean) ÷ standard deviation
::
::steps Is a return of 12% an outlier if the mean is 2% and the standard deviation is 3%?
z = (12 − 2) ÷ 3 = **3.33**.
The value is more than 3 standard deviations from the mean. With the common cut-off of 3, it's flagged as an **outlier**. The slide doesn't give a cut-off, so use the one your question states.
::
::example When removing is the right choice
A company was **delisted in 2020**. Filling the years since then with averages would invent data, so removing the company makes sense. In most other cases the notes advise against removing.
::
::trap Mean or median?
An extreme value pulls the **mean** towards it but barely moves the **median**. If the column has outliers, the median is the safer fill.
::
::key
- Clean, transform, engineer features
- Impute with mean, median or mode; remove only when minimal and non-critical; flag what you changed
- Z-score counts standard deviations from the mean and finds outliers
::

## Transformation and feature engineering | Slides 17-18 | know

A feature with big numbers can dominate one with small numbers. Income up to 100,000 would outweigh age up to 100, so we **scale**.

| | Normalization | Standardization |
| --- | --- | --- |
| Result | Values between **0 and 1** | **Mean 0, standard deviation 1** |
| Slide's rule | Use when data is **not** bell-shaped | Use when data **is** bell-shaped |
| Formula | (x − min) ÷ (max − min) | (x − mean) ÷ standard deviation |

::steps Normalize an age of 30 when ages run from 20 to 70
(30 − 20) ÷ (70 − 20) = 10 ÷ 50 = **0.20**
::

**Encoding** turns categories into numbers:

- **One-hot encoding** gives each category its own 0/1 column, for example female and male.
- **Label encoding** gives each category an integer.

::trap The fruit example on slide 17 has a typo
It shows apple (1), orange (2) and **apple** (3). A label must be unique, so the third fruit should be a different one. Also note that label encoding suggests an order (3 is greater than 1) that fruit doesn't have, which is why one-hot is often safer for unordered categories.
::

**Feature engineering** uses domain knowledge to create better inputs. The slide's types:

- **Polynomial features**: combine or raise existing features to a power
- **Ratios and differences**: such as total income ÷ number of dependants
- **Dates and times**: day, month, quarter, holiday, days since last purchase
- **Interaction terms**: such as age combined with income, to capture purchasing power

::key
- Normalize to 0-1; standardize to mean 0, standard deviation 1
- One-hot makes 0/1 columns; label encoding assigns integers
- Better features give more predictive power and a simpler model
::

## Choosing a model | Slides 19, 36-37 | must

Choose by **data type and problem type**.

| Model | Use it when | Example |
| --- | --- | --- |
| **Simple linear regression** | One X explains a continuous Y | Interest rate and stock price |
| **Multiple regression** | Two or more X's explain a continuous Y | Inflation, interest rate and GDP against stock price |
| **Logistic regression** | Y has two outcomes, coded 0 and 1 | Fraud or not fraud |
| **Decision tree** | Classification or regression through branching rules | Loan approval, house price |

**Y** is the **dependent** (target) variable. The **X's** are the **independent** (predictor) variables.

Reading a regression output:

- **t-statistic and p-value**: is this factor significant?
- **R²**: the percentage of Y's variation the factors explain. R² = 70% means they explain 70%. The notes quote about **85%** as an acceptable level in most cases, depending on sample size and the number of variables.

::graph A decision tree for a loan | directed
n Q 250 20 Income above 10,000?
n H 110 110 Any missed payments?
n R 400 110 Reject ~
n A 30 200 Approve *
n B 190 200 Reject ~
e Q H yes
e Q R no
e H A no
e H B yes
::

::trap A high R² isn't proof of a good model
In class, a stock price model with **one** variable and R² of 98% was the example no investor would trust: important factors are missing, so it's **underfitted**.
::
::key
- Continuous target: linear or multiple regression. Yes/no target: logistic regression
- Decision trees do both classification and regression
- p-value and t-stat test significance; R² measures how much is explained
::

## Overfitting, underfitting and tuning | Slides 21-22, 37-38 | must

| | Underfitting | Overfitting |
| --- | --- | --- |
| **Model is** | Too simple | Too complex |
| **What goes wrong** | Misses the underlying trend | Captures **noise**, generalizes poorly |
| **Slide example** | House price from location only | A tree that follows outlier house prices |
| **Class example** | Stock price from one variable | Adding "share of baby boomers" to a stock price model |
| **Fix** | Add the relevant factors | **Regularization** (regression) or **pruning** (tree) |

::mnemonic "Regress-Regularize, Tree-Trim"
**Reg**ression goes with **reg**ularization. A **tree** gets **pruned**, like a real one.
::
::tip Two explanations you can combine
The class notes explain overfitting as **irrelevant factors that add noise**. The textbook adds that the model fits the **training data** too closely and does badly on **new data**. Give the first and add the second.
::

**Hyperparameters** are set **before** training. The class analogy: choosing the oven's temperature and time before baking. They must be consistent, for example 20 years of data for every variable.

- **Learning rate**: how much the weights are adjusted each step. **0.01** is slower but steadier; **0.1** is faster but may **overshoot** the best weights.
- **Number of trees** in a random forest: 100 may balance performance and cost. 500 may improve performance but costs more training time.

::trap "500 trees (overfitting)" on slide 22
Adding trees to a random forest mainly costs **time and computing power**. It isn't usually what causes overfitting; very **deep** trees are. If asked about the slide's example, give the trade-off it states: better performance against longer training.
::
::key
- Underfit = too simple, add relevant factors
- Overfit = too complex, regularize or prune
- Learning rate: small is slow and steady, large risks overshooting
::

## Evaluating a model | Slides 20, 38-39 | must

First name the four outcomes for a model that flags spam:

| | Really spam | Really not spam |
| --- | --- | --- |
| **Flagged as spam** | True positive (TP) | False positive (FP): false alarm |
| **Not flagged** | False negative (FN): missed case | True negative (TN) |

::formula The three measures
Accuracy = correct predictions ÷ all predictions = (TP + TN) ÷ total
Precision = TP ÷ (TP + FP)
Recall = TP ÷ (TP + FN)
::
::steps The slide's numbers
Accuracy: 80 correct out of 100 = **80%**.
Precision: 30 true positives, 10 false positives: 30 ÷ (30 + 10) = **75%**.
Recall: 30 true positives, 5 missed: 30 ÷ (30 + 5) = **85.7%**, which the slide rounds to 86%.
::
::mnemonic Precision: "P for Positives I claimed". Recall: "R for Real positives"
**P**recision divides by what the model **p**redicted positive. **R**ecall divides by what was **r**eally positive.
::

Which one matters more?

- **False alarms are costly**: use **precision**. A real email sent to the spam folder is the slide's example.
- **Missed cases are costly**: use **recall**. A missed disease is the slide's example.

::trap High accuracy can hide a useless model
If only 1 of 100 transactions is fraud, a model that says "never fraud" is 99% accurate and catches nothing: its recall is 0%.
::

**Cross-validation** splits the data into several subsets and trains and tests the model multiple times, which gives a more robust evaluation. The class notes describe it as re-checking the result with another method, such as a regression and then a decision tree. Both aim for the same thing: a result you can trust.

::key
- Accuracy = correct ÷ all; precision = TP ÷ (TP + FP); recall = TP ÷ (TP + FN)
- Precision worries about false alarms; recall worries about missed cases
- Cross-validation makes the evaluation robust
::

## Deployment, challenges and ethics | Slides 23-25, 39 | know

**Slide 23's three steps:** model **training** on training data, model **testing** on test data, then **deployment** into a production environment.

**The class notes' fuller order:** match the model to the data, set hyperparameters, train, test, cross-validate, deploy.

Tools, with Python as the main language:

- **Docker** puts an application in a **container**
- **Kubernetes** **orchestrates** many containers and automates deployment

| Challenge | Response on the slide |
| --- | --- |
| **Data quality**: is it clean, complete and accurate? | Clean and check the data first |
| **Bias**: unfair results | **Fairness**: build unbiased systems |
| Decisions nobody can explain | **Transparency**: make the decision process understandable |

The future: **ethical AI** and ongoing improvements in capability.

::analogy Docker and Kubernetes
Docker packs each application into a standard shipping container. Kubernetes is the port that decides where every container goes and replaces any that fail.
::
::key
- Train, test, deploy, with tuning and cross-validation before launch
- Docker = container; Kubernetes = manages many containers
- Main challenges: data quality and bias. Answers: fairness and transparency
::

@cheat
### Data types
- Structured: table; prices, P/E, market cap; Excel, SQL
- Unstructured: text, image, audio; news, opinions; NLP
- Semi-structured: tags; email, HTML, JSON, XML
### Learning types
- Supervised: labelled, predict; classification, regression
- Unsupervised: unlabelled, find groups; clustering, association
- Reinforcement: trial and error; state, action, reward, goal
- Profit: buy. Loss: sell. Break-even: hold
### Risk profile
- Small cap: high risk, risk-taker
- Big cap (blue chip): low risk, risk-averse
- High P/E: growth. Low P/E: value
### Cleaning and transforming
- Impute (mean, median, mode), remove, flag, z-score
- z = (x − mean) ÷ SD
- Normalize: 0 to 1. Standardize: mean 0, SD 1
- One-hot: 0/1 columns. Label: integers
### Models
- Linear: one X. Multiple: many X. Logistic: yes/no
- Tree: branches, classification or regression
- p-value, t-stat: significance. R²: % explained
### Evaluation
- Accuracy = correct ÷ all
- Precision = TP ÷ (TP + FP): false alarms
- Recall = TP ÷ (TP + FN): missed cases
- Overfit: regularize or prune. Underfit: add factors
### Deployment
- Match, tune, train, test, cross-validate, deploy
- Docker: container. Kubernetes: orchestration

@mcq 7
An analyst downloads company filings saved as XML files. What type of data is this?
+ Semi-structured
- Structured
- Unstructured
- Time series
> XML has tags that separate elements but no fixed table of rows and columns.
@mcq 12
A supermarket app notices that people who buy bread often buy butter too. Which method found this?
+ Association
- Regression
- Classification
- Reinforcement
> Association finds items that frequently occur together. It's unsupervised.
@mcq 13
A trading agent keeps adjusting its positions after each gain or loss. How is it learning?
+ Reinforcement learning
- Supervised learning
- Association rules
- Clustering
> It acts, receives a reward or penalty, and improves its next decision.
@mcq 17
A variable is rescaled so its mean is 0 and its standard deviation is 1. What was done?
+ Standardization
- Normalization
- Imputation
- One-hot encoding
> Standardization gives mean 0 and standard deviation 1. Normalization gives a 0 to 1 range.
@mcq 20
A model flags 50 payments as fraud and 40 of them really are. What is 80%?
+ Its precision
- Its recall
- Its accuracy
- Its learning rate
> Precision is true positives over everything flagged: 40 ÷ 50 = 80%.
