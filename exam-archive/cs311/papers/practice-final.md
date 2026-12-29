# CS311 Practice Final Exam | Shoug's Digital Garden

Course: CS311  
Source: docs/academics/computer-science/cs311/exams/practice-final/practice-final.html

## Paper

SELF-GRADED · COMPREHENSIVE PRACTICE

### Practice Final Exam

 Apply the chapter’s definitions, distinctions, techniques, and quality implications. Submit for instant grading; every item includes an explanation or model answer.

 48 questions36 MCQ + 12 short answer60 points70 minutes

### Multiple Choice — Concept Application

Q1
Which ordering of growth rates is correct, from slowest to fastest?

( )  A. log n, n, √n, n log n, 2ⁿ, n²

( )  B. n, log n, √n, n², n log n, 2ⁿ

( )  C. √n, log n, n, n², n log n, 2ⁿ

( )  D. log n, √n, n, n log n, n², 2ⁿ

Q2
Which is a limitation of experimental analysis?

( )  A. It cannot measure real running time

( )  B. It only works on pseudocode

( )  C. It ignores the input size

( )  D. Results may not apply to inputs you did not test

Q3
The worst-case running time gives:

( )  A. A guarantee for all inputs of size n

( )  B. The expected cost on random input

( )  C. The cost of the easiest input

( )  D. A lower bound on every input

Q4
What is the complexity of `for(i=1; i<n; i=i*2) { x++; }`?

( )  A. O(n log n)

( )  B. O(log n)

( )  C. O(n)

( )  D. O(√n)

Q5
A loop running n times contains a statement that costs O(log n). Total?

( )  A. O(n + log n)

( )  B. O(n log n)

( )  C. O(log n)

( )  D. O(n²)

Q6
1 + 2 + ... + 100 equals:

( )  A. 5,050

( )  B. 10,000

( )  C. 4,950

( )  D. 5,000

Q7
Solve T(n) = 2T(n/2) + n.

( )  A. Θ(n lg n)

( )  B. Θ(lg n)

( )  C. Θ(n)

( )  D. Θ(n²)

Q8
What is the solution of T(n) = T(n−1) + n?

( )  A. O(2ⁿ)

( )  B. O(n log n)

( )  C. O(n)

( )  D. O(n²)

Q9
In T(n) = 3T(n/4) + n, what is a?

( )  A. n, the work per call

( )  B. 4, the shrink factor

( )  C. 1, because there is one equation

( )  D. 3, the number of subproblems

Q10
What is the recurrence for merge sort?

( )  A. T(n) = 2T(n/2) + Θ(1)

( )  B. T(n) = 2T(n/2) + Θ(n)

( )  C. T(n) = T(n/2) + Θ(n)

( )  D. T(n) = T(n−1) + Θ(n)

Q11
Where does quick sort do most of its work?

( )  A. In the base case

( )  B. In the combine step

( )  C. In comparing recursion depths

( )  D. In the partition step

Q12
Merging sorted lists of sizes p and q takes:

( )  A. Θ(p + q)

( )  B. Θ(log(p + q))

( )  C. Θ(p × q)

( )  D. Θ(max(p, q)²)

Q13
Which set of properties must each greedy choice have?

( )  A. Recursive, overlapping, optimal

( )  B. Feasible, globally optimal, revocable

( )  C. Random, feasible, reversible

( )  D. Feasible, locally optimal, irrevocable

Q14
For slide 14's items and capacity 10 ml, the maximum benefit is:

( )  A. $122

( )  B. $102

( )  C. $124

( )  D. $132

Q15
Deadline scheduling first sorts jobs by:

( )  A. Profit, in increasing order

( )  B. Deadline, in increasing order

( )  C. Job number

( )  D. Profit, in non-increasing order

Q16
Dijkstra's algorithm requires edge weights that are:

( )  A. Strictly negative

( )  B. Non-negative

( )  C. Integers only

( )  D. All equal

Q17
Using a priority queue, the running time is:

( )  A. O(E log V)

( )  B. O(V + E)

( )  C. O(V²)

( )  D. O(E²)

Q18
Why is D not updated when B is processed?

( )  A. B was processed first

( )  B. D is already known

( )  C. Its weight is negative

( )  D. B has no edge to D

Q19
A spanning tree on n vertices has how many edges?

( )  A. n

( )  B. n − 1

( )  C. 2n

( )  D. n + 1

Q20
Kruskal's running time for m edges and n vertices:

( )  A. O(n²m)

( )  B. O(m log n)

( )  C. O(m + n)

( )  D. O(2ⁿ)

Q21
Two correct MST algorithms give different trees on a graph with tied edges. Their total weights are:

( )  A. Double each other

( )  B. Impossible to compare

( )  C. Different

( )  D. Equal

Q22
How do DP subproblems differ from divide-and-conquer subproblems?

( )  A. There is no difference

( )  B. D&C's overlap, while DP's are independent

( )  C. DP's overlap, while D&C's are independent

( )  D. DP's are always larger

Q23
In B[k,w] when item k fits, the value is:

( )  A. max(B[k,w−1], bk)

( )  B. B[k−1,w−wk]

( )  C. max(B[k−1,w], B[k−1,w−wk] + bk)

( )  D. B[k−1,w] + bk

Q24
With coins {1, 2, 3}, the minimum number of coins to make 5 is:

( )  A. 3

( )  B. 2

( )  C. 1

( )  D. 5

Q25
BFS uses which data structure?

( )  A. Queue

( )  B. Hash table

( )  C. Stack

( )  D. Heap

Q26
Space used by an adjacency list:

( )  A. O(V log V)

( )  B. O(E²)

( )  C. O(V + E)

( )  D. O(V²)

Q27
A complete graph on 6 vertices has how many edges?

( )  A. 12

( )  B. 30

( )  C. 36

( )  D. 15

Q28
Backtracking explores the state-space tree using:

( )  A. Breadth-first search only

( )  B. Random order

( )  C. Depth-first search

( )  D. Best-first search only

Q29
Graph colouring on n nodes with m colours has how many unpruned possibilities?

( )  A. 2ᵐ

( )  B. nᵐ

( )  C. mⁿ

( )  D. m × n

Q30
The TSP lower bound uses, for each vertex:

( )  A. The single most expensive edge

( )  B. The two cheapest incident edges

( )  C. The degree of the vertex

( )  D. All incident edges

Q31
A Las Vegas algorithm:

( )  A. Has a fixed running time and random output

( )  B. Always gives a correct answer, with random running time

( )  C. Is fast but may be wrong

( )  D. Never uses random numbers

Q32
Karger's algorithm can give different cut sizes on the same graph because:

( )  A. It sorts the edges first

( )  B. It rejects cycles

( )  C. It picks edges at random

( )  D. It is deterministic

Q33
The running time of the microchip test is:

( )  A. O(n)

( )  B. O(k), independent of n

( )  C. O(kn)

( )  D. O(n log n)

Q34
NP stands for:

( )  A. Non-deterministic polynomial time

( )  B. Negative polynomial

( )  C. No polynomial solution

( )  D. Non-polynomial time

Q35
A problem L is NP-hard if:

( )  A. Every NP problem reduces to it in polynomial time

( )  B. It reduces to every NP problem

( )  C. It can be verified quickly

( )  D. It is in P

Q36
If one NP-complete problem had a polynomial algorithm:

( )  A. P would be empty

( )  B. NP would be empty

( )  C. P would equal NP

( )  D. Nothing else would change

### Short Answer — Explain and Connect

Q37
Prove that 4n² + 6n + 2 is O(n²), stating c and n₀.

____

Q38
Find the complexity of `for(i=0;i<n;i++) for(j=1;j<n;j=j*2) x++;` and justify it.

____

Q39
Use the Master theorem to solve T(n) = 4T(n/2) + n log n. State a, b, the comparison and the case.

____

Q40
Show the first partition of 5 3 8 4 9 1 with the first element as pivot.

____

Q41
Give a counterexample showing that greedy change-making isn't always optimal.

____

Q42
Explain the time complexity of Dijkstra's algorithm using a list.

____

Q43
Describe Kruskal's algorithm and how it avoids cycles.

____

Q44
Write the recurrence for 0/1 knapsack and explain each case.

____

Q45
Explain the difference between BFS and DFS, including the data structures and search shape.

____

Q46
Explain how branch and bound decides whether to expand a node.

____

Q47
Compare Las Vegas and Monte Carlo algorithms with an example of each.

____

Q48
State the steps to prove that a problem is NP-complete.

____

## Questions with answers (48)

Answer numbers count from 0, matching the numbered options.

### 1

- q: Which ordering of growth rates is correct, from slowest to fastest?
- options: 
  0. log n, n, √n, n log n, 2ⁿ, n²
  1. n, log n, √n, n², n log n, 2ⁿ
  2. √n, log n, n, n², n log n, 2ⁿ
  3. log n, √n, n, n log n, n², 2ⁿ
- correct: 3
- why: Slide 25 gives 1 < log n < √n < n < n log n < n² < n³ < 2ⁿ.
- CORRECT ANSWER: log n, √n, n, n log n, n², 2ⁿ

### 2

- q: Which is a limitation of experimental analysis?
- options: 
  0. It cannot measure real running time
  1. It only works on pseudocode
  2. It ignores the input size
  3. Results may not apply to inputs you did not test
- correct: 3
- why: Slide 9 lists: must implement it, results may not reflect other inputs, and comparisons need the same environment.
- CORRECT ANSWER: Results may not apply to inputs you did not test

### 3

- q: The worst-case running time gives:
- options: 
  0. A guarantee for all inputs of size n
  1. The expected cost on random input
  2. The cost of the easiest input
  3. A lower bound on every input
- correct: 0
- why: Worst case is the upper bound on cost, a guarantee for every input.
- CORRECT ANSWER: A guarantee for all inputs of size n

### 4

- q: What is the complexity of `for(i=1; i<n; i=i*2) { x++; }`?
- options: O(n log n) | O(log n) | O(n) | O(√n)
- correct: 1
- why: i takes values 1, 2, 4, 8..., so it reaches n after log₂ n steps.
- CORRECT ANSWER: O(log n)

### 5

- q: A loop running n times contains a statement that costs O(log n). Total?
- options: O(n + log n) | O(n log n) | O(log n) | O(n²)
- correct: 1
- why: A statement inside a loop is multiplied by the number of iterations.
- CORRECT ANSWER: O(n log n)

### 6

- q: 1 + 2 + ... + 100 equals:
- options: 5,050 | 10,000 | 4,950 | 5,000
- correct: 0
- why: n(n+1)/2 = 100 × 101 / 2 = 5,050.
- CORRECT ANSWER: 5,050

### 7

- q: Solve T(n) = 2T(n/2) + n.
- options: Θ(n lg n) | Θ(lg n) | Θ(n) | Θ(n²)
- correct: 0
- why: n^(log₂2) = n ties with f(n), so Case 2 adds a factor of lg n.
- CORRECT ANSWER: Θ(n lg n)

### 8

- q: What is the solution of T(n) = T(n−1) + n?
- options: O(2ⁿ) | O(n log n) | O(n) | O(n²)
- correct: 3
- why: Summing n + (n−1) + ... + 1 gives n(n+1)/2.
- CORRECT ANSWER: O(n²)

### 9

- q: In T(n) = 3T(n/4) + n, what is a?
- options: 
  0. n, the work per call
  1. 4, the shrink factor
  2. 1, because there is one equation
  3. 3, the number of subproblems
- correct: 3
- why: a is the number of subproblems, and b is how much each shrinks.
- CORRECT ANSWER: 3, the number of subproblems

### 10

- q: What is the recurrence for merge sort?
- options: T(n) = 2T(n/2) + Θ(1) | T(n) = 2T(n/2) + Θ(n) | T(n) = T(n/2) + Θ(n) | T(n) = T(n−1) + Θ(n)
- correct: 1
- why: Two halves are sorted, and merging costs linear time.
- CORRECT ANSWER: T(n) = 2T(n/2) + Θ(n)

### 11

- q: Where does quick sort do most of its work?
- options: In the base case | In the combine step | In comparing recursion depths | In the partition step
- correct: 3
- why: The combine step does nothing.
- CORRECT ANSWER: In the partition step

### 12

- q: Merging sorted lists of sizes p and q takes:
- options: Θ(p + q) | Θ(log(p + q)) | Θ(p × q) | Θ(max(p, q)²)
- correct: 0
- why: Each element is moved exactly once.
- CORRECT ANSWER: Θ(p + q)

### 13

- q: Which set of properties must each greedy choice have?
- options: 
  0. Recursive, overlapping, optimal
  1. Feasible, globally optimal, revocable
  2. Random, feasible, reversible
  3. Feasible, locally optimal, irrevocable
- correct: 3
- why: Slide 9 lists these three properties.
- CORRECT ANSWER: Feasible, locally optimal, irrevocable

### 14

- q: For slide 14's items and capacity 10 ml, the maximum benefit is:
- options: $122 | $102 | $124 | $132
- correct: 2
- why: 50 + 40 + 30 + 4 = 124.
- CORRECT ANSWER: $124

### 15

- q: Deadline scheduling first sorts jobs by:
- options: 
  0. Profit, in increasing order
  1. Deadline, in increasing order
  2. Job number
  3. Profit, in non-increasing order
- correct: 3
- why: High-profit jobs are considered first.
- CORRECT ANSWER: Profit, in non-increasing order

### 16

- q: Dijkstra's algorithm requires edge weights that are:
- options: Strictly negative | Non-negative | Integers only | All equal
- correct: 1
- why: Slide 2 states the graph must have non-negative edge weights.
- CORRECT ANSWER: Non-negative

### 17

- q: Using a priority queue, the running time is:
- options: O(E log V) | O(V + E) | O(V²) | O(E²)
- correct: 0
- why: Deletions and updates cost O(log V), for up to V + E operations.
- CORRECT ANSWER: O(E log V)

### 18

- q: Why is D not updated when B is processed?
- options: B was processed first | D is already known | Its weight is negative | B has no edge to D
- correct: 1
- why: Only unknown neighbours are relaxed.
- CORRECT ANSWER: D is already known

### 19

- q: A spanning tree on n vertices has how many edges?
- options: n | n − 1 | 2n | n + 1
- correct: 1
- why: A tree on n vertices always has n − 1 edges.
- CORRECT ANSWER: n − 1

### 20

- q: Kruskal's running time for m edges and n vertices:
- options: O(n²m) | O(m log n) | O(m + n) | O(2ⁿ)
- correct: 1
- why: Slide 25 gives this result.
- CORRECT ANSWER: O(m log n)

### 21

- q: Two correct MST algorithms give different trees on a graph with tied edges. Their total weights are:
- options: Double each other | Impossible to compare | Different | Equal
- correct: 3
- why: Every MST has the same minimum total, even when the edges differ.
- CORRECT ANSWER: Equal

### 22

- q: How do DP subproblems differ from divide-and-conquer subproblems?
- options: 
  0. There is no difference
  1. D&C's overlap, while DP's are independent
  2. DP's overlap, while D&C's are independent
  3. DP's are always larger
- correct: 2
- why: Slide 6's comparison.
- CORRECT ANSWER: DP's overlap, while D&C's are independent

### 23

- q: In B[k,w] when item k fits, the value is:
- options: max(B[k,w−1], bk) | B[k−1,w−wk] | max(B[k−1,w], B[k−1,w−wk] + bk) | B[k−1,w] + bk
- correct: 2
- why: The maximum of skipping and taking.
- CORRECT ANSWER: max(B[k−1,w], B[k−1,w−wk] + bk)

### 24

- q: With coins {1, 2, 3}, the minimum number of coins to make 5 is:
- options: 3 | 2 | 1 | 5
- correct: 1
- why: 2 + 3.
- CORRECT ANSWER: 2

### 25

- q: BFS uses which data structure?
- options: Queue | Hash table | Stack | Heap
- correct: 0
- why: First in, first out gives layer-by-layer order.
- CORRECT ANSWER: Queue

### 26

- q: Space used by an adjacency list:
- options: O(V log V) | O(E²) | O(V + E) | O(V²)
- correct: 2
- why: One entry per vertex and two per undirected edge.
- CORRECT ANSWER: O(V + E)

### 27

- q: A complete graph on 6 vertices has how many edges?
- options: 12 | 30 | 36 | 15
- correct: 3
- why: n(n − 1)/2 = 6 × 5 / 2.
- CORRECT ANSWER: 15

### 28

- q: Backtracking explores the state-space tree using:
- options: Breadth-first search only | Random order | Depth-first search | Best-first search only
- correct: 2
- why: Slide 10.
- CORRECT ANSWER: Depth-first search

### 29

- q: Graph colouring on n nodes with m colours has how many unpruned possibilities?
- options: 2ᵐ | nᵐ | mⁿ | m × n
- correct: 2
- why: Each of n nodes can take any of m colours.
- CORRECT ANSWER: mⁿ

### 30

- q: The TSP lower bound uses, for each vertex:
- options: 
  0. The single most expensive edge
  1. The two cheapest incident edges
  2. The degree of the vertex
  3. All incident edges
- correct: 1
- why: A tour enters and leaves every vertex.
- CORRECT ANSWER: The two cheapest incident edges

### 31

- q: A Las Vegas algorithm:
- options: 
  0. Has a fixed running time and random output
  1. Always gives a correct answer, with random running time
  2. Is fast but may be wrong
  3. Never uses random numbers
- correct: 1
- why: Slide 6.
- CORRECT ANSWER: Always gives a correct answer, with random running time

### 32

- q: Karger's algorithm can give different cut sizes on the same graph because:
- options: It sorts the edges first | It rejects cycles | It picks edges at random | It is deterministic
- correct: 2
- why: Slide 16 shows runs giving cuts of 2 and 3.
- CORRECT ANSWER: It picks edges at random

### 33

- q: The running time of the microchip test is:
- options: O(n) | O(k), independent of n | O(kn) | O(n log n)
- correct: 1
- why: Slide 21.
- CORRECT ANSWER: O(k), independent of n

### 34

- q: NP stands for:
- options: 
  0. Non-deterministic polynomial time
  1. Negative polynomial
  2. No polynomial solution
  3. Non-polynomial time
- correct: 0
- why: Slide 11 warns against reading it as non-polynomial.
- CORRECT ANSWER: Non-deterministic polynomial time

### 35

- q: A problem L is NP-hard if:
- options: 
  0. Every NP problem reduces to it in polynomial time
  1. It reduces to every NP problem
  2. It can be verified quickly
  3. It is in P
- correct: 0
- why: Slide 12. It needn't be in NP at all.
- CORRECT ANSWER: Every NP problem reduces to it in polynomial time

### 36

- q: If one NP-complete problem had a polynomial algorithm:
- options: P would be empty | NP would be empty | P would equal NP | Nothing else would change
- correct: 2
- why: Every NP problem reduces to it.
- CORRECT ANSWER: P would equal NP

### 37

- q: Prove that 4n² + 6n + 2 is O(n²), stating c and n₀.
- keywords: c | n0 | 12 | n² | bound | coefficients
- answer: For n ≥ 1, 6n ≤ 6n² and 2 ≤ 2n², so 4n² + 6n + 2 ≤ 12n². Choose c = 12 and n₀ = 1.

### 38

- q: Find the complexity of `for(i=0;i<n;i++) for(j=1;j<n;j=j*2) x++;` and justify it.
- keywords: n | log | multiply | nested | inner
- answer: The outer loop runs n times and the inner loop doubles j, so it runs log n times. Nested loops multiply, giving O(n log n).

### 39

- q: Use the Master theorem to solve T(n) = 4T(n/2) + n log n. State a, b, the comparison and the case.
- keywords: a=4 | b=2 | n² | case 1 | Θ(n²)
- answer: a = 4 and b = 2, so n^(log₂4) = n². f(n) = n log n is polynomially smaller, so Case 1 gives T(n) = Θ(n²).

### 40

- q: Show the first partition of 5 3 8 4 9 1 with the first element as pivot.
- keywords: pivot | 5 | swap | 8 | 1 | final
- answer: Pivot is 5. From the left, 8 is ≥ 5; from the right, 1 is < 5. Swap to get 5 3 1 4 9 8. The searches cross, so swap the pivot with the last smaller value, 4, giving 4 3 1 5 9 8.

### 41

- q: Give a counterexample showing that greedy change-making isn't always optimal.
- keywords: coins | greedy | optimal | fewer | example
- answer: With coins 1, 7 and 10 making 15, greedy takes 10 and five 1s, which is 6 coins. The optimal solution 7 + 7 + 1 uses only 3 coins.

### 42

- q: Explain the time complexity of Dijkstra's algorithm using a list.
- keywords: V | loop | minimum | E | V²
- answer: The while loop runs V times and finding the minimum scans V vertices, giving V². There are up to E updates at O(1). So the total is O(V² + E), which is O(V²).

### 43

- q: Describe Kruskal's algorithm and how it avoids cycles.
- keywords: forest | cheapest | cycle | reject | n-1
- answer: Start with each vertex as its own tree. Repeatedly take the cheapest remaining edge. If it would connect two vertices in the same tree it forms a cycle and is rejected; otherwise it merges two trees. Stop after n − 1 edges.

### 44

- q: Write the recurrence for 0/1 knapsack and explain each case.
- keywords: skip | take | weight | max | B
- answer: If item k's weight exceeds w, it can't fit: B[k,w] = B[k−1,w]. Otherwise take the better of skipping it, B[k−1,w], or taking it, B[k−1,w−wk] + bk.

### 45

- q: Explain the difference between BFS and DFS, including the data structures and search shape.
- keywords: queue | stack | layers | deep | distance
- answer: BFS uses a queue, so it explores in layers by increasing distance from the start. DFS uses a stack, so it follows one path as deep as possible and then backs up.

### 46

- q: Explain how branch and bound decides whether to expand a node.
- keywords: bound | best so far | promising | prune | compare
- answer: It computes a bound on the best value reachable from the node. If the bound is better than the best solution so far, the node is promising and expanded; otherwise it is pruned.

### 47

- q: Compare Las Vegas and Monte Carlo algorithms with an example of each.
- keywords: correct | running time | probability | quick sort | min-cut
- answer: Las Vegas algorithms are always correct but have a random running time, such as randomized quick sort. Monte Carlo algorithms have a bounded running time but can be wrong with some probability, such as Karger's min-cut.

### 48

- q: State the steps to prove that a problem is NP-complete.
- keywords: NP | verifier | known | reduce | polynomial
- answer: Show the problem is in NP with a polynomial-time verifier. Pick a known NP-complete problem. Reduce it to the new problem in polynomial time. By transitivity, every NP problem reduces to the new problem, so it is NP-complete.
