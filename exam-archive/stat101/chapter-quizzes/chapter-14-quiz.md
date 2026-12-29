# STAT101 · Chapter 14 Quiz — Introduction to Linear Regression and Correlation Analysis

Course: STAT101  
Source: docs/academics/math/stat101/exams/chapter-14-quiz/chapter-14-quiz.html

## Paper

### Multiple Choice
 8 points · 1 each

Q1A correlation coefficient of r = -0.91 indicates:§ Correlation

( )  a) A weak negative linear relationship

( )  b) A strong negative linear relationship

( )  c) A strong positive linear relationship

( )  d) No linear relationship at all

Q2Which of the following is true about the least squares method?§ Least Squares

( )  a) It minimizes the sum of the residuals (not squared)

( )  b) It maximizes r²

( )  c) It minimizes the sum of the squared residuals, Σ(y - ŷ)²

( )  d) It minimizes the standard error of the slope only

Q3In the regression equation ŷ = 175.83 + 49.91x from the Midwest example, what does b₁ = 49.91 mean?§ Slope Interpretation

( )  a) 49.91% of sales is explained by years with the company

( )  b) The correlation between x and y is 49.91

( )  c) For each additional year with the company, predicted sales rise on average by $49,910

( )  d) A rep with 0 years of experience is predicted to have $49,910 in sales

Q4A regression’s r² = 0.20 means:§ r²

( )  a) The correlation coefficient is 0.20

( )  b) Only 20% of the variation in y is explained by x; 80% is due to other factors

( )  c) The model is definitely not useful and should never be reported

( )  d) 80% of the variation in y is explained by x

Q5Which statement correctly distinguishes a confidence interval from a prediction interval in regression?§ CI vs. PI

( )  a) They are always exactly the same width

( )  b) The confidence interval is always wider because it accounts for individual variation

( )  c) The prediction interval is wider because it must account for the extra variability of a single new observation, not just the mean

( )  d) The prediction interval only applies when n > 100

Q6A scatter plot shows a clear U-shaped (curvilinear) pattern, but the computed r = 0.05. What should you conclude?§ Nonlinear Relationships

( )  a) There is no relationship between x and y whatsoever

( )  b) There may be a strong relationship, just not a linear one — r only detects linear association

( )  c) The data must contain a calculation error

( )  d) A straight-line regression is still the best model to use here

Q7Using a regression equation built on x-values ranging from 1 to 9 to predict y at x = 50 is an example of:§ Extrapolation

( )  a) Homoscedasticity

( )  b) The least squares criterion

( )  c) Extrapolation

( )  d) The coefficient of determination

Q8If a regression’s slope t-test gives t = 4.75 with df = 10 at α = 0.05 (two-tailed critical value 2.228), the correct decision is:§ Slope Significance Test

( )  a) Fail to reject H₀; the slope could be zero

( )  b) Reject H₀; the slope is significantly different from zero

( )  c) The test is inconclusive without the p-value

( )  d) Recompute using r instead of b₁

### Short Answer
 8 points

§ 14.2 Least Squares Slope · 3 pts

A sample of n = 8 has Σx = 40, Σy = 200, Σxy = 1,100, Σx² = 220. Compute the slope b₁.

____

Answer Key
b₁ = [nΣxy - (Σx)(Σy)] ÷ [nΣx² - (Σx)²] = [8(1,100) - (40)(200)] ÷ [8(220) - 40²] = (8,800 - 8,000) ÷ (1,760 - 1,600) = 800 ÷ 160 = 5.0

§ 14.2 Least Squares Intercept · 2 pts

Using the same data as Question 9 (n = 8, x̄ = 5, ȳ = 25, b₁ = 5.0), find the intercept b₀ and the full regression equation.

____

Answer Key
b₀ = ȳ - b₁x̄ = 25 - (5.0)(5) = 25 - 25 = 0. Regression equation: ŷ = 0 + 5.0x, i.e. ŷ = 5.0x.

§ 14.2 Coefficient of Determination · 3 pts

For the Midwest Distribution data (r = 0.8325, n = 12), calculate r² and explain in one sentence what it means about sales.

____

Answer Key
r² = (0.8325)² = 0.6931. About 69.3% of the variation in sales among these reps is explained by how many years they've been with the company; the remaining 30.7% is explained by other factors not in this model.

0 / 16

 Review the answer key on each question above for anything you missed.

 0/8MCQ 0/8Short Answer

## Questions with answers (11)

Answer numbers count from 0, matching the numbered options.

### 1

- tag: Correlation
- q: A correlation coefficient of r = -0.91 indicates:
- options: 
  0. A weak negative linear relationship
  1. A strong negative linear relationship
  2. A strong positive linear relationship
  3. No linear relationship at all
- correct: 1
- explain: r ranges from -1.0 to +1.0, and the magnitude (how close |r| is to 1) tells you the strength of the linear relationship while the sign tells you the direction. |-0.91| = 0.91 is very close to 1, so this is a strong relationship, and the negative sign means x and y move in opposite directions — so it is a strong negative linear relationship. "Weak negative" is wrong because 0.91 is far from 0 (weak would be closer to 0, e.g. -0.15); "strong positive" has the wrong sign; and "no linear relationship" would require r close to 0, not -0.91.
- CORRECT ANSWER: A strong negative linear relationship

### 2

- tag: Least Squares
- q: Which of the following is true about the least squares method?
- options: 
  0. It minimizes the sum of the residuals (not squared)
  1. It maximizes r²
  2. It minimizes the sum of the squared residuals, Σ(y - ŷ)²
  3. It minimizes the standard error of the slope only
- correct: 2
- explain: By definition, the least squares method chooses b₀ and b₁ so that Σ(y - ŷ)² (the sum of squared residuals, i.e. SSE) is as small as possible. "Minimizes the sum of the residuals (not squared)" is wrong because the raw (unsquared) residuals from any line through (x̄, ȳ) already sum to zero — that quantity can't be meaningfully minimized further, which is exactly why squaring is needed. "Maximizes r²" describes a side effect (since r² = 1 - SSE/SST, minimizing SSE does raise r²), not the mechanism that defines the method. "Minimizes the standard error of the slope only" is unrelated — the method fits the whole line, not just one coefficient's standard error.
- CORRECT ANSWER: It minimizes the sum of the squared residuals, Σ(y - ŷ)²

### 3

- tag: Slope Interpretation
- q: In the regression equation ŷ = 175.83 + 49.91x from the Midwest example, what does b₁ = 49.91 mean?
- options: 
  0. 49.91% of sales is explained by years with the company
  1. The correlation between x and y is 49.91
  2. For each additional year with the company, predicted sales rise on average by $49,910
  3. A rep with 0 years of experience is predicted to have $49,910 in sales
- correct: 2
- explain: The slope b₁ is the average change in y for each one-unit increase in x, so b₁ = 49.91 (in thousands of dollars) means predicted sales rise by $49,910 for every additional year with the company. "49.91% explained" confuses the slope with r², which is a percentage; "correlation is 49.91" is impossible since r can only range from -1 to 1; and "0 years → $49,910" describes the intercept b₀ = 175.83, not the slope — a rep with 0 years is predicted to have $175,830 in sales, not $49,910.
- CORRECT ANSWER: For each additional year with the company, predicted sales rise on average by $49,910

### 4

- tag: r²
- q: A regression’s r² = 0.20 means:
- options: 
  0. The correlation coefficient is 0.20
  1. Only 20% of the variation in y is explained by x; 80% is due to other factors
  2. The model is definitely not useful and should never be reported
  3. 80% of the variation in y is explained by x
- correct: 1
- explain: r² = SSR/SST is the proportion of the total variation in y explained by x, so r² = 0.20 means 20% of the variation in y is explained by x, leaving 80% explained by other factors not in the model. "Correlation coefficient is 0.20" confuses r with r² — r would actually be √0.20 ≈ 0.447 here, not 0.20. "Definitely not useful" overstates the case — a low r² means x alone doesn’t explain much of y, but the relationship can still be statistically significant and useful context. "80% explained by x" simply reverses the explained/unexplained percentages.
- CORRECT ANSWER: Only 20% of the variation in y is explained by x; 80% is due to other factors

### 5

- tag: CI vs. PI
- q: Which statement correctly distinguishes a confidence interval from a prediction interval in regression?
- options: 
  0. They are always exactly the same width
  1. The confidence interval is always wider because it accounts for individual variation
  2. The prediction interval is wider because it must account for the extra variability of a single new observation, not just the mean
  3. The prediction interval only applies when n > 100
- correct: 2
- explain: Compare the two formulas: the CI uses √[1/n + (xₚ-x̄)²/Σ(x-x̄)²] while the PI uses √[1 + 1/n + (xₚ-x̄)²/Σ(x-x̄)²] — the PI has that extra "+1" because it must capture the added uncertainty of one individual y-value scattering around the line, on top of the uncertainty in estimating the mean. That extra term makes the PI strictly wider than the CI at the same xₚ, so "always exactly the same width" and "the CI is always wider" are both backwards, and there is no n > 100 restriction on when a prediction interval applies.
- CORRECT ANSWER: The prediction interval is wider because it must account for the extra variability of a single new observation, not just the mean

### 6

- tag: Nonlinear Relationships
- q: A scatter plot shows a clear U-shaped (curvilinear) pattern, but the computed r = 0.05. What should you conclude?
- options: 
  0. There is no relationship between x and y whatsoever
  1. There may be a strong relationship, just not a linear one — r only detects linear association
  2. The data must contain a calculation error
  3. A straight-line regression is still the best model to use here
- correct: 1
- explain: r specifically measures the strength of a straight-line (linear) association — a U-shaped curve can have x and y perfectly related in a nonlinear sense while still producing r ≈ 0, because the positive and negative deviations from a straight line cancel out. So the correct conclusion is that a strong relationship may still exist, just not a linear one. "No relationship whatsoever" ignores the clear pattern visible in the scatter plot; "calculation error" is unwarranted since a low r with a curved pattern is expected, not a sign of a mistake; and fitting a straight line here would still be the wrong model, since the true pattern is curved.
- CORRECT ANSWER: There may be a strong relationship, just not a linear one — r only detects linear association

### 7

- tag: Extrapolation
- q: Using a regression equation built on x-values ranging from 1 to 9 to predict y at x = 50 is an example of:
- options: Homoscedasticity | The least squares criterion | Extrapolation | The coefficient of determination
- correct: 2
- explain: Extrapolation is using a regression equation to predict y for x-values far outside the range of x actually observed in the sample — here the data only covers x = 1 to 9, so predicting at x = 50 is a large, risky extrapolation with no evidence the linear pattern continues that far. Homoscedasticity refers to residuals having constant variance across x (a model assumption, not a prediction practice); the least squares criterion is the method used to fit the line itself; and the coefficient of determination (r²) measures explained variation, unrelated to the range of x used for prediction.
- CORRECT ANSWER: Extrapolation

### 8

- tag: Slope Significance Test
- q: If a regression’s slope t-test gives t = 4.75 with df = 10 at α = 0.05 (two-tailed critical value 2.228), the correct decision is:
- options: 
  0. Fail to reject H₀; the slope could be zero
  1. Reject H₀; the slope is significantly different from zero
  2. The test is inconclusive without the p-value
  3. Recompute using r instead of b₁
- correct: 1
- explain: For a two-tailed test, you reject H₀ when |t| exceeds the critical value. Here |4.75| > 2.228, so H₀: β₁ = 0 is rejected and the slope is judged significantly different from zero. "Fail to reject" is wrong because the computed t clearly exceeds the critical value; the decision is not "inconclusive without the p-value" since comparing t to the critical value is a complete, valid decision rule on its own; and there is no need to "recompute using r" — r and b₁ test the same underlying relationship and are not interchangeable inputs to this test.
- CORRECT ANSWER: Reject H₀; the slope is significantly different from zero

### 9

- qid: sa1
- topic: § 14.2 Least Squares Slope
- q: A sample of n = 8 has Σx = 40, Σy = 200, Σxy = 1,100, Σx² = 220. Compute the slope b₁.
- max: 3
- required: 3
- groups: 
  0. - label: Numerator: nΣxy − (Σx)(Σy) = 800
     - kws: 8800 | 8,800 | 8000 | 8,000 | 800
  1. - label: Denominator: nΣx² − (Σx)² = 160
     - kws: 1760 | 1,760 | 1600 | 1,600 | 160
  2. - label: b₁ = 800 / 160 = 5.0
     - kws: 5.0 | b1 = 5 | b₁ = 5 | slope is 5 | slope of 5 | = 5
- modelAnswer: b₁ = [nΣxy - (Σx)(Σy)] ÷ [nΣx² - (Σx)²] = [8(1,100) - (40)(200)] ÷ [8(220) - 40²] = (8,800 - 8,000) ÷ (1,760 - 1,600) = 800 ÷ 160 = 5.0

### 10

- qid: sa2
- topic: § 14.2 Least Squares Intercept
- q: Using the same data as Question 9 (n = 8, x̄ = 5, ȳ = 25, b₁ = 5.0), find the intercept b₀ and the full regression equation.
- max: 2
- required: 2
- groups: 
  0. - label: b₀ = ȳ − b₁x̄ = 25 − 25 = 0
     - kws: b0 = 0 | b₀ = 0 | 25 - 25 | intercept is 0 | intercept of 0
  1. - label: Regression equation ŷ = 5.0x
     - kws: 5.0x | 5x | ŷ = 5 | y = 5x | regression equation
- modelAnswer: b₀ = ȳ - b₁x̄ = 25 - (5.0)(5) = 25 - 25 = 0. Regression equation: ŷ = 0 + 5.0x, i.e. ŷ = 5.0x.

### 11

- qid: sa3
- topic: § 14.2 Coefficient of Determination
- q: For the Midwest Distribution data (r = 0.8325, n = 12), calculate r² and explain in one sentence what it means about sales.
- max: 3
- required: 3
- groups: 
  0. - label: r² = (0.8325)² ≈ 0.6931
     - kws: 0.6931 | 0.693 | 69.3
  1. - label: About 69.3% of the variation in sales is explained by years with the company
     - kws: 69.3% | years with the company | explained by | variation in sales
  2. - label: Remaining ~30.7% is due to other factors
     - kws: 30.7% | other factors | not explained | unexplained
- modelAnswer: r² = (0.8325)² = 0.6931. About 69.3% of the variation in sales among these reps is explained by how many years they've been with the company; the remaining 30.7% is explained by other factors not in this model.
