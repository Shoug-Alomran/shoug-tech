# CS210 - Quiz 2 Master Question Bank

Course: CS210  
Source: docs/academics/computer-science/cs210/exams/03-quiz-2/quiz-2.html

## Paper

CS210 · Data Structures & Algorithms

### Quiz 2 - Master Question Bank

All past exam questions · Submit to see grading & explanations

 ____ 0/0

0 / 17 answered

 Big-O Analysis

 Find the Big-O for each statement

Q1

 Find the Big-O complexity for each of the following statements. Type your answer (e.g. O(1), O(n), O(n²), O(n log n)).

2 pts

 Statement |  Your Big-O Answer |

  The number of exchanges in a sorted data set using Insertion Sort.  |    ____   |

  The space requirements in Merge Sort, assuming the worst-case scenario is happening.  |    ____   |

  The runtime of Quick Sort on reverse-sorted data if the pivot is chosen to be the last element.  |    ____   |

  Number of data movements required by Selection Sort if the data set is already sorted.  |    ____   |

 Multiple Choice

 Sorting Algorithms

Q2

 The running time characterization to sort the sequence [3, 5, 7, 9, 11, 14] using Insertion Sort in ascending order is:

1 pt

( ) A O(1)

( ) B O(n)

( ) C O(n²)

( ) D O(n log n)

Q3

 The running time characterization to sort the sequence [3, 3, 3, 3, 3, 3, 3] using Selection Sort in ascending order is:

1 pt

( ) A O(1)

( ) B O(n)

( ) C O(n²)

( ) D O(n log n)

Q4

 Given the array [3, 5, 7, 9, 11, 14], the number of swaps needed to sort this sequence using Insertion Sort in ascending order is:

1 pt

( ) A O(1)

( ) B O(n)

( ) C O(n²)

( ) D O(n log n)

Q5

 Assume that you have an array of repeated values. Which of these algorithms sorts the data in the least possible time?

1 pt

( ) A Selection Sort

( ) B Insertion Sort

( ) C Merge Sort

( ) D Quick Sort

Q6

 Given the array [17, 12, 10, 8, 6, 4, 3], the best choice of pivot to perform Quick Sort is:

1 pt

( ) A First element

( ) B Last element

( ) C Random element

( ) D Does not matter

Q7

 Which of the following array sequences would result in the Quick Sort algorithm running in O(n²) time, assuming the pivot is the last element?

1 pt

( ) A 10, 13, 17, 8, 16, 2, 15

( ) B 15, 2, 16, 8, 17, 13, 10

( ) C 16, 15, 17, 13, 10, 8, 2

( ) D 17, 16, 15, 13, 10, 8, 2

Q8

 The best-case scenario for Selection Sort is:

1 pt

( ) A O(1)

( ) B O(n)

( ) C O(n²)

( ) D O(n log n)

Q9

 Having both array sequences [3, 5, 7, 9, 11, 14] and [14, 11, 9, 7, 5, 3] will result in the same running time characterization when sorted using Merge Sort in ascending order.

1 pt

( ) A True

( ) B False

 MCQ - Trace

 Selection Sort & Quick Sort Steps

Q10

 Given the following array sequence, choose the correct sequence of steps to perform Selection Sort:

 [ G | A | F | D | Z | E | C | R ]

1 pt

( ) A
 Step 1: A G F D Z E C R

 Step 2: A G F D Z E C R (no swap, G already compared)

 Step 3: A F G D Z E C R

 Step 4: A D F G Z E C R

( ) B
 Step 1: A G F D Z E C R

 Step 2: A C F D Z E G R

 Step 3: A C D F Z E G R

 Step 4: A C D E Z F G R

( ) C
 Step 1: A G F D Z E C R

 Step 2: A G F D Z E C R

 Step 3: A C F D Z E G R

 Step 4: A C D F Z E G R

( ) D
 Step 1: G A F D Z E C R (unsorted, no change yet)

 Step 2: A G F D Z E C R

 Step 3: A C F D Z E G R

 Step 4: A C D F Z E G R

Q11

 Given the following array sequence, choose the correct partitioning of arrays after using Quick Sort with the pivot being the last element (after the first round of choosing the pivot):

 [ 10 | 5 | 9 | 3 | 12 | 7 | 20 | 8 ]

Pivot = 8 (last element)

1 pt

( ) A
 Left sub-array: 7 | 5 | 3 · Right sub-array: 12 | 10 | 20 | 9

( ) B
 Left sub-array: 5 | 3 | 7 · Right sub-array: 10 | 9 | 12 | 20

( ) C
 Left sub-array: 3 | 5 | 7 · Right sub-array: 9 | 10 | 12 | 20

( ) D
 Left sub-array: 10 | 5 | 3 · Right sub-array: 9 | 12 | 7 | 20

 Written / Code

 Implementation & Analysis

Q12

 Assume you have a queue of strings. Write a method that counts the number of strings with length <= X.

Note: the queue must not be destroyed.

3 pts

____

Q13

 Find the runtime complexity of the stringLength method you wrote in Q12, and justify your answer.

1 pt

____

Q14

 Sort the following array using Merge Sort. Show all the steps required (the full split and merge tree).

 [ RUH | AMM | DMM | JED | KWI | DXB | SFO ]

2 pts

 Drawing the tree is required on paper - describe the split levels and final merged result below.

____

 Your Score

- %

- / - points

0

Correct

0

Incorrect

0

Partial

 Scroll up to see detailed feedback under each question.

## Answer key

- q2: 
  - ans: B
  - explanation: The array [3,5,7,9,11,14] is already sorted in ascending order. Insertion Sort's best case occurs on sorted input - it only performs n-1 comparisons and 0 swaps, giving O(n) time.
- q3: 
  - ans: C
  - explanation: Selection-Sort-always-runs-in-O(n²)-regardless-of-the-input.-It-must-scan-the-entire-unsorted-portion-to-find-the-minimum-on-every-pass- - -even-if-all-elements-are-equal,-it-still-performs-n(n-1)/2-comparisons.
- q4: 
  - ans: A
  - explanation: The array [3,5,7,9,11,14] is already sorted. Insertion Sort makes ZERO swaps on a sorted array - each element is already in the correct position. O(1) swaps means a constant number (zero) of swaps.
- q5: 
  - ans: C
  - explanation: Merge Sort always runs in O(n log n) regardless of data distribution, including repeated values. Insertion Sort is O(n) for already-sorted but O(n²) for repeated values in general. Merge Sort is the guaranteed best choice here.
- q6: 
  - ans: D
  - explanation: For the reverse-sorted array [17,12,10,8,6,4,3], choosing the first or last element as pivot is the worst case (O(n²)). Any randomly chosen pivot or the median would be better. Since the question asks about this specific array, any pivot choice leads to poor performance - "does not matter" reflects that no simple fixed-position pivot is consistently good here. The intended answer from the solution key is D.
- q7: 
  - ans: C
  - explanation: Quick Sort with the last element as pivot runs in O(n²) when the array is sorted (ascending or descending). Option C: [16,15,17,13,10,8,2] - picking 2 as pivot puts all elements on the left, creating the worst-case unbalanced partition every time. This matches the solution key answer C.
- q8: 
  - ans: C
  - explanation: Selection Sort has NO best case improvement. It always scans the entire unsorted portion to find the minimum, performing O(n²) comparisons in every case - best, average, and worst. Unlike Insertion Sort, it cannot short-circuit early.
- q9: 
  - ans: A
  - explanation: True.-Merge-Sort-always-splits-and-merges-in-the-same-pattern-regardless-of-initial-order.-Both-[3,5,7,9,11,14]-(sorted)-and-[14,11,9,7,5,3]-(reverse-sorted)-will-produce-identical-O(n-log-n)-time-complexity-because-the-split/merge-structure-is-determined-only-by-array-size,-not-element-values.
- q10: 
  - ans: B
  - explanation: Selection Sort finds the minimum of the entire array and swaps it to position 0, then finds the minimum of the remaining array, etc. Starting from [G,A,F,D,Z,E,C,R]: Pass 1 → A goes to front (swap G,A): [A,G,F,D,Z,E,C,R]. Pass 2 → minimum of remaining is C: swap G with C: [A,C,F,D,Z,E,G,R]. Pass 3 → minimum is D: swap F with D: [A,C,D,F,Z,E,G,R]. Pass 4 → minimum is E: swap Z with E: [A,C,D,E,Z,F,G,R]. Option B matches this pattern.
- q11: 
  - ans: B
  - explanation: Pivot = 8 (last element). Partition: scan left-to-right, elements ≤ 8 go left, elements > 8 go right. From [10,5,9,3,12,7,20]: 10>8 (right), 5≤8 (left), 9>8 (right), 3≤8 (left), 12>8 (right), 7≤8 (left), 20>8 (right). Left: [5,3,7], Right: [10,9,12,20]. This matches Option B.

- q12: 
  - keywords: dequeue | enqueue | size | num | count | length | loop | for | while | null | return | queue | string | <=
  - minRequired: 5
  - explanation: The method must: (1) save the queue size, (2) loop size times, (3) dequeue each string, (4) check if its length <= x and increment count, (5) re-enqueue the string to preserve the queue, (6) return count.
  - modelAnswer: 
        public static int stringLength(Queue q, int x) {
          int num = 0;
          int size = q.size();
          for (int i = 0; i < size; i++) {
            String s = q.dequeue();
            if (s.length() <= x)
              num++;
            q.enqueue(s);  // restore queue
          }
          return num;
        }
- q13: 
  - keywords: o(n) | linear | n | each element | traverse | loop | constant | compare | dequeue | enqueue
  - minRequired: 2
  - explanation: The method loops through every element in the queue exactly once (n iterations). Each dequeue, length check, and enqueue is O(1). So the total runtime is O(n), where n is the number of elements in the queue.
  - modelAnswer: O(n)- - -passes-through-each-element-in-the-queue-exactly-once,-while-the-comparison-and-enqueue/dequeue-operations-each-take-constant-time-O(1).
- q14: 
  - keywords: amm | dmm | dxb | jed | kwi | ruh | sfo | split | merge | sorted | left | right | divide
  - minRequired: 4
  - explanation: Merge Sort recursively splits the array in half, then merges sorted halves. Final sorted result: AMM | DMM | DXB | JED | KWI | RUH | SFO
  - modelAnswer: 
        Split:  [RUH AMM DMM JED KWI DXB SFO]
        → [RUH AMM DMM] + [JED KWI DXB SFO]
        → [RUH] [AMM DMM] + [JED KWI] [DXB SFO]
        → [RUH] [AMM][DMM] + [JED][KWI] [DXB][SFO]
        
        Merge:
        [AMM][DMM] → [AMM DMM]
        [AMM DMM] + [RUH] → [AMM DMM RUH]
        [JED][KWI] → [JED KWI]
        [DXB][SFO] → [DXB SFO]
        [JED KWI] + [DXB SFO] → [DXB JED KWI SFO]
        [AMM DMM RUH] + [DXB JED KWI SFO] → [AMM DMM DXB JED KWI RUH SFO]
