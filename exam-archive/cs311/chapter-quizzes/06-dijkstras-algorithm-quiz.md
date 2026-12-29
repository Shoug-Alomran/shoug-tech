# CS311 Lecture 5.2 Quiz: Dijkstra's Algorithm | Shoug's Digital Garden

Course: CS311  
Source: docs/academics/computer-science/cs311/exams/06-dijkstras-algorithm-quiz/dijkstras-algorithm-quiz.html

## Paper

SELF-GRADED · COMPREHENSIVE PRACTICE

### Dijkstra's Algorithm

 Apply the chapter’s definitions, distinctions, techniques, and quality implications. Submit for instant grading; every item includes an explanation or model answer.

 13 questions10 MCQ + 3 short answer16 points35 minutes

### Multiple Choice — Concept Application

Q1
Dijkstra's algorithm requires edge weights that are:

( )  A. Strictly negative

( )  B. Non-negative

( )  C. Integers only

( )  D. All equal

Q2
At each step, Dijkstra's algorithm chooses:

( )  A. The most recently updated vertex

( )  B. The unknown vertex with the smallest distance

( )  C. A random unknown vertex

( )  D. The vertex with the most edges

Q3
Using a simple list, Dijkstra's running time is:

( )  A. O(V log E)

( )  B. O(V²)

( )  C. O(E log V)

( )  D. O(E²)

Q4
Using a priority queue, the running time is:

( )  A. O(E log V)

( )  B. O(V + E)

( )  C. O(V²)

( )  D. O(E²)

Q5
In the example, after finalizing D with distance 1, an edge D to G of weight 4 gives G:

( )  A. Distance 4

( )  B. Distance 1

( )  C. Distance 5

( )  D. Distance 8

Q6
F currently has distance 8. G is finalized at 5 and has an edge to F of weight 1. F becomes:

( )  A. 1

( )  B. 6

( )  C. 8

( )  D. 9

Q7
Why is D not updated when B is processed?

( )  A. B was processed first

( )  B. D is already known

( )  C. Its weight is negative

( )  D. B has no edge to D

Q8
For a dense graph, which implementation is usually better?

( )  A. Neither can run on dense graphs

( )  B. The priority queue

( )  C. The simple array or list

( )  D. A binary search tree of edges

Q9
The previous pointers are used to:

( )  A. Reconstruct the shortest path

( )  B. Store weights

( )  C. Detect cycles

( )  D. Choose the next vertex

Q10
Dijkstra's algorithm belongs to which design strategy?

( )  A. Backtracking

( )  B. Divide and conquer

( )  C. Randomized

( )  D. Greedy

### Short Answer — Explain and Connect

Q11
Explain the time complexity of Dijkstra's algorithm using a list.

____

Q12
Explain why Dijkstra's algorithm can't be trusted with negative edges.

____

Q13
Describe how relaxation works when vertex v is finalized.

____

## Questions with answers (13)

Answer numbers count from 0, matching the numbered options.

### 1

- q: Dijkstra's algorithm requires edge weights that are:
- options: Strictly negative | Non-negative | Integers only | All equal
- correct: 1
- why: Slide 2 states the graph must have non-negative edge weights.
- CORRECT ANSWER: Non-negative

### 2

- q: At each step, Dijkstra's algorithm chooses:
- options: 
  0. The most recently updated vertex
  1. The unknown vertex with the smallest distance
  2. A random unknown vertex
  3. The vertex with the most edges
- correct: 1
- why: That greedy choice is what makes it work.
- CORRECT ANSWER: The unknown vertex with the smallest distance

### 3

- q: Using a simple list, Dijkstra's running time is:
- options: O(V log E) | O(V²) | O(E log V) | O(E²)
- correct: 1
- why: Each of the V iterations scans V vertices for the minimum.
- CORRECT ANSWER: O(V²)

### 4

- q: Using a priority queue, the running time is:
- options: O(E log V) | O(V + E) | O(V²) | O(E²)
- correct: 0
- why: Deletions and updates cost O(log V), for up to V + E operations.
- CORRECT ANSWER: O(E log V)

### 5

- q: In the example, after finalizing D with distance 1, an edge D to G of weight 4 gives G:
- options: Distance 4 | Distance 1 | Distance 5 | Distance 8
- correct: 2
- why: 1 + 4 = 5.
- CORRECT ANSWER: Distance 5

### 6

- q: F currently has distance 8. G is finalized at 5 and has an edge to F of weight 1. F becomes:
- options: 1 | 6 | 8 | 9
- correct: 1
- why: min(8, 5 + 1) = 6.
- CORRECT ANSWER: 6

### 7

- q: Why is D not updated when B is processed?
- options: B was processed first | D is already known | Its weight is negative | B has no edge to D
- correct: 1
- why: Only unknown neighbours are relaxed.
- CORRECT ANSWER: D is already known

### 8

- q: For a dense graph, which implementation is usually better?
- options: 
  0. Neither can run on dense graphs
  1. The priority queue
  2. The simple array or list
  3. A binary search tree of edges
- correct: 2
- why: With E near V², E log V exceeds V².
- CORRECT ANSWER: The simple array or list

### 9

- q: The previous pointers are used to:
- options: Reconstruct the shortest path | Store weights | Detect cycles | Choose the next vertex
- correct: 0
- why: Follow them backward from the destination.
- CORRECT ANSWER: Reconstruct the shortest path

### 10

- q: Dijkstra's algorithm belongs to which design strategy?
- options: Backtracking | Divide and conquer | Randomized | Greedy
- correct: 3
- why: It makes one irrevocable local choice per step.
- CORRECT ANSWER: Greedy

### 11

- q: Explain the time complexity of Dijkstra's algorithm using a list.
- keywords: V | loop | minimum | E | V²
- answer: The while loop runs V times and finding the minimum scans V vertices, giving V². There are up to E updates at O(1). So the total is O(V² + E), which is O(V²).

### 12

- q: Explain why Dijkstra's algorithm can't be trusted with negative edges.
- keywords: final | known | negative | shorter | greedy
- answer: A vertex is finalized on the assumption that no later route can be shorter. A negative edge could produce a shorter route after a vertex has been made final, so the greedy guarantee no longer holds.

### 13

- q: Describe how relaxation works when vertex v is finalized.
- keywords: neighbour | distance | weight | smaller | update | previous
- answer: For each unknown neighbour n, compute v's distance plus the edge weight. If it's smaller than n's distance, update n's distance and set n's previous vertex to v.
