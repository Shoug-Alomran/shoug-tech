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
2-3 | Asset allocation in two parts; diversification | EXPLAIN | The two steps in order
4-6 | Advantages of optimization | MEMORIZE | Four advantages with reasons
7-8 | MPT and mean-variance analysis | CALCULATE | Mean, variance, volatility
9-10 | Efficient frontier, CML, CAL | EXPLAIN | Label the graph
11 | Sharpe ratio | CALCULATE | Calculate and rank
12 | Complete portfolio | CALCULATE | Return and risk with weight y
13-14 | AI and portfolio optimization | EXPLAIN | Complements, doesn't replace
15 | Implementation challenges | MEMORIZE | List of five

## Building a portfolio: the two steps | Slides 2-3 | must

Portfolio optimization starts with a big decision and then makes smaller ones. First you choose how much goes to stocks, bonds, gold or real estate. Only then do you ask which stocks. The order matters because the first choice sets most of the portfolio's risk.

::slide 2 | The two steps are in bold. The last sentence introduces the efficient frontier, which gets its own lesson below.
::


1. **Select asset classes** and decide each class's **weight**. Common classes: equities, bonds, gold, real estate.
2. **Select assets within each class**: how much of a particular stock or bond to hold.

**Diversification** removes **unsystematic** (non-priced) risk. If one asset underperforms, the others protect the portfolio.

::analogy Planning a buffet
First you decide how much of the table goes to mains, salads and desserts: asset classes. Then you choose the actual dishes: assets within each class. If one dish fails, guests still eat.
::
::trap Diversification doesn't remove all risk
It removes the company part only. **Market risk stays**, so a diversified portfolio can still fall in a recession.
::
::example SAR 100,000, step by step
**Step 1, classes:** 60% equities, 30% bonds, 10% gold: SAR 60,000, 30,000 and 10,000.
**Step 2, inside equities:** split the 60,000 between a bank, a telecom company and a retailer.
If the retailer collapses, only part of the 60,000 is hurt, and bonds and gold aren't affected by that company's problem.
::
::tip "Non-priced risk" on slide 3
The market doesn't pay you extra return for risk you could have removed yourself. That's why unsystematic risk is called **non-priced**.
::
::key
- Step 1: classes and weights. Step 2: assets within each class
- Diversification removes unsystematic risk only
::

## Advantages of portfolio optimization | Slides 4-6 | know

All four advantages come from replacing guesswork with a measured process. The first one is the main objective. The slide calls it the "first and foremost" one, so lead with it in a written answer.

::slide 4 | Note the full phrase: maximize return **for a given level of risk**. The handwriting adds "associate the level of risk". Leaving that part out makes the answer incomplete.
::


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
::check "Portfolio optimization means picking the investments with the highest return." What's wrong with this sentence?
It leaves out **risk**. The goal is the highest return **for a given level of risk**, or the lowest risk for a given return. The highest-return asset alone may be far too risky for the investor.
::
::key
- Four advantages: return, opportunities, risk management, efficiency
- The mix depends on return expectation, risk tolerance and time horizon
::

## Mean-variance analysis | Slides 7-8 | must

Markowitz's insight was that you shouldn't judge an asset alone. What matters is **how it behaves next to the others**. Two risky assets that rise and fall at different times can make a calmer portfolio than either one alone.

::slide 8 | The symbols look hard but say two simple things: wᵀμ is the weighted average return, and wᵀΣw is the variance once every pair of assets is counted.
::

Reading the symbols:

- **w** is the list of weights, such as 60% and 40%
- **μ** is the list of expected returns
- **Σ** (sigma) is the covariance matrix: each asset's variance, plus the covariance of every pair
- **T** means transposed: the list is turned on its side so the multiplication works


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
::steps The same portfolio when the correlation changes
Same 60/40 mix: the first two terms always add to 0.0144 + 0.0016 = 0.0160.
Correlation **+1**: covariance 0.02, variance 0.0160 + 0.0096 = 0.0256, volatility **16.0%**.
Correlation **0.25**: volatility **13.6%** (the example above).
Correlation **0**: variance 0.0160, volatility **12.6%**.
Correlation **−1**: covariance −0.02, variance 0.0160 − 0.0096 = 0.0064, volatility **8.0%**.
The return is **9.6%** in every case. Only the risk changed.
::
::tip In Excel
With weights in A1:A2, returns in B1:B2 and the covariance matrix in D1:E2: return is `=SUMPRODUCT(A1:A2,B1:B2)` and variance is `=MMULT(TRANSPOSE(A1:A2),MMULT(D1:E2,A1:A2))`. In older Excel, confirm the second with Ctrl+Shift+Enter.
::
::key
- Mean wᵀμ, variance wᵀΣw, volatility √(wᵀΣw)
- Lower correlation means lower portfolio risk
- Two objectives: maximize mean, minimize variance
::

## The efficient frontier, CAL and CML | Slides 9-10 | must

Plot every possible mix of risky assets on a risk-return graph and you get a cloud of points. Most are pointless to own, because another mix gives more return for the same risk. The **upper-left edge** of the cloud is what's left after removing those. That edge is the efficient frontier.

::slide 9 | The slide's graph has everything: the cloud of portfolios, the curved frontier, and the straight Capital Market Line that starts at the risk-free rate and touches the curve at the market portfolio.
::


Risk (standard deviation) is on the **X-axis**, expected return on the **Y-axis**.

::plot Frontier, Capital Market Line and market portfolio | Volatility (%) | Expected return (%) | 30 | 18
curve - 1 : 9,6 10,7.5 12,9.2 15,10.7 20,12.75 26,14.2
line CML 2 : 0,4 25,15.17
dot : 15,10.7
text Market portfolio: 9.5,12.2
dot Inefficient asset: 20,7
text Risk-free rate: 4,3
text Frontier: 27.5,12.6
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
::steps Read the graph like an examiner
**Inefficient asset**: volatility 20%, return 7%. Go straight **up** at 20%: the frontier earns about 12.8%, so you gain return for the same risk.
Or go straight **left** at a 7% return: the frontier gets there with a volatility of about 10%, so you halve the risk.
Both moves prove the asset is **not** efficient, and they match the two ways of building the frontier.
::
::check Can a rational investor hold a portfolio above the Capital Market Line?
No. Nothing available reaches that area. The CML already shows the best return for each level of risk once the risk-free asset is included.
::
::key
- X = risk, Y = return
- Inside the frontier = not optimal
- CAL slope = Sharpe ratio; the CML goes through the market portfolio
::

## The Sharpe ratio | Slide 11 | must

A 14% return sounds better than 8%, but how much risk was taken to get it? The Sharpe ratio answers this by dividing the **extra return above the risk-free rate** by the risk. It's the "price" you were paid per unit of volatility.

::slide 11 | The handwriting is the warning to remember: "need to put bracket or it will be wrong".
::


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
::check A portfolio returns 3% when the risk-free rate is 5%. Volatility is 10%. What is the Sharpe ratio, and what does it say?
(3 − 5) ÷ 10 = **−0.20**. The investor took risk and earned **less** than the risk-free asset. A negative Sharpe ratio means the risk wasn't rewarded.
::
::key
- Risk premium ÷ standard deviation
- Higher is better; rank by the ratio, not the return
- Always bracket the subtraction
::

## The complete portfolio | Slide 12 | must

You found the best risky portfolio. But a cautious investor and a bold investor don't need different risky portfolios. They hold the **same** one and mix it with different amounts of the risk-free asset. That one decision is the letter **y**.

::slide 12 | Two short formulas. The return has two parts, and the risk has only one, because the risk-free asset adds no risk.
::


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
::steps What if y is above 1?
The investor borrows at 4% and puts **125%** into the risky portfolio (12% return, 20% volatility), so y = 1.25.
Return = 1.25 × 12 + (1 − 1.25) × 4 = 15 − 1 = **14%**.
Risk = 1.25 × 20 = **25%**.
Sharpe = (14 − 4) ÷ 25 = **0.40**, still the same.
The slide doesn't show borrowing, but the formula handles it.
::
::key
- y = share in the risky portfolio
- Return is a weighted average; risk is y × σp
- Changing y moves you along the CAL without changing the Sharpe ratio
::

## AI and portfolio optimization | Slides 13-15 | must

Mean-variance analysis has a weak point: it's only as good as its inputs. Expected returns and covariances are estimated from the past, and they change. AI helps most exactly there, by estimating better inputs, updating them faster and reading data a spreadsheet can't.

::slide 14 | "Complement rather than replace" is the key sentence, followed by the four enhancements.
::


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
::example What each enhancement looks like in practice
**Enhanced Markowitz optimization**: better return forecasts go into the same model.
**Dynamic risk-return analysis**: the mix is reviewed as conditions change, not once a year.
**Improved covariance estimation**: the model notices that two stocks have started moving together.
**Transaction cost optimization**: it skips a trade whose cost is larger than its benefit.
::
::check A fund's AI model sells all its bank shares, and nobody can tell the clients why. Which challenge is this?
**Model interpretability.** If the regulator also asks for an explanation, **regulatory compliance** becomes a second problem.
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
@mcq 8
Two portfolios have the same assets and weights, but the correlation between the assets falls. What happens?
+ Volatility falls and expected return is unchanged
- Volatility falls and expected return also falls
- Volatility rises and expected return is unchanged
- Volatility is unchanged and expected return rises
> Correlation enters only the variance formula. The return is still a weighted average.
@mcq 7
Who developed Modern Portfolio Theory?
+ Harry Markowitz
- William Sharpe
- Stephen Ross
- Eugene Fama
> The slide credits Markowitz, in the 1950s.
@mcq 9
Which line starts at the risk-free rate and touches the frontier at the market portfolio?
+ The Capital Market Line
- The efficient frontier
- The regression line
- The yield curve
> The CML is the straight line through the market portfolio.
@mcq 12
E(rp) = 10%, rf = 2% and y = 0.5. What is the complete portfolio's expected return?
+ 6%
- 5%
- 8%
- 12%
> 0.5 × 10 + 0.5 × 2 = 6%.
@mcq 5
Which three investor characteristics should the asset mix suit?
+ Return expectation, risk tolerance, time horizon
- Age of the bank, trading volume, tax rate
- Share price, dividend date, company size
- Beta, inflation rate, exchange rate
> Slide 5 lists these three under risk management.
