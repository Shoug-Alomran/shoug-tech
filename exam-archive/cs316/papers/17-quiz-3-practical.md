# CS316 Quiz 3 (Term 261): Practical Quiz

Course: CS316  
Source: docs/academics/computer-science/cs316/exams/17-quiz-3-practical/quiz-3-practical.html

## Paper

### Quiz 3 (Term 261): Practical Quiz

 The quiz as it was given in Term 261, as a read-only page. Work through it in your own notebook.

### Practical Quiz 3 — Intro to AI & Data Science

### Term : 261

###  Topics: Missing Values · Loss Functions · Linear Regression

### Scenario

 You are a data scientist at a city hospital. The hospital's bed-management team wants to predict a patient's length of stay (in days) at admission, so they can plan bed capacity and staffing.

You are given records of 300 past patients with these columns:

 Column |  Description |

 age |  Patient age (years) |

 bmi |   Body-mass index (some values were not recorded)  |

 systolic_bp |   Systolic blood pressure, mmHg (some values were not recorded)  |

 prior_admissions |  Number of previous hospital admissions |

 length_of_stay |  Target: days spent in hospital |

 Most stays are short, but older patients with several prior admissions tend to stay noticeably longer, and a minority of patients end up as long stays (over 20 days).

### Instructions

- Run the setup cell first (do not modify it).

- Complete every cell marked # YOUR CODE HERE.

-  Written answers go in the markdown cells marked (double-click to edit). Keep them short (2–4 sentences).

 Student name: ____ ID: ______

```
import numpy as np
import pandas as pd
import matplotlib.pyplot as plt
from sklearn.linear_model import LinearRegression
from sklearn.model_selection import train_test_split
from scipy import stats

# ---- Synthetic hospital dataset (do NOT modify) ----
rng = np.random.default_rng(42)
n = 300
age = rng.integers(20, 90, n)
bmi = rng.normal(27, 4.5, n).round(1)
systolic_bp = rng.normal(130, 15, n).round(0)
prior_admissions = rng.poisson(1.8, n)
los = (1.0 + 0.12*age + 0.15*(bmi-27) + 0.03*(systolic_bp-130)
       + 3.0*prior_admissions + rng.normal(0, 2.2, n))
los = np.clip(los, 1, None).round(1)
# Elderly patients with several prior admissions naturally tend toward long stays —
# there is no separate "outlier injection" step; the long tail emerges from the features.

# Missing values: BMI not recorded for some patients, BP for others
bmi[rng.random(n) < 0.12] = np.nan
systolic_bp[rng.random(n) < 0.08] = np.nan

df = pd.DataFrame({
    "age": age, "bmi": bmi, "systolic_bp": systolic_bp,
    "prior_admissions": prior_admissions, "length_of_stay": los,
})
df.head()
```

  |  age |  bmi |  systolic_bp |  prior_admissions |  length_of_stay |

 0 |  26 |  31.8 |  147.0 |  3 |  16.4 |

 1 |  74 |  27.7 |  136.0 |  3 |  17.0 |

 2 |  65 |  26.3 |  128.0 |  3 |  16.6 |

 3 |  50 |  NaN |  135.0 |  1 |  6.4 |

 4 |  50 |  19.5 |  159.0 |  1 |  6.6 |

###  Part 1 — Handling Missing Values, Skew & Outliers (1.5 points)

### Q1.1 — Find the missing data (0.25 pts)

 Compute the percentage of missing values in each column of df and store it in a pandas Series called missing_pct. (values from 0 to 100)

```
missing_pct = None
missing_pct
```

  |  0 |

 age |  0.0 |

 bmi |  14.0 |

 systolic_bp |  9.0 |

 prior_admissions |  0.0 |

 length_of_stay |  0.0 |

dtype: float64

###  QV.1 — Visualize the distribution and missingness (No question here, you will need to look at the output)

 Numbers alone can hide a lot. Two plots are given below: 1. A histogram of length_of_stay 2. A bar chart of missing_pct (from Q1.1), to see which columns have missing data and how much.

 Also the skewness of length_of_stay is computed. Skewness is 0 for a symmetric distribution, positive for a right-skewed (long right tail) distribution, negative for a left-skewed one.

```
# 1) Histogram of length_of_stay
plt.figure(figsize=(6, 4))
plt.hist(df["length_of_stay"], bins=20, edgecolor="black")
plt.xlabel("Length of stay (days)")
plt.ylabel("Number of patients")
plt.title("Distribution of length of stay")
plt.show()

# 2) Bar chart of missing_pct
plt.figure(figsize=(5, 4))
missing_pct.plot(kind="bar", edgecolor="black")
plt.ylabel("% missing")
plt.title("Missing values by column")
plt.tight_layout()
plt.show()

# 3) Skewness
los_skew = float(stats.skew(df["length_of_stay"]))
print(f"Skewness of length_of_stay: {los_skew:.3f}")
```

[image: Notebook output]

[image: Notebook output]

```
Skewness of length_of_stay: 0.296

```

```
# 1) Side-by-side boxplots
fig, axes = plt.subplots(1, 3, figsize=(12, 4))
axes[0].boxplot(df["bmi"].dropna())
axes[0].set_title("BMI")
axes[1].boxplot(df["systolic_bp"].dropna())
axes[1].set_title("Systolic BP")
axes[2].boxplot(df["length_of_stay"])
axes[2].set_title("Length of stay")
plt.tight_layout()
plt.show()

# 2) Count outliers in length_of_stay with the 1.5*IQR rule
q1, q3 = np.percentile(df["length_of_stay"], [25, 75])
iqr = q3 - q1
lower, upper = q1 - 1.5 * iqr, q3 + 1.5 * iqr
n_outliers_los = int(((df["length_of_stay"] < lower) | (df["length_of_stay"] > upper)).sum())
print(f"IQR bounds: [{lower:.1f}, {upper:.1f}]  ->  {n_outliers_los} outlier(s) in length_of_stay")
```

[image: Notebook output]

```
IQR bounds: [-2.4, 27.6]  ->  2 outlier(s) in length_of_stay

```

### QV.2 — Interpret what you see (0.25 pt, written)

 Your answer: Based on QV.1, answer briefly: 1. Is length_of_stay roughly symmetric, right-skewed, or left-skewed? 2. What does the skewness number tell you?

 Your answers:

 (1) length_of_stay is ____

 (2) ______

### Q1.2 — Choose a strategy (0.5 pt, written)

 The hospital says BMI is missing more often for very ill or emergency patients, because staff had no time to measure it.

 Your answer: Would it be safe to simply drop all rows with a missing BMI? Explain why or why not, using the idea of data being "missing at random" vs "not at random".

 Your answer:  ________

### Q1.3 — Impute (0.5 pts)

 Create a copy of df called df_imp and: 1. Add a new column bmi_missing equal to 1 if the BMI was missing and 0 otherwise (this preserves the information that the value was not measured).

-  Fill missing bmi and systolic_bp values with the median of each column.

 df_imp must contain no missing values and the original df must stay unchanged.

```
df_imp = df.copy()

#YOUR CODE HERE
df_imp["bmi_missing"] = None
df_imp["bmi"] = None
df_imp["systolic_bp"] = None

```

  |  0 |

 age |  0 |

 bmi |  0 |

 systolic_bp |  0 |

 prior_admissions |  0 |

 length_of_stay |  0 |

 bmi_missing |  0 |

dtype: int64

### Part 2 — Loss Functions (0.75 points)

 A loss function measures how wrong the predictions are. Here you will implement three of them from scratch with NumPy .

### Q2.1 — Implement the losses (0.75 pts)

 Complete the functions: - mse(y_true, y_pred): mean squared error - mae(y_true, y_pred): mean absolute error - rmse(y_true, y_pred): root mean squared error

```
def mse(y_true, y_pred):
    y_true, y_pred = np.asarray(y_true), np.asarray(y_pred)
    #YOUR CODE HERE
    return None

def mae(y_true, y_pred):
    y_true, y_pred = np.asarray(y_true), np.asarray(y_pred)
    #YOUR CODE HERE
    return None

def rmse(y_true, y_pred):
    y_true, y_pred = np.asarray(y_true), np.asarray(y_pred)
    #YOUR CODE HERE
    return None
```

### Part 3 — Linear Regression (3 points)

 Now build the predictive model using your cleaned data df_imp. Use these features:

```
features = ["age", "bmi", "systolic_bp", "prior_admissions", "bmi_missing"]
target   = "length_of_stay"

```

### Q3.1 — Train/test split (0.25 pt)

 Split the data into 80% training / 20% testing with random_state=42. Create X_train, X_test, y_train, y_test.

```
features = ["age", "bmi", "systolic_bp", "prior_admissions", "bmi_missing"]
target = "length_of_stay"

X = df_imp[features]
y = df_imp[target]

#YOUR CODE HERE
X_train, X_test, y_train, y_test = None

print(X_train.shape, X_test.shape)
```

```
(240, 5) (60, 5)

```

### Q3.2 — Fit the model (0.5 pt)

-  Create a LinearRegression model called model

- Fit it on the appropriate set of data.

 The learned coefficients are stored in a pandas Series called coefs and printed out

```
#YOUR CODE HERE

# 1. create the model
model = None

#2. Fit the model on data
None

coefs = pd.Series(model.coef_, index=features)

print("Intercept:", model.intercept_)
print(coefs)
```

```
Intercept: -5.694448716655197
age                 0.122982
bmi                 0.169335
systolic_bp         0.013311
prior_admissions    3.021978
bmi_missing        -0.248916
dtype: float64

```

### Q3.3 — Evaluate the model on the test set (0.5 pt)

- Predict on X_test → y_pred.

-  Compute test_mse, test_mae, test_rmse using your own functions from Part 2. Actual vs predicted values (scatter plot) are plotted with the line  $y=x$  for reference.

```
#YOUR CODE HERE
y_pred = None

test_mse = None
test_mae = None
test_rmse = None

print(f"MSE={test_mse:.3f}, MAE={test_mae:.3f}, RMSE={test_rmse:.3f}")

plt.figure(figsize=(5, 5))
plt.scatter(y_test, y_pred, alpha=0.7)
lims = [min(y_test.min(), y_pred.min()), max(y_test.max(), y_pred.max())]
plt.plot(lims, lims, "r--", label="y = x")
plt.xlabel("Actual length of stay (days)")
plt.ylabel("Predicted length of stay (days)")
plt.title("Actual vs predicted")
plt.legend()
plt.show()
```

```
MSE=5.598, MAE=1.783, RMSE=2.366

```

[image: Notebook output]

### Q3.4 — Use the model (1 pt)

 A new patient is admitted: age 68, BMI 31, systolic BP 145, 2 prior admissions, BMI was measured (bmi_missing = 0).

 Predict his length of stay and store the result (a single number) in new_pred.

```
#YOUR CODE HERE

new_patient = pd.DataFrame([[None]], columns=features)

new_pred = None

print(f"Predicted stay: {float(new_pred[0]):.1f} days")
```

```
Predicted stay: 15.9 days

```

### Q3.5 — Interpret the coefficients (0.5 pt, written)

 Look at the coefficient of prior_admissions in coefs. Explain in one sentence what it means in this hospital context.

 Your answer: ____
