@head Topic 1
@title Risk, Beta and Time-Varying Beta
@sources topic-1-risk-and-beta
@count 19
@tldr A stock's total risk splits into a market part you can't avoid (β²σM²) and a company part you can diversify away, and beta, which measures the market part, changes over time.
@why This topic feeds Quiz 1 and the Major, and it's the base of the lab assignments. Expect to **compute** variance, covariance, beta, systematic and unsystematic risk from returns, and to **interpret** a beta or a rolling beta chart. The rolling beta slides are marked by hand as important.
@connect The single-index model here comes from FIN320. Topic 2 uses the same split: diversification removes the unsystematic part, so an optimal portfolio is left with market risk.
@goals
- Define risk and total risk, and split it into systematic and unsystematic parts
- Classify a risk event as systematic or unsystematic
- Calculate beta with the formula, the Excel function and a regression
- Calculate systematic and unsystematic risk from beta
- Interpret betas above, below and equal to 1, and compute an adjusted beta
- Explain how rolling beta is calculated, used, and what can go wrong
@vocab
Risk | The variability of the actual return from the expected return.
Variance (σ²) | The average squared distance of returns from their mean.
Standard deviation (σ) | The square root of variance, in the same units as returns.
Total risk | Systematic risk plus unsystematic risk.
Systematic risk | Uncertainty that affects the entire market. Also called market risk; it can't be diversified away.
Unsystematic risk | Uncertainty from one company or industry. Also called specific risk; it can be diversified away.
Covariance | How two return series move together.
Beta (β) | How sensitive a security is to the market: covariance with the market divided by market variance.
Raw beta | Beta estimated directly from historical returns.
Adjusted beta | 0.67 × raw beta + 0.33 × 1.0, an estimate of future beta.
Rolling beta | Beta recalculated over a moving window, showing how it changes with time.
Window size | The length of data used for each rolling beta, such as 6 months.
Benchmark | The index a security is compared with, such as the S&P 500.
@map
2-3 | Risk and total risk | MEMORIZE | Definition and the split
4-5 | Total risk, covariance and portfolio variance formulas | WRITE | β²σM² + σ²(e)
6-7 | Systematic risk and examples | MEMORIZE | Classify an event
8-9 | Unsystematic risk and examples | MEMORIZE | Classify an event
10-11 | Beta: formula and meaning | WRITE | Cov ÷ Var, then interpret
12-15 | Rolling beta: method, uses, challenges | MEMORIZE | Window size trade-off
16-17 | Beta on Bloomberg; adjusted beta | WRITE | 0.67 and 0.33
18-19 | Lab problem and exercise | WRITE | The full calculation in order

## Risk and total risk | Slides 2-3 | must

**Risk** is the variability of the actual return from the expected return. It's measured by the **variance** or, more commonly, the **standard deviation** (the square root of the variance).

::formula The split
Total risk = systematic risk + unsystematic risk
::

::plot Adding stocks removes only one part of total risk | Number of stocks | Portfolio risk | 40 | 40
fn - 1 : 18 + 20*exp(-x/7)
dash - 2 : 1,18 40,18
text Total risk: 9,30
text Systematic risk stays: 24,12
::

As you add stocks, company-specific surprises cancel out. The market part stays however many you hold.

::trap Standard deviation is the square root, not the variance itself
If variance is 0.04, standard deviation is 0.20, or 20%. Check which one the question gives you before you use it.
::
::key
- Risk = variability of actual return around expected return
- Standard deviation = √variance, the more common measure
- Total = systematic + unsystematic
::

## Systematic or unsystematic? | Slides 6-9 | must

| | Systematic (market) risk | Unsystematic (specific) risk |
| --- | --- | --- |
| **Affects** | The entire market | One company or industry |
| **Diversification** | **Can't** remove it | **Can** remove it |
| **Measured by** | Beta | The leftover part, σ²(e) |
| **Slide examples** | Recession, depression, inflation, deflation, interest rate changes, natural calamities, pandemics | Death of the founder or CEO, fire or theft, accounting scandals, fraud, incompetent management, poor training |

::mnemonic "System = everyone, Unique = one"
**System**atic hits the whole **system**. **Un**systematic is **un**ique to one firm.
::
::check Classify: the central bank raises rates; a drug company's factory burns down; hyperinflation; a CFO is caught falsifying accounts.
Rate rise: **systematic**. Factory fire: **unsystematic**. Hyperinflation: **systematic**. Falsified accounts: **unsystematic**.
::
::trap Ask how many companies feel it
A fire at one factory is unsystematic. An earthquake that shuts down a whole economy is a natural calamity, which the slides list as systematic.
::
::key
- Systematic: market-wide, can't be diversified away
- Unsystematic: company or industry, can be diversified away
::

## The risk formulas | Slides 4-5 | must

::formula Single-index model
Total risk of a stock: σi² = βi² × σM² + σ²(ei)
Covariance of two stocks: Cov(ri, rj) = βi × βj × σM²
Total risk of a portfolio: σP² = βP² × σM² + σ²(eP)
Portfolio beta: βP = weighted average of the stocks' betas
::

- **βi²σM²** is the systematic part.
- **σ²(ei)** is the firm-specific part. Find it by subtraction: **total variance − β²σM²**.

::steps Split a stock's risk
A stock has a beta of 1.5 and a standard deviation of 35%. The market's standard deviation is 20%.
Total variance = 0.35² = **0.1225**.
Systematic = 1.5² × 0.20² = 2.25 × 0.04 = **0.0900**.
Unsystematic = 0.1225 − 0.0900 = **0.0325**.
Share explained by the market = 0.0900 ÷ 0.1225 = **73.5%**.
::
::steps Covariance of two stocks
Betas of 1.2 and 0.8, market variance 0.04.
Covariance = 1.2 × 0.8 × 0.04 = **0.0384**.
::
::trap Square the beta and work in variances
The split adds up in **variances**, not standard deviations. In the example, 0.30 + 0.18 isn't 0.35. Take square roots only at the very end.
::
::key
- Systematic = β² × market variance
- Unsystematic = total variance − systematic
- Covariance = βi × βj × market variance
::

## Estimating beta | Slides 10-11, 18-19 | must

::formula Beta
β = Cov(Re, Rm) ÷ Var(Rm)
Re = return on the stock, Rm = return on the market
::

There are **three methods**, and all give the same answer on the same data:

1. **Formula**: covariance divided by market variance
2. **Excel function**: SLOPE(stock returns, market returns)
3. **Regression** of stock returns (Y) on market returns (X): beta is the **slope**

::steps Full worked example with five returns
Stock returns (%): 4, −2, 6, 1, 1. Market returns (%): 2, −1, 4, 0, 0.
Means: stock 10 ÷ 5 = **2**, market 5 ÷ 5 = **1**.
Stock deviations: 2, −4, 4, −1, −1. Market deviations: 1, −2, 3, −1, −1.
Products: 2 + 8 + 12 + 1 + 1 = **24**. Sample covariance = 24 ÷ 4 = **6**.
Market squares: 1 + 4 + 9 + 1 + 1 = **16**. Sample variance = 16 ÷ 4 = **4**.
Beta = 6 ÷ 4 = **1.5**.
Stock squares: 4 + 16 + 16 + 1 + 1 = 38. Stock variance = 38 ÷ 4 = **9.5**.
Systematic = 1.5² × 4 = **9**. Unsystematic = 9.5 − 9 = **0.5**.
::
::plot The regression line for those returns: slope = beta | Market return (shifted by 2) | Stock return (shifted by 3) | 7 | 11
line slope_1.5 1 : 0.5,2 6.5,11
dot : 4,7
dot : 1,1
dot : 6,9
dot : 2,4
::

The points are shifted so the axes start at zero; the slope is unchanged.

::trap Don't mix sample and population functions
In Excel, pair **COVARIANCE.S with VAR.S** (or COVARIANCE.P with VAR.P). Mixing them gives a beta that doesn't match SLOPE.
::
::trap Which series is X?
The market is always X and the stock is always Y. Swapping them gives a different slope.
::
::tip Prices are not returns
Step 1 of the lab problem is to turn prices into returns: (today's price − yesterday's price) ÷ yesterday's price.
::
::key
- β = covariance with the market ÷ market variance
- Formula, SLOPE and regression agree
- Lab order: returns, variance and SD, covariance, beta, systematic, unsystematic, rolling beta
::

## Reading a beta | Slides 11, 16-17 | must

| Beta | Meaning |
| --- | --- |
| **β = 1** | Expected to move with the market |
| **β > 1** | More volatile than the market |
| **β < 1** | Less volatile than the market |

The slide's example: a beta of **1.2** is theoretically **20% more volatile** than the market. If the market falls 10%, the stock is expected to fall about 12%.

::formula Adjusted beta (Bloomberg)
Adjusted beta = 0.67 × raw beta + 0.33 × 1.0
::
::steps The slide's Goldman Sachs example
Raw beta 1.04. Adjusted = 0.67 × 1.04 + 0.33 × 1.0 = 0.6968 + 0.33 = **1.03**.
::
::steps A low beta moves up
Raw beta 0.70. Adjusted = 0.67 × 0.70 + 0.33 = 0.469 + 0.33 = **0.80**.
::

**Why adjust?** Raw beta describes the past. The adjusted beta estimates the **future** beta by assuming it drifts towards the market average of **1**.

On Bloomberg: type the ticker, press EQUITY, type BETA and press GO. The DES9 page also shows raw and adjusted beta.

::trap Beta isn't total risk
A stock with a low beta can still be very risky because of company problems. Beta measures the **market** part only.
::
::key
- 1 = with the market; above 1 = more volatile; below 1 = less volatile
- Adjusted = 0.67 × raw + 0.33, pulled towards 1
::

## Rolling beta | Slides 12-15 | must

**Rolling (time-varying) beta** recalculates beta over many **overlapping** sub-periods, so you see how the relationship with the benchmark changes.

::steps How to calculate it
Choose a **window**, for example 6 months or 1 year.
Calculate beta inside that window.
**Shift** the window forward by a set period, such as a week or a month.
Recalculate, and repeat to the end of the data. Plot the results.
::
::steps How many betas do you get?
36 monthly returns, a 12-month window, moved one month at a time: 36 − 12 + 1 = **25 rolling betas**.
::

Five applications:

- **Portfolio management**: refine construction as asset betas evolve
- **Risk assessment**: detect structural changes and anticipate volatility
- **Algorithmic trading**: improve trade execution as risk profiles change
- **Diversification strategy**: find periods when an asset diversifies well
- **Detecting market anomalies**: spot abnormal behavior and possible profit

Four challenges:

- **Window size**: too small captures **noise**; too large **smooths out** real changes
- **Data quality**: missing or incorrect data gives unreliable results
- **Interpretation**: explaining a change needs economic and market knowledge
- **Model assumptions**: regression assumes a **linear** relationship, which may not always hold

::mnemonic Challenges: "Which Data Is Modelled?"
**W**indow, **D**ata, **I**nterpretation, **M**odel assumptions.
::
::check A stock's 1-year rolling beta climbs from 0.8 to 1.5. What does it tell a portfolio manager?
The stock went from less volatile than the market to more volatile. Its **systematic risk rose**, so the portfolio now carries more market risk. The manager could cut the position or add low-beta assets, after finding out why it changed.
::
::key
- Window, calculate, shift, recalculate
- Small window = noisy; large window = too smooth
- Number of betas = observations − window + 1 when you move one step at a time
::

@cheat
### Risk split
- Total = systematic + unsystematic
- σi² = β²σM² + σ²(e)
- Unsystematic = total variance − β²σM²
- Cov(i, j) = βi βj σM²
### Classify
- Systematic: recession, inflation, rates, pandemic
- Unsystematic: CEO death, fire, scandal, fraud
- Only unsystematic can be diversified away
### Beta
- β = Cov(Re, Rm) ÷ Var(Rm)
- Formula, SLOPE, regression
- Y = stock, X = market
- β = 1.2: 20% more volatile
- Adjusted = 0.67 × raw + 0.33
### Rolling beta
- Window, calculate, shift, repeat
- Small window: noise. Large: too smooth
- Count = n − window + 1
### Lab order
- Returns, variance, SD, covariance, beta, systematic, unsystematic, rolling beta

@mcq 4
A stock has a beta of 2 and the market variance is 0.03. What is its systematic variance?
+ 0.12
- 0.06
- 0.03
- 0.015
> β²σM² = 4 × 0.03 = 0.12.
@mcq 7
Which event is a systematic risk?
+ A sudden rise in interest rates
- A warehouse theft at one retailer
- The resignation of one CEO
- An accounting scandal at one bank
> Interest rate changes affect the whole market.
@mcq 15
What is the danger of a very short rolling window?
+ It captures noise
- It hides every change
- It needs no market data
- It makes beta equal 1
> With few observations, each odd return moves the beta a lot.
@mcq 17
A raw beta is 1.40. What is the adjusted beta?
+ 1.27
- 1.40
- 0.94
- 1.73
> 0.67 × 1.40 + 0.33 = 0.938 + 0.33 = 1.268.
@mcq 11
A stock has a beta of 0.6. How is it expected to behave?
+ Less volatile than the market
- More volatile than the market
- Exactly like the market
- Always opposite to the market
> A positive beta below 1 means it moves in the same direction, but less.
