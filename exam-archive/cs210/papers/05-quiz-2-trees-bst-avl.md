# CS210 | Quiz 2: Trees, BST and AVL

Course: CS210  
Source: docs/academics/computer-science/cs210/exams/05-quiz-2-trees-bst-avl/quiz-2-trees-bst-avl.html

## Paper

CS210 · Data Structures and Algorithms · Past paper

### Quiz 2: Trees, BST and AVL

 Another set of CS210 Quiz 2 questions on trees, binary search trees and AVL trees. Use Check answer on any question to see its answer and explanation straight away, or submit at the end for your total.

Questions12 MCQ

CoversTrees, BST and AVL

 The copy we have doesn't show the term or the marks, so each question is worth one mark here. Questions 1 and 8, and 5 and 7, ask the same thing in different words, as in the original.

### Quiz questions
12 marks

1 mark

1.Using balance factor height(left) − height(right), a node has left-subtree height 3 and right-subtree height 1. Which statement is correct?

( ) ABF = −1; balanced

( ) BBF = +2; violates AVL

( ) CBF = +1; balanced

( ) DBF = −2; balanced

1 mark

2.Insert 10, 30, 20 into an empty AVL tree. Which rotations are performed and what is the final root?

( ) ALeft at 10; root 30

( ) BRight at 10; root 10

( ) CLeft at 30 then right at 10; root 20

( ) DRight at 30 then left at 10; root 20

1 mark

3.A BST has root 30, children 20 and 40; node 20 has children 10 and 25; node 40 has children 35 and 50. What is the inorder predecessor of 30?

( ) A35

( ) B40

( ) C20

( ) D25

1 mark

4.A proper (full) binary tree has 7 internal nodes (including the root). How many leaves does it have?

( ) A6

( ) B7

( ) C14

( ) D8

1 mark

5.What is the time complexity of a full in-order traversal (Not Search) of an AVL tree with n nodes?

( ) AO(n)

( ) BO(1)

( ) CO(n log n)

( ) DO(log n)

1 mark

6.A BST has root 30, children 20 and 40; node 20 has children 10 and 25; node 40 has children 35 and 50. What is the inorder successor of 30?

( ) A50

( ) B25

( ) C35

( ) D20

1 mark

7.What is the time complexity in Big-O notation of running a complete traversal (such as postorder or inorder) on an AVL tree containing n nodes?

( ) AO(1)

( ) BO(log n)

( ) CO(n log n)

( ) DO(n)

1 mark

8.A node has left-subtree height 3 and right-subtree height 1. Which statement is correct?

( ) ABF = −1; AVL-balanced

( ) BBF = +1; AVL-balanced

( ) CBF = −2; AVL-balanced

( ) DBF = +2; AVL violation

1 mark

9.A binary tree has 20 nodes. What are its maximum and minimum possible heights?

( ) A20 and 4

( ) B10 and 4

( ) C19 and 4

( ) D19 and 5

1 mark

10.Insert key 25 into the illustrated BST. Which pair gives its parent and depth? (Tree: 40 has children 20 and 60; 20 has children 10 and 30; 60 has children 50 and 70.)

[diagram: 10 · 20 · 30 · 40 · 50 · 60 · 70]

( ) A(20, 2)

( ) B(30, 3)

( ) C(30, 2)

( ) D(10, 3)

1 mark

11.A binary tree has root 15, left child 9 and right child 20; node 9 has children 5 and 11; node 20 has right child 25. What is its preorder?

( ) A15, 9, 5, 11, 20, 25

( ) B5, 9, 11, 15, 20, 25

( ) C5, 11, 9, 25, 20, 15

( ) D15, 9, 20, 5, 11, 25

1 mark

12.In a BST, root 30 has left child 20 and right child 40, both leaves. Which nodes can be deleted without reconnecting any child subtrees?

( ) AOnly 20

( ) BBoth 20 and 40

( ) COnly 30

( ) DOnly 40

0 of 12 answered. Answers are saved in this browser.

CS210 · Quiz 2: Trees, BST and AVL · 12 marks

## Questions with answers (1)

Answer numbers count from 0, matching the numbered options.

### 1

- title: Quiz questions
- items: 
  0. - type: mcq
     - q: Using balance factor height(left) − height(right), a node has left-subtree height 3 and right-subtree height 1. Which statement is correct?
     - pts: 1
     - concept: AVL balance factor
     - ch: Ch 11
     - opts: BF = −1; balanced | BF = +2; violates AVL | BF = +1; balanced | BF = −2; balanced
     - a: 1
     - why: 3 − 1 = +2. An AVL node may only have −1, 0 or +1.
     - CORRECT ANSWER: BF = +2; violates AVL
  1. - type: mcq
     - q: Insert 10, 30, 20 into an empty AVL tree. Which rotations are performed and what is the final root?
     - pts: 1
     - concept: AVL rotations
     - ch: Ch 11
     - opts: 
       0. Left at 10; root 30
       1. Right at 10; root 10
       2. Left at 30 then right at 10; root 20
       3. Right at 30 then left at 10; root 20
     - a: 3
     - why: The path from 10 goes right to 30, then left to 20: the RL case. Rotate right at 30, then left at 10.
     - CORRECT ANSWER: Right at 30 then left at 10; root 20
  2. - type: mcq
     - q: A BST has root 30, children 20 and 40; node 20 has children 10 and 25; node 40 has children 35 and 50. What is the inorder predecessor of 30?
     - pts: 1
     - concept: BST deletion, predecessor and successor
     - ch: Ch 10
     - opts: 35 | 40 | 20 | 25
     - a: 3
     - why: The predecessor is the largest key in the left subtree: go left to 20, then right as far as possible, to 25. Inorder: 10, 20, 25, 30 , 35, 40, 50.
     - CORRECT ANSWER: 25
  3. - type: mcq
     - q: A proper (full) binary tree has 7 internal nodes (including the root). How many leaves does it have?
     - pts: 1
     - concept: Binary tree properties
     - ch: Ch 9
     - opts: 6 | 7 | 14 | 8
     - a: 3
     - why: In a proper binary tree, external nodes = internal nodes + 1, so 7 + 1 = 8.
     - CORRECT ANSWER: 8
  4. - type: mcq
     - q: What is the time complexity of a full in-order traversal (Not Search) of an AVL tree with n nodes?
     - pts: 1
     - concept: AVL running times
     - ch: Ch 11
     - opts: O(n) | O(1) | O(n log n) | O(log n)
     - a: 0
     - why: A traversal visits every node once. O(log n) is for a search, which follows only one path.
     - CORRECT ANSWER: O(n)
  5. - type: mcq
     - q: A BST has root 30, children 20 and 40; node 20 has children 10 and 25; node 40 has children 35 and 50. What is the inorder successor of 30?
     - pts: 1
     - concept: BST deletion, predecessor and successor
     - ch: Ch 10
     - opts: 50 | 25 | 35 | 20
     - a: 2
     - why: The successor is the smallest key in the right subtree: go right to 40, then left as far as possible, to 35.
     - CORRECT ANSWER: 35
  6. - type: mcq
     - q: What is the time complexity in Big-O notation of running a complete traversal (such as postorder or inorder) on an AVL tree containing n nodes?
     - pts: 1
     - concept: AVL running times
     - ch: Ch 11
     - opts: O(1) | O(log n) | O(n log n) | O(n)
     - a: 3
     - why: The order doesn't matter: preorder, inorder and postorder all visit each of the n nodes once.
     - CORRECT ANSWER: O(n)
  7. - type: mcq
     - q: A node has left-subtree height 3 and right-subtree height 1. Which statement is correct?
     - pts: 1
     - concept: AVL balance factor
     - ch: Ch 11
     - opts: BF = −1; AVL-balanced | BF = +1; AVL-balanced | BF = −2; AVL-balanced | BF = +2; AVL violation
     - a: 3
     - why: Left minus right is 3 − 1 = +2, which is outside −1 to +1.
     - CORRECT ANSWER: BF = +2; AVL violation
  8. - type: mcq
     - q: A binary tree has 20 nodes. What are its maximum and minimum possible heights?
     - pts: 1
     - concept: Binary tree properties
     - ch: Ch 9
     - opts: 20 and 4 | 10 and 4 | 19 and 4 | 19 and 5
     - a: 2
     - why: Tallest: a chain of 20 nodes has height 19. Shortest: fill each level. Height 3 holds at most 15 nodes and height 4 holds up to 31, so 20 nodes need height 4.
     - CORRECT ANSWER: 19 and 4
  9. - type: mcq
     - q: Insert key 25 into the illustrated BST. Which pair gives its parent and depth? (Tree: 40 has children 20 and 60; 20 has children 10 and 30; 60 has children 50 and 70.)
     - pts: 1
     - concept: BST search and insert
     - ch: Ch 10
     - fig: 10 20 30 40 50 60 70
     - opts: (20, 2) | (30, 3) | (30, 2) | (10, 3)
     - a: 1
     - why: 40 → 20 → 30, then left of 30. The parent is 30, and 25 has three ancestors, so its depth is 3.
     - CORRECT ANSWER: (30, 3)
  10. - type: mcq
     - q: A binary tree has root 15, left child 9 and right child 20; node 9 has children 5 and 11; node 20 has right child 25. What is its preorder?
     - pts: 1
     - concept: Tree traversals
     - ch: Ch 9
     - opts: 15, 9, 5, 11, 20, 25 | 5, 9, 11, 15, 20, 25 | 5, 11, 9, 25, 20, 15 | 15, 9, 20, 5, 11, 25
     - a: 0
     - why: Node, left, right: 15, then the whole left subtree (9, 5, 11), then the right one (20, 25). The others are inorder, postorder and level order.
     - CORRECT ANSWER: 15, 9, 5, 11, 20, 25
  11. - type: mcq
     - q: In a BST, root 30 has left child 20 and right child 40, both leaves. Which nodes can be deleted without reconnecting any child subtrees?
     - pts: 1
     - concept: BST deletion, predecessor and successor
     - ch: Ch 10
     - opts: Only 20 | Both 20 and 40 | Only 30 | Only 40
     - a: 1
     - why: Leaves have no children, so you just remove them. Deleting 30 means choosing a replacement for it.
     - CORRECT ANSWER: Both 20 and 40
