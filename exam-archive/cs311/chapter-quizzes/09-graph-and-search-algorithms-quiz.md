# CS311 Topic 7 Quiz: Graph and Search Algorithms | Shoug's Digital Garden

Course: CS311  
Source: docs/academics/computer-science/cs311/exams/09-graph-and-search-algorithms-quiz/graph-and-search-algorithms-quiz.html

## Paper

SELF-GRADED · COMPREHENSIVE PRACTICE

### Graph and Search Algorithms

 Apply the chapter’s definitions, distinctions, techniques, and quality implications. Submit for instant grading; every item includes an explanation or model answer.

 13 questions10 MCQ + 3 short answer16 points35 minutes

### Multiple Choice — Concept Application

Q1
BFS uses which data structure?

( )  A. Queue

( )  B. Hash table

( )  C. Stack

( )  D. Heap

Q2
DFS uses which data structure?

( )  A. Linked list only

( )  B. Stack

( )  C. Min-heap

( )  D. Queue

Q3
The running time of BFS and DFS using adjacency lists is:

( )  A. O(E log V)

( )  B. O(V + E)

( )  C. O(V × E)

( )  D. O(V²)

Q4
Space used by an adjacency list:

( )  A. O(V log V)

( )  B. O(E²)

( )  C. O(V + E)

( )  D. O(V²)

Q5
Which representation is better for a dense graph?

( )  A. Neither works

( )  B. Edge list only

( )  C. Adjacency matrix

( )  D. Adjacency list

Q6
BFS visits vertices by:

( )  A. Alphabetical order only

( )  B. Increasing distance from the root

( )  C. Decreasing degree

( )  D. Depth, then backtracking

Q7
A complete graph on 6 vertices has how many edges?

( )  A. 12

( )  B. 30

( )  C. 36

( )  D. 15

Q8
A simple path is one where:

( )  A. It has at most 2 edges

( )  B. It returns to its start

( )  C. No edge has weight

( )  D. No vertex appears twice

Q9
A forest is a graph that:

( )  A. Has exactly one tree

( )  B. Is connected with one cycle

( )  C. Must be directed

( )  D. Contains no cycles but may be disconnected

Q10
Each iteration of ExploreGraph's for-loop that starts on an unexplored vertex explores:

( )  A. All the vertices

( )  B. One connected component

( )  C. One layer

( )  D. One edge

### Short Answer — Explain and Connect

Q11
Explain the difference between BFS and DFS, including the data structures and search shape.

____

Q12
When would you choose an adjacency list over a matrix?

____

Q13
Define tree edge and non-tree edge in ExploreGraph.

____

## Questions with answers (13)

Answer numbers count from 0, matching the numbered options.

### 1

- q: BFS uses which data structure?
- options: Queue | Hash table | Stack | Heap
- correct: 0
- why: First in, first out gives layer-by-layer order.
- CORRECT ANSWER: Queue

### 2

- q: DFS uses which data structure?
- options: Linked list only | Stack | Min-heap | Queue
- correct: 1
- why: Last in, first out makes it dive deep. Recursion uses the call stack.
- CORRECT ANSWER: Stack

### 3

- q: The running time of BFS and DFS using adjacency lists is:
- options: O(E log V) | O(V + E) | O(V × E) | O(V²)
- correct: 1
- why: Each vertex and edge is handled a constant number of times.
- CORRECT ANSWER: O(V + E)

### 4

- q: Space used by an adjacency list:
- options: O(V log V) | O(E²) | O(V + E) | O(V²)
- correct: 2
- why: One entry per vertex and two per undirected edge.
- CORRECT ANSWER: O(V + E)

### 5

- q: Which representation is better for a dense graph?
- options: Neither works | Edge list only | Adjacency matrix | Adjacency list
- correct: 2
- why: When E is near V², the matrix wastes little space.
- CORRECT ANSWER: Adjacency matrix

### 6

- q: BFS visits vertices by:
- options: 
  0. Alphabetical order only
  1. Increasing distance from the root
  2. Decreasing degree
  3. Depth, then backtracking
- correct: 1
- why: Slide 43's theorem.
- CORRECT ANSWER: Increasing distance from the root

### 7

- q: A complete graph on 6 vertices has how many edges?
- options: 12 | 30 | 36 | 15
- correct: 3
- why: n(n − 1)/2 = 6 × 5 / 2.
- CORRECT ANSWER: 15

### 8

- q: A simple path is one where:
- options: It has at most 2 edges | It returns to its start | No edge has weight | No vertex appears twice
- correct: 3
- why: Slide 5.
- CORRECT ANSWER: No vertex appears twice

### 9

- q: A forest is a graph that:
- options: 
  0. Has exactly one tree
  1. Is connected with one cycle
  2. Must be directed
  3. Contains no cycles but may be disconnected
- correct: 3
- why: Each connected component of a forest is a tree.
- CORRECT ANSWER: Contains no cycles but may be disconnected

### 10

- q: Each iteration of ExploreGraph's for-loop that starts on an unexplored vertex explores:
- options: All the vertices | One connected component | One layer | One edge
- correct: 1
- why: Slide 28's second theorem.
- CORRECT ANSWER: One connected component

### 11

- q: Explain the difference between BFS and DFS, including the data structures and search shape.
- keywords: queue | stack | layers | deep | distance
- answer: BFS uses a queue, so it explores in layers by increasing distance from the start. DFS uses a stack, so it follows one path as deep as possible and then backs up.

### 12

- q: When would you choose an adjacency list over a matrix?
- keywords: sparse | space | O(V+E) | edges
- answer: For sparse graphs, where E is much smaller than V². A list uses O(V+E) space rather than O(V²).

### 13

- q: Define tree edge and non-tree edge in ExploreGraph.
- keywords: unexplored | new vertex | visited | edge
- answer: A tree edge is one that leads to an unexplored vertex, adding it to the search tree. A non-tree edge leads to a vertex that has already been visited.
