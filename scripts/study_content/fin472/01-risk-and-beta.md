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
2-3 | Risk and total risk | EXPLAIN | Definition and the split
4-5 | Total risk, covariance and portfolio variance formulas | CALCULATE | β²σM² + σ²(e)
6-7 | Systematic risk and examples | APPLY | Classify an event
8-9 | Unsystematic risk and examples | APPLY | Classify an event
10-11 | Beta: formula and meaning | CALCULATE | Cov ÷ Var, then interpret
12-15 | Rolling beta: method, uses, challenges | EXPLAIN | Window size trade-off
16-17 | Beta on Bloomberg; adjusted beta | CALCULATE | 0.67 and 0.33
18-19 | Lab problem and exercise | CALCULATE | The full calculation in order

## Risk and total risk | Slides 2-3 | must

Suppose you expect a stock to return 10% this year. It could return 25%, or it could lose 8%. **Risk is that gap between what you expected and what you actually get.** A surprise in either direction counts, which is why risk is measured with a statistic about spread rather than by counting losses.

::slide 3 | The slide's tree is worth redrawing from memory: total risk is measured by σ and splits into a part you can eliminate and a part you can't.
::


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
::steps Variance and standard deviation by hand
Returns over four months (%): 6, −2, 8, 0.
Mean = (6 − 2 + 8 + 0) ÷ 4 = **3**.
Deviations: 3, −5, 5, −3. Squares: 9, 25, 25, 9, which add to **68**.
Sample variance = 68 ÷ (4 − 1) = **22.67**.
Standard deviation = √22.67 = **4.76%**.
A typical month lands about 4.8 percentage points away from the 3% average.
::
::why Why analysts quote the standard deviation
Variance is in "percent squared", which means nothing to a reader. Taking the square root returns the number to plain percent, so it can be compared directly with the return.
::
::key
- Risk = variability of actual return around expected return
- Standard deviation = √variance, the more common measure
- Total = systematic + unsystematic
::

## Systematic or unsystematic? | Slides 6-9 | must

The split matters because of what you can **do** about each part. If one company's factory burns down, a portfolio of 30 stocks hardly notices. If interest rates jump, all 30 feel it at once, and owning a 31st stock doesn't help. So investors are rewarded for carrying **market** risk, but not for company risk they could have removed for free.

::slide 7 | Every example here reaches the whole economy. The handwritten note says it plainly: these "cannot be avoided".
::
::slide 9 | Compare with this list: each event belongs to one business. The slide also uses the name "idiosyncratic risk" for the same thing.
::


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
::tip Four names, two ideas
**Systematic = market risk** (slide 6 also calls it volatility). **Unsystematic = specific = firm-specific = idiosyncratic risk.** A question may use any of these names.
::
::check A new tax hits only cement companies. Is that systematic or unsystematic?
**Unsystematic.** Slide 8 defines it as uncertainty from the **company or industry** you invest in. An investor can diversify it away by holding other industries.
::
::key
- Systematic: market-wide, can't be diversified away
- Unsystematic: company or industry, can be diversified away
::

## The risk formulas | Slides 4-5 | must

These formulas turn the last lesson into numbers. A stock has two sources of movement: the market pulling it (scaled by its beta) and its own news. Both are written as variances, so they can be added.

::slide 4 | The two printed formulas give total risk and covariance. The handwriting rearranges the first one into the form you'll use most: unsystematic = total − β²σM².
::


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
::steps Risk of a two-stock portfolio
60% in stock A (β = 1.4) and 40% in stock B (β = 0.9). Market σ = 20%. The portfolio's firm-specific variance is 0.0050.
Portfolio beta = 0.6 × 1.4 + 0.4 × 0.9 = 0.84 + 0.36 = **1.20**.
Systematic variance = 1.20² × 0.04 = 1.44 × 0.04 = **0.0576**.
Total variance = 0.0576 + 0.0050 = **0.0626**.
Portfolio σ = √0.0626 = **25.0%**.
::
::why Why does covariance have no firm-specific term?
The model assumes one company's private news has nothing to do with another's. The only thing two stocks share is the market, so the market is the only reason they move together. That leaves βi × βj × σM².
::
::check Stock X has σ = 30% and β = 1. The market's σ is 20%. How much of X's variance could diversification remove?
Total = 0.30² = 0.09. Systematic = 1² × 0.04 = 0.04. Unsystematic = 0.09 − 0.04 = **0.05**, which is 0.05 ÷ 0.09 = **55.6%** of the variance.
::
::key
- Systematic = β² × market variance
- Unsystematic = total variance − systematic
- Covariance = βi × βj × market variance
::

## Estimating beta | Slides 10-11, 18-19 | must

Beta answers one question: **when the market moves 1%, how much does this stock usually move?** Covariance tells you whether the two move together. Dividing by the market's variance scales that into "per 1% of market movement".

::slide 10 | Read the formula with its definitions underneath. The top is about the stock and the market together; the bottom is about the market alone.
::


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
::plot The regression line for those five returns: its slope is beta | Market return (%) | Stock return (%) | -3:6 | -5:10
line β = 1.5 1 : -2.5,-3.25 4.8,7.7
dot : 2,4
dot : -1,-2
dot : 4,6
dot : 0,1
ticks x: -2=-2 2=2 4=4
ticks y: -4=-4 4=4 8=8
::

Each dot is one period (two periods share the dot at market 0, stock 1). The line passes through the averages (1, 2) and rises 1.5 for every 1 the market rises. The dots don't sit exactly on the line, and those gaps are the **unsystematic** part.

::trap Don't mix sample and population functions
In Excel, pair **COVARIANCE.S with VAR.S** (or COVARIANCE.P with VAR.P). Mixing them gives a beta that doesn't match SLOPE.
::
::trap Which series is X?
The market is always X and the stock is always Y. Swapping them gives a different slope.
::
::tip Prices are not returns
Step 1 of the lab problem is to turn prices into returns: (today's price − yesterday's price) ÷ yesterday's price.
::
::slide 18 | This is the lab problem, and the handwriting says "steps". The order matters because each line needs the one above it.
::

The same steps in Excel, with Intel prices in column B, S&P 500 prices in column C and 250 daily returns in D3:D252 and E3:E252:

| Step | What to type |
| --- | --- |
| 1. Daily returns | `=(B3-B2)/B2`, then `=(C3-C2)/C2`, copied down |
| 2. Variance, SD | `=VAR.S(D3:D252)`, `=STDEV.S(D3:D252)`, and the same for E |
| 3. Covariance | `=COVARIANCE.S(D3:D252,E3:E252)` |
| 4a. Beta, formula | covariance ÷ market variance |
| 4b. Beta, function | `=SLOPE(D3:D252,E3:E252)`: stock first, market second |
| 4c. Beta, regression | Data Analysis > Regression, Y = stock, X = market; read the X coefficient |
| 5. Systematic risk | `beta^2 * market variance` |
| 6. Unsystematic risk | stock variance − systematic risk |

::check Slide 19's exercise uses 3 years of monthly data. How many prices and how many returns do you need?
36 monthly **returns** need **37 prices**, because each return compares two prices.
::
::key
- β = covariance with the market ÷ market variance
- Formula, SLOPE and regression agree
- Lab order: returns, variance and SD, covariance, beta, systematic, unsystematic, rolling beta
::

## Reading a beta | Slides 11, 16-17 | must

Beta is a comparison with the market, whose own beta is always 1. So read it as "times the market": 1.2 means 1.2 times the market's moves, and 0.6 means about 60% of them.

::slide 11 | The three cases (equal to, above and below 1) and the 1.2 example are the part to be able to explain in your own words.
::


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
::slide 16 | Bloomberg's beta screen for Goldman Sachs. The dots are weekly returns against the S&P 500, the line is the regression and the box shows raw beta 1.04 and adjusted beta 1.03.
::
::tip Read the rest of the Bloomberg box
It also shows **R² = 0.43**. That means about 43% of Goldman's return variation was explained by the market. The other 57% was firm-specific.
::
::check A stock has a raw beta of 1.60. Without calculating, will the adjusted beta be higher or lower? Then calculate it.
**Lower**, because the adjustment always pulls towards 1. Adjusted = 0.67 × 1.60 + 0.33 = 1.072 + 0.33 = **1.40**.
::
::key
- 1 = with the market; above 1 = more volatile; below 1 = less volatile
- Adjusted = 0.67 × raw + 0.33, pulled towards 1
::

## Rolling beta | Slides 12-15 | must

One beta calculated from ten years of data hides everything that changed in those ten years. A company may take on debt, enter a new business or live through a crisis. Rolling beta replaces the single number with a **line on a chart**: one beta for each window, so you can see when the risk changed.

::slide 13 | The words to notice are "overlapping" and "window". The handwriting reminds you that choosing the window size comes first.
::

::plot The same stock, two window sizes | Month | Beta | 36 | 2
curve - 5 : 3,1.0 6,1.45 9,0.7 12,1.3 15,0.85 18,1.5 21,1.0 24,1.75 27,1.15 30,1.7 34,1.3
curve - 1 : 12,1.0 18,1.08 24,1.2 30,1.33 34,1.4
text Short window: 24,1.86
text Long window: 30,1.02
ticks y: 0.5=0.5 1=1.0 1.5=1.5
ticks x: 12=12 24=24 36=36
::

The numbers are invented to show the pattern. The **short** window jumps around because a few unusual returns dominate it. The **long** window is calm and shows the slow rise, but it starts later and reacts late.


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
::steps Watch a window roll
Returns for months 1 to 6, with a window of 4 months.
First beta uses months **1-4**. Second uses **2-5**. Third uses **3-6**.
That's 6 − 4 + 1 = **3 betas**.
Months 3 and 4 appear in all three windows. That's what "overlapping" means, and it's why rolling beta changes gradually.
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
@mcq 2
Why is standard deviation used more often than variance to describe risk?
+ It is in the same units as the return
- It removes all company-specific risk
- It is always larger than the variance
- It needs no historical return data
> The square root turns "percent squared" back into percent.
@mcq 4
A stock has a total variance of 0.10, a beta of 1.5 and the market variance is 0.04. What is its unsystematic variance?
+ 0.01
- 0.04
- 0.06
- 0.09
> Systematic = 2.25 × 0.04 = 0.09, so 0.10 − 0.09 = 0.01.
@mcq 10
The covariance of a stock with the market is 0.036 and the market variance is 0.03. What is beta?
+ 1.20
- 0.83
- 0.066
- 1.08
> 0.036 ÷ 0.03 = 1.20.
@mcq 13
You have 24 monthly returns and use a 12-month window that moves one month at a time. How many betas do you get?
+ 13
- 12
- 24
- 2
> 24 − 12 + 1 = 13.
@mcq 18
In Excel's SLOPE function, which returns go first to get beta?
+ The stock's returns
- The market's returns
- The risk-free returns
- The larger of the two
> SLOPE takes the known Y values first. The stock is Y and the market is X.
