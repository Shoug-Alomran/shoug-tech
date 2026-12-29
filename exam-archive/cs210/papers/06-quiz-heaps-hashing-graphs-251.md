# CS210 | Quiz: Heaps, Hashing and Graphs (251)

Course: CS210  
Source: docs/academics/computer-science/cs210/exams/06-quiz-heaps-hashing-graphs-251/quiz-heaps-hashing-graphs-251.html

## Paper

CS210 · Data Structures and Algorithms · Past paper

### Quiz: Heaps, Hashing and Graphs (251)

 A real CS210 quiz from term 251: sixteen multiple choice on heaps, hash tables and graphs. Use Check answer on any question to see its answer and explanation straight away, or submit at the end for your total.

Term251

Questions16 MCQ

CoversHeaps, hash tables and graphs

 The photos don't show the marks, so each question is worth one mark here. The answers were worked out again from the slides.

### Quiz questions
16 marks

1 mark

1.The worst-case runtime for inserting an edge in a adjacency matrix is:

( ) AO(E)

( ) BO(V)

( ) CO(1)

( ) DO(E+V)

1 mark

2.A graph is represented in an edge-list data-structure and has the following edges. (1,2) (1,3) (1,4) (1,5) (1,6) …(1, n). What would be the worst-case time for searching an edge in graph?

( ) AO(E)

( ) BO(V)

( ) CO(1)

( ) DO(E+V)

1 mark

3.Given the sequence [7, 2, 5, 3, 9, 1], inserted one by one into a min-heap, what is the final array representation (Assume a 0-based array implementation, i.e., root is at index 0)?

( ) A[1, 2, 5, 3, 9, 7]

( ) B[1, 3, 2, 7, 9, 5]

( ) C[1, 2, 3, 5, 7, 9]

( ) D[1, 3, 2, 5, 7, 9]

1 mark

4.An undirected Graph is stored in a Adjacency Matrix given below. Which of the following gives a correct Depth-First-Search starting at 0. Assume when choosing the next vertex, always go for the lowest value. (Vertices 0 to 6, edges 0-1, 0-3, 1-2, 1-4, 2-5, 3-4, 5-6.)

```
int[][] adjMatrix = {
  //0 1 2 3 4 5 6
  {0,1,0,1,0,0,0}, // 0
  {1,0,1,0,1,0,0}, // 1
  {0,1,0,0,0,1,0}, // 2
  {1,0,0,0,1,0,0}, // 3
  {0,1,0,1,0,0,0}, // 4
  {0,0,1,0,0,0,1}, // 5
  {0,0,0,0,0,1,0}  // 6
};
```

( ) A0, 1, 2, 5, 6, 4, 3

( ) B0, 3, 4, 1, 2, 6, 5

( ) C0, 1, 2, 4, 3, 5, 6

( ) D0, 1, 4, 2, 5, 3, 6

1 mark

5.For the undirected graph in the previous question, Give the Breadth-First-Search run starting at 0. (Vertices 0 to 6, edges 0-1, 0-3, 1-2, 1-4, 2-5, 3-4, 5-6.)

```
int[][] adjMatrix = {
  //0 1 2 3 4 5 6
  {0,1,0,1,0,0,0}, // 0
  {1,0,1,0,1,0,0}, // 1
  {0,1,0,0,0,1,0}, // 2
  {1,0,0,0,1,0,0}, // 3
  {0,1,0,1,0,0,0}, // 4
  {0,0,1,0,0,0,1}, // 5
  {0,0,0,0,0,1,0}  // 6
};
```

( ) A0, 1, 2, 3, 6, 4, 5

( ) B0, 3, 4, 1, 2, 6, 5

( ) C0, 1, 3, 2, 4, 5, 6

( ) D0, 1, 4, 2, 5, 3, 6

1 mark

6.A directed graph is stored in an Adjacency List given below. Which of the following gives a correct Depth-First-Search starting at 0. Assume when choosing the next vertex, always go for the Highest value. (Edges 0→1, 0→2, 0→3, 1→2, 1→5, 2→5, 3→4, 4→6, 5→6, 5→7, 6→2.)

```
0: 1, 2, 3
1: 2, 5
2: 5
3: 4
4: 6
5: 6, 7
6: 2
7: -
```

( ) A0, 1, 2, 5, 6, 4, 3

( ) B0, 3, 4, 6, 2, 5, 7

( ) C0, 1, 2, 4, 3, 5, 6

( ) D0, 1, 4, 2, 5, 3, 6

1 mark

7.Hash table T of size 10 uses the hash function h(x) = x % 10. Insert the values: 12, 22, 32, 42. Assuming Linear Probing, how many total collisions will occur?

( ) A0

( ) B2

( ) C3

( ) D4

1 mark

8.A hash table of size 11 uses the hash function h(x) = x % 11. If values 11, 22, 33, 44, 55 are inserted using Chaining, what will be the length of the chain at index 0?

( ) A5

( ) B4

( ) C1

( ) D0

1 mark

9.Using Chaining, insert the keys 17, 29, 31, 42 into a table of size 6 using h(x) = x % 6. Which of the following chains is correct?

( ) AIndex 5: [29, 31]

( ) BIndex 1: [17]

( ) CIndex 0: [42]

( ) DIndex 1: [17, 29]

1 mark

10.Double Hashing with h1(x) = x % 10 and h2(x) = 7 - (x % 7). Insert 29, 39, 49 in a table of size 10 using Double Hashing. What will be the index of 49?

( ) AIndex 0

( ) BIndex 1

( ) CIndex 4

( ) DIndex 6

1 mark

11.If 18, 28, and 38 are inserted into a table of size 10 using linear probing and h(x) = x % 10, then 38 will be placed at index?

( ) AIndex 0

( ) BIndex 1

( ) CIndex 8

( ) DIndex 9

1 mark

12.A hash table of size 7 uses h(x) = x % 7. If values 14, 21, 28 are inserted using Linear Probing, which index does 28 go to?

( ) A0

( ) B1

( ) C3

( ) D2

1 mark

13.What happens in linear probing when the load factor becomes close to 1 (i.e., the hash table is nearly full)?

( ) ACollisions increase

( ) BCollisions decrease

( ) CSearch-time remains the same

( ) Dmemory increases

1 mark

14.What is the worst-case time complexity of searching for an element in a hash table of size n using linear probing?

( ) AO(1)

( ) BO(log n)

( ) CO(n)

( ) DO(n log n)

1 mark

15.In a hash table of size n, using linear probing assuming uniform distribution of keys, what is the average-case time complexity for inserting a key?

( ) AO(1)

( ) BO(n)

( ) CO(log n)

( ) DO(n²)

1 mark

16.What is the best-case of time complexity for deleting a key using linear probing?

( ) AO(1)

( ) BO(log n)

( ) CO(n)

( ) DO(n log n)

0 of 16 answered. Answers are saved in this browser.

 CS210 · Quiz: Heaps, Hashing and Graphs (251) · 16 marks

## Questions with answers (1)

Answer numbers count from 0, matching the numbered options.

### 1

- title: Quiz questions
- items: 
  0. - type: mcq
     - q: The worst-case runtime for inserting an edge in a adjacency matrix is:
     - pts: 1
     - concept: Adjacency matrix
     - ch: Ch 15
     - opts: O(E) | O(V) | O(1) | O(E+V)
     - a: 2
     - why: You set adj[v][w] and adj[w][v] . Two array writes take constant time, whatever the size of the graph.
     - CORRECT ANSWER: O(1)
  1. - type: mcq
     - q: A graph is represented in an edge-list data-structure and has the following edges. (1,2) (1,3) (1,4) (1,5) (1,6) …(1, n). What would be the worst-case time for searching an edge in graph?
     - pts: 1
     - concept: Edge lists
     - ch: Ch 15
     - opts: O(E) | O(V) | O(1) | O(E+V)
     - a: 0
     - why: An edge list has no index, so you may have to check every edge. That makes it O(E).
     - CORRECT ANSWER: O(E)
  2. - type: mcq
     - q: Given the sequence [7, 2, 5, 3, 9, 1] , inserted one by one into a min-heap, what is the final array representation (Assume a 0-based array implementation, i.e., root is at index 0)?
     - pts: 1
     - concept: Heap operations
     - ch: Ch 13
     - opts: [1, 2, 5, 3, 9, 7] | [1, 3, 2, 7, 9, 5] | [1, 2, 3, 5, 7, 9] | [1, 3, 2, 5, 7, 9]
     - a: 1
     - why: [7] → [2, 7] → [2, 7, 5] → [2, 3, 5, 7] → [2, 3, 5, 7, 9]. Then 1 swaps with 5 and with 2: [1, 3, 2, 7, 9, 5].
     - CORRECT ANSWER: [1, 3, 2, 7, 9, 5]
  3. - type: mcq
     - q: An undirected Graph is stored in a Adjacency Matrix given below. Which of the following gives a correct Depth-First-Search starting at 0. Assume when choosing the next vertex, always go for the lowest value. (Vertices 0 to 6, edges 0-1, 0-3, 1-2, 1-4, 2-5, 3-4, 5-6.)
     - pts: 1
     - concept: Depth-first search
     - ch: Ch 15
     - code: 
           int[][] adjMatrix = {
             //0 1 2 3 4 5 6
             {0,1,0,1,0,0,0}, // 0
             {1,0,1,0,1,0,0}, // 1
             {0,1,0,0,0,1,0}, // 2
             {1,0,0,0,1,0,0}, // 3
             {0,1,0,1,0,0,0}, // 4
             {0,0,1,0,0,0,1}, // 5
             {0,0,0,0,0,1,0}  // 6
           };
     - opts: 0, 1, 2, 5, 6, 4, 3 | 0, 3, 4, 1, 2, 6, 5 | 0, 1, 2, 4, 3, 5, 6 | 0, 1, 4, 2, 5, 3, 6
     - a: 0
     - why: Go as deep as you can: 0 → 1 → 2 → 5 → 6. That is a dead end, so back up to 1, whose next unvisited neighbour is 4, then 3.
     - CORRECT ANSWER: 0, 1, 2, 5, 6, 4, 3
  4. - type: mcq
     - q: For the undirected graph in the previous question, Give the Breadth-First-Search run starting at 0. (Vertices 0 to 6, edges 0-1, 0-3, 1-2, 1-4, 2-5, 3-4, 5-6.)
     - pts: 1
     - concept: Breadth-first search
     - ch: Ch 15
     - code: 
           int[][] adjMatrix = {
             //0 1 2 3 4 5 6
             {0,1,0,1,0,0,0}, // 0
             {1,0,1,0,1,0,0}, // 1
             {0,1,0,0,0,1,0}, // 2
             {1,0,0,0,1,0,0}, // 3
             {0,1,0,1,0,0,0}, // 4
             {0,0,1,0,0,0,1}, // 5
             {0,0,0,0,0,1,0}  // 6
           };
     - opts: 0, 1, 2, 3, 6, 4, 5 | 0, 3, 4, 1, 2, 6, 5 | 0, 1, 3, 2, 4, 5, 6 | 0, 1, 4, 2, 5, 3, 6
     - a: 2
     - why: Level by level: 0, then its neighbours 1 and 3, then 1's new neighbours 2 and 4, then 5, then 6.
     - CORRECT ANSWER: 0, 1, 3, 2, 4, 5, 6
  5. - type: mcq
     - q: A directed graph is stored in an Adjacency List given below. Which of the following gives a correct Depth-First-Search starting at 0. Assume when choosing the next vertex, always go for the Highest value. (Edges 0→1, 0→2, 0→3, 1→2, 1→5, 2→5, 3→4, 4→6, 5→6, 5→7, 6→2.)
     - pts: 1
     - concept: Depth-first search
     - ch: Ch 16
     - code: 
           0: 1, 2, 3
           1: 2, 5
           2: 5
           3: 4
           4: 6
           5: 6, 7
           6: 2
           7: -
     - opts: 0, 1, 2, 5, 6, 4, 3 | 0, 3, 4, 6, 2, 5, 7 | 0, 1, 2, 4, 3, 5, 6 | 0, 1, 4, 2, 5, 3, 6
     - a: 1
     - why: From 0 the highest neighbour is 3, then 4, 6, 2 and 5. At 5, take 7 (6 is already visited). A full run would then go back to 0 and visit 1 last. The option leaves 1 out, but it is the only one that starts correctly.
     - CORRECT ANSWER: 0, 3, 4, 6, 2, 5, 7
  6. - type: mcq
     - q: Hash table T of size 10 uses the hash function h(x) = x % 10. Insert the values: 12, 22, 32, 42. Assuming Linear Probing, how many total collisions will occur?
     - pts: 1
     - concept: Linear probing
     - ch: Ch 14
     - opts: 0 | 2 | 3 | 4
     - a: 2
     - why: All four hash to 2. 12 gets it, and the other three collide. (This counts keys that collide, as the slides do. The probes are 1 + 2 + 3 = 6.)
     - CORRECT ANSWER: 3
  7. - type: mcq
     - q: A hash table of size 11 uses the hash function h(x) = x % 11. If values 11, 22, 33, 44, 55 are inserted using Chaining, what will be the length of the chain at index 0?
     - pts: 1
     - concept: Separate chaining
     - ch: Ch 14
     - opts: 5 | 4 | 1 | 0
     - a: 0
     - why: All five are multiples of 11, so they all go into the chain at index 0.
     - CORRECT ANSWER: 5
  8. - type: mcq
     - q: Using Chaining, insert the keys 17, 29, 31, 42 into a table of size 6 using h(x) = x % 6. Which of the following chains is correct?
     - pts: 1
     - concept: Separate chaining
     - ch: Ch 14
     - opts: Index 5: [29, 31] | Index 1: [17] | Index 0: [42] | Index 1: [17, 29]
     - a: 2
     - why: 17 → 5, 29 → 5, 31 → 1, 42 → 0. So index 5 holds 17 and 29, index 1 holds 31 and index 0 holds 42.
     - CORRECT ANSWER: Index 0: [42]
  9. - type: mcq
     - q: Double Hashing with h1(x) = x % 10 and h2(x) = 7 - (x % 7). Insert 29, 39, 49 in a table of size 10 using Double Hashing. What will be the index of 49?
     - pts: 1
     - concept: Double hashing
     - ch: Ch 14
     - opts: Index 0 | Index 1 | Index 4 | Index 6
     - a: 3
     - why: 29 → 9. 39 → 9 is taken and h2 = 7 − 4 = 3, so (9 + 3) % 10 = 2. 49 → 9 is taken and h2 = 7 − 0 = 7, so (9 + 7) % 10 = 6. (Index 0 is what linear probing would give 39. The copy we typed this from had index 0 marked, which is wrong.)
     - CORRECT ANSWER: Index 6
  10. - type: mcq
     - q: If 18, 28, and 38 are inserted into a table of size 10 using linear probing and h(x) = x % 10, then 38 will be placed at index?
     - pts: 1
     - concept: Linear probing
     - ch: Ch 14
     - opts: Index 0 | Index 1 | Index 8 | Index 9
     - a: 0
     - why: 18 takes 8 and 28 moves to 9. 38 tries 8, then 9, then wraps around to 0.
     - CORRECT ANSWER: Index 0
  11. - type: mcq
     - q: A hash table of size 7 uses h(x) = x % 7. If values 14, 21, 28 are inserted using Linear Probing, which index does 28 go to?
     - pts: 1
     - concept: Linear probing
     - ch: Ch 14
     - opts: 0 | 1 | 3 | 2
     - a: 3
     - why: All three hash to 0. 14 takes 0, 21 moves to 1 and 28 moves to 2.
     - CORRECT ANSWER: 2
  12. - type: mcq
     - q: What happens in linear probing when the load factor becomes close to 1 (i.e., the hash table is nearly full)?
     - pts: 1
     - concept: Linear probing
     - ch: Ch 14
     - opts: Collisions increase | Collisions decrease | Search-time remains the same | memory increases
     - a: 0
     - why: With few free slots left, most keys land on a taken one and the clusters get long. That is why the slides resize at N/M ≥ ½.
     - CORRECT ANSWER: Collisions increase
  13. - type: mcq
     - q: What is the worst-case time complexity of searching for an element in a hash table of size n using linear probing?
     - pts: 1
     - concept: Hash table running times
     - ch: Ch 14
     - opts: O(1) | O(log n) | O(n) | O(n log n)
     - a: 2
     - why: If the keys form one long cluster, the search may check every slot.
     - CORRECT ANSWER: O(n)
  14. - type: mcq
     - q: In a hash table of size n, using linear probing assuming uniform distribution of keys, what is the average-case time complexity for inserting a key?
     - pts: 1
     - concept: Hash table running times
     - ch: Ch 14
     - opts: O(1) | O(n) | O(log n) | O(n²)
     - a: 0
     - why: With keys spread evenly and the table not too full, a free slot is only a few probes away on average.
     - CORRECT ANSWER: O(1)
  15. - type: mcq
     - q: What is the best-case of time complexity for deleting a key using linear probing?
     - pts: 1
     - concept: Linear probing
     - ch: Ch 14
     - opts: O(1) | O(log n) | O(n) | O(n log n)
     - a: 0
     - why: Best case: the key is in its own slot and the next slot is empty, so nothing after it has to be re-inserted.
     - CORRECT ANSWER: O(1)
