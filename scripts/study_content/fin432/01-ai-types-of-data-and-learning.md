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
2-3 | What AI is; machine learning, deep learning, NLP | EXPLAIN | How the terms nest inside each other
4-7 | Structured, unstructured, semi-structured data | APPLY | Classify the data in a story
8-14 | Supervised, unsupervised, reinforcement learning | APPLY | Choose the learning type in a story
15-16 | Preprocessing and data cleaning | EXPLAIN | Impute, remove, flag, z-score
17-18 | Scaling, encoding, feature engineering | EXPLAIN | Normalize vs. standardize
19 | Regression and decision trees | APPLY | Which model for which target
20 | Accuracy, precision, recall, cross-validation | CALCULATE | Calculate from counts
21-22 | Overfitting, underfitting, hyperparameters | EXPLAIN | Problem and matching fix
23-25 | Deployment, challenges, ethics | MEMORIZE | Order of the steps
26-40 | Typed class notes with the exam alert | APPLY | Scenario answers and finance examples

## The AI family | Slides 2-3 | know

People use "AI", "machine learning" and "deep learning" as if they were the same. They're not: each one sits inside the one before it. Getting this order right matters, because later questions ask which **tool** fits a task, and the tool depends on whether you're dealing with numbers, words or something more complex.

::slide 3 | Three definitions with their applications. The class note at the top says "AI is the parent".
::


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
::example Turning feelings into numbers
Excel can't read emotions. The class example was to give each one a code: smile = 1, mad = 2, screaming = 3. Once words or faces become numbers, a model can work with them. That's the basic idea behind **sentiment analysis**.
::
::tip Don't rely on it 100%
The lecturer's rule was to argue with the AI and ask "is this answer reasonable?". Humans must check the output, which is called **human oversight**. It's a good closing line for a question about AI's limits.
::
::key
- AI simulates learning, reasoning and self-correction
- ML sits inside AI, and deep learning sits inside ML
- NLP is the tool for words: news, comments, opinions
::

## The three types of data | Slides 4-7 | must

A computer can only work with data it can find its way around. A table is easy: go to row 12, column C. A paragraph of news has no rows, so the machine first needs to understand language. That's the whole reason data types matter: **the type decides which tool can analyze it**.

::slide 4 | The class notes put finance next to each type: 20 years of figures and market cap for structured, Bloomberg news and radio for unstructured.
::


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
::slide 7 | "Contains elements of both" and "has tags or markers" are the two phrases that define semi-structured data.
::
::steps See the same fact in three forms
**Structured**: a table with columns Company, Date, Price and the row "A, 1 March, 42".
**Unstructured**: a presenter says "Company A closed at forty-two today".
**Semi-structured**: `{"company": "A", "date": "1 March", "price": 42}`. There's no table, but every value has a tag.
::
::example Why combining types helps
An **efficient frontier** can be built in Excel from past prices, which is structured data only. The class point was that it becomes more accurate when you add **unstructured** data, such as investor opinions read with NLP.
::
::key
- Structured = rows and columns; Excel and SQL work
- Unstructured = text, images, audio, video; needs AI such as NLP
- Semi-structured = tags or markers without a strict table: email, HTML, JSON, XML
- In an answer, name the type **and** say what in the story proves it
::

## The three types of learning | Slides 8-14 | must

Forget the definitions for a moment and look at the **question being asked**. "What will the price be?" has a right answer you can check later: supervised. "What kinds of customers do we have?" has no right answer waiting: unsupervised. "What should I do next, and next, and next?" is a chain of decisions: reinforcement.

::slide 8 | The slide with the most class notes. Supervised is linked to predicting outcomes, unsupervised to identifying patterns, and reinforcement to optimizing a decision.
::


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
::slide 12 | Clustering **groups** similar things, while association finds things that **occur together**. Bread and butter is association.
::
::steps A model answer, start to finish
**Story**: "A bank has a spreadsheet of 5,000 past loans. Each is marked repaid or defaulted. It wants to know whether a new applicant will default."
**Data**: structured, because it's a spreadsheet with rows and columns.
**Learning**: supervised, because each past loan is **marked** with the outcome and the bank wants to **predict** it.
**Method**: classification, for example logistic regression, because the answer is yes or no.
**Sentence**: "This is structured data and supervised learning, because the spreadsheet contains labelled outcomes and the goal is to predict default for a new applicant."
::
::check Now change one detail: the spreadsheet has no "repaid or defaulted" column, and the bank wants to divide borrowers into groups. What changes?
The data is still **structured**, but the learning becomes **unsupervised**, using **clustering**. Without labels there's no outcome to predict, so the model looks for groups.
::
::check "A fund's software trades every hour. After each trade it checks the profit or loss and changes its next move." Which data and which learning?
**Structured** data (prices, profits and losses) and **reinforcement learning**. The clues are repeated decisions and feedback from the result.
::
::key
- Supervised = labelled data, predict
- Unsupervised = unlabelled data, find groups (clustering) or co-occurrence (association)
- Reinforcement = trial and error with rewards and penalties
- Reinforcement learning is the one for ongoing buy, sell or hold decisions
::

## Reinforcement learning in a portfolio | Slides 13-14, 30-31, 35-36 | must

Think of training a pet: it tries something, gets a treat or doesn't, and slowly learns what works. In a portfolio, the treat is profit. Nobody tells the model the right trade in advance. It has to **act, see the result and adjust**, again and again.

::slide 13 | "Maximize cumulative reward" is the goal. The word cumulative matters: a small loss now can be acceptable if the total result is better.
::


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
::steps Two rounds of the loop
**State**: the market is falling and the portfolio is 70% small caps.
**Action**: keep holding.
**Result**: a loss, so a **penalty**. The signal is **sell**.
**New state**: 30% small caps, 70% blue chips, and the market is still falling.
**Action**: hold. The loss is now small, so this decision scores better than the first.
The agent has learned: in a downturn, hold fewer small caps.
::
::trap The signal depends on what you already own
In class, the same downturn gave two answers. An investor **holding** many small caps gets a penalty and should sell. An investor with **no** small caps may see a chance to **buy** them cheaply. Read the portfolio in the story before you give the signal.
::
::why Why blue chips are treated differently
Big, stable companies are hit less by a downturn. If you believe the company will last, you rarely change the position, even though its price still moves.
::
::key
- State, action, reward or penalty, goal
- Profit: buy. Loss: sell. Break-even: hold
- Small cap = high risk, for risk-takers; blue chip = low risk, for the risk-averse
- Decisions are interdependent and continuously updated
::

## Preprocessing and data cleaning | Slides 15-16, 32 | must

Downloaded data is messy. The class example was 20 years of prices for more than 200 Tadawul companies: some years are missing, some cells are blank and some stocks show the same price since 2010. If you skip cleaning, the model learns from the mistakes, and its results can look significant when they aren't.

::slide 16 | The cleaning methods. The lecturer's advice for this part was to "capture the keywords": impute, remove, flag, outlier, z-score.
::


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
::steps Clean a small column
Prices: 40, 42, blank, 41, 400, 43.
**Outlier**: 400 is far from the rest and is probably 40.0 typed wrongly. Check the source first.
**Fill the blank**: without 400, the values are 40, 41, 42, 43, so the median is **41.5**. The mean is also 41.5.
**If you had left 400 in**: the mean would be 566 ÷ 5 = **113.2**, a nonsense price. The median would be **42**, which is still reasonable.
**Flag**: add a note such as "price 3 = median value" so you remember what was changed.
::
::trap Don't copy last year's number into a blank
The class notes reject this shortcut. Impute with the mean, median or mode, or with a predicted value.
::
::check Eight cells are missing out of 10,000 rows, and they aren't important. What are your options?
Removing those rows is acceptable, because the slide allows it when missing data is **minimal and non-critical**. Imputing them also works. In both cases, **flag** what you did.
::
::key
- Clean, transform, engineer features
- Impute with mean, median or mode; remove only when minimal and non-critical; flag what you changed
- Z-score counts standard deviations from the mean and finds outliers
::

## Transformation and feature engineering | Slides 17-18 | know

Suppose a model compares two customers by age and income. An age gap of 40 years looks tiny next to an income gap of 5,000, only because the income numbers are bigger. **Scaling** puts both on the same footing. **Feature engineering** goes further and builds new columns that say something more useful than the raw ones.

::slide 17 | Scaling at the top and encoding at the bottom. The fruit example repeats "apple", which is a typo explained below.
::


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

::steps Standardize the same kind of number
Exam scores have a mean of 70 and a standard deviation of 8. A student scored 82.
(82 − 70) ÷ 8 = **1.5**, so the score is 1.5 standard deviations above the mean.
This is the same formula as the z-score used to find outliers.
::
::slide 18 | Four ways to create new features. The handwriting next to them is the return formula: (P1 − P0) ÷ P0.
::
::example Features you already use in finance
A **return**, (P1 − P0) ÷ P0, is a feature made from two prices. The **P/E ratio** is a feature made from price and earnings. Both tell a model more than the raw numbers do.
::
::key
- Normalize to 0-1; standardize to mean 0, standard deviation 1
- One-hot makes 0/1 columns; label encoding assigns integers
- Better features give more predictive power and a simpler model
::

## Choosing a model | Slides 19, 36-37 | must

You have clean data and a clear question. Now look at the **target**, the thing you want to predict. If it's a number that can take any value, use linear or multiple regression. If it's one of two outcomes, use logistic regression. If you want rules a person can follow, use a decision tree.

::slide 19 | Linear regression and decision trees with their examples. The sketch at the bottom shows one stock splitting into branches.
::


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
::steps Read a regression result in plain words
Stock price = 20 + 3 × GDP growth − 2 × interest rate. R² = 0.70. p-values: GDP 0.01, interest rate 0.30.
**GDP**: each extra point of growth goes with a price 3 higher. Its p-value is below 0.05, so it's **significant**.
**Interest rate**: the sign makes sense, but the p-value of 0.30 is too high, so it's **not significant** here.
**R²**: the two factors explain **70%** of the movement in the price. The other 30% comes from things outside the model.
The numbers are invented, and 0.05 is the usual cut-off, not one from the slides.
::
::tip Logistic regression needs coding first
Turn the two outcomes into 0 and 1 before you run it. The class notes used fraud = 0 and not fraud = 1. Either way round works if you state which is which.
::
::key
- Continuous target: linear or multiple regression. Yes/no target: logistic regression
- Decision trees do both classification and regression
- p-value and t-stat test significance; R² measures how much is explained
::

## Overfitting, underfitting and tuning | Slides 21-22, 37-38 | must

Imagine two students preparing for an exam. One reads only the first page: they know too little for any question (**underfitting**). The other memorizes every past answer word for word, including the typos, and fails when the question changes (**overfitting**). A good model learns the pattern, not the noise.

::slide 21 | "Some are irrelevant" is written beside overfitting, and "too simple" beside underfitting. The lecturer said you need to know the interpretations.
::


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
::plot Too simple, about right, too complex | House size | Price | 10 | 10
line - 3 : 0.5,4.8 9.5,5.6
curve - 1 : 0.5,1.6 3,3.9 5,5.5 7,6.7 9.5,7.8
curve - 5 : 1,1.5 2,3.9 3,3.2 4,5.7 5,4.7 6,7 7,6.1 8,8.1 9,6.9
dot : 1,1.5
dot : 2,3.9
dot : 3,3.2
dot : 4,5.7
dot : 5,4.7
dot : 6,7
dot : 7,6.1
dot : 8,8.1
dot : 9,6.9
text Too simple: 1.4,5.3
text About right: 10.7,7.8
text Too complex: 6.2,3.9
::

The complex line touches every dot, but it chases random bumps, so it would predict a new house badly. The flat line misses the trend completely.

::check A model scores 99% on the data it was trained on and 58% on new data. Which problem is it, and what fixes it?
**Overfitting**: it learned the training data, noise included. Use **regularization** for a regression or **pruning** for a decision tree.
::
::key
- Underfit = too simple, add relevant factors
- Overfit = too complex, regularize or prune
- Learning rate: small is slow and steady, large risks overshooting
::

## Evaluating a model | Slides 20, 38-39 | must

"The model is 95% accurate" sounds great, but it doesn't tell you **which** mistakes it makes. Flagging an honest customer as a fraudster and missing a real fraud are different errors with different costs. Precision and recall separate them.

::slide 20 | Three measures with an example each, then cross-validation. The slide writes 30/30+10; it means 30 ÷ (30 + 10).
::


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

::steps All three from one table
A bank checks 1,000 payments. 50 are really fraud. The model flags 60 payments, and 40 of those are fraud.
TP = **40**. FP = 60 − 40 = **20**. FN = 50 − 40 = **10**. TN = 1,000 − 40 − 20 − 10 = **930**.
Accuracy = (40 + 930) ÷ 1,000 = **97%**.
Precision = 40 ÷ 60 = **66.7%**. One alarm in three is false.
Recall = 40 ÷ 50 = **80%**. The model misses one fraud in five.
::
::check A bank says: "Missing a real fraud costs us far more than checking an honest customer." Which measure should it improve?
**Recall**, because missed cases (false negatives) are the expensive error. It will probably accept lower precision, meaning more false alarms.
::
::check Fraud data is collected at 9 a.m., so cases reported later that day are missing. Which measure did the lecturer link this to?
**Recall**, because recall is about the real cases you **missed**.
::
::key
- Accuracy = correct ÷ all; precision = TP ÷ (TP + FP); recall = TP ÷ (TP + FN)
- Precision worries about false alarms; recall worries about missed cases
- Cross-validation makes the evaluation robust
::

## Deployment, challenges and ethics | Slides 23-25, 39 | know

Deploying means putting the model into real use, where its mistakes affect real customers. That's why it comes last. The class rule was strict: you can only deploy **after every check passes**.

::slide 23 | Three steps and two tools. The class notes add matching, tuning and cross-validation around them.
::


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
::steps The six steps with one example
**Match** the model to the data: a buy, sell or hold system needs structured data, so check that first.
**Set hyperparameters** consistently: use the same 20 years for every variable.
**Train** the model on the training data.
**Test** it on data it hasn't seen.
**Cross-validate**: confirm the result another way.
**Deploy** it, and keep monitoring.
::
::check A team has inflation data for 20 years but interest rates for only 5. Can they continue?
Not yet. The settings must be **consistent**, so they need the same period for both variables before training.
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
@mcq 6
A bank wants to analyze recorded customer calls. What type of data are they?
+ Unstructured
- Structured
- Semi-structured
- Labelled
> Audio has no predefined model, rows or tags.
@mcq 12
An algorithm groups 1,000 customers by spending habits without being given any categories. Which method is it?
+ Clustering
- Classification
- Regression
- Pruning
> Grouping similar unlabelled points is clustering, which is unsupervised.
@mcq 16
A column contains one extreme value. Which fill is least affected by it?
+ The median
- The mean
- The maximum
- The range
> The median depends on the middle position, not on the size of extremes.
@mcq 21
Which method reduces overfitting in a decision tree?
+ Pruning
- Imputation
- One-hot encoding
- Clustering
> Pruning removes branches that add little predictive power.
@mcq 20
A test finds 45 of the 50 patients who really have a disease. What is its recall?
+ 90%
- 45%
- 50%
- 95%
> Recall = 45 ÷ 50 = 90%.
