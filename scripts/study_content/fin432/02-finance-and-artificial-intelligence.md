@head Topic 2
@title Finance and Artificial Intelligence
@sources topic-2-finance-and-artificial-intelligence
@count 34
@tldr Classic finance theories describe how prices and choices should work under uncertainty, and AI improves each one by testing it on real data, adding more factors and reacting in real time.
@why Topic 2 is the other half of Major 1. For every theory, be ready to say three things: **what it claims, what it assumes, and how AI improves it**. Then know the applications, benefits and challenges with one example each.
@connect Topic 1 gave you the tools (machine learning, NLP, reinforcement learning). Here they're applied to theories you met in FIN320. Topic 3 goes deeper into finance driven by data.
@goals
- Tell normative theories from positive theories and link each to AI
- Describe the simple two-date economy and its assets
- Explain arbitrage-free pricing, replication and the Fundamental Theorem of Asset Pricing
- State the four axioms of expected utility and compare two investments
- Explain mean-variance theory, the Sharpe ratio and the efficient frontier
- Compare CAPM with Arbitrage Pricing Theory
- Match ML, NLP and RPA to finance tasks, and give benefits and challenges of AI
@vocab
Normative theory | Built on assumptions or axioms about how investors should behave.
Positive theory | Built on observation, experiments and data about how investors do behave.
Static economy | A model with only two dates: today (t = 0) and one year later (t = 1).
Risky asset | An asset with a certain price today and an uncertain payoff tomorrow, such as a stock.
Risk-free asset | An asset whose payoff tomorrow is certain, such as the bond in the model.
Arbitrage | Earning a risk-free profit from a price difference.
Replicating portfolio | A mix of the stock and a bond that gives the same payoff as an option.
Martingale | A process whose best forecast for tomorrow is today's value.
Expected utility | The probability-weighted value a person places on uncertain outcomes.
Mean-variance theory | Markowitz's approach: choose portfolios using expected return and variance only.
Sharpe ratio | Excess return over the risk-free rate per unit of standard deviation.
Efficient frontier | The portfolios with the highest return for each level of risk.
CAPM | Expected return depends on one factor, the market, through beta.
Arbitrage Pricing Theory (APT) | Ross's model in which several risk factors drive returns.
Robotic process automation (RPA) | Software robots that do routine, repetitive tasks.
Algorithmic trading | Executing trades automatically using predefined criteria.
Robo-advisor | An AI service that builds a personalized investment portfolio.
Scalability | The ability to handle vast amounts of data and transactions.
@map
2-4 | Normative vs. positive; uncertainty; the simple economy | MEMORIZE | Classify a theory; read S0, B0, B1
5-7 | How AI helps each kind of theory | MEMORIZE | One example per use
8-9 | Arbitrage pricing, replication, FTAP | MEMORIZE | Explain replication and mispricing
10-12 | Expected utility: four axioms; A vs. B | WRITE | Expected value and the investor's choice
13-14 | Mean-variance portfolio theory | MEMORIZE | Two assumptions and the use of history
15-16 | Sharpe ratio, efficient frontier | WRITE | Calculate and compare Sharpe ratios
17-18 | CAPM and APT | WRITE | CAPM return; one factor vs. many
19-23 | AI overview; ML, NLP, RPA | MEMORIZE | Match technology to task
24-29 | Five applications | MEMORIZE | Name the application in a story
30-34 | Benefits, challenges, future | MEMORIZE | List with a one-line reason

## Normative and positive theories | Slides 2, 5-6 | must

| | Normative | Positive |
| --- | --- | --- |
| **Built on** | Assumptions and axioms | Observations, experiments, data |
| **Describes** | How investors **should** behave | How investors **actually** behave |
| **Example** | CAPM, expected utility theory | Patterns measured in real markets |
| **How AI helps** | **Tests the assumptions** on real data and adds behavioral factors | **Finds patterns** in vast data that traditional statistics miss |

CAPM assumes investors care only about the **mean and variance of one-period portfolio returns**. **Fama and French (2004)** noted that such assumptions are extreme and may not capture how people behave.

::mnemonic "Normative = Norms, Positive = Proof"
A **norm** says how things **should** be. **Positive** theories need **proof** from data.
::
::trap "Positive" doesn't mean "good"
It means descriptive: what is, not what ought to be.
::
::check A study tracks 5,000 investors and reports that they sell winners too early. Which kind of theory is this, and how could AI help?
**Positive**, because it's based on observed behavior. Machine learning could search many more trades for the pattern and show which conditions trigger it.
::
::key
- Normative: assumptions, should. Positive: data, does
- CAPM is normative and criticized as unrealistic
- AI tests normative assumptions and discovers positive patterns
::

## Uncertainty and the two-date economy | Slides 3-4, 6 | must

Finance deals with investment, trading and valuation under **uncertainty and risk**. The slides list these sources: **stock prices, recessions, interest rates set by central banks, exchange rates, and investment returns**.

The simple model has two dates only: **t = 0 (now)** and **t = 1 (one year later)**. It's useful for learning, but real markets are dynamic.

| Asset | Price today | Payoff tomorrow |
| --- | --- | --- |
| Risky asset (stock) | S0 = 10, certain | S1, **uncertain** (a random variable) |
| Risk-free asset (bond) | B0 = 10, certain | B1 = 10, **certain** |

::formula The model economy
M = (N, Ω, P)
N = number of tradable assets, Ω = the possible states, P = the probability measure
::
::tip What return does the bond pay?
B1 = B0 = 10, so its return is (10 − 10) ÷ 10 = **0%**. Risk-free means the payoff is **certain**. It doesn't promise a positive return.
::
::trap Today's stock price isn't the uncertain part
S0 is known. Only S1, tomorrow's payoff, is uncertain.
::

How AI reduces uncertainty: predicting market movements from prices, news and social media; improving economic forecasts from GDP, employment and spending data; and adjusting portfolios in real time.

::key
- Two dates, t = 0 and t = 1, make the model static
- Stock: certain price, uncertain payoff. Bond: both certain
- M = (N, Ω, P): assets, states, probabilities
::

## Arbitrage-free pricing | Slides 7-9 | must

**Arbitrage** is a risk-free profit from a price difference. To find the fair value of a **European call option**, build a **replicating portfolio** from the **stock and a bond** that gives the **same payoff** as the option.

::formula The pricing rule
Arbitrage-free option price = cost of the replicating portfolio
::

If the market price differs, there's an arbitrage opportunity: buy the cheap one and sell the expensive one. The trading itself pushes the prices back together.

::steps Worked example: replicate a call with strike 14.5 (the numbers for tomorrow are invented)
The slide uses a stock at 15 and a strike of 14.5. Suppose the stock can be worth **20 or 10** tomorrow and the interest rate is 0%.
Call payoffs: max(20 − 14.5, 0) = **5.5** and max(10 − 14.5, 0) = **0**.
Shares needed: (5.5 − 0) ÷ (20 − 10) = **0.55**.
Bond: when the stock is 10 the shares are worth 5.5, so borrow **5.5** to end at 0.
Cost today: 0.55 × 15 − 5.5 = 8.25 − 5.5 = **2.75**.
So the arbitrage-free call price is **2.75**. If the market sells it for 2.00, buying the call and selling the replica locks in a profit.
::

The **Fundamental Theorem of Asset Pricing (FTAP)** says: if markets are free of arbitrage, there's a **risk-neutral probability measure** under which **discounted** prices behave as **martingales**. In plain words, you can price a derivative from observable market data without knowing the stock's real-world probabilities.

**AI's role:** monitor many markets at once, spot small price gaps, update the replicating portfolio as conditions change, and trade before the gap closes.

::trap Two ideas share similar names
Slide 8 uses the title "Arbitrage Pricing Theory" for pricing options by **replication**. Slide 18's **APT, by Ross**, is a **multi-factor model of returns**. If the question mentions a replicating portfolio or a strike price, it's the first. If it mentions several risk factors, it's the second.
::
::key
- Replicate the option with the stock and a bond; its cost is the fair price
- A price gap is an arbitrage opportunity and trading closes it
- FTAP: no arbitrage means a risk-neutral measure exists, and discounted prices are martingales
::

## Expected utility theory | Slides 10-12 | must

**Von Neumann and Morgenstern** developed it in the 1940s. A rational person ranks uncertain choices by **expected utility**: the probabilities combined with the value they place on each outcome.

| Axiom | Meaning |
| --- | --- |
| **Completeness** | Every pair of outcomes can be compared and ranked |
| **Transitivity** | If A is preferred to B, and B to C, then A is preferred to C |
| **Independence** | Mixing both options with the same third option doesn't change the preference |
| **Continuity** | If A is preferred to B and B to C, some mix of A and C makes you indifferent to B |

::mnemonic "CTIC": Compare, Transfer, Ignore, Combine
**C**ompleteness: you can **compare** all. **T**ransitivity: the ranking **transfers**. **I**ndependence: **ignore** the common third option. **C**ontinuity: **combine** A and C to match B.
::
::steps The slide's two investments
**A**: 50% chance to gain $100, 50% chance to lose $50. Expected value = 0.5 × 100 + 0.5 × (−50) = 50 − 25 = **$25**.
**B**: a certain gain of $10. Expected value = **$10**.
A has the higher expected value, but it can lose $50.
::
::trap The higher expected value isn't always the choice
A risk-neutral or risk-taking investor picks A. A sufficiently **risk-averse** investor may prefer the certain $10, because utility depends on **risk tolerance** as well as money.
::

**AI's role:** learn a person's utility function from their past decisions, let **reinforcement learning** adapt to their risk tolerance, and run **scenario analysis** over many possible markets.

::key
- Four axioms: completeness, transitivity, independence, continuity
- Expected value of A is $25, of B is $10
- The choice depends on risk tolerance, which AI can estimate from past decisions
::

## Mean-variance theory and the efficient frontier | Slides 13-14, 16 | must

**Markowitz, 1952.** Investors look at only two things: **expected return** and **variance** (risk). Both are calculated from **historical data** such as past share prices.

The goal is either **maximum return for a given risk** or **minimum risk for a given return**. The set of portfolios that achieve this is the **efficient frontier**.

::plot Efficient frontier | Risk (standard deviation, %) | Expected return (%) | 30 | 16
curve - 1 : 8,5 10,7.5 14,9.8 19,11.6 26,13
dot Inefficient: 19,8
dot Efficient: 19,11.6
guide 19,11.6
ticks x: 10=10 20=20 30=30
ticks y: 5=5 10=10 15=15
::

At the same risk of 19%, the portfolio on the curve earns more than the one below it. **Portfolios below the frontier are inefficient.**

::trap Mean-variance theory ignores fundamentals
It uses past returns only, not a company's fundamentals or growth prospects. That's its main weakness and the reason AI adds other data.
::

**AI's role:** add news sentiment, social media and economic indicators; find **non-linear** relationships between assets with deep learning; and adjust the portfolio dynamically.

::key
- Two inputs: expected return and variance, from historical data
- Efficient = highest return for the risk, or lowest risk for the return
- AI adds alternative data and non-linear relationships
::

## The Sharpe ratio | Slide 15 | must

::formula Sharpe ratio (Sharpe, 1966)
Sharpe = (portfolio return − risk-free rate) ÷ standard deviation
::

It measures **risk-adjusted** performance: how much excess return you get for each unit of risk.

::steps Which fund did better?
Risk-free rate 3%.
Fund X: return 12%, standard deviation 15%. Sharpe = (12 − 3) ÷ 15 = **0.60**.
Fund Y: return 15%, standard deviation 30%. Sharpe = (15 − 3) ÷ 30 = **0.40**.
Fund Y earned more, but **Fund X** paid more for each unit of risk.
::
::trap Subtract first, then divide
Put the subtraction in brackets on your calculator. 12 − 3 ÷ 15 gives 11.8, which is wrong.
::

**AI's role:** monitor the market continuously, predict **future volatility**, and shift the allocation to keep the ratio as high as possible.

::key
- Excess return ÷ standard deviation
- A higher Sharpe ratio means better risk-adjusted performance
- Compare funds by the ratio, not by return alone
::

## CAPM and APT | Slides 17-18 | must

::formula CAPM
E(R) = rf + β × (E(Rm) − rf)
::
::steps Expected return for a stock with a beta of 1.2
Risk-free rate 4%, expected market return 10%.
E(R) = 4 + 1.2 × (10 − 4) = 4 + 7.2 = **11.2%**
::

| | CAPM | APT |
| --- | --- | --- |
| **Developed by** | Built on mean-variance theory | **Ross, 1970s** |
| **Risk factors** | **One**: the market portfolio | **Several**: size, value, volatility, momentum |
| **Assumption** | Investors form mean-variance portfolios and hold all assets in proportion to market value | Returns come from multiple factors |
| **How AI helps** | Adds more variables and updates predictions as data arrives | Finds and exploits hidden links between factors and returns |

::check An analyst says returns depend on company size and momentum as well as the market. Which model is this?
**APT**, because it uses multiple risk factors. CAPM uses the market only.
::
::key
- CAPM: one factor, the market, measured by beta
- APT: many factors; it generalizes CAPM
- Machine learning is used in factor investing to find those factors
::

## The technologies: ML, NLP, RPA | Slides 19-23 | must

| Technology | What it does | Slide example |
| --- | --- | --- |
| **Machine learning** | Learns from data and makes predictions | Assessing the creditworthiness of loan applicants |
| **NLP** | Understands human language | Reading social media and news to gauge market sentiment |
| **RPA** | Software robots do routine, repetitive tasks | Processing insurance claims in minutes instead of days |

::trap RPA follows rules
RPA copies fixed steps such as data entry, transaction processing and compliance checks. Predicting a default needs **machine learning**; reading an article needs **NLP**.
::
::mnemonic "Predict, Read, Repeat"
ML **predicts**. NLP **reads**. RPA **repeats**.
::
::key
- ML for predictions, NLP for language, RPA for repetitive tasks
- RPA frees people for more complex work
::

## Applications of AI in finance | Slides 24-29 | must

| Application | What AI does | Clue in a story |
| --- | --- | --- |
| **Algorithmic trading** | Executes trades on predefined criteria, faster than people | Hedge fund, instant reaction to the market |
| **Risk management** | Predicts financial risks and suggests mitigation | Loan defaults, high-risk borrowers, adjusted interest rates |
| **Fraud detection** | Flags unusual transaction patterns and keeps learning | Stolen card, frozen account |
| **Personalized services** | Tailors advice and products to the customer | Robo-advisor, risk tolerance and goals |
| **Customer service** | Chatbots and assistants answer queries instantly | Balance checks, transfers, loan terms |

::example Same customer, two applications
A **robo-advisor** builds a portfolio around your risk tolerance and goals: personalized services. A **chatbot** tells you your balance: customer service.
::
::key
- Five applications: trading, risk, fraud, personalization, customer service
- Robo-advisor = personalized investing; chatbot = customer service
::

## Benefits, challenges and the future | Slides 30-34 | must

| Benefit | Why |
| --- | --- |
| **Efficiency** | Automates repetitive tasks, cutting time and cost |
| **Accuracy** | Processes large datasets precisely, reducing human error |
| **Scalability** | Handles vast amounts of data and transactions |
| **Innovation** | Creates new products such as robo-advisors |

| Challenge | Why |
| --- | --- |
| **Data privacy** | Large amounts of personal and financial data are collected, stored and used |
| **Bias in models** | Models inherit bias from their training data, giving unfair results |
| **Regulatory compliance** | AI in finance is subject to oversight |

::example One case, three problems
A loan approval system that isn't properly calibrated may favor certain demographics. That's **bias**, and it leads to **regulatory scrutiny** and **reputational damage**.
::
::mnemonic Benefits "EASI", challenges "PBR"
**E**fficiency, **A**ccuracy, **S**calability, **I**nnovation. **P**rivacy, **B**ias, **R**egulation.
::

**The future:** better predictive analytics, autonomous financial systems and stronger cybersecurity, including fully autonomous investment platforms with minimal human involvement.

::key
- Benefits: efficiency, accuracy, scalability, innovation
- Challenges: data privacy, bias, regulatory compliance
- Biased data in, unfair decisions out
::

@cheat
### Theory types
- Normative: assumptions, should (CAPM, EUT)
- Positive: data, does
- AI tests the first, finds patterns for the second
### Simple economy
- S0 = 10, S1 uncertain. B0 = 10, B1 = 10
- M = (N, Ω, P): assets, states, probabilities
### Arbitrage pricing
- Option price = cost of the replicating portfolio
- Stock + bond replicate the call
- FTAP: no arbitrage, risk-neutral measure, martingale
### Expected utility
- Completeness, transitivity, independence, continuity
- EV(A) = 0.5 × 100 − 0.5 × 50 = 25. EV(B) = 10
### Portfolio tools
- Markowitz 1952: mean and variance, historical data
- Sharpe 1966 = (Rp − rf) ÷ σp
- Below the frontier = inefficient
### CAPM vs. APT
- E(R) = rf + β(E(Rm) − rf); one factor
- APT, Ross 1970s: size, value, volatility, momentum
### Technologies and uses
- ML predicts, NLP reads, RPA repeats
- Trading, risk, fraud, personalized, customer service
### Pros and cons
- Efficiency, accuracy, scalability, innovation
- Privacy, bias, regulation

@mcq 2
A theory is derived from axioms about how a rational investor should choose. What kind of theory is it?
+ Normative
- Positive
- Empirical
- Descriptive
> Normative theories start from assumptions or axioms.
@mcq 8
Which two assets are combined to replicate a European call option?
+ The stock and a bond
- Two other call options
- The stock and gold
- A put and a currency
> A mix of the underlying stock and a bond can match the option's payoff.
@mcq 15
A portfolio returns 10% with a risk-free rate of 4% and a standard deviation of 12%. What is its Sharpe ratio?
+ 0.50
- 0.83
- 1.17
- 0.33
> (10 − 4) ÷ 12 = 0.50.
@mcq 23
Software fills in the same compliance form for thousands of accounts each night. Which technology is this?
+ RPA
- NLP
- Deep learning
- Reinforcement learning
> Routine, repetitive tasks are the job of robotic process automation.
@mcq 31
A lender's model was trained on past approvals that favored one group, and it now does the same. Which challenge is this?
+ Bias in the model
- Data privacy
- Low scalability
- Slow execution
> Models can inherit biases from the data they're trained on.
