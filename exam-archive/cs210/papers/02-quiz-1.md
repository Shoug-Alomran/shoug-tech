# CS210 - Quiz 1 Master Question Bank

Course: CS210  
Source: docs/academics/computer-science/cs210/exams/02-quiz-1/quiz-1.html

## Paper

CS210 · Data Structures & Algorithms

### Quiz 1 - Master Question Bank

All past exam questions · Submit to see grading & explanations

 ____ 0/0

0 / 30 answered

 Multiple Choice

Q1

 For which of the following operations is the Doubly Linked List more efficient than a Singly Linked List?

1 pt

( ) A Inserting a node in the middle of the list

( ) B Removing the last node

( ) C Inserting at the beginning

( ) D Removing the first node

Q2

 Which operation is not possible in a singly linked list?

1 pt

( ) A Inserting at the beginning

( ) B Removing the last node

( ) C Traversing in reverse order

( ) D Searching for a specific value

Q3

 In a doubly linked list, how many next and prev pointers are null?

1 pt

( ) A None

( ) B One next and one prev

( ) C Two next pointers

( ) D One prev pointer

Q4

 Which of the following operations in a singly linked list is the fastest?

1 pt

( ) A Searching for a value

( ) B Inserting at the end

( ) C Printing everything in the list

( ) D Removing the first element

Q5

 If an unknown list is given to you, how do you know that it is a circular list?

1 pt

( ) A It has a Head, and Head.prev is null

( ) B It has a Tail, and Tail.next is null

( ) C Head.prev is the same as Tail.next

( ) D It has no next or prev with null values

Q6

 We remove a node from the middle of a doubly linked list (using pointers Before and After). Which is the correct code?

1 pt

( ) A Before.next = After; After.prev = Before;

( ) B Before.next = After.prev; After.prev = Before.next;

( ) C Before.next = After.next; After.prev = Before.prev;

( ) D None of the above

Q7

 Which of the following would insert a node N at the head of a doubly linked list?

1 pt

( ) A N.next = Head; Head.next = N; Head = N;

( ) B Head = N; Head.next = N.next; N.next = Head;

( ) C N.next = Head.next; Head.prev = N; Head = N;

( ) D N.next = Head; Head.prev = N; Head = N;

Q8

 A singly linked list has 6 nodes. Which of the following correctly removes the last node?

1 pt

( ) A
```
Node itr = Head;
                        while(itr.next!=null) itr = itr.next;
                        itr.next = null;
```

( ) B
```
Node itr = Head;
                        while(itr.next.next!=null) itr = itr.next;
                        itr.next = null;
```

( ) C
```
Node itr = Tail; itr.next = null;
```

( ) D
```
Node itr = Tail; itr.prev = null;
```

Q9

 I want to store names of 10 random students inserted in ascending alphabetical order. Which list gives the fastest insertion response?

1 pt

( ) A Circular List

( ) B Single List

( ) C An array

( ) D Double List

Q10

 Which of the following uses the least amount of memory?

1 pt

( ) A Circular List

( ) B Singly Linked List

( ) C Singly Linked List that also has a Tail

( ) D Double Linked List

 Multiple Choice

Q11

 What will be the result of deleting the tail node in a circular singly linked list?

1 pt

( ) A The tail pointer becomes NULL

( ) B The list becomes a singly linked list

( ) C The tail pointer moves to the second last node

( ) D The next pointer of the head is modified

Q12

 What is the correct way to insert a node at the end of a doubly linked list?

1 pt

( ) A Modify the next pointer of the last node and prev pointer of the new node and adjust the trailer properly

( ) B Modify only the next pointer of the last node

( ) C Modify only the prev pointer of the last node

( ) D Modify the head and tail pointers

Q13

 What will be the output of the following code for a DLL containing: 1 → 3 → 5 → 7 → 9?

1 pt

```
Node* temp = trailer.getPrev();
                while (temp != NULL) {
                System.out.println(temp.getElement());
                temp = temp.getPrev();
                }
```

( ) A 1 3 5 7 9

( ) B 9 7 5 3 1

( ) C 1 3 5 7

( ) D 7 5 3 1

Q14

 What will be the output of the following code for a DLL containing: 1 → 3 → 5 → 7 → 9?

1 pt

```
E temp = header.getElement();
```

( ) A 1

( ) B 0

( ) C Null

( ) D There is a run time error

Q15

 Given a circular linked list with tail pointing to node 1 (order: 1→3→5→7→9→back). After C.rotate(); C.rotate();, the tail will point to which value?

1 pt

( ) A 1

( ) B 3

( ) C 5

( ) D 7

Q16

 In the implementation of a circular linked list discussed in class, how can you tell if you've completed traversing a full cycle?

1 pt

( ) A The next pointer of the node is NULL

( ) B You encounter the head node again

( ) C You encounter the last node

( ) D None of the above

Q17

 In a singly linked list that contains a single node:

1 pt

( ) A The head and tail will point to the same node

( ) B The next of the head will point to the tail

( ) C The tail will be null

( ) D The next of the head will point to the node itself

Q18

 Deleting a node in the middle of a doubly linked list requires…

1 pt

( ) A Shifting all the proceeding nodes backward

( ) B No iteration or shifting is required

( ) C Finding the middle index and deleting the node at that index

( ) D Iterating until reaching the middle position and updating the pointers

 Written / Code

 All Instructors

Q19

 List the main attributes of a node in a doubly linked list.

1 pt

____

Q20

 Write an algorithm search(x) to search a singly linked list for the first occurrence of value x and return its (abstract) position number. The first element has position 1, second has position 2, etc. If the element does not exist return -1.

2 pts

____

Q21

 Sketch (draw) the work needed to swap 2 nodes in a doubly linked list, then write the algorithm swap(DLL, p1, p2). Include predecessor and successor pointers.

2 pts

 Drawing required on paper - describe your algorithm and key pointer assignments below.

____

Q22

 Sketch how to create a linked list from an array A = [a, b, c, d]. List the steps involved.

2 pts

 Drawing required on paper - describe your steps below.

____

Q23

 Assume you have a doubly-linked list (DLL) with an odd number of elements. Write a method that returns a pointer to the middle node. Note: you cannot use the size() method and you cannot count the number of nodes in the list.

3 pts

____

Q24

Quiz 1 Summer

 Sketch (draw) how to remove the 3rd node from a doubly linked list L. Your answer should include drawings and explanations.

2 pts

 Drawing required on paper - describe your approach below.

____

Q25

Quiz 1 Summer

 Assume you have a single-linked list A where all nodes contain positive and negative values. Write a method that returns the number of nodes with negative values.

3 pts

____

Q26

 Show how to add a node in a singly linked list at position x. Your answer should include a drawing and explanation (coding is not required).

2 pts

 Drawing required on paper - explain the key steps below.

____

Q27

 Assume you have a doubly linked list of Integers. Write a method that returns the average of those elements.

3 pts

____

Q28

 Write an implementation for the method sumEven(int[] myArray) - which finds the summation of the even numbers in an array.

Example: array A = <10, 3, 7, 6, 10, 53>, then sumEven(A) shall return: 26

1 pt

____

Q29

 Suppose a Singly Linked List is implemented with only head and size variables (no tail). Write an implementation for insertLast(E e) - which inserts the new element at the end of the list. Handle all special cases. This method is inside the SLL class.

2 pts

____

Q30

 Write an implementation for the method findKthFromEnd(int k) - which finds the kth node from the end of a doubly linked list. Handle all special cases. This method is inside the DLL class.

2 pts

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

- q1: 
  - ans: B
  - explanation: A DLL can remove the last node in O(1) using the tail's prev pointer, while a SLL must traverse the entire list O(n) to find the second-to-last node.
- q2: 
  - ans: C
  - explanation: A singly linked list only has next pointers, so you cannot move backwards. Traversal in reverse order requires either a doubly linked list (prev pointers) or extra memory.
- q3: 
  - ans: B
  - explanation: In a standard DLL with header and trailer sentinels: header.prev = null and trailer.next = null. So exactly one next (trailer.next) and one prev (header.prev) are null.
- q4: 
  - ans: D
  - explanation: Removing the first element (head) is O(1) - just update head = head.next. Search, insert-at-end, and print-all are all O(n) since they require traversal.
- q5: 
  - ans: D
  - explanation: In a circular list, no pointer is ever null. Tail.next points back to head, and (if doubly circular) head.prev points to tail. The absence of any null pointer is the key indicator.
- q6: 
  - ans: A
  - explanation: To remove the middle node: Before.next must point to After (skipping the deleted node), and After.prev must point to Before. This correctly re-links both directions in the DLL.
- q7: 
  - ans: D
  - explanation: To insert N at the head: (1) N.next = Head so N points forward to current head; (2) Head.prev = N so current head's prev links back to N; (3) Head = N to update the head pointer.
- q8: 
  - ans: B
  - explanation: Option A stops at the last node (itr.next==null) and sets itr.next=null - this does nothing, the last node still exists. Option B stops at the second-to-last node (itr.next.next==null) and sets itr.next=null, which correctly removes the last node.
- q9: 
  - ans: A
  - explanation: All list types require O(n) traversal for ordered insertion. The answer from the solution key is A (Circular List). Note: for ordered insertion all linked list types are O(n); none is fundamentally faster.
- q10: 
  - ans: B
  - explanation: A simple SLL has each node store only data + 1 next pointer. A SLL with tail adds a tail reference (small overhead). A DLL has 2 pointers per node. Circular adds no extra pointers but SLL is the baseline minimum.
- q11: 
  - ans: C
  - explanation: In a circular SLL, tail.next = head. When you delete the tail node, the second-to-last node becomes the new tail and its next pointer is updated to point to head.
- q12: 
  - ans: A
  - explanation: Inserting at the end of a DLL requires: (1) lastNode.next = newNode, (2) newNode.prev = lastNode, and (3) updating the trailer sentinel to link to newNode.
- q13: 
  - ans: B
  - explanation: Starting from trailer.getPrev() gives the last real node (9), then traversing via getPrev() moves backwards: 9→7→5→3→1. The loop stops when temp reaches the header (null).
- q14: 
  - ans: C
  - explanation: The header is a sentinel node - it holds no real data. header.getElement() returns null. It is NOT the value 1 (which is in the first real node, header.getNext()).
- q15: 
  - ans: B
  - explanation: rotate() moves tail = tail.next. Starting with tail pointing to node with value 9 (last before 1): rotate() once → tail at 1; rotate() again → tail at 3.
- q16: 
  - ans: C
  - explanation: In the class implementation of a circular linked list, you detect a full cycle when you encounter the last node (tail) again, not when next becomes null (it never does in a circular list).
- q17: 
  - ans: A
  - explanation: With a single node, both head and tail point to that same node. The node's next points to null (it's a singly linked list, not circular).
- q18: 
  - ans: D
  - explanation: You must iterate from the head to find the specific middle node (O(n) in the worst case), then update its predecessor's next and its successor's prev to bypass the deleted node.

- q19: 
  - keywords: element | data | next | previous | prev | pointer | successor | predecessor
  - minRequired: 3
  - explanation: A-DLL-node-has-3-main-attributes:-(1)-element/data- - -stores-the-actual-value,-(2)-next- - -pointer-to-the-successor-node,-(3)-previous/prev- - -pointer-to-the-predecessor-node.
  - modelAnswer: T data (element), Node next (pointer to successor), Node previous (pointer to predecessor)
- q20: 
  - keywords: head | temp | null | i++ | getNext | getElement | return | for | while | loop | position
  - minRequired: 4
  - explanation: The algorithm starts i=1, traverses from head to null using a loop, returns i when temp.getElement() == x, otherwise returns -1.
  - modelAnswer: 
        public static int search(x) {
          int i = 1;
          for(Node temp = head; temp != null; i++, temp = temp.getNext()) {
            if (temp.getElement() == x) return i;
          }
          return -1;
        }
- q21: 
  - keywords: pred1 | succ1 | pred2 | succ2 | previous | next | null | p1 | p2 | pred | succ
  - minRequired: 4
  - explanation: Save pred1=p1.prev, succ1=p1.next, pred2=p2.prev, succ2=p2.next. Then reassign: p1.previous=pred2, p1.next=succ2, p2.previous=pred1, p2.next=succ1, and update pred1.next=p2, succ1.prev=p2, pred2.next=p1, succ2.prev=p1.
  - modelAnswer: Pred1=p1.previous, Succ1=p1.next, Pred2=p2.previous, Succ2=p2.next → then reassign all 8 pointers.
- q22: 
  - keywords: node | create | insert | link | null | loop | tail | head | next | size
  - minRequired: 3
  - explanation: Steps: 1) Create a node, 2) Insert element, 3) Link nodes together, 4) Make the last node's next = null (tail), 5) Update size.
  - modelAnswer: 1) Create a node, 2) Insert element, 3) Link nodes, 4) Make tail.next = null, 5) Update size
- q23: 
  - keywords: slow | fast | two pointer | getNext | header | trailer | null | middle | while
  - minRequired: 3
  - explanation: Use-the-two-pointer-(slow/fast)-technique:-slow-moves-one-step-at-a-time,-fast-moves-two-steps.-When-fast-reaches-the-trailer,-slow-is-at-the-middle.-Alternatively-traverse-from-both-ends-(header-and-trailer)-meeting-in-the-middle.
  - modelAnswer: 
        public Node findMiddle() {
          Node slow = header.getNext();
          Node fast = header.getNext();
          while(fast != trailer && fast.getNext() != trailer) {
            slow = slow.getNext();
            fast = fast.getNext().getNext();
          }
          return slow;
        }
- q24: 
  - keywords: beforetemp | aftertemp | setnext | setprevious | null | 2nd | 4th | size | third | 3rd
  - minRequired: 3
  - explanation: Find node 2 (beforeTemp) and node 4 (afterTemp). Set beforeTemp.setNext(afterTemp) and afterTemp.setPrevious(beforeTemp). Set the 3rd node's next and prev to null to remove it. Decrement size.
  - modelAnswer: Find node2 (beforeTemp) and node4 (afterTemp). beforeTemp.setNext(afterTemp); afterTemp.setPrevious(beforeTemp); node3.setNext(null); node3.setPrev(null); size--;
- q25: 
  - keywords: count | negative | getElement | temp | head | null | loop | for | while | < 0 | return
  - minRequired: 4
  - explanation: Traverse the list from head to null. For each node, if getElement() < 0, increment count. Return count at the end.
  - modelAnswer: 
        public static int countOfNegative() {
          int count = 0;
          for(Node temp = head; temp != null; temp = temp.getNext()) {
            if(temp.getElement() < 0) count++;
          }
          return count;
        }
- q26: 
  - keywords: position | prev | next | new node | loop | counter | setnext | size | create | head
  - minRequired: 3
  - explanation: Check validity of position. Traverse to position x-1 (the node before where we insert). Store the node after that position. Set newNode.next = curr (node after). Set prev.next = newNode. Increment size.
  - modelAnswer: Traverse to position x-1. newNode.next = curr; prev.next = newNode; size++;
- q27: 
  - keywords: sum | count | average | avg | header | trailer | getElement | null | loop | return | divide
  - minRequired: 4
  - explanation: Check-if-list-is-empty-(header.next-==-trailer).-Traverse-from-header.next-to-trailer,-summing-elements-and-counting.-Return-sum/count.
  - modelAnswer: 
        public static double avg(DList d) {
          if(header.next == trailer) return 0;
          double sum = 0; int count = 0;
          for(Node temp = header.getNext(); temp != trailer; temp = temp.getNext()) {
            sum += temp.getElement(); count++;
          }
          return sum / count;
        }
- q28: 
  - keywords: sum | even | % 2 | loop | for | return | array | num | if | +=
  - minRequired: 4
  - explanation: Loop through the array. For each element check if num % 2 == 0 (even). If so, add it to sum. Return sum after the loop.
  - modelAnswer: 
        public int sumEven(int[] myArray) {
          int sum = 0;
          for(int num : myArray) {
            if(num % 2 == 0) sum += num;
          }
          return sum;
        }
- q29: 
  - keywords: new node | head | null | current | while | next | size | if | insertlast | traverse
  - minRequired: 4
  - explanation: If head is null, set head = newNode (empty list case). Otherwise traverse from head until current.next == null, then set current.next = newNode. Increment size in both cases.
  - modelAnswer: 
        public void insertLast(E e) {
          Node<E> newNode = new Node<>(e);
          if(head == null) { head = newNode; }
          else {
            Node<E> current = head;
            while(current.next != null) current = current.next;
            current.next = newNode;
          }
          size++;
        }
- q30: 
  - keywords: trailer | k | prev | getprev | null | node | size | if | k <= 0 | return | while | loop
  - minRequired: 3
  - explanation: Start from trailer.getPrev() and move backwards k times. Handle special cases: k = size (out of bounds). Return the node at position k from the end.
  - modelAnswer: 
        public Node findKthFromEnd(int k) {
          if(k <= 0 || k > size) return null;
          Node temp = trailer.getPrev();
          for(int i = 1; i < k; i++) temp = temp.getPrev();
          return temp;
        }
