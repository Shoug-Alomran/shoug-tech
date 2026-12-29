# CS311 Lecture 5.3 Quiz: Minimum Spanning Tree | Shoug's Digital Garden

Course: CS311  
Source: docs/academics/computer-science/cs311/exams/07-minimum-spanning-tree-quiz/minimum-spanning-tree-quiz.html

## Paper

SELF-GRADED · COMPREHENSIVE PRACTICE

### Minimum Spanning Tree

 Apply the chapter’s definitions, distinctions, techniques, and quality implications. Submit for instant grading; every item includes an explanation or model answer.

 13 questions10 MCQ + 3 short answer16 points35 minutes

### Multiple Choice — Concept Application

Q1
A spanning tree on n vertices has how many edges?

( )  A. n

( )  B. n − 1

( )  C. 2n

( )  D. n + 1

Q2
Adding one more edge to a spanning tree:

( )  A. Lowers its total weight

( )  B. Disconnects it

( )  C. Creates a cycle

( )  D. Removes a vertex

Q3
What does Kruskal do when the cheapest edge would create a cycle?

( )  A. Adds it anyway

( )  B. Rejects it and moves on

( )  C. Removes an existing edge

( )  D. Restarts the algorithm

Q4
Kruskal's running time for m edges and n vertices:

( )  A. O(n²m)

( )  B. O(m log n)

( )  C. O(m + n)

( )  D. O(2ⁿ)

Q5
Prim's algorithm grows:

( )  A. A single tree from a start vertex

( )  B. A forest of separate trees

( )  C. A cycle covering all vertices

( )  D. Two trees that meet in the middle

Q6
How many spanning trees does a complete graph on 4 vertices have?

( )  A. 4

( )  B. 12

( )  C. 16

( )  D. 6

Q7
Two correct MST algorithms give different trees on a graph with tied edges. Their total weights are:

( )  A. Double each other

( )  B. Impossible to compare

( )  C. Different

( )  D. Equal

Q8
According to the slides, Kruskal has better running times when:

( )  A. The number of edges is very high

( )  B. All weights are equal

( )  C. The number of edges is low

( )  D. The graph has cycles only

Q9
Kruskal's algorithm initially treats the vertices as:

( )  A. A sorted list of edges

( )  B. n separate single-node trees

( )  C. A cycle

( )  D. One connected tree

Q10
Prim differs from Dijkstra because Prim compares:

( )  A. Total distance from the source

( )  B. A single edge weight

( )  C. The vertex labels

( )  D. The number of neighbours

### Short Answer — Explain and Connect

Q11
Describe Kruskal's algorithm and how it avoids cycles.

____

Q12
Explain the main difference between Prim's and Kruskal's approach.

____

Q13
Define minimum spanning tree and give a real-world use.

____

## Questions with answers (13)

Answer numbers count from 0, matching the numbered options.

### 1

- q: A spanning tree on n vertices has how many edges?
- options: n | n − 1 | 2n | n + 1
- correct: 1
- why: A tree on n vertices always has n − 1 edges.
- CORRECT ANSWER: n − 1

### 2

- q: Adding one more edge to a spanning tree:
- options: Lowers its total weight | Disconnects it | Creates a cycle | Removes a vertex
- correct: 2
- why: Its endpoints are already connected, so the new edge closes a loop.
- CORRECT ANSWER: Creates a cycle

### 3

- q: What does Kruskal do when the cheapest edge would create a cycle?
- options: Adds it anyway | Rejects it and moves on | Removes an existing edge | Restarts the algorithm
- correct: 1
- why: A cycle-forming edge links two vertices already in one tree.
- CORRECT ANSWER: Rejects it and moves on

### 4

- q: Kruskal's running time for m edges and n vertices:
- options: O(n²m) | O(m log n) | O(m + n) | O(2ⁿ)
- correct: 1
- why: Slide 25 gives this result.
- CORRECT ANSWER: O(m log n)

### 5

- q: Prim's algorithm grows:
- options: 
  0. A single tree from a start vertex
  1. A forest of separate trees
  2. A cycle covering all vertices
  3. Two trees that meet in the middle
- correct: 0
- why: It adds one new vertex per step to one connected tree.
- CORRECT ANSWER: A single tree from a start vertex

### 6

- q: How many spanning trees does a complete graph on 4 vertices have?
- options: 4 | 12 | 16 | 6
- correct: 2
- why: Slide 3 shows all 16.
- CORRECT ANSWER: 16

### 7

- q: Two correct MST algorithms give different trees on a graph with tied edges. Their total weights are:
- options: Double each other | Impossible to compare | Different | Equal
- correct: 3
- why: Every MST has the same minimum total, even when the edges differ.
- CORRECT ANSWER: Equal

### 8

- q: According to the slides, Kruskal has better running times when:
- options: 
  0. The number of edges is very high
  1. All weights are equal
  2. The number of edges is low
  3. The graph has cycles only
- correct: 2
- why: Slide 41 notes this.
- CORRECT ANSWER: The number of edges is low

### 9

- q: Kruskal's algorithm initially treats the vertices as:
- options: A sorted list of edges | n separate single-node trees | A cycle | One connected tree
- correct: 1
- why: It starts with a forest and merges.
- CORRECT ANSWER: n separate single-node trees

### 10

- q: Prim differs from Dijkstra because Prim compares:
- options: 
  0. Total distance from the source
  1. A single edge weight
  2. The vertex labels
  3. The number of neighbours
- correct: 1
- why: Dijkstra accumulates distance, and Prim looks only at the connecting edge.
- CORRECT ANSWER: A single edge weight

### 11

- q: Describe Kruskal's algorithm and how it avoids cycles.
- keywords: forest | cheapest | cycle | reject | n-1
- answer: Start with each vertex as its own tree. Repeatedly take the cheapest remaining edge. If it would connect two vertices in the same tree it forms a cycle and is rejected; otherwise it merges two trees. Stop after n − 1 edges.

### 12

- q: Explain the main difference between Prim's and Kruskal's approach.
- keywords: tree | forest | connected | anywhere | start
- answer: Prim grows one connected tree from a start vertex, always adding the cheapest edge touching it. Kruskal considers the cheapest edge anywhere in the graph, building a forest whose trees merge over time.

### 13

- q: Define minimum spanning tree and give a real-world use.
- keywords: all vertices | no cycles | minimum | weight | network
- answer: It is a subgraph that connects all vertices without cycles and has the smallest total edge weight. It is used to design networks such as cables or roads at the lowest cost.
