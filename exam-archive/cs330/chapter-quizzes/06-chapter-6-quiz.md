# CS330 Chapter 6 Exam

Course: CS330  
Source: docs/academics/computer-science/cs330/exams/06-chapter-6-quiz/chapter-6-quiz.html

## Paper

### 🔒 CS330: Operating Systems

Chapter 6: Process Synchronization - Comprehensive Exam

⏱️ Duration: 90 minutes

📊 Total Marks: 50

📝 Questions: 14

 Section 1: Multiple Choice Questions (20 Marks)

 Question 1 Past Exam 2 Marks

 What is the primary purpose of Peterson's solution in the context of process synchronization?

 ( )  a) To optimize the performance of parallel algorithms

 ( )  b) To prevent deadlock in interprocess communication

 ( )  c) To prevent deadlock in more than two concurrent processes

 ( )  d) To ensure the orderly execution of processes in their critical sections

 Question 2 Past Exam 2 Marks

 How are counting semaphores utilized to control resource access?

 ( )  a) By setting the semaphore value to the number of available resources

 ( )  b) By initializing the semaphore to 1

 ( )  c) By performing a wait() operation to increment the count

 ( )  d) By performing a signal() operation to decrement the count

 Question 3 Past Exam 2 Marks

 How can we prevent deadlock in the Dining Philosophers problem using semaphores?

 ( )  a) By allowing philosophers to pick up any two forks simultaneously

 ( )  b) By limiting the number of philosophers in the dining room at any given time

 ( )  c) By using semaphores and carefully managing the order in which philosophers can pick up forks

 ( )  d) By ensuring their philosophers always wait for a signal before picking up any forks

 Question 4 Past Exam 2 Marks

 How can race conditions be mitigated in an operating system?

 ( )  a) By avoiding the use of shared resources altogether

 ( )  b) By introducing priority scheduling for processes

 ( )  c) By increasing the overall system clock speed

 ( )  d) By implementing mutual exclusion mechanisms such as locks or semaphores

 Question 5 Past Exam 2 Marks

 What is a semaphore in operating systems?

 ( )  a) A variable or abstract data type used to control access to a common resource

 ( )  b) A process scheduling algorithm

 ( )  c) A type of hardware interrupt

 ( )  d) A type of memory management scheme

 Question 6 Past Exam 2 Marks

 Which condition must be met for deadlock to occur?

 ( )  a) Mutual exclusion, hold and wait, no preemption, circular wait

 ( )  b) Mutual exclusion only

 ( )  c) Circular wait only

 ( )  d) No preemption only

 Question 7 Past Exam 2 Marks

 What does a semaphore initialized to 1 typically represent?

 ( )  a) A mutex lock

 ( )  b) A counting semaphore

 ( )  c) A deadlock state

 ( )  d) An unlocked state

 Question 8 Past Exam 2 Marks

What is mutual exclusion?

 ( )  a) Allowing multiple processes to access a resource simultaneously

 ( )  b) Ensuring only one process accesses a critical section at a time

 ( )  c) Fair CPU allocation

 ( )  d) Avoiding deadlocks

 Question 9 Past Exam 2 Marks

 Which is NOT a condition necessary for deadlock?

 ( )  a) Mutual exclusion

 ( )  b) Circular wait

 ( )  c) Resource preemption

 ( )  d) Hold and wait

 Question 10 Past Exam 2 Marks

 In the context of process synchronization, what is busy waiting?

 ( )  a) Waiting by continuously checking a condition without releasing CPU

 ( )  b) Waiting by blocking the process

 ( )  c) Waiting with a timeout

 ( )  d) Waiting by yielding the CPU

 Section 2: Short Answer Questions (18 Marks)

 Question 11 Past Exam 4 Marks

 What does it mean for a solution to the critical section problem to satisfy the condition of mutual exclusion for two processes P1 and P2? Also, explain why disabling interrupts cannot be a general solution to the critical section problem (give two reasons).

____

 Question 12 Past Exam 5 Marks

 What is the producer-consumer problem? Describe how semaphores can be used to solve this problem. Include the semaphores needed and their initial values.

____

 Question 13 5 Marks

 Explain the three requirements that any solution to the critical section problem must satisfy: Mutual Exclusion, Progress, and Bounded Waiting.

____

 Question 14 4 Marks

 What is a monitor in concurrent programming? How does it differ from semaphores in terms of ease of use and error prevention?

____

 Section 3: Code Analysis (12 Marks)

 Question 15 Past Exam 12 Marks

 Consider two processes P1 and P2 executing concurrently and sharing a semaphore S, which is initialized to 0. The semaphore operations in the processes appear as shown below:

 Process P1 Process P2 - - - - S1 S2 wait(S) signal(S) - - - -

 a) Which one of the following is true? (4 marks)

- (i) S1 and S2 will execute in any order

- (ii) S1 will always execute before S2

- (iii) S1 will always execute after S2

- (iv) P1 and P2 will be deadlocked

 b) Explain your answer with reasoning. (4 marks)

 c) What would happen if S was initialized to 1 instead of 0? (4 marks)

____

 ____ 0/0

## Answer key

- q1: d
- q2: a
- q3: c
- q4: d
- q5: a
- q6: a
- q7: a
- q8: b
- q9: c
- q10: a

- q1: Peterson's solution is designed to ensure the orderly execution of processes in their critical sections. It provides mutual exclusion for two processes without requiring special hardware instructions.
- q2: Counting semaphores are initialized to the number of available resources. The wait() operation decrements the count (consuming a resource), and signal() increments it (releasing a resource).
- q3: Using semaphores and carefully managing the order in which philosophers pick up forks prevents deadlock. Solutions include: allowing only n-1 philosophers to sit, picking up both forks atomically, or using asymmetric solutions where odd philosophers pick left first and even pick right first.
- q4: Race conditions can be mitigated by implementing mutual exclusion mechanisms such as locks or semaphores. These ensure that only one process can access the critical section at a time, preventing inconsistent data.
- q5: A semaphore is a variable or abstract data type used to control access to a common resource by multiple processes. It provides synchronization in concurrent programming environments.
- q6: For deadlock to occur, ALL four conditions must be met: (1) Mutual exclusion - resources cannot be shared, (2) Hold and wait - processes hold resources while waiting for others, (3) No preemption - resources cannot be forcibly taken, (4) Circular wait - circular chain of processes waiting for resources.
- q7: A semaphore initialized to 1 typically represents a mutex (mutual exclusion) lock. It's a binary semaphore used to ensure that only one process can enter the critical section at a time.
- q8: Mutual exclusion means ensuring that only one process accesses a critical section at a time. When one process is executing in its critical section, no other process should be allowed to execute in its critical section.
- q9: Resource preemption is NOT a necessary condition for deadlock. In fact, 'No Preemption' is one of the four necessary conditions. The four conditions are: mutual exclusion, hold and wait, no preemption, and circular wait.
- q10: Busy waiting (also called spinlock) is when a process continuously checks a condition in a loop without releasing the CPU. This wastes CPU cycles and is inefficient, though it avoids the overhead of context switching.

- q11: 
  - keywords: 
    0. mutual
    1. exclusion
    2. one
    3. process
    4. critical
    5. section
    6. interrupts
    7. lost
    8. responsiveness
    9. security
    10. multiprocessor
  - keyPhrases: only one process | at a time | critical section | disabling interrupts | important interrupts
  - minKeywords: 6
  - mockAnswer: 
        Mutual exclusion means that if process P1 is executing in its critical section, then P2 cannot execute in its critical section (and vice versa). Only one process can be in the critical section at a time.
        
        Disabling interrupts cannot be a general solution because:
        1. Important interrupts may be lost during the disabled period, causing system problems
        2. It decreases system responsiveness as the system cannot respond to urgent events
        3. In multiprocessor systems, disabling interrupts on one processor doesn't prevent other processors from accessing shared resources
        4. Allowing user programs to disable interrupts poses security risks
- q12: 
  - keywords: producer | consumer | buffer | semaphore | mutex | empty | full | synchronization | shared
  - keyPhrases: producer-consumer | bounded buffer | empty semaphore | full semaphore | mutex semaphore
  - minKeywords: 6
  - mockAnswer: 
        The-producer-consumer-problem-involves-two-types-of-processes:-producers-that-generate-data-and-consumers-that-use-the-data.-They-share-a-common-fixed-size-buffer.
        
        Semaphore-Solution:
        1.-mutex-=-1-(for-mutual-exclusion-when-accessing-the-buffer)
        2.-empty-=-n-(number-of-empty-slots,-initially-n)
        3.-full-=-0-(number-of-full-slots,-initially-0)
        
        Producer:
        wait(empty);-//-wait-for-empty-slot
        wait(mutex);-//-enter-critical-section
        //-add-item-to-buffer
        signal(mutex);-//-exit-critical-section
        signal(full);-//-signal-that-slot-is-full
        
        Consumer:
        wait(full);-//-wait-for-full-slot
        wait(mutex);-//-enter-critical-section
        //-remove-item-from-buffer
        signal(mutex);-//-exit-critical-section
        signal(empty);-//-signal-that-slot-is-empty
- q13: 
  - keywords: mutual | exclusion | progress | bounded | waiting | critical | section | deadlock | starvation
  - keyPhrases: mutual exclusion | bounded waiting | no process | indefinitely
  - minKeywords: 6
  - mockAnswer: 
        The three requirements for solving the critical section problem are:
        
        1. Mutual Exclusion: If a process is executing in its critical section, then no other process can execute in its critical section. Only one process at a time can be in the critical section.
        
        2. Progress: If no process is executing in its critical section and some processes wish to enter their critical sections, then only those processes that are not executing in their remainder sections can participate in deciding which will enter next. This selection cannot be postponed indefinitely. This prevents deadlock.
        
        3. Bounded Waiting: There exists a bound on the number of times other processes are allowed to enter their critical sections after a process has made a request to enter its critical section and before that request is granted. This prevents starvation and ensures fairness.
- q14: 
  - keywords: monitor | synchronization | construct | mutual | exclusion | condition | variables | automatic | semaphore
  - keyPhrases: 
    0. synchronization construct
    1. mutual exclusion
    2. condition variables
    3. easier to use
    4. automatic synchronization
  - minKeywords: 5
  - mockAnswer: 
        A monitor is a high-level synchronization construct that provides a convenient and effective mechanism for process synchronization. It is a collection of procedures, variables, and data structures grouped together in a module or package.
        
        Key differences from semaphores:
        1. Ease of Use: Monitors are easier to use because mutual exclusion is automatic - only one process can be active within the monitor at any time. With semaphores, programmers must explicitly call wait() and signal().
        
        2. Error Prevention: Monitors are less error-prone because the synchronization code is centralized within the monitor. With semaphores, wait() and signal() are scattered throughout the code, making it easy to forget them or use them incorrectly.
        
        3. Condition Variables: Monitors use condition variables with wait() and signal() operations that are safer than semaphores.
        
        4. Compiler Support: Monitors can be implemented and enforced by the compiler, while semaphores rely on programmer discipline.
