# SE411 Chapter 5 Quiz: Multithreading and Concurrency | Shoug's Digital Garden

Course: SE411  
Source: docs/academics/software-engineering/se411/exams/05-multithreading-and-concurrency-quiz/multithreading-and-concurrency-quiz.html

## Paper

SELF-GRADED · COMPREHENSIVE PRACTICE

### Multithreading and Concurrency

 Apply the chapter’s definitions, distinctions, techniques, and quality implications. Submit for instant grading; every item includes an explanation or model answer.

 17 questions14 MCQ + 3 short answer20 points35 minutes

### Multiple Choice — Concept Application

Q1
A thread is best defined as:

( )  A. A Maven plugin

( )  B. A running program with its own memory

( )  C. A type of exception

( )  D. The smallest unit of execution within a program

Q2
Multiple threads sharing a single CPU is called:

( )  A. Synchronization

( )  B. Concurrency

( )  C. Parallelism

( )  D. Deadlock

Q3
What happens when you call task.run() directly instead of thread.start()?

( )  A. A new thread is created

( )  B. A compile error

( )  C. run() executes on the current thread, with no new thread

( )  D. The task runs twice in parallel

Q4
A downside of extending Thread instead of implementing Runnable is:

( )  A. run() can't be overridden

( )  B. The thread can't be started

( )  C. The class can't extend any other class

( )  D. It can't print output

Q5
isAlive() returns false when the thread is:

( )  A. Blocked

( )  B. New or Finished

( )  C. Running

( )  D. Ready

Q6
The default thread priority is:

( )  A. 1

( )  B. 0

( )  C. 5 (NORM_PRIORITY)

( )  D. 10

Q7
With newFixedThreadPool(3) and 20 submitted tasks:

( )  A. All 20 run, at most 3 at a time

( )  B. Only 3 tasks run

( )  C. 20 threads are created

( )  D. It throws an exception

Q8
100 threads each add a penny without synchronization, and the balance ends below 100. This is:

( )  A. A deadlock

( )  B. A fail-fast iterator

( )  C. A race condition

( )  D. Starvation

Q9
A synchronized static method acquires a lock on:

( )  A. The object

( )  B. No lock

( )  C. Every object of the class

( )  D. The class

Q10
When using ReentrantLock, unlock() should be called:

( )  A. Only if an exception occurs

( )  B. In a finally block

( )  C. Never; it's automatic

( )  D. Before lock()

Q11
A fair ReentrantLock gives the lock to:

( )  A. The newest thread

( )  B. The longest-waiting thread

( )  C. A random thread

( )  D. The highest-priority thread

Q12
Resource ordering prevents deadlock by:

( )  A. Giving threads higher priority

( )  B. Making every thread acquire locks in the same global order

( )  C. Using more threads

( )  D. Removing all locks

Q13
Modifying a synchronized collection while another thread iterates it throws:

( )  A. InterruptedException

( )  B. ConcurrentModificationException

( )  C. IOException

( )  D. NullPointerException

Q14
Which class's methods are already synchronized?

( )  A. HashSet

( )  B. ArrayList

( )  C. LinkedList

( )  D. Vector

### Short Answer — Explain and Connect

Q15
Explain how 100 deposit threads can leave an account with less than 100, and how to fix it.

____

Q16
Describe a deadlock between two threads and how resource ordering prevents it.

____

Q17
Compare implementing Runnable with extending Thread.

____

## Questions with answers (17)

Answer numbers count from 0, matching the numbered options.

### 1

- q: A thread is best defined as:
- options: 
  0. A Maven plugin
  1. A running program with its own memory
  2. A type of exception
  3. The smallest unit of execution within a program
- correct: 3
- why: Slide 4.
- CORRECT ANSWER: The smallest unit of execution within a program

### 2

- q: Multiple threads sharing a single CPU is called:
- options: Synchronization | Concurrency | Parallelism | Deadlock
- correct: 1
- why: Slide 10.
- CORRECT ANSWER: Concurrency

### 3

- q: What happens when you call task.run() directly instead of thread.start()?
- options: 
  0. A new thread is created
  1. A compile error
  2. run() executes on the current thread, with no new thread
  3. The task runs twice in parallel
- correct: 2
- why: start() is what creates the thread.
- CORRECT ANSWER: run() executes on the current thread, with no new thread

### 4

- q: A downside of extending Thread instead of implementing Runnable is:
- options: 
  0. run() can't be overridden
  1. The thread can't be started
  2. The class can't extend any other class
  3. It can't print output
- correct: 2
- why: Java allows one superclass.
- CORRECT ANSWER: The class can't extend any other class

### 5

- q: isAlive() returns false when the thread is:
- options: Blocked | New or Finished | Running | Ready
- correct: 1
- why: Slide 21.
- CORRECT ANSWER: New or Finished

### 6

- q: The default thread priority is:
- options: 1 | 0 | 5 (NORM_PRIORITY) | 10
- correct: 2
- why: Slide 24.
- CORRECT ANSWER: 5 (NORM_PRIORITY)

### 7

- q: With newFixedThreadPool(3) and 20 submitted tasks:
- options: 
  0. All 20 run, at most 3 at a time
  1. Only 3 tasks run
  2. 20 threads are created
  3. It throws an exception
- correct: 0
- why: Slide 39.
- CORRECT ANSWER: All 20 run, at most 3 at a time

### 8

- q: 100 threads each add a penny without synchronization, and the balance ends below 100. This is:
- options: A deadlock | A fail-fast iterator | A race condition | Starvation
- correct: 2
- why: Slide 46.
- CORRECT ANSWER: A race condition

### 9

- q: A synchronized static method acquires a lock on:
- options: The object | No lock | Every object of the class | The class
- correct: 3
- why: Slide 48.
- CORRECT ANSWER: The class

### 10

- q: When using ReentrantLock, unlock() should be called:
- options: Only if an exception occurs | In a finally block | Never; it's automatic | Before lock()
- correct: 1
- why: Always release the lock.
- CORRECT ANSWER: In a finally block

### 11

- q: A fair ReentrantLock gives the lock to:
- options: The newest thread | The longest-waiting thread | A random thread | The highest-priority thread
- correct: 1
- why: Prevents starvation.
- CORRECT ANSWER: The longest-waiting thread

### 12

- q: Resource ordering prevents deadlock by:
- options: 
  0. Giving threads higher priority
  1. Making every thread acquire locks in the same global order
  2. Using more threads
  3. Removing all locks
- correct: 1
- why: It breaks circular wait.
- CORRECT ANSWER: Making every thread acquire locks in the same global order

### 13

- q: Modifying a synchronized collection while another thread iterates it throws:
- options: InterruptedException | ConcurrentModificationException | IOException | NullPointerException
- correct: 1
- why: Iterators are fail-fast.
- CORRECT ANSWER: ConcurrentModificationException

### 14

- q: Which class's methods are already synchronized?
- options: HashSet | ArrayList | LinkedList | Vector
- correct: 3
- why: Vector, Stack and Hashtable.
- CORRECT ANSWER: Vector

### 15

- q: Explain how 100 deposit threads can leave an account with less than 100, and how to fix it.
- keywords: read | write | overwrite | race condition | synchronized | lock
- answer: Two threads read the same balance, both add 1, and the second write overwrites the first, so a deposit is lost. This race condition is fixed by making deposit synchronized, or by using a ReentrantLock, so only one thread runs the read-modify-write at a time.

### 16

- q: Describe a deadlock between two threads and how resource ordering prevents it.
- keywords: object1 | object2 | waits | circular | order
- answer: Thread 1 holds object1 and waits for object2 while Thread 2 holds object2 and waits for object1, so neither can continue. With resource ordering, both threads must lock object1 before object2, so Thread 2 waits for object1 and no circular wait can form.

### 17

- q: Compare implementing Runnable with extending Thread.
- keywords: superclass | separate | task | client code | pollute
- answer: Implementing Runnable keeps the task separate from the thread and leaves the class free to extend another class, though the client must wrap it in a Thread. Extending Thread gives cleaner client code but uses up the single superclass and adds all of Thread's methods to the class.
