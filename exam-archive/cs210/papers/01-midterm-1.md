# CS210 - Major Exam 1 Master Question Bank

Course: CS210  
Source: docs/academics/computer-science/cs210/exams/01-midterm-1/midterm-1.html

## Paper

CS210 · Data Structures & Algorithms

### Major Exam 1 - Master Question Bank

 All past midterm questions · Submit to see grading & explanations

 ____ 0/0

0 / 54 answered

 Linked Lists

 Implementation Questions

Q1

Term 161

 Write a method public Node getSecondToLast(SList S) that takes a Singly Linked List as a parameter and returns a reference to the node before the last node in the list.

3 pts

____

Q2

Term 161

 Imagine a non-empty CircularList does not have a size variable. Write the method public int size() which returns the size of this CircularList.

3 pts

____

Q3

Term 161

 Write a method public SList cloneSList(SList S) that creates a copy of the provided Singly Linked List and returns a reference to the new list. The original list must not be destroyed.

3 pts

____

Q4

Term 191

 Write the method void removeLast() for a singly-linked list. The method removes the last node. The list maintains size, head, and tail references.

4 pts

____

Q5

Term 191

 Write statements to insert the node tmp after the node p in a doubly-linked list. Each node has next and prev data members.

List: A ↔ E(p) ↔ F · Insert tmp(D) after p(E) → result: A ↔ E ↔ D ↔ F

3 pts

____

Q6

Term 191

 Write a method for a circular singly-linked list that displays all data elements. Assume the size is not being maintained.

3 pts

____

Q7

Term 172

 Write a method public Node getKthValue(Node H, int k) that takes a pointer to the Head of a Singly Linked List and an integer k. Return a pointer to the kth node. Start counting Head as position 1.

4 pts

____

Q8

Term 172

 Given a DLL: 1 ↔ 2(G) ↔ 3 ↔ 4 ↔ 5 ↔ 6. Node G points to value 2. Write code to swap nodes containing values 2 and 5. You may create other pointers as necessary.

class Node { Node prev, next; int value; }

2 pts

____

Q9

Term 212

 Write a method public void remove(int value) in Java within a Circular Linked List class that searches for a value and removes it from the list. Each node stores only an integer val and a next pointer.

3 pts

____

Q10

Term 212

 Write a method to merge two sorted singly linked lists A and B into a new sorted list C.

A: 1 → 2 → 4 · B: 1 → 3 → 4 · C: 1 → 1 → 2 → 3 → 4 → 4

3 pts

____

Q11

Term 231

 Write a Java method PrintDuplicate() extending the SinglyLinkedList class. This method prints all duplicate values in the list. Also explain why or why not your code runs in linear time.

4 pts

____

Q12

Term 172

 Write a method createArrayOfLL that takes a Scanner to a text file containing English words (one per line). This method creates an array of 26 Singly Linked Lists, fills them with words from the file based on the word's first letter (e.g. words starting with 'a' go to A[0], 'b' to A[1], etc.), and returns a reference to this array.

3 pts

____

Q13

Term 252

 Consider the DLL: Header ↔ [5] ↔ [10] ↔ [15] ↔ [20] ↔ Trailer, with temp pointing to node [5]. Trace this code and write/draw the sequence of values from Head to Tail after execution.

3 pts

```
Node A = temp.next;       // A → [10]
Node B = A.next;          // B → [15]
// Step 1
A.prev.next = B;
B.prev = A.prev;
// Step 2
A.next = B.next;
if (A.next != null) A.next.prev = A;
// Step 3
B.next = A;
A.prev = B;
```

____

Q14

Term 252

 You are given an SLL L where each node stores a name (String) and next. Complete the method RemoveName(SinglyLinkedList L, String N) that searches and removes the node containing name N. Example: remove "May" from John → Ali → Zaid → May → Rose.

2 pts

```
public void RemoveName(SinglyLinkedList L, String N){
  if(Head.name == N){
    ____________________________________________
  }
  Node S = Head;
  Node F = S.next;
  while(F != null){
    if(F.name == N){
      ____________________________________________
    }
    _________________;
    _________________;
  }
  return;
}
```

____

 MCQ

 Linked Lists & Sorting

Q15

Term 231

What does the following code do?

1 pt

```
public Node Find(SinglyLinkedList L) {
  if (L.head == null) return null;
  Node slow = L.head;
  Node fast = L.head;
  while (fast != null && fast.next != null) {
    slow = slow.next;
    fast = fast.next.next;
  }
  return slow;
}
```

( ) A Find the middle element in a singly linked list

( ) B Find the second to last element in a singly linked list

( ) C Find the last element in a singly linked list

( ) D None of the above

Q16

Term 252

 Given the sequence {2, 3, 5, 6, 9, 11, 15}. Which statement is true? (Consider the pivot is the 1st index for Quick Sort).

1 pt

( ) A Quick Sort and Merge Sort perform the same with O(n log n)

( ) B Quick Sort and Merge Sort perform the same with O(n²)

( ) C Quick Sort will perform faster than Merge Sort

( ) D Quick Sort will perform slower than Merge Sort

Q17

Term 252

 To store a large matrix for Math computation in memory, which data structure is a better choice?

1 pt

( ) A Two-dimensional array

( ) B Singly linked list

( ) C Doubly linked list

( ) D Circular linked list

Q18

Term 252

 You have a Sorted Circular Linked List of size N. What is the worst-case time complexity to find and remove a specific value X?

1 pt

( ) A O(1)

( ) B O(log n)

( ) C O(n)

( ) D O(n²)

Q19

Term 252

 The runtime needed to sort {Z, Z, Z, Z, Z, Z, Z, Z} using Merge Sort.

1 pt

( ) A O(1)

( ) B O(n)

( ) C O(n log n)

( ) D O(n²)

Q20

Term 252

 Number of swaps/exchanges sorting {0, 1, 2, 0, 1, 2, 0, 1, 2} using Selection Sort.

1 pt

( ) A O(1)

( ) B O(log n)

( ) C O(n)

( ) D O(n²)

Q21

Term 252

 You insert N distinct integers one by one into an empty Circular Linked List, maintaining sorted order using QuickSort after every insertion. What is the Big-Oh complexity to build the full list?

1 pt

( ) A O(1)

( ) B O(n)

( ) C O(n log n)

( ) D O(n²)

 Big-O

 Simplify Each Function

Q22

172 / 212 / 231

 For each function f(n) below, give the asymptotic upper bound using Big-O notation.

8 pts

 Function f(n) |  Big-O Answer |

 (a) f(n) = N²log N² + 2N log 2N |    ____   |

 (b) f(n) = (N · (100N + 5 + N²))² |    ____   |

 (c) f(n) = N1/2 + log log N |    ____   |

 (d) f(n) = 1000 log log N + log N |    ____   |

 (e) f(n) = 100n³ − 7n³ + 14n² |    ____   |

 (f) f(n) = 100n³ − 100n³ + 7n² |    ____   |

 (g) f(n) = log(7n²) |    ____   |

 (h) f(n) = 5 log log n + 4 log²(n) |    ____   |

 (i) f(n) = 0.001n + 100·2ⁿ |    ____   |

 (j) f(n) = n³(1 + 6n + 2014n²) |    ____   |

 (k) f(n) = (log n)(n + n²) |    ____   |

 (l) f(n) = n²log n + 2n |    ____   |

 (m) f(n) = 100n² − 100n² + 14n³ |    ____   |

 (n) f(n) = 100 log log n + 100 log²n |    ____   |

 (o) f(n) = n³(10 + 20n + 20n²) |    ____   |

 (p) f(n) = n²log n + 100n |    ____   |

 Code Analysis

 Find T(n) and Big-O for each snippet

Q23

Term 191

 How many times is count++ executed? What is the Big-O?

2 pts

```
count = 0;
for(int i = 1; i < 10; i++) {
    count++;
}
```

____

Q24

Term 191

 Give the runtime as T(n) and Big-O notation for the following nested loop.

3 pts

```
s = 0;
for (int i = 0; i < n; i++)
    for (int j = i; j < n; j++)
        s = s + 1;
```

____

Q25

Term 231

Find T(n) and Big-O for each code snippet.

5 pts

```
// Snippet A
int k = 0;
for (i = 1; i <= n; i++)
    for (j = 1; j <= 10; j++)
        k = k + i + j;

// Snippet B
int k = 0;
for (i = 1; i <= n; i++)
    for (j = i; j <= n; j++)
        k = k + i;

// Snippet C
for (i = n; i >= 1; i /= 2)
    System.out.println(i);
```

____

Q26

Term 212

 Estimate T(n) and Big-O for the following code.

2 pts

```
void f1(int n) {
    for(int i = 0; i < n; i++) {
        for(int j = 0; j < 10; j++) {
            for(int k = 0; k < n; k++) {
                for(int m = 0; m < 10; m++) {
                    System.out.println("!");
                }
            }
        }
    }
}
```

____

Q27

Term 252

 Find T(n) and Big-O for the two code snippets below.

2 pts

```
// Snippet 1  -  processFixedGrid
public void processFixedGrid(int n) {
    int sum = 0;
    for (int i = 1; i <= 10; i++)
        for (int j = 1; j <= 5; j++)
            sum = sum + i + j;
    System.out.println("Result " + n + " is " + sum);
}

// Snippet 2  -  sqrtSearch (recursive, trace for sqrtSearch(n, 0, n))
public int sqrtSearch(int n, int low, int high) {
    if (low > high) return high;
    int mid = (low + high) / 2;
    long square = (long) mid * mid;
    if (square == n) return mid;
    if (square < n) return sqrtSearch(n, mid + 1, high);
    else return sqrtSearch(n, low, mid - 1);
}
```

____

 Recursion

 Trace & Complexity

Q28

Term 172

 Estimate the number of operations and worst-case Big-O for silly(8,0). Show the trace.

2 pts

```
public int silly(int n, int m) {
    if (n < 1) return m;
    else return silly(n/2, m);
}
// Call: silly(8, 0)
```

____

Q29

Term 191

 Show the trace for the following recursive method. Estimate Big-O. Use top-level call: recur(32)

3.5 pts

```
int recur(int n) {
    if (n == 1) return 0;
    return 1 + recur(n / 2);
}
// Call: recur(32)
```

____

Q30

Term 212

 Trace f2(15, 5) and give the Big-O notation.

4 pts

```
int f2(int n, int m) {
    if (n == 0) return 1;
    if (n % 2 == 0) return f2(n/2, m);
    else return f2((n-1)/2, m-1);
}
// Trace: f2(15, 5)
```

____

Q31

Term 252

 Trace productDigits(2121) - fill in the table. What is the Big-O? Then complete the linked-list version productDigitsList(Node head).

7 pts

```
public static int productDigits(int n) {
    if (n == 0) return 1;
    return (n % 10) * productDigits(n / 10);
}
// Example: productDigits(234) = 2 × 3 × 4 = 24
```

____

Q32

Term 231

 Give the running time T(n) and Big-O for fun(n). Show the output when n=3 and draw the recursion trace.

2 pts

```
static void fun(int n) {
    if (n < 1) return;
    else {
        System.out.println(n);
        fun(n - 1);
        System.out.println(n);
        return;
    }
}
// Call: fun(3)
```

____

 Algorithm Comparison

 When is A better than B?

Q33

Term 191

 Which algorithm has better time complexity?

 (i) Algorithm A: step count 2100 + log n100

 (ii) Algorithm B: step count n + 2 log n

1 pt

____

Q34

Term 212 / 231

 Algorithm A takes TA(n) = n³ + 5n² + 100n. Algorithm B takes TB(n) = 1000n² + 1000n. When is B more efficient than A? Give the crossover values of n₀ and constant c.

1 pt

____

Q35

Term 231

 Algorithms A and B spend exactly TA(n) = 5·n·log₂n and TB(n) = 25·n microseconds respectively. Which algorithm is better in terms of time complexity? For which problem size (c and n₀) does it outperform the other?

1 pt

____

 Sorting

 Trace & Analysis

Q36

Term 252

 Show the trace of Insertion Sort to sort the following array. Show all individual steps and the values of i and j at the end of each swap.

[ K | R | A | T | E | L | P | U | I ]

Alphabet order: A B C D E F G H I J K L M N O P Q R S T U V W X Y Z

3 pts

____

Q37

Term 161

 Write a method using iteration to compute and return the sum of all positive integers in a 1D array. Analyse the algorithm showing number of operations and give the Big-O for best and worst cases.

Array A = [3, -1, -6, 0, -8, 4, 2, 1, -1, -2, 1]

3 pts

____

Q38

Term 161

 Write the same method from Q37 using recursion. Show recurrences using tracing and estimate the Big-O using the substitution method.

3 pts

____

Q39

Term 191

 Write a recursive method to sum the odd-integer values in an array. Give best and worst-case Big-O.

Example: [1, 2, 3, 4, 5, 6, 7] → sum of odds = 16

3.5 pts

____

 Your Score

- %

- / - questions

0

Correct

0

Incorrect

0

Partial

 Scroll up to see detailed feedback under each question.

## Answer key

- q15: 
  - ans: A
  - explanation: The slow/fast (tortoise-and-hare) two pointer technique is the classic method to find the middle element. Fast moves 2 steps, slow moves 1 step. When fast reaches the end, slow is at the middle.
- q16: 
  - ans: D
  - explanation: The sequence {2,3,5,6,9,11,15} is already sorted. With pivot = 1st index (value 2, the minimum), every other element goes to the right partition, creating a maximally unbalanced split every time → O(n²). Merge Sort always runs O(n log n) regardless, so Quick Sort is slower here.
- q17: 
  - ans: A
  - explanation: A 2D array provides O(1) random access by row and column indices (matrix[i][j]), making it ideal for mathematical matrix computation. Linked lists require O(n) traversal to access any specific element.
- q18: 
  - ans: C
  - explanation: Even though the list is sorted, you still may need to traverse up to N nodes to find value X in a circular list (worst case: X is not present or is the last checked node). Therefore worst-case is O(n).
- q19: 
  - ans: C
  - explanation: Merge Sort always runs in O(n log n) regardless of input. It divides into halves (log n levels) and merges at each level (n work per level). Even identical elements follow the same split/merge pattern.
- q20: 
  - ans: C
  - explanation: Selection Sort makes exactly n-1 swaps regardless of the data - it does one swap per pass to place the current minimum. For 9 elements, that's 8 swaps = O(n).
- q21: 
  - ans: D
  - explanation: You insert N elements one by one. After each insertion, you run QuickSort on the growing list. The i-th insertion triggers QuickSort on i elements. Total: Σ(i log i) for i=1 to N ≈ O(n² log n) in average case, but the answer key gives O(n²) as the dominant bound.

- q1: 
  - keywords: null | next | head | temp | while | loop | return | second | last | traverse
  - minRequired: 4
  - explanation: Traverse with two pointers or a single pointer checking temp.next.next==null. Return temp (the second-to-last node).
  - modelAnswer: 
        public Node getSecondToLast(SList S) {
          if (S.head == null || S.head.next == null) return null;
          Node temp = S.head;
          while (temp.next.next != null)
            temp = temp.next;
          return temp;
        }
- q2: 
  - keywords: count | null | tail | next | loop | while | start | size | circular | return
  - minRequired: 4
  - explanation: Start from tail.next (the head), loop until you reach tail again, counting each node.
  - modelAnswer: 
        public int size() {
          if (tail == null) return 0;
          int count = 1;
          Node temp = tail.next;
          while (temp != tail) { count++; temp = temp.next; }
          return count;
        }
- q3: 
  - keywords: new | node | next | head | tail | copy | clone | traverse | insert | size
  - minRequired: 4
  - explanation: Traverse the original list; for each node create a new node and append it to the new list. Update head, tail, and size of the new list.
  - modelAnswer: 
        public SList cloneSList(SList S) {
          SList copy = new SList();
          Node temp = S.head;
          while (temp != null) {
            copy.addLast(temp.getElement());
            temp = temp.next;
          }
          return copy;
        }
- q4: 
  - keywords: null | head | tail | size | next | traverse | while | return | single | empty
  - minRequired: 5
  - explanation: Handle 3 cases: (1) empty list → do nothing. (2) single node → head=tail=null, size--. (3) multiple nodes → traverse to second-to-last, update tail, set tail.next=null, size--.
  - modelAnswer: 
        void removeLast() {
          if (head == null) return;
          if (head == tail) { head = tail = null; size--; return; }
          Node temp = head;
          while (temp.next != tail) temp = temp.next;
          temp.next = null;
          tail = temp;
          size--;
        }
- q5: 
  - keywords: tmp.next | tmp.prev | p.next | prev | next | after | before
  - minRequired: 3
  - explanation: 4 pointer updates needed: (1) tmp.next = p.next, (2) tmp.prev = p, (3) p.next.prev = tmp (update old successor), (4) p.next = tmp.
  - modelAnswer: 
        tmp.next = p.next;
        tmp.prev = p;
        p.next.prev = tmp;
        p.next = tmp;
- q6: 
  - keywords: tail | next | head | start | while | loop | print | display | circular
  - minRequired: 3
  - explanation: Start at tail.next (the logical head). Print and move forward until you return to the tail node.
  - modelAnswer: 
        void display() {
          if (tail == null) return;
          Node temp = tail.next; // start at head
          do {
            System.out.println(temp.getElement());
            temp = temp.next;
          } while (temp != tail.next);
        }
- q7: 
  - keywords: null | k | return | traverse | loop | i | count | head | position | next
  - minRequired: 4
  - explanation: Traverse k-1 steps from H. If H becomes null before k steps, return null (out of bounds). Return the node at step k.
  - modelAnswer: 
        public Node getKthValue(Node H, int k) {
          if (k < 1 || H == null) return null;
          Node temp = H;
          for (int i = 1; i < k; i++) {
            temp = temp.next;
            if (temp == null) return null;
          }
          return temp;
        }
- q8: 
  - keywords: pred | succ | prev | next | g | p2 | p1 | node5 | swap | pointer
  - minRequired: 4
  - explanation: Find the node with value 5 (3 hops from G). Save pred1/succ1 for G's node and pred2/succ2 for node5. Then reassign all 8 pointers (4 for each node plus their neighbors).
  - modelAnswer: 
        Node p1 = G; // value 2
        Node p2 = G.next.next.next; // value 5
        Node pred1=p1.prev, succ1=p1.next, pred2=p2.prev, succ2=p2.next;
        p1.prev=pred2; p1.next=succ2; p2.prev=pred1; p2.next=succ1;
        pred1.next=p2; succ1.prev=p2; pred2.next=p1; succ2.prev=p1;
- q9: 
  - keywords: tail | null | value | next | remove | circular | head | while | loop | size
  - minRequired: 4
  - explanation: Handle: empty list, value at tail.next (logical head), and value found in middle. Remember tail.next=head in a circular list and update tail if the tail itself is removed.
  - modelAnswer: 
        public void problem2(int value) {
          if (tail == null) return;
          Node curr = tail.next; // head
          if (curr.val == value && curr == tail) { tail = null; return; }
          if (curr.val == value) { tail.next = curr.next; return; }
          Node prev = tail.next;
          curr = prev.next;
          while (curr != tail.next) {
            if (curr.val == value) {
              prev.next = curr.next;
              if (curr == tail) tail = prev;
              return;
            }
            prev = curr; curr = curr.next;
          }
        }
- q10: 
  - keywords: compare | head | next | new | smaller | merge | sorted | while | list | null
  - minRequired: 4
  - explanation: Compare the front elements of A and B; append the smaller one to C. Advance that pointer. When one list is exhausted, append the rest of the other.
  - modelAnswer: 
        public SinglyLinkedList merge(SinglyLinkedList A, SinglyLinkedList B) {
          SinglyLinkedList C = new SinglyLinkedList();
          Node a = A.head, b = B.head;
          while (a != null && b != null) {
            if (a.val <= b.val) { C.addLast(a.val); a = a.next; }
            else                { C.addLast(b.val); b = b.next; }
          }
          while (a != null) { C.addLast(a.val); a = a.next; }
          while (b != null) { C.addLast(b.val); b = b.next; }
          return C;
        }
- q11: 
  - keywords: duplicate | nested | loop | set | hashset | compare | equal | print | linear | o(n)
  - minRequired: 3
  - explanation: Naive: for each node, scan the rest of the list → O(n²). Linear O(n) version uses a HashSet - add each element; if it's already in the set, it's a duplicate → print it.
  - modelAnswer: 
        // O(n²) naive:
        public void PrintDuplicate() {
          Node i = head;
          while (i != null) {
            Node j = i.next;
            while (j != null) {
              if (i.val == j.val) System.out.println(i.val);
              j = j.next;
            }
            i = i.next;
          }
        }
        // NOT linear time (O(n²)) because of nested loops.
        // For O(n): use HashSet<Integer> seen; if(!seen.add(val)) print(val).
- q12: 
  - keywords: array | scanner | while | hasnext | next | charat | index | insert | 26 | list
  - minRequired: 4
  - explanation: Create SList[26]. While scanner has words, read word, compute index = word.charAt(0) - 'a', insert into array[index]. Return the array.
  - modelAnswer: 
        SList[] createArrayOfLL(Scanner sc) {
          SList[] A = new SList[26];
          for (int i=0; i<26; i++) A[i] = new SList();
          while (sc.hasNext()) {
            String word = sc.next().toLowerCase();
            int idx = word.charAt(0) - 'a';
            if (idx >= 0 && idx < 26) A[idx].addLast(word);
          }
          return A;
        }
- q13: 
  - keywords: h - 5 - 15 - 10 - 20 | 5 15 10 20 | swap | 10 | 15 | removed | reinserted | a | b
  - minRequired: 2
  - explanation: A=10, B=15. Step1 removes A from its position (5→15). Step2 makes A point to B's successor (A.next=20). Step3 inserts A after B (15→10→20). Final order: H - 5 - 15 - 10 - 20 - T.
  - modelAnswer: H - 5 - 15 - 10 - 20 - T
- q14: 
  - keywords: head=head.next | s.next=f.next | size-- | return | s = s.next | f = f.next
  - minRequired: 4
  - explanation: Blank 1: Head=Head.next (remove head). Blank 2: S.next=F.next; size--; return; (unlink F). Blank 3: S=S.next (advance slow). Blank 4: F=F.next (advance fast).
  - modelAnswer: 
        1. Head = Head.next;
        2. S.next = F.next; size--; return;
        3. S = S.next;
        4. F = F.next;
- q23: 
  - keywords: 9 | constant | o(1) | loop | fixed
  - minRequired: 2
  - explanation: The loop runs from i=1 to i<10, so count++ executes exactly 9 times. The loop bound is constant (not dependent on n), so Big-O = O(1).
  - modelAnswer: count++ executes 9 times. Big-O = O(1) - loop runs a fixed number of times.
- q24: 
  - keywords: n² | n^2 | triangle | n*(n+1)/2 | o(n²) | quadratic | nested
  - minRequired: 2
  - explanation: Inner loop runs n-i times for each i from 0 to n-1. Total = n + (n-1) + ... + 1 = n(n+1)/2 ≈ O(n²).
  - modelAnswer: T(n) = n(n+1)/2 = O(n²). The inner loop is a triangular sum — classic quadratic pattern.
- q25: 
  - keywords: o(n) | o(n²) | o(logn) | linear | quadratic | 10n | n² | triangle
  - minRequired: 3
  - explanation: A: outer n, inner constant 10 → T(n)=10n → O(n). B: triangular sum → T(n)=n(n+1)/2 → O(n²). C: i halves each iteration → O(log n).
  - modelAnswer: A: O(n), B: O(n²), C: O(log n)
- q26: 
  - keywords: o(n²) | n² | 100n² | 10n² | n^2 | quadratic
  - minRequired: 2
  - explanation: Outer i: n iterations. j: 10 (constant). k: n iterations. m: 10 (constant). Total: n × 10 × n × 10 = 100n². O(n²).
  - modelAnswer: T(n) = 100n². Big-O = O(n²).
- q27: 
  - keywords: o(1) | o(logn) | constant | log | fixed | binary | 10 | 5 | search
  - minRequired: 2
  - explanation: Snippet 1: All loops have fixed bounds (10 and 5), independent of n. T(n)=284. O(1). Snippet 2: Binary search pattern - halves the range each call → O(log n).
  - modelAnswer: Snippet 1: T(n) = 284 → O(1). Snippet 2: O(log n) - binary search halves range each step.
- q28: 
  - keywords: o(logn) | log | halves | silly(4 | silly(2 | silly(1 | silly(0 | 4 | 5
  - minRequired: 3
  - explanation: n is halved each call: 8→4→2→1→0. That's 4 recursive calls + base case = 5 total calls = log₂(8)+1 = 4. Big-O = O(log n).
  - modelAnswer: silly(8,0)→silly(4,0)→silly(2,0)→silly(1,0)→silly(0,0)→0. 5 calls. Big-O = O(log n).
- q29: 
  - keywords: o(logn) | log | 5 | 32→16 | 16→8 | 8→4 | 4→2 | 2→1 | 1+1+1 | 5
  - minRequired: 3
  - explanation: recur(32)→1+recur(16)→1+1+recur(8)→...→1+1+1+1+1+recur(1)→0. Returns 5. n halves each call → O(log n).
  - modelAnswer: recur(32)→1+recur(16)→...→5. Big-O = O(log n). Each call halves n.
- q30: 
  - keywords: o(logn) | log | f2(7 | f2(3 | f2(1 | f2(0 | halves
  - minRequired: 3
  - explanation: f2(15,5): 15 is odd→f2(7,4); 7 is odd→f2(3,3); 3 is odd→f2(1,2); 1 is odd→f2(0,1); n==0→return 1. Total 5 calls. n is roughly halved each time → O(log n).
  - modelAnswer: f2(15,5)→f2(7,4)→f2(3,3)→f2(1,2)→f2(0,1)→1. Big-O = O(log n).
- q31: 
  - keywords: 1 | 4 | 2 | 2121 | productdigitslist | head==null | head.digit | head.next | o(n) | digits
  - minRequired: 5
  - explanation: productDigits(2121): last digits 1,2,1,2 → product=4. Big-O=O(N) where N=number of digits. Linked list base: head==null→return 1; recursive: head.digit * productDigitsList(head.next).
  - modelAnswer: 
        productDigits(2121) = 4 (digits: 1×2×1×2 = 4)
        Big-O = O(N)  -  called once per digit.
        Linked list:
          if (head == null) return 1;
          return head.digit * productDigitsList(head.next);
- q32: 
  - keywords: 3 2 1 1 2 3 | o(n) | linear | print | n | n-1 | before | after
  - minRequired: 3
  - explanation: fun(3) prints 3, calls fun(2) which prints 2, calls fun(1) which prints 1, calls fun(0) which returns, then prints 1, returns to print 2, returns to print 3. Output: 3 2 1 1 2 3. O(n) - one call per decrement.
  - modelAnswer: Output: 3 2 1 1 2 3. T(n) = 2n+1 → O(n).
- q33: 
  - keywords: a | constant | o(1) | b | o(n) | 2^100 | log | better | b is better
  - minRequired: 2
  - explanation: Algorithm A: 2^100 is a huge constant but still O(1). Algorithm B: n+2logn = O(n). For large n, O(1) < O(n), so Algorithm A has better asymptotic complexity.
  - modelAnswer: A is O(1) (constant - 2^100 is enormous but fixed). B is O(n). A is asymptotically better for large n.
- q34: 
  - keywords: n³ | n² | b | efficient | crossover | n0 | 1000 | better | larger
  - minRequired: 2
  - explanation: A is O(n³), B is O(n²). B is always asymptotically better. For specific crossover: n³+5n²+100n ≥ 1000n²+1000n → n³ ≥ 995n²+900n → n ≥ ~996. So B outperforms A for n > ~1000.
  - modelAnswer: B (O(n²)) is asymptotically better than A (O(n³)). B outperforms A for all n ≥ n₀ ≈ 1000.
- q35: 
  - keywords: o(n) | b | b is better | 25n | 5nlogn | n < 32 | n0 = 32 | log | outperform
  - minRequired: 2
  - explanation: B=O(n) is asymptotically better than A=O(n log n). But for small n: A beats B when 5n log₂n < 25n → 5 log₂n < 25 → log₂n < 5 → n < 32. So A is faster for n < 32, B is faster for n ≥ 32.
  - modelAnswer: B is asymptotically better (O(n) vs O(n log n)). A outperforms B for n < 32 (i.e., n₀ = 32).
- q36: 
  - keywords: a e i k l p r t u | final | sorted | swap | step | i= | j= | insertion
  - minRequired: 3
  - explanation: Insertion sort takes each element and shifts it left into its correct position. Final sorted array: A E I K L P R T U.
  - modelAnswer: 
        Pass i=1: K R → no swap. [K R A T E L P U I]
        Pass i=2: A shifts left past R,K. [A K R T E L P U I]
        Pass i=3: T stays. [A K R T E L P U I]
        Pass i=4: E shifts left past T,R,K. [A E K R T L P U I]
        Pass i=5: L shifts left. [A E K L R T P U I]
        Pass i=6: P shifts left. [A E K L P R T U I]
        Pass i=7: U stays. [A E K L P R T U I]
        Pass i=8: I shifts left. [A E I K L P R T U]
        Final: A E I K L P R T U
- q37: 
  - keywords: sum | positive | loop | if | a[i] | length | return | o(n) | best | worst
  - minRequired: 4
  - explanation: Loop through all elements. If element > 0, add to sum. Both best and worst case require scanning all n elements → O(n) for both.
  - modelAnswer: 
        public int sumPositive(int[] A) {
          int sum = 0;
          for (int i = 0; i < A.length; i++)
            if (A[i] > 0) sum += A[i];
          return sum;
        }
        Best case: O(n)  -  must check every element even if all negative.
        Worst case: O(n)  -  same, must visit all elements.
- q38: 
  - keywords: recursive | base | if | i | length | sum | return | o(n) | t(n) | t(n-1)
  - minRequired: 3
  - explanation: Recursive call on subarray from index i+1. T(n) = T(n-1) + O(1). By substitution: T(n) = n·O(1) = O(n).
  - modelAnswer: 
        public int sumPositive(int[] A, int i) {
          if (i == A.length) return 0;
          int rest = sumPositive(A, i + 1);
          return (A[i] > 0) ? A[i] + rest : rest;
        }
        T(n) = T(n-1) + c → T(n) = O(n)
- q39: 
  - keywords: recursive | odd | % | return | base | i | length | sum | o(n) | best | worst
  - minRequired: 3
  - explanation: Same structure as sumPositive but checks % 2 != 0. Must visit all elements in both best and worst case → O(n) always.
  - modelAnswer: 
        public int sumOdd(int[] A, int i) {
          if (i == A.length) return 0;
          int rest = sumOdd(A, i + 1);
          return (A[i] % 2 != 0) ? A[i] + rest : rest;
        }
        Best = Worst = O(n)  -  all n elements must be visited.
