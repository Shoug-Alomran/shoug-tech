# OS Chapter 4 - Comprehensive Exam

Course: CS330  
Source: docs/academics/computer-science/cs330/exams/04-chapter-4-quiz/chapter-4-quiz.html

## Paper

### 📚 Operating Systems

Chapter 4: Threads & Concurrency

Comprehensive Examination

 Course Code CS 330

 Duration 120 Minutes

 Total Marks 70 Marks

 Total Questions 50 Questions

 Section 1: Thread Overview & Motivation (10 marks)

 Q1 [1 mark]
 A thread is best described as:

-  ( )  a) A process

-  (x)  b) A basic unit of CPU utilization

-  ( )  c) A memory segment

-  ( )  d) An I/O operation

  [answer: b]

 Q2 [1 mark]
 Which of the following is NOT shared by threads? (From old exam)

-  ( )  a) Program counter

- ( )  b) Stack

-  (x)  c) Both (a) and (b)

-  ( )  d) None of the mentioned

  [answer: c]

 Q3 [3 marks]
 What comprises a thread? What does it share with other threads in the same process?
____

 Q4 [1 mark]
 Most modern applications are:

-  (x)  a) Multithreaded

-  ( )  b) Single-threaded

-  ( )  c) Non-threaded

-  ( )  d) Process-based only

  [answer: a]

 Q5 [4 marks]
 List and explain the FOUR benefits of multithreaded programming.
____

 Section 2: Multicore Programming (12 marks)

 Q6 [3 marks]
 Explain the difference between concurrency and parallelism. Give an example of each.
____

 Q7 [1 mark]
 On a single-core system with multithreading, execution is:

-  (x)  a) Concurrent (interleaved)

-  ( )  b) Parallel (simultaneous)

-  ( )  c) Both concurrent and parallel

-  ( )  d) Neither concurrent nor parallel

  [answer: a]

 Q8 [2 marks]
 What is data parallelism? Give an example.
____

 Q9 [2 marks]
 What is task parallelism? Give an example.
____

 Q10 [4 marks]
 List and briefly describe FOUR challenges in programming for multicore systems.
____

 Section 3: User and Kernel Threads (10 marks)

 Q11 [4 marks]
 What is the difference between user threads and kernel threads? List advantages and disadvantages of each.
____

 Q12 [1 mark]
 User-level threads are managed by:

-  ( )  a) The operating system kernel

-  (x)  b) A user-level threads library

-  ( )  c) The hardware

-  ( )  d) The file system

  [answer: b]

 Q13 [1 mark]
 If the kernel is single threaded, then any user-level thread performing a blocking system call will: (From old exam)

-  ( )  a) Cause the entire process to run along with the other threads

-  ( )  b) Cause the thread to block with the other threads running

-  (x)  c) Cause the entire process to block even if the other threads are available to run

-  ( )  d) None of these

  [answer: c]

 Q14 [1 mark]
 (True/False - From old exam) In a multi-processor system kernel threads cannot execute concurrently.

- (x)  a) False

- ( )  b) True

  [answer: a]

 Q15 [3 marks]
 Name THREE examples of thread libraries mentioned in the textbook.
____

 Section 4: Multithreading Models (18 marks)

 Q16 [4 marks]
 Describe the Many-to-One threading model. What are its advantages and disadvantages?
____

 Q17 [1 mark]
 In the many-to-one model, multiple threads cannot run in parallel on multiprocessors because:

-  ( )  a) User threads are too slow

-  ( )  b) The OS prevents it

-  (x)  c) All user threads map to a single kernel thread

-  ( )  d) Hardware limitations

  [answer: c]

 Q18 [4 marks]
 Describe the One-to-One threading model. What are its advantages and disadvantages?
____

 Q19 [1 mark]
 Which operating systems use the one-to-one model?

-  ( )  a) Old UNIX systems

-  (x)  b) Windows and Linux

-  ( )  c) Solaris prior to version 9

-  ( )  d) No modern systems

  [answer: b]

 Q20 [4 marks]
 Describe the Many-to-Many threading model. What are its advantages?
____

 Q21 [1 mark]
 Which system historically used the many-to-many model?

-  (x)  a) Solaris prior to version 9

-  ( )  b) Windows 10

-  ( )  c) Modern Linux

-  ( )  d) Mac OS X

  [answer: a]

 Q22 [3 marks]
 What is the Two-Level model? How does it differ from the many-to-many model?
____

 Section 5: Threading Issues (12 marks)

 Q23 [2 marks]
 What is the difference between asynchronous cancellation and deferred cancellation?
____

 Q24 [1 mark]
 Which cancellation method is safer?

-  ( )  a) Asynchronous cancellation

-  (x)  b) Deferred cancellation

-  ( )  c) Both are equally safe

-  ( )  d) Neither is safe

  [answer: b]

 Q25 [3 marks]
 Explain the difference between synchronous and asynchronous signals. Give an example of each.
____

 Q26 [3 marks]
 What are THREE options for delivering signals in a multithreaded program?
____

 Q27 [1 mark]
 Thread-local storage (TLS) is:

-  ( )  a) Shared among all threads

-  (x)  b) Unique to each thread

-  ( )  c) Stored in the kernel

-  ( )  d) The same as global variables

  [answer: b]

 Q28 [1 mark]
 Scheduler activations provide:

-  ( )  a) Downcalls from thread library to kernel

-  ( )  b) Direct CPU scheduling

-  (x)  c) Upcalls from kernel to thread library

-  ( )  d) Automatic thread creation

  [answer: c]

 Q29 [1 mark]
 LWP (Lightweight Process) is:

-  ( )  a) Another name for a thread

-  ( )  b) A type of kernel

-  (x)  c) An intermediate data structure between user and kernel threads

-  ( )  d) A scheduling algorithm

  [answer: c]

 Section 6: Thread Scheduling (8 marks)

 Q30 [4 marks]
 Explain the difference between Process-Contention Scope (PCS) and System-Contention Scope (SCS).
____

 Q31 [1 mark]
 PCS (Process-Contention Scope) involves competition:

-  (x)  a) Among threads within the same process

-  ( )  b) Among all threads in the system

-  ( )  c) Among all processes

-  ( )  d) Between different CPUs

  [answer: a]

 Q32 [1 mark]
 SCS (System-Contention Scope) involves competition:

-  ( )  a) Among threads within the same process

-  (x)  b) Among all threads in the system

-  ( )  c) Only among kernel threads

-  ( )  d) Only among user threads

  [answer: b]

 Q33 [1 mark]
 Systems with many-to-many model use:

-  ( )  a) Only SCS

-  (x)  b) PCS for user threads to LWPs

-  ( )  c) No scheduling

-  ( )  d) Round-robin only

  [answer: b]

 Q34 [1 mark]
 Systems with one-to-one model use:

-  ( )  a) Only PCS

-  (x)  b) SCS (kernel schedules threads onto CPUs)

-  ( )  c> Both PCS and SCS

-  ( )  d) Neither PCS nor SCS

  [answer: b]

 Section 7: Implicit Threading & Applications (Bonus: 10 marks)

 Q35 [3 marks]
 Describe how a multithreaded web server works. Why is multithreading beneficial for web servers?
____

 Q36 [3 marks]
 Describe three separate threads that might be used in a word processor application.
____

 Q37 [3 marks]
 What is a thread pool? What are THREE benefits of using thread pools?
____

 Q38 [1 mark]
 Implicit threading means:

-  (x)  a) Threading is handled by compilers and libraries, not the programmer

-  ( )  b) Threads are created automatically by the OS

-  ( )  c) No threading is used

-  ( )  d) All threads are hidden from the user

  [answer: a]

 Q39 [Bonus 3 marks]
 What is OpenMP? How does it simplify parallel programming?
____

 Q40 [Bonus 3 marks]
 Compare how Windows and Linux represent threads. What data structures are used?
____

 Q41 [Bonus 4 marks]
 A programming task can be divided into four subtasks: A, B, C and D. (From old exam)

 (i) How many threads should you create in your program for maximum gains on a four-processor CPU if the subtasks are independent of each other?

 (ii) How many if C is dependent on B and D is dependent on A?
____

 Q42 [Bonus 3 marks]
 Why should we have multiple threads? Why not multiple processes? Give at least TWO reasons. (From old exam)
____

 Q43 [1 mark]
 Which of the following statements are true for threads? (From old exam)

-  ( )  a) Require less time to create

-  ( )  b) Defines a single sequential execution stream

-  (x)  c) Both (a) and (b)

-  ( )  d) It takes longer to context-switch between them

  [answer: c]

 Q44 [1 mark]
 One of the disadvantages of User-Level Threads (ULTs) compared to Kernel-Level Threads (KLTs) is: (From old exam)

-  ( )  a) Scheduling is application specific

-  (x)  b) When a ULT executes a system call, all threads in the process are blocked

-  ( )  c) Thread switching does not require kernel mode privileges

-  ( )  d) None of the above

  [answer: b]

 Q45 [Bonus 3 marks]
 Explain Grand Central Dispatch (GCD) used in Apple's macOS and iOS systems.
____

 Q46 [Bonus 3 marks]
 What are fork() and exec() semantics in a multithreaded program? Does fork() duplicate all threads?
____

 Q47 [Bonus 4 marks]
 Discuss the benefits and challenges of designing multithreaded applications for modern multicore systems.
____

 Q48 [1 mark]
 Creating a thread in Solaris is approximately how much faster than creating a process?

-  (x)  a) 30 times faster

-  ( )  b) 5 times faster

-  ( )  c) Same speed

- ( )  d) Slower

  [answer: a]

 Q49 [Bonus 3 marks]
 Explain what Java threads are and how they are implemented across different platforms.
____

 Q50 [Bonus 4 marks]
 Compare and contrast processes and threads. When would you use one versus the other?
____

### Exam Results

Operating Systems (CS 330) - Chapter 4 Examination

Prepared by: Shoug Alomran

 ____ 0/0

## Answer key

- q3: 
  - keywords: thread id | program counter | register set | stack | shares | code section | data section | resources | files | heap
  - model: A thread consists of: 1) Thread ID, 2) Program counter (PC), 3) Register set, 4) Stack space. A thread shares with other threads in the same process: 1) Code section (program instructions), 2) Data section (global variables), 3) OS resources (open files, signals), 4) Heap (dynamically allocated memory).
  - explanation: Each thread has its own execution context (PC, registers, stack) for independent execution, but shares the process's code, data, and resources for efficiency.
- q5: 
  - keywords: 
    0. responsiveness
    1. continue running
    2. blocked
    3. resource sharing
    4. share memory
    5. economy
    6. cheaper
    7. faster
    8. scalability
    9. multiprocessor
    10. parallel
  - model: Four benefits of multithreaded programming: 1) Responsiveness - allows a program to continue running even if part of it is blocked (e.g., UI remains responsive while loading data). 2) Resource Sharing - threads share memory and resources of their process automatically, easier than IPC. 3) Economy - threads are cheaper to create and context-switch than processes (30x faster in Solaris). 4) Scalability - threads can run in parallel on different CPUs in multiprocessor systems, improving performance.
  - explanation: These benefits make threads essential for modern responsive applications, especially on multicore systems.
- q6: 
  - keywords: 
    0. concurrency
    1. make progress
    2. interleaved
    3. single core
    4. parallelism
    5. simultaneously
    6. multiple cores
    7. same instant
  - model: Concurrency:-Multiple-tasks-make-progress-by-having-their-execution-interleaved-over-time-through-rapid-context-switching.-Can-occur-on-a-single-core-system.-Example:-Operating-system-switching-between-multiple-processes-on-one-CPU.-Parallelism:-Multiple-tasks-execute-simultaneously-at-the-exact-same-instant.-Requires-multiple-cores/processors.-Example:-Two-threads-running-truly-simultaneously-on-two-different-cores,-each-processing-different-data.
  - explanation: Concurrency = illusion of simultaneity (time-sharing). Parallelism = true simultaneity (requires multiple cores).
- q8: 
  - keywords: data parallelism | subsets | same data | multiple cores | same operation | distribute
  - model: Data parallelism distributes subsets of the same data across multiple cores, with each core performing the same operation on its subset. Example: Adding two arrays - split arrays into chunks, each core adds its chunk: Core 1 adds A[0-99]+B[0-99], Core 2 adds A[100-199]+B[100-199], etc. All cores perform the same 'add' operation on different data.
  - explanation: Data parallelism = divide the DATA, everyone does the SAME work on their piece.
- q9: 
  - keywords: task parallelism | distributing threads | different | unique operation | tasks
  - model: Task-parallelism-distributes-different-threads-(tasks)-across-multiple-cores,-with-each-thread-performing-a-unique-operation.-Example:-Web-server-Thread-1-handles-network-I/O,-Thread-2-processes-HTTP-requests,-Thread-3-queries-database,-Thread-4-generates-HTML.-Each-thread-performs-a-DIFFERENT-task.
  - explanation: Task parallelism = divide the WORK, everyone does DIFFERENT tasks.
- q10: 
  - keywords: 
    0. dividing activities
    1. identify
    2. balance
    3. equal work
    4. data splitting
    5. divide data
    6. data dependency
    7. synchronization
    8. testing
    9. debugging
    10. difficult
  - model: Four challenges: 1) Dividing activities - identifying which parts of the application can be divided into separate, concurrent tasks. 2) Balance - ensuring tasks perform equal work of equal value so all cores are utilized efficiently. 3) Data splitting - data accessed by tasks must be divided to run on separate cores. 4) Data dependency - when one task depends on data from another, execution must be synchronized. Additional: Testing and debugging - many execution paths make bugs hard to reproduce.
  - explanation: Multicore programming requires careful analysis of the problem to achieve good parallel speedup.
- q11: 
  - keywords: 
    0. user threads
    1. managed
    2. thread library
    3. user space
    4. fast
    5. create
    6. kernel threads
    7. operating system
    8. kernel
    9. slower
    10. blocking
    11. parallel
    12. multiprocessors
  - model: User threads: Managed by user-level thread library, supported above the kernel. Advantages: Fast to create and manage (no kernel involvement), flexible scheduling. Disadvantages: If one thread blocks on system call, entire process blocks; cannot run truly in parallel on multiprocessors. Kernel threads: Managed by operating system kernel. Advantages: If one thread blocks, others can still run; can run in parallel on multiple processors. Disadvantages: Slower to create and manage (requires kernel mode transitions).
  - explanation: User threads = fast but limited. Kernel threads = slower but more powerful with true parallelism.
- q15: 
  - keywords: pthreads | posix | java | win32 | windows
  - model: Three primary thread libraries: 1) POSIX Pthreads - specification for thread behavior on POSIX-compliant systems (UNIX, Linux, Mac OS X). 2) Java threads - part of the Java API, implemented using threads model of the host OS. 3) Win32 threads - kernel-level thread library for Windows systems.
  - explanation: These-are-thread-APIs/specifications-the-actual-implementation-depends-on-the-operating-system.
- q16: 
  - keywords: 
    0. many-to-one
    1. many user threads
    2. single kernel thread
    3. efficient
    4. user space
    5. entire process blocks
    6. blocking system call
    7. cannot
    8. parallel
    9. multiprocessors
  - model: Many-to-One model: Many user-level threads are mapped to a single kernel thread. Advantages: Efficient thread management in user space, fast thread operations, developer can create as many user threads as needed. Disadvantages: 1) Entire process blocks if any thread makes a blocking system call (kernel sees only one thread). 2) Multiple threads cannot run in parallel on multiprocessors. 3) Rarely used in modern systems. Examples: Solaris Green Threads, GNU Portable Threads.
  - explanation: This model provides efficient thread management but sacrifices parallelism and has blocking problems.
- q18: 
  - keywords: 
    0. one-to-one
    1. each user thread
    2. kernel thread
    3. more concurrency
    4. parallel
    5. multiprocessors
    6. blocking
    7. overhead
    8. creating
    9. limit
  - model: One-to-One model: Each user thread maps to its own kernel thread. Advantages: 1) More concurrency - if one thread blocks, others can still run. 2) Multiple threads can run truly in parallel on multiprocessors. 3) Better system resource utilization. Disadvantages: Creating a user thread requires creating a kernel thread (overhead), may limit the number of threads per process. Used by: Windows, Linux, and most modern operating systems.
  - explanation: This is the most common model today - provides true parallelism but with kernel overhead.
- q20: 
  - keywords: 
    0. many-to-many
    1. many user threads
    2. multiplexed
    3. smaller
    4. equal number
    5. kernel threads
    6. flexible
    7. developer
    8. parallel
    9. blocking
  - model: Many-to-Many model: Many user threads are multiplexed onto a smaller or equal number of kernel threads. Advantages: 1) Developer can create as many user threads as needed. 2) Kernel threads can run in parallel on multiprocessors. 3) When a thread blocks, the kernel can schedule another thread for execution. 4) Most flexible model - combines benefits of both previous models. Examples: Solaris prior to version 9, some UNIX implementations.
  - explanation: This model provides both flexibility and efficiency but is complex to implement.
- q22: 
  - keywords: two-level | similar | many-to-many | allows | bound | user thread | specific | kernel thread
  - model: Two-Level model: Similar to many-to-many but also allows a user thread to be bound to a specific kernel thread. This provides flexibility - most threads use the many-to-many multiplexing for efficiency, but critical threads can be bound (pinned) to dedicated kernel threads for guaranteed performance and scheduling. Examples: IRIX, HP-UX, Tru64 UNIX, Solaris 8 and earlier.
  - explanation: Adds the ability to 'pin' important threads for predictable, guaranteed performance when needed.
- q23: 
  - keywords: 
    0. asynchronous
    1. immediately
    2. terminates
    3. target thread
    4. deferred
    5. periodically checks
    6. cancellation points
    7. safe
    8. orderly
  - model: Asynchronous cancellation: One thread immediately terminates the target thread. Risky because the target thread might be in the middle of updating shared data or holding resources. Deferred cancellation: Target thread periodically checks if it should be cancelled (at cancellation points). Allows the thread to terminate itself in an orderly fashion at safe points. Deferred is safer and more commonly used.
  - explanation: Asynchronous = forced termination (dangerous). Deferred = cooperative, controlled termination at safe points (preferred).
- q25: 
  - keywords: 
    0. synchronous
    1. delivered
    2. same thread
    3. generated
    4. illegal memory
    5. divide by zero
    6. asynchronous
    7. external
    8. ctrl-c
    9. timer
    10. another process
  - model: Synchronous signals: Generated by and delivered to the same thread that performed the operation causing the signal. Examples: illegal memory access, divide by zero, illegal instruction - caused by the thread's own actions. Asynchronous signals: Generated by events external to the running thread. Examples: Ctrl-C from keyboard, timer expiration, kill signal from another process.
  - explanation: Synchronous-=-self-generated-errors/events.-Asynchronous-=-external-interrupts/signals.
- q26: 
  - keywords: deliver | thread | applies | every thread | process | certain threads | specific thread | assign | dedicated
  - model: Three options for signal delivery: 1) Deliver the signal to the thread to which the signal applies (best for synchronous signals). 2) Deliver the signal to every thread in the process. 3) Deliver the signal to certain threads in the process (using signal masks). 4) Assign a specific thread to receive all signals for the process (dedicated signal-handling thread).
  - explanation: Choice depends on signal type - synchronous signals go to the causing thread, asynchronous can use various strategies.
- q30: 
  - keywords: 
    0. pcs
    1. process-contention scope
    2. competition
    3. within
    4. same process
    5. thread library
    6. user threads
    7. lwp
    8. scs
    9. system-contention scope
    10. all threads
    11. system
    12. kernel
    13. cpu
  - model: PCS (Process-Contention Scope): Competition for CPU resources occurs among threads within the same process. Used in many-to-one and many-to-many models. Thread library schedules user threads onto available LWPs. Scheduling decisions made by the thread library. SCS (System-Contention Scope): Competition occurs among all threads in the entire system. Used in one-to-one model. Kernel schedules kernel threads directly onto physical CPUs. Scheduling decisions made by the OS kernel.
  - explanation: PCS-=-local/internal-competition-(within-process).-SCS-=-global/system-wide-competition-(among-all-threads).
- q35: 
  - keywords: 
    0. web server
    1. listening thread
    2. client request
    3. creates new thread
    4. service
    5. concurrent
    6. multiple clients
    7. responsive
  - model: Multithreaded web server: 1) Server creates a listening thread that waits for client requests. 2) When a request arrives, the server creates a new thread to service that specific request. 3) The listening thread immediately resumes listening for more requests. 4) Multiple client requests are handled concurrently by different threads. Benefits: Server can handle multiple clients simultaneously, better responsiveness, efficient use of server resources, no client needs to wait for others to complete.
  - explanation: Multithreading allows web servers to handle many clients concurrently without blocking.
- q36: 
  - keywords: display | graphics | keyboard | user input | spell check | grammar | save | disk | separate threads
  - model: Three-threads-in-a-word-processor:-1)-Display-thread-handles-rendering-graphics-and-updating-the-screen/UI.-2)-Keyboard/input-thread-reads-and-processes-user-input-from-keyboard-and-mouse.-3)-Spell/grammar-checking-thread-performs-background-spell-and-grammar-checking-while-user-types.-Additional:-Background-save-thread-periodically-saves-document-to-disk.-Each-thread-runs-independently,-providing-a-responsive-user-experience.
  - explanation: Multiple threads allow the word processor to remain responsive while performing background tasks.
- q37: 
  - keywords: thread pool | number of threads | startup | pool | wait | service | reuse | faster | limit | threads exist
  - model: Thread pool: A set of threads created at process startup and placed into a pool where they wait for work. When a request arrives, a thread from the pool is awakened to service it; when finished, the thread returns to the pool. Three benefits: 1) Faster service - servicing request with existing thread is faster than creating new thread. 2) Limits number of threads - prevents resource exhaustion by limiting concurrent threads. 3) Separates task creation from task execution - allows different strategies for running tasks.
  - explanation: Thread pools are efficient and widely used in servers, databases, and web applications.
- q39: 
  - keywords: openmp | compiler directives | pragmas | parallel regions | shared memory | automatic | api
  - model: OpenMP: A set of compiler directives and API for parallel programming in C, C++, and Fortran for shared-memory systems. Uses pragma directives (e.g., #pragma omp parallel) to identify parallel regions. Simplification: 1) Compiler automatically creates and manages threads. 2) Programmer just adds simple directives to sequential code. 3) Portable across different platforms and compilers. 4) Scalable - automatically uses available processors. No explicit thread creation or management needed.
  - explanation: OpenMP makes parallel programming much easier - just add annotations to existing code for parallelization.
- q40: 
  - keywords: windows | ethread | kthread | one-to-one | linux | task_struct | clone | same structure
  - model: Windows: Uses one-to-one model. Threads represented by ETHREAD (executive thread block) containing thread-specific info and KTHREAD (kernel thread block) for scheduling. Each thread has separate structures from process. Linux: Uses clone() system call to create threads. Both threads and processes represented by task_struct. Linux doesn't strongly distinguish threads from processes - both are 'tasks'. Threads are processes that share address space, file descriptors, and signal handlers.
  - explanation: Windows has distinct thread structures. Linux treats threads as lightweight processes (tasks) that share resources.
- q41: 
  - keywords: independent | four | 4 | threads | maximum | dependent | two | 2 | sequential | parallel
  - model: (i) If subtasks are independent: Create 4 threads, one for each subtask (A, B, C, D). All can run in parallel on 4 processors for maximum speedup of 4x. (ii) If C depends on B and D depends on A: Create 2 threads. Thread 1 executes A then D sequentially. Thread 2 executes B then C sequentially. The two threads can run in parallel, achieving speedup of 2x. Dependencies force sequential execution within threads but threads can still run in parallel.
  - explanation: Dependencies limit parallelism. Independent = maximum parallelism. Dependencies = constrained parallelism within dependency chains.
- q42: 
  - keywords: 
    0. faster
    1. create
    2. threads
    3. processes
    4. less time
    5. terminate
    6. switch
    7. context
    8. share
    9. memory
    10. resources
    11. communication
    12. overhead
  - model: Reasons-for-threads-over-processes:-1)-Much-faster-creation-and-termination-creating-a-thread-is-approximately-30-times-faster-than-creating-a-process-(in-Solaris).-2)-Faster-context-switching-switching-between-threads-is-faster-than-between-processes-(less-state-to-save/restore).-3)-Easier-communication-threads-share-memory-naturally,-while-processes-need-IPC-mechanisms-(pipes,-message-queues,-shared-memory-setup).-4)-Less-memory-overhead-threads-share-address-space,-processes-need-separate-memory-spaces.
  - explanation: Threads provide parallelism benefits with significantly less overhead than processes.
- q45: 
  - keywords: grand central dispatch | gcd | apple | dispatch queue | serial | concurrent | blocks | macos | ios
  - model: Grand Central Dispatch (GCD): Apple's technology for application developers to use multicore processors on macOS and iOS. Uses dispatch queues to manage threads. Programmer defines tasks as blocks and submits them to dispatch queues (serial or concurrent). GCD manages thread pool and schedules blocks. Serial queues execute blocks one at a time in FIFO order. Concurrent queues execute multiple blocks simultaneously. System handles all thread management automatically.
  - explanation: GCD simplifies parallel programming on Apple platforms - developer focuses on tasks, system manages threads.
- q46: 
  - keywords: fork | duplicate | all threads | only calling thread | exec | replace | entire process | semantics
  - model: Fork semantics in multithreaded programs: Two versions exist. 1) fork() duplicates only the calling thread (most common) - new process has only one thread. 2) fork() duplicates all threads (less common). Most systems use option 1. Exec semantics: exec() replaces the entire process including all threads with the new program. Typical pattern: fork() to create child (single thread), then exec() to load new program. If not calling exec(), need version that duplicates all threads.
  - explanation: Most systems duplicate only the calling thread to avoid complexity, since exec() typically follows fork().
- q47: 
  - keywords: 
    0. benefits
    1. performance
    2. utilize
    3. cores
    4. responsiveness
    5. challenges
    6. dividing
    7. balance
    8. synchronization
    9. testing
    10. debugging
    11. race conditions
  - model: Benefits: 1) Better performance - utilize all available CPU cores for faster execution. 2) Improved responsiveness - UI remains responsive during computation. 3) Better resource utilization - keep all cores busy. 4) Scalability - performance improves with more cores. Challenges: 1) Identifying parallelizable parts. 2) Load balancing - ensuring equal work distribution. 3) Data synchronization and race conditions. 4) Data dependency management. 5) Testing and debugging - multiple execution paths, hard to reproduce bugs, race conditions. 6) Overhead of thread creation and synchronization can reduce gains.
  - explanation: Multicore programming is powerful but challenging - requires careful design to achieve good speedup while avoiding concurrency bugs.
- q49: 
  - keywords: java threads | java api | platform | jvm | implementation | host operating system | depends
  - model: Java-threads:-Threads-are-part-of-the-Java-language-and-API,-supported-by-the-Java-Virtual-Machine-(JVM).-Implementation-depends-on-the-host-operating-system:-On-Windows,-Java-threads-are-typically-mapped-to-Windows-threads-(one-to-one).-On-Linux/UNIX,-mapped-to-Pthreads.-The-JVM-handles-the-mapping.-Java-provides-a-consistent-threading-API-regardless-of-platform,-making-threaded-Java-programs-portable.-Java-threads-can-be-created-by-extending-Thread-class-or-implementing-Runnable-interface.
  - explanation: Java provides platform-independent threading API - JVM maps to underlying OS threads for portability.
- q50: 
  - keywords: 
    0. processes
    1. separate
    2. address space
    3. resources
    4. heavyweight
    5. threads
    6. share
    7. lightweight
    8. isolation
    9. communication
    10. fault tolerance
  - model: Processes:-Separate-address-spaces,-separate-resources,-heavyweight,-expensive-to-create/switch,-strong-isolation.-Use-when:-need-isolation-(security/stability),-fault-tolerance-(one-failure-doesn't affect others), distributed systems, unrelated tasks. Threads: Share address space and resources, lightweight, cheap to create/switch, weak isolation. Use when: need sharing, performance critical, tasks cooperate closely, within same application, multicore parallelism. Threads are faster but processes provide better isolation. Choice depends on requirements for isolation vs. performance.
  - explanation: Processes = isolation and safety. Threads = speed and sharing. Choose based on whether isolation or performance is more important.

- q1: A thread is the basic unit of CPU utilization - it represents a single sequential execution stream within a process.
- q2: Both program counter (PC) and stack are NOT shared - each thread needs its own to maintain independent execution context.
- q4: Most modern applications use multiple threads for better performance, responsiveness, and resource utilization.
- q7: On a single core, threads execute concurrently through rapid time-slicing (interleaved), not truly in parallel.
- q12: User-level threads are managed by a thread library in user space, not by the kernel.
- q13: If kernel is single-threaded and a user thread blocks, the kernel blocks the entire process (can't see individual user threads).
- q14: False! Kernel threads CAN execute concurrently on multiple processors - that's one of their main advantages.
- q17: In many-to-one, all user threads map to ONE kernel thread, so only one can execute at a time - no true parallelism possible.
- q19: Windows and Linux both use one-to-one model (each user thread gets its own kernel thread) for maximum concurrency.
- q21: Solaris prior to version 9 used many-to-many. Modern Solaris (9+) switched to one-to-one like other modern OSes.
- q24: Deferred cancellation is safer - allows threads to check and terminate at safe points rather than being killed immediately.
- q27: Thread-Local Storage (TLS) is unique to each thread - not shared. Each thread gets its own copy.
- q28: Scheduler activations use 'upcalls' - kernel notifies thread library about events (communication from kernel up to library).
- q29: LWP is an intermediate virtual processor between user and kernel threads in many-to-many systems.
- q31: PCS = Process-Contention Scope = competition WITHIN the same process for resources.
- q32: SCS = System-Contention Scope = competition system-wide among ALL threads for CPU.
- q33: Many-to-many uses PCS to schedule user threads onto LWPs, then kernel schedules LWPs.
- q34: One-to-one uses SCS - kernel schedules all kernel threads (which are mapped one-to-one from user threads) directly.
- q38: Implicit-threading-means-the-compiler/runtime-handles-threading-details-programmer-doesn't explicitly create/manage threads.
- q43: Both statements are true - threads require less time to create AND define a single sequential execution stream.
- q44: The disadvantage is that when a ULT blocks on system call, ALL threads block (kernel sees only one kernel thread).
- q48: Creating a thread in Solaris is approximately 30 times faster than creating a process.
