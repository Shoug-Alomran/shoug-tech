# CS311 Practice Major 2 | Shoug's Digital Garden

Course: CS311  
Source: docs/academics/computer-science/cs311/exams/practice-major-2/practice-major-2.html

## Paper

SELF-GRADED · COMPREHENSIVE PRACTICE

### Practice Major 2

 Apply the chapter’s definitions, distinctions, techniques, and quality implications. Submit for instant grading; every item includes an explanation or model answer.

 24 questions20 MCQ + 4 short answer28 points35 minutes

### Multiple Choice — Concept Application

Q1
Which set of properties must each greedy choice have?

( )  A. Recursive, overlapping, optimal

( )  B. Feasible, globally optimal, revocable

( )  C. Random, feasible, reversible

( )  D. Feasible, locally optimal, irrevocable

Q2
The greedy rule for fractional knapsack takes items by:

( )  A. Original order

( )  B. Lowest weight

( )  C. Highest benefit-to-weight ratio

( )  D. Highest benefit

Q3
Fractional knapsack by greedy takes:

( )  A. O(n log n)

( )  B. O(nW)

( )  C. O(n²)

( )  D. O(2ⁿ)

Q4
Deadline scheduling first sorts jobs by:

( )  A. Profit, in increasing order

( )  B. Deadline, in increasing order

( )  C. Job number

( )  D. Profit, in non-increasing order

Q5
A greedy algorithm at each step:

( )  A. Solves all overlapping subproblems

( )  B. Backtracks when a choice is bad

( )  C. Tries every possible option

( )  D. Takes the best option available now

Q6
Dijkstra's algorithm requires edge weights that are:

( )  A. Strictly negative

( )  B. Non-negative

( )  C. Integers only

( )  D. All equal

Q7
Using a simple list, Dijkstra's running time is:

( )  A. O(V log E)

( )  B. O(V²)

( )  C. O(E log V)

( )  D. O(E²)

Q8
In the example, after finalizing D with distance 1, an edge D to G of weight 4 gives G:

( )  A. Distance 4

( )  B. Distance 1

( )  C. Distance 5

( )  D. Distance 8

Q9
Why is D not updated when B is processed?

( )  A. B was processed first

( )  B. D is already known

( )  C. Its weight is negative

( )  D. B has no edge to D

Q10
The previous pointers are used to:

( )  A. Reconstruct the shortest path

( )  B. Store weights

( )  C. Detect cycles

( )  D. Choose the next vertex

Q11
A spanning tree on n vertices has how many edges?

( )  A. n

( )  B. n − 1

( )  C. 2n

( )  D. n + 1

Q12
What does Kruskal do when the cheapest edge would create a cycle?

( )  A. Adds it anyway

( )  B. Rejects it and moves on

( )  C. Removes an existing edge

( )  D. Restarts the algorithm

Q13
Prim's algorithm grows:

( )  A. A single tree from a start vertex

( )  B. A forest of separate trees

( )  C. A cycle covering all vertices

( )  D. Two trees that meet in the middle

Q14
Two correct MST algorithms give different trees on a graph with tied edges. Their total weights are:

( )  A. Double each other

( )  B. Impossible to compare

( )  C. Different

( )  D. Equal

Q15
Kruskal's algorithm initially treats the vertices as:

( )  A. A sorted list of edges

( )  B. n separate single-node trees

( )  C. A cycle

( )  D. One connected tree

Q16
How do DP subproblems differ from divide-and-conquer subproblems?

( )  A. There is no difference

( )  B. D&C's overlap, while DP's are independent

( )  C. DP's overlap, while D&C's are independent

( )  D. DP's are always larger

Q17
The matrix chain DP runs in:

( )  A. O(2ⁿ) time and O(n²) space

( )  B. O(n log n) time and O(n) space

( )  C. O(n³) time and O(n²) space

( )  D. O(n²) time and O(n) space

Q18
In B[k,w] when item k fits, the value is:

( )  A. max(B[k,w−1], bk)

( )  B. B[k−1,w−wk]

( )  C. max(B[k−1,w], B[k−1,w−wk] + bk)

( )  D. B[k−1,w] + bk

Q19
Which is NOT one of the three DP ingredients on slide 39?

( )  A. Random pivot selection

( )  B. Subproblem optimality

( )  C. Subproblem overlap

( )  D. Simple subproblems

Q20
In matrix chain, s[i,j] stores:

( )  A. The matrix dimensions

( )  B. The minimum cost

( )  C. The best split point k

( )  D. The chain length

### Short Answer — Explain and Connect

Q21
Give a counterexample showing that greedy change-making isn't always optimal.

____

Q22
Explain the time complexity of Dijkstra's algorithm using a list.

____

Q23
Describe Kruskal's algorithm and how it avoids cycles.

____

Q24
Write the recurrence for 0/1 knapsack and explain each case.

____

## Questions with answers (24)

Answer numbers count from 0, matching the numbered options.

### 1

- q: Which set of properties must each greedy choice have?
- options: 
  0. Recursive, overlapping, optimal
  1. Feasible, globally optimal, revocable
  2. Random, feasible, reversible
  3. Feasible, locally optimal, irrevocable
- correct: 3
- why: Slide 9 lists these three properties.
- CORRECT ANSWER: Feasible, locally optimal, irrevocable

### 2

- q: The greedy rule for fractional knapsack takes items by:
- options: Original order | Lowest weight | Highest benefit-to-weight ratio | Highest benefit
- correct: 2
- why: That ratio is the item's value per unit of weight.
- CORRECT ANSWER: Highest benefit-to-weight ratio

### 3

- q: Fractional knapsack by greedy takes:
- options: O(n log n) | O(nW) | O(n²) | O(2ⁿ)
- correct: 0
- why: The sort dominates the running time.
- CORRECT ANSWER: O(n log n)

### 4

- q: Deadline scheduling first sorts jobs by:
- options: 
  0. Profit, in increasing order
  1. Deadline, in increasing order
  2. Job number
  3. Profit, in non-increasing order
- correct: 3
- why: High-profit jobs are considered first.
- CORRECT ANSWER: Profit, in non-increasing order

### 5

- q: A greedy algorithm at each step:
- options: 
  0. Solves all overlapping subproblems
  1. Backtracks when a choice is bad
  2. Tries every possible option
  3. Takes the best option available now
- correct: 3
- why: It ignores the future. Backtracking is a different strategy.
- CORRECT ANSWER: Takes the best option available now

### 6

- q: Dijkstra's algorithm requires edge weights that are:
- options: Strictly negative | Non-negative | Integers only | All equal
- correct: 1
- why: Slide 2 states the graph must have non-negative edge weights.
- CORRECT ANSWER: Non-negative

### 7

- q: Using a simple list, Dijkstra's running time is:
- options: O(V log E) | O(V²) | O(E log V) | O(E²)
- correct: 1
- why: Each of the V iterations scans V vertices for the minimum.
- CORRECT ANSWER: O(V²)

### 8

- q: In the example, after finalizing D with distance 1, an edge D to G of weight 4 gives G:
- options: Distance 4 | Distance 1 | Distance 5 | Distance 8
- correct: 2
- why: 1 + 4 = 5.
- CORRECT ANSWER: Distance 5

### 9

- q: Why is D not updated when B is processed?
- options: B was processed first | D is already known | Its weight is negative | B has no edge to D
- correct: 1
- why: Only unknown neighbours are relaxed.
- CORRECT ANSWER: D is already known

### 10

- q: The previous pointers are used to:
- options: Reconstruct the shortest path | Store weights | Detect cycles | Choose the next vertex
- correct: 0
- why: Follow them backward from the destination.
- CORRECT ANSWER: Reconstruct the shortest path

### 11

- q: A spanning tree on n vertices has how many edges?
- options: n | n − 1 | 2n | n + 1
- correct: 1
- why: A tree on n vertices always has n − 1 edges.
- CORRECT ANSWER: n − 1

### 12

- q: What does Kruskal do when the cheapest edge would create a cycle?
- options: Adds it anyway | Rejects it and moves on | Removes an existing edge | Restarts the algorithm
- correct: 1
- why: A cycle-forming edge links two vertices already in one tree.
- CORRECT ANSWER: Rejects it and moves on

### 13

- q: Prim's algorithm grows:
- options: 
  0. A single tree from a start vertex
  1. A forest of separate trees
  2. A cycle covering all vertices
  3. Two trees that meet in the middle
- correct: 0
- why: It adds one new vertex per step to one connected tree.
- CORRECT ANSWER: A single tree from a start vertex

### 14

- q: Two correct MST algorithms give different trees on a graph with tied edges. Their total weights are:
- options: Double each other | Impossible to compare | Different | Equal
- correct: 3
- why: Every MST has the same minimum total, even when the edges differ.
- CORRECT ANSWER: Equal

### 15

- q: Kruskal's algorithm initially treats the vertices as:
- options: A sorted list of edges | n separate single-node trees | A cycle | One connected tree
- correct: 1
- why: It starts with a forest and merges.
- CORRECT ANSWER: n separate single-node trees

### 16

- q: How do DP subproblems differ from divide-and-conquer subproblems?
- options: 
  0. There is no difference
  1. D&C's overlap, while DP's are independent
  2. DP's overlap, while D&C's are independent
  3. DP's are always larger
- correct: 2
- why: Slide 6's comparison.
- CORRECT ANSWER: DP's overlap, while D&C's are independent

### 17

- q: The matrix chain DP runs in:
- options: 
  0. O(2ⁿ) time and O(n²) space
  1. O(n log n) time and O(n) space
  2. O(n³) time and O(n²) space
  3. O(n²) time and O(n) space
- correct: 2
- why: Slide 28 states this.
- CORRECT ANSWER: O(n³) time and O(n²) space

### 18

- q: In B[k,w] when item k fits, the value is:
- options: max(B[k,w−1], bk) | B[k−1,w−wk] | max(B[k−1,w], B[k−1,w−wk] + bk) | B[k−1,w] + bk
- correct: 2
- why: The maximum of skipping and taking.
- CORRECT ANSWER: max(B[k−1,w], B[k−1,w−wk] + bk)

### 19

- q: Which is NOT one of the three DP ingredients on slide 39?
- options: Random pivot selection | Subproblem optimality | Subproblem overlap | Simple subproblems
- correct: 0
- why: Random pivots belong to quick sort.
- CORRECT ANSWER: Random pivot selection

### 20

- q: In matrix chain, s[i,j] stores:
- options: The matrix dimensions | The minimum cost | The best split point k | The chain length
- correct: 2
- why: It's used to reconstruct the parenthesization.
- CORRECT ANSWER: The best split point k

### 21

- q: Give a counterexample showing that greedy change-making isn't always optimal.
- keywords: coins | greedy | optimal | fewer | example
- answer: With coins 1, 7 and 10 making 15, greedy takes 10 and five 1s, which is 6 coins. The optimal solution 7 + 7 + 1 uses only 3 coins.

### 22

- q: Explain the time complexity of Dijkstra's algorithm using a list.
- keywords: V | loop | minimum | E | V²
- answer: The while loop runs V times and finding the minimum scans V vertices, giving V². There are up to E updates at O(1). So the total is O(V² + E), which is O(V²).

### 23

- q: Describe Kruskal's algorithm and how it avoids cycles.
- keywords: forest | cheapest | cycle | reject | n-1
- answer: Start with each vertex as its own tree. Repeatedly take the cheapest remaining edge. If it would connect two vertices in the same tree it forms a cycle and is rejected; otherwise it merges two trees. Stop after n − 1 edges.

### 24

- q: Write the recurrence for 0/1 knapsack and explain each case.
- keywords: skip | take | weight | max | B
- answer: If item k's weight exceeds w, it can't fit: B[k,w] = B[k−1,w]. Otherwise take the better of skipping it, B[k−1,w], or taking it, B[k−1,w−wk] + bk.
