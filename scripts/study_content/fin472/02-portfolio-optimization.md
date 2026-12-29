@head Topic 2
@title Portfolio Optimization
@sources topic-2-portfolio-optimization
@count 15
@tldr Portfolio optimization picks the asset mix with the best return for its risk, using means, variances and covariances, ranks portfolios by Sharpe ratio, then mixes the best one with the risk-free asset to suit the investor.
@why Taught in Weeks 4-5, just before Quiz 1. Expect calculations (portfolio return and risk, **Sharpe ratio**, complete portfolio) and short explanations of the efficient frontier, the advantages, and how AI helps. A handwritten note warns to **use brackets** in the Sharpe formula.
@connect Topic 1 split risk into two parts; diversification here removes the unsystematic one. Topic 3 studies volatility, the σ you use in every formula below.
@goals
- Describe the two-part asset allocation process
- Explain what diversification removes and what it can't
- State the advantages of portfolio optimization
- Calculate portfolio return, variance and volatility
- Read the efficient frontier, the Capital Allocation Line and the Capital Market Line
- Calculate a Sharpe ratio and a complete portfolio's return and risk
- Explain how AI improves portfolio optimization and its challenges
@vocab
Asset class | A group of similar investments, such as equities, bonds, gold or real estate.
Asset allocation | Choosing the asset classes and their weights.
Weight (w) | The share of the portfolio's money in one asset.
Diversification | Spreading money across assets to remove unsystematic risk.
Optimal portfolio | The portfolio with the best risk-return trade-off for the investor.
Modern Portfolio Theory (MPT) | Markowitz's method for balancing risk and return through diversification.
Covariance matrix (Σ) | A table of every asset's variance and every pair's covariance.
Volatility | The standard deviation of returns.
Efficient frontier | Portfolios with the maximum expected return at each level of volatility.
Capital Allocation Line (CAL) | Risk-return combinations of a risk-free asset and a risky portfolio.
Capital Market Line (CML) | The CAL drawn through the market portfolio.
Sharpe ratio | Risk premium divided by standard deviation.
Complete portfolio | The investor's whole mix of the risky portfolio and the risk-free asset.
Rebalancing | Trading back to the target weights after prices move.
@map
2-3 | Asset allocation in two parts; diversification | MEMORIZE | The two steps in order
4-6 | Advantages of optimization | MEMORIZE | Four advantages with reasons
7-8 | MPT and mean-variance analysis | WRITE | Mean, variance, volatility
9-10 | Efficient frontier, CML, CAL | MEMORIZE | Label the graph
11 | Sharpe ratio | WRITE | Calculate and rank
12 | Complete portfolio | WRITE | Return and risk with weight y
13-14 | AI and portfolio optimization | MEMORIZE | Complements, doesn't replace
15 | Implementation challenges | MEMORIZE | List of five

## Building a portfolio: the two steps | Slides 2-3 | must

1. **Select asset classes** and decide each class's **weight**. Common classes: equities, bonds, gold, real estate.
2. **Select assets within each class**: how much of a particular stock or bond to hold.

**Diversification** removes **unsystematic** (non-priced) risk. If one asset underperforms, the others protect the portfolio.

::analogy Planning a buffet
First you decide how much of the table goes to mains, salads and desserts: asset classes. Then you choose the actual dishes: assets within each class. If one dish fails, guests still eat.
::
::trap Diversification doesn't remove all risk
It removes the company part only. **Market risk stays**, so a diversified portfolio can still fall in a recession.
::
::key
- Step 1: classes and weights. Step 2: assets within each class
- Diversification removes unsystematic risk only
::

## Advantages of portfolio optimization | Slides 4-6 | know

| Advantage | Why |
| --- | --- |
| **Maximizing return** | The highest return for a given level of risk |
| **Identifying market opportunities** | Active managers track market data and act ahead of others |
| **Risk management** | Keeps the investor within their risk tolerance |
| **Efficiency in allocation** | Evaluates market fluctuation and performance deviations, so capital is used well |

The right mix fits the investor's **return expectation, risk tolerance and time horizon**.

::mnemonic "MORE"
**M**aximize return, **O**pportunities, **R**isk management, **E**fficient allocation.
::
::key
- Four advantages: return, opportunities, risk management, efficiency
- The mix depends on return expectation, risk tolerance and time horizon
::

## Mean-variance analysis | Slides 7-8 | must

**Modern Portfolio Theory**, developed by **Harry Markowitz** in the **1950s**, says diversifying across assets gives the best balance of risk and return.

::formula Portfolio mean and risk (w = weights, μ = expected returns, Σ = covariance matrix)
Mean return = wᵀμ
Variance = wᵀΣw
Volatility = √(wᵀΣw)
::

For **two assets** the matrix formula becomes:

::formula Two-asset portfolio
E(rp) = w1 × r1 + w2 × r2
σp² = w1²σ1² + w2²σ2² + 2 × w1 × w2 × Cov(1, 2)
Cov(1, 2) = ρ × σ1 × σ2
::
::steps Worked example: 60% stocks, 40% bonds
Stocks: return 12%, σ 20%. Bonds: return 6%, σ 10%. Correlation 0.25.
Return = 0.6 × 12 + 0.4 × 6 = 7.2 + 2.4 = **9.6%**.
Covariance = 0.25 × 0.20 × 0.10 = **0.005**.
Variance = 0.36 × 0.04 + 0.16 × 0.01 + 2 × 0.6 × 0.4 × 0.005 = 0.0144 + 0.0016 + 0.0024 = **0.0184**.
Volatility = √0.0184 = **13.6%**.
A plain weighted average of the two volatilities is 16%. The 2.4-point drop is the benefit of diversification.
::

There are **two objectives** (high mean, low variance), so it's a **multi-objective optimization** problem. Higher return usually means higher variance. The point you choose depends on how **aggressive or risk-averse** you are.

::trap Risk isn't a weighted average
Return is a weighted average. Volatility isn't, unless the correlation is exactly 1.
::
::key
- Mean wᵀμ, variance wᵀΣw, volatility √(wᵀΣw)
- Lower correlation means lower portfolio risk
- Two objectives: maximize mean, minimize variance
::

## The efficient frontier, CAL and CML | Slides 9-10 | must

Risk (standard deviation) is on the **X-axis**, expected return on the **Y-axis**.

::plot Frontier, Capital Market Line and market portfolio | Volatility (%) | Expected return (%) | 30 | 18
curve Frontier 1 : 9,6 10,7.6 12,9.2 15,10.7 20,12.4 26,13.9
line CML 2 : 0,4 25,15.17
dot Market portfolio: 15,10.7
dot Inefficient asset: 20,7
text Risk-free rate: 4,3
::

There are **two equivalent ways** to find the frontier:

- **maximize** expected return for a given standard deviation, or
- **minimize** standard deviation for a given expected return.

Points **inside** the frontier are individual assets or non-optimal combinations.

| Line | What it shows |
| --- | --- |
| **Efficient frontier** | The best portfolios made of risky assets only |
| **CAL** | Mixes of the risk-free asset and **any** chosen risky portfolio |
| **CML** | The CAL that touches the frontier at the **market portfolio** |

The **slope** of a CAL is the **Sharpe ratio** of its risky portfolio, so the steepest line is the best one.

::trap Frontier or line?
The frontier is a **curve** of risky portfolios. The CAL and CML are **straight lines** that start at the risk-free rate.
::
::key
- X = risk, Y = return
- Inside the frontier = not optimal
- CAL slope = Sharpe ratio; the CML goes through the market portfolio
::

## The Sharpe ratio | Slide 11 | must

::formula Sharpe ratio
Sp = (E(rp) − rf) ÷ σp
::
::steps Rank three portfolios (risk-free rate 4%)
A: return 10%, σ 12%. S = (10 − 4) ÷ 12 = **0.50**.
B: return 14%, σ 25%. S = (14 − 4) ÷ 25 = **0.40**.
C: return 8%, σ 6%. S = (8 − 4) ÷ 6 = **0.67**.
Ranking: **C, A, B**. The lowest return ranks first because it earned the most per unit of risk.
::
::trap The bracket warning on the slide
In a cell or calculator, type **=(10-4)/12**. Without brackets, 10 − 4 ÷ 12 gives 9.67.
::
::key
- Risk premium ÷ standard deviation
- Higher is better; rank by the ratio, not the return
- Always bracket the subtraction
::

## The complete portfolio | Slide 12 | must

An investor puts a share **y** in the risky portfolio and **1 − y** in the risk-free asset.

::formula Complete portfolio
E(rc) = y × E(rp) + (1 − y) × rf
σc = y × σp
::
::steps 60% in the risky portfolio
E(rp) = 12%, σp = 20%, rf = 4%, y = 0.6.
Return = 0.6 × 12 + 0.4 × 4 = 7.2 + 1.6 = **8.8%**.
Risk = 0.6 × 20 = **12%**.
Sharpe = (8.8 − 4) ÷ 12 = **0.40**, the same as the risky portfolio: (12 − 4) ÷ 20 = 0.40.
::
::steps Work backwards from a risk limit
The investor accepts at most 15% volatility. y = 15 ÷ 20 = **0.75**, so 75% risky and 25% risk-free.
Return = 0.75 × 12 + 0.25 × 4 = 9 + 1 = **10%**.
::
::tip Why is there only one term in σc?
The risk-free asset has a standard deviation of zero and no covariance with the risky portfolio, so only y × σp is left.
::
::check A more risk-averse investor changes y. In which direction, and what happens to the Sharpe ratio?
y goes **down**: more in the risk-free asset, so both return and risk fall. The Sharpe ratio **stays the same**, because every mix lies on the same line.
::
::key
- y = share in the risky portfolio
- Return is a weighted average; risk is y × σp
- Changing y moves you along the CAL without changing the Sharpe ratio
::

## AI and portfolio optimization | Slides 13-15 | must

AI-augmented optimization **extends** traditional theory with:

- **Dynamic asset allocation** that adapts to the market
- **Complex pattern recognition** in market behavior
- **Multi-factor optimization** across many constraints
- **Real-time rebalancing signals**
- **Alternative data** integration

It processes structured **and** unstructured data and finds subtle relationships traditional statistics may miss.

::trap AI complements traditional theory
The slide's wording is "complement **rather than replace**". Markowitz's framework stays; AI improves its inputs and speed.
::

The four enhancements on slide 14:

1. **Enhanced Markowitz optimization**
2. **Dynamic risk-return trade-off analysis**
3. **Improved covariance estimation**
4. **Transaction cost optimization**

The five implementation challenges:

| Challenge | What can go wrong |
| --- | --- |
| **Data quality and consistency** | Wrong inputs give wrong weights |
| **Model interpretability** | Nobody can explain why the model traded |
| **Regulatory compliance** | The process must satisfy supervisors |
| **Infrastructure requirements** | Computing power and systems are costly |
| **Talent acquisition and retention** | People who know both finance and AI are scarce |

::mnemonic Challenges: "DRIMT"
**D**ata, **R**egulation, **I**nfrastructure, **M**odel interpretability, **T**alent.
::
::key
- AI adds dynamic allocation, patterns, many factors, real-time signals and alternative data
- It complements traditional theory
- Five challenges: data, interpretability, regulation, infrastructure, talent
::

@cheat
### Build
- 1: classes and weights. 2: assets in each class
- Diversification removes unsystematic risk
- MORE: maximize, opportunities, risk, efficiency
### Mean-variance
- E(rp) = w1r1 + w2r2
- σp² = w1²σ1² + w2²σ2² + 2w1w2Cov
- Cov = ρσ1σ2
- Matrix: wᵀμ, wᵀΣw, √(wᵀΣw)
### Lines
- Frontier: curve, risky assets
- CAL: risk-free + a risky portfolio
- CML: CAL through the market portfolio
- Slope of CAL = Sharpe
### Sharpe
- (E(rp) − rf) ÷ σp; bracket first
### Complete portfolio
- E(rc) = yE(rp) + (1 − y)rf
- σc = yσp
- y = target σ ÷ σp
### AI
- Complements, doesn't replace
- Data, interpretability, regulation, infrastructure, talent

@mcq 2
A manager decides to hold 50% equities, 30% bonds and 20% gold. Which step is this?
+ Selecting asset classes
- Selecting assets within a class
- Rebalancing
- Estimating beta
> Choosing classes and weights comes first; picking individual securities comes second.
@mcq 10
What does a point inside the efficient frontier represent?
+ A non-optimal combination
- The market portfolio
- The risk-free asset
- A portfolio that can't exist
> Inside points are individual assets or combinations that can be improved.
@mcq 11
Portfolio return 11%, risk-free rate 3%, standard deviation 16%. What is the Sharpe ratio?
+ 0.50
- 0.69
- 0.88
- 0.19
> (11 − 3) ÷ 16 = 0.50.
@mcq 12
An investor puts 30% in a risky portfolio with a volatility of 20%. What is the complete portfolio's volatility?
+ 6%
- 14%
- 20%
- 50%
> σc = y × σp = 0.3 × 20% = 6%.
@mcq 14
How does the slide describe AI's relationship with traditional portfolio theory?
+ It complements the theory
- It replaces the theory
- It contradicts the theory
- It has no link to the theory
> AI-augmented approaches complement rather than replace traditional theory.
