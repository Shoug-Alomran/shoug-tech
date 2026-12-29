# CS316 Quiz 2 (Term 261): Importing, Summarizing and Visualizing Data

Course: CS316  
Source: docs/academics/computer-science/cs316/exams/16-quiz-2-importing-summarizing-visualizing/quiz-2-importing-summarizing-visualizing.html

## Paper

### Quiz 2 (Term 261): Importing, Summarizing and Visualizing Data

 The quiz as it was given in Term 261, as a read-only page. Work through it in your own notebook.

### Quiz 2 - CS316

 Chapter 2 — Importing, Summarizing, and Visualizing Data

Date: September 2nd, 2026

### 1. UCI Mushroom data set

 Using pandas, read the data into a DataFrame called mushroom, via read_csv.

We can import the file directly via its URL:

```
import pandas as pd

URL = 'http://archive.ics.uci.edu/ml/machine-learning-databases/mushroom/agaricus-lepiota.data'
mushroom = pd.read_csv(URL, header=None)
```

###  (a) How many features are in this dataset, and what are their respective types, also find the number of rows in the dataset by the same command?

 Write the appropriate command that allows to get the number of features in the dataset, their respective types, and the number of rows. (1 instruction only)

```
#Write the appropriate command that allows to get the number of features in the dataset, their respective types and the number of rows.
None
```

###  (b) Rename the first feature (index 0) to 'edibility' and the sixth feature (index 5) to 'odor'

 [Hint: the column names in pandas are immutable; so individual columns cannot be modified directly. However it is possible to assign the entire column names list via mushroom.columns = newcols.]

```
# create a list object that contains the column names
newcols = mushroom.None.tolist()

# assign new values in the list
None = 'edibility'
None = 'odor'

# replace the column names with our list
mushroom.columns = newcols
```

###  (c) Replace odor codes with their names; replace edibility codes with 'edible'/'poisonous'

 The 6th column lists the various odors of the mushrooms: encoded as 'a', 'c', .... Replace these with the names 'almond', 'creosote', etc. Also replace the 'edibility' categories 'e' and 'p' with 'edible' and 'poisonous'.

```
DICT = {'a': "almond", 'c': "creosote", 'f': "foul",
        'l':"anise",'m': "musty",'n':"none", 'p': "pungent",
        's':"spicy", 'y':"fishy"}
mushroom.odor = mushroom.odor.None

DICT = {'e': "edible", 'p':"poisonous"}
mushroom.edibility = mushroom.edibility.None
```

###  (d) Make a contingency table cross-tabulating 'odor' and 'edibility'.

```
None
```

 edibility |  edible |  poisonous |

 odor |   |   |

 almond |  400 |  0 |

 anise |  400 |  0 |

 creosote |  0 |  192 |

 fishy |  0 |  576 |

 foul |  0 |  2160 |

 musty |  0 |  36 |

 none |  3408 |  120 |

 pungent |  0 |  256 |

 spicy |  0 |  576 |

### Part 2

### The iris dataset

 The iris data set contains various features, including 'Petal.Length' and 'Sepal.Length', of three species of iris: setosa, versicolor, and virginica.

### Load the data set into a pandas DataFrame object.

```
import pandas as pd

urlprefix = 'http://vincentarelbundock.github.io/Rdatasets/csv/'
dataname = 'datasets/iris.csv'
iris = pd.read_csv(urlprefix + dataname)
```

###  1. Using seaborn, produce boxplots of 'Petal.Length' for each the three species, in one figure.

```
import seaborn as sns
import matplotlib.pyplot as plt

sns.boxplot(x=None, y=None, data=iris)
plt.show()
```

[image: Notebook output]

###  (2) Make a histogram with 20 bins for 'Petal.Length'.

```
plt.None (None, bins=None, edgecolor='black')
plt.xlabel("Petal.Length")
plt.show()
```

[image: Notebook output]

### (3)Interpretation of the histogram

Put your answers directly via Moodle

-
 Based on the histogram above, how many distinct clusters of values do you see?

-
 A gap with almost no observations (roughly between 2 and 3 here) is clear. What does a gap like this usually suggest about the underlying data. Is it more likely to be one homogeneous population, or a mixture of separate subgroups?
