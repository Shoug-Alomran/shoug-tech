# CS330 Chapters 1 & 2 Exam

Course: CS330  
Source: docs/academics/computer-science/cs330/exams/08-quiz-1-ch-1-and-2/quiz-1.html

## Paper

### CS330 Operating Systems

Comprehensive Exam - Chapters 1 & 2

 Topics: Introduction & OS Structures

Total Questions: 33

Suggested Time: 90 minutes

 📚 Chapter 1: Introduction to Operating Systems

 Question 1 PAST EXAM

 A program that acts as an intermediary between a user of a computer and the computer hardware is:

( )  a) Interrupt service routine

( )  b) Caching

(x)  c) Operating System

( )  d) Central Processing Unit

  [answer: c]

 Question 2 PAST EXAM

Multiprocessor's systems advantage is:

( )  a) Economy of scale - cost less than multiple single-processors

( )  b) Increased throughput - more work done in less time

( )  c) Increased reliability - graceful degradation or fault tolerance

(x)  d) All of the above

  [answer: d]

 Question 3 PAST EXAM

 A ____ can be used to prevent a user program from never returning control to the operating system.

(x)  a) Timer

( )  b) Portal

( )  c) Firewall

( )  d) Program counter

  [answer: a]

 Question 4 PAST EXAM

 Caching is the processing of utilizing a region of fast memory for a limited data and process.

(x)  a) True

( )  b) False

  [answer: a]

 Question 5 PAST EXAM

 ________________ is efficient for moving directly large amounts of data between I/O devices and main memory without CPU.

(x)  a) DMA

( )  b) ISR

( )  c) SSD

( )  d) DLM

  [answer: a]

 Question 6 PAST EXAM

 Which of the following statements is false?

( )  a) In Peer-to-peer systems (P2P), clients and servers are not distinguished from one another

(x)  b) All the electrical signals in the computer system are analog in nature

( )  c) Operating systems have a device driver for each device controller

( )  d) First computer systems were batch systems

  [answer: b]

 Question 7 PAST EXAM

 ________ is/are only storage media that the CPU can access directly.

(x)  a) Main memory

( )  b) Solid-state disks

( )  c) Magnetic disks

( )  d) Storage memory

  [answer: a]

 Question 8 PAST EXAM

 What are the major activities of an operating system in regard to process management?

( )  a) The provision of mechanisms for process synchronization

( )  b) The provision of mechanisms for deadlock handling

( )  c) The provision of mechanisms for process communication

(x)  d) All the above

  [answer: d]

 Question 9 PAST EXAM

 A technology that allows O/S to run as application within other O/S is called:

(x)  a) Virtualization

( )  b) Real-Time Embedded system

( )  c) IaaS

( )  d) Cloud Computing

  [answer: a]

 Question 10 PAST EXAM

 Which of the following would lead you to believe that a given system is a Symmetric multiprocessing system?

( )  a) Each processor is assigned a specific task

( )  b) There is a boss - worker relationship between the processors

(x)  c) Each processor performs all tasks within the operating system

( )  d) None of the above

  [answer: c]

 Question 11 PAST EXAM

 When comparing main memory to secondary storage, the main distinction is:

(x)  a) Main memory is volatile

( )  b) Secondary storage is faster

( )  c) Secondary storage is volatile

( )  d) Main memory is larger and cheaper

  [answer: a]

 Question 12 PAST EXAM

 Which statement about timesharing systems is correct?

( )  a) They eliminate the need for interrupts

( )  b) They can run only one process at a time

( )  c) They require asymmetric multiprocessing

(x)  d) They allow users to interact with programs while executing

  [answer: d]

 Question 13 PAST EXAM

 What is the main advantage of multiprocessor systems?

(x)  a) Graceful degradation and increased throughput

( )  b) Cheaper than uniprocessor

( )  c) Reduced memory usage

( )  d) Simpler design

  [answer: a]

 Question 14 PAST EXAM

 Which of the following is a software-generated interrupt?

( )  a) Disk completion

( )  b) Power failure

(x)  c) Trap

( )  d) Keyboard input

  [answer: c]

 Question 15 PAST EXAM

Why is caching important in OS design?

( )  a) To expand storage

( )  b) To replace secondary memory

( )  c) To reduce volatility

(x)  d) To minimize access time

  [answer: d]

 Question 16 PAST EXAM

The disk controller's main function is to:

( )  a) Allocate file directories

(x)  b) Convert logical I/O requests into physical device operations

( )  c) Manage CPU scheduling

( )  d) Handle cache coherence

  [answer: b]

 Question 17 PAST EXAM

 Which of the following best explains why multiprogramming improves CPU utilization?

( )  a) It reduces the number of processes in memory

(x)  b) It overlaps CPU computation with I/O waiting

( )  c) It eliminates interrupts

( )  d) It parallelizes CPU execution across multiple programs

  [answer: b]

 Question 18 PAST EXAM

 Which role best describes the OS when it decides between conflicting requests for CPU time, memory, and I/O devices?

(x)  a) Resource allocator

( )  b) Control program

( )  c) Process creator

( )  d) User interface manager

  [answer: a]

 Question 19 PAST EXAM

A timer interrupt is essential to prevent:

( )  a) Starvation

( )  b) Deadlock

( )  c) Memory fragmentation

(x)  d) CPU monopolization by a single process

  [answer: d]

 Question 20 PAST EXAM

 Which is true about SSDs compared to magnetic disks?

( )  a) Faster but volatile

(x)  b) Faster and nonvolatile

( )  c) Slower but cheaper

( )  d) Larger and volatile

  [answer: b]

 Question 21 PAST EXAM

 List the four main components of a computer system.

____

### Mock Answer:

 1. Hardware: Provides basic computing resources (CPU, memory, I/O devices)

 2. Operating System: Controls and coordinates use of hardware among applications and users

 3. Application Programs: Define ways system resources are used to solve computing problems

 4. Users: People, machines, or other computers

 Expected Keywords: hardware operating system applications users

  [answer: hardware,CPU,memory,I/O|operating-system,OS,controls|application-programs,applications|users,people,machines]

 Question 22 PAST EXAM

 In the fetch-execute cycle of a CPU, what is "fetched"? And from where?

____

### Mock Answer:

 The CPU fetches an instruction (or data) from main memory (RAM).

 Expected Keywords: instruction/data main memory/RAM

  [answer: instruction,data|main memory,RAM,memory]

 Question 23 PAST EXAM

 What is the difference between multi-programming and time-sharing?

____

### Mock Answer:

 Multi-programming: Organizes jobs so CPU always has one to execute. When a process waits (e.g., for I/O), OS switches to another process.

 Time-Sharing: CPU switches jobs so frequently that users can interact with each job while running, creating interactive computing.

 Expected Keywords: multiprogramming time-sharing interactive switches frequently

  [answer: multiprogramming,CPU has one to execute,switches|time-sharing,switches frequently,interactive,users interact]

 📚 Chapter 2: Operating System Structures

 Question 24 PAST EXAM

 Which system call is used for process creation?

( )  a) open()

(x)  b) fork()

( )  c) exec()

( )  d) read()

  [answer: b]

 Question 25 PAST EXAM

 The three most common APIs for system calls include all except:

( )  a) POSIX

( )  b) Java Virtual Machine

(x)  c) Python API

( )  d) Win32

  [answer: c]

 Question 26 PAST EXAM

 To access the services of the operating system, the interface is provided by the:

( )  a) Library

(x)  b) System calls

( )  c) Assembly instructions

( )  d) API

  [answer: b]

 Question 27 PAST EXAM

 Which of the following is NOT a common category of system calls in operating systems?

( )  a) Creating or deleting a process

(x)  b) Network protocol design

( )  c) Allocating and deallocating memory to user processes

( )  d) Entering and deleting data from files stored on hard drive

  [answer: b]

 Question 28 PAST EXAM

 In a microkernel-based operating system, where is the majority of the operating system's functionality implemented?

( )  a) In the hardware abstraction layer

(x)  b) In user-space processes outside the kernel

( )  c) In the kernel itself

( )  d) In device drivers

  [answer: b]

 Question 29 PAST EXAM

 (True/False) It is impossible to invoke a system call directly in a user program. A programmer must invoke it through a library function.

( )  a) True

(x)  b) False

  [answer: b]

 Question 30 PAST EXAM

 (True/False) printf() in C language is a system call.

( )  a) True

(x)  b) False

  [answer: b]

 Question 31 PAST EXAM

 What is the name of the API that Unix and Unix-like operating systems make available to the application programmers?

____

### Mock Answer:

 POSIX (Portable Operating System Interface)

 Expected Keywords: POSIX

  [answer: POSIX]

 Question 32 PAST EXAM

 Give one disadvantage of the microkernel approach to OS design.

____

### Mock Answer:

 Communication overhead - all communication must take place through the kernel using message passing, which increases overhead and reduces performance.

 Expected Keywords: communication overhead kernel performance

  [answer: communication overhead,through kernel,message passing,performance]

 Question 33 PAST EXAM

 Give one advantage of the layered approach to implementing an operating system.

____

### Mock Answer:

 Debugging and maintenance is easy. Each layer can be debugged independently, and once a layer is debugged, lower layers can be assumed to be bug-free.

 Expected Keywords: debugging maintenance easy

  [answer: debugging,maintenance,easy,layers,simplicity,bug-free]

### 📊 Your Exam Results

0

✓ Correct

0

✗ Incorrect

0

⚡ Partial

 ____ 0/0

## Answer key

- q1: c
- q2: d
- q3: a
- q4: a
- q5: a
- q6: b
- q7: a
- q8: d
- q9: a
- q10: c
- q11: a
- q12: d
- q13: a
- q14: c
- q15: d
- q16: b
- q17: b
- q18: a
- q19: d
- q20: b
- q24: b
- q25: c
- q26: b
- q27: b
- q28: b
- q29: b
- q30: b

- q1: 
  - c: ✓ Correct! The OS acts as an intermediary between users and hardware.
  - w: The Operating System manages hardware and provides services to programs.
- q2: 
  - c: ✓ Correct! All three are advantages of multiprocessor systems.
  - w: Multiprocessors provide economy of scale, increased throughput, and increased reliability.
- q3: 
  - c: ✓ Correct! Timers prevent CPU monopolization.
  - w: A timer interrupt ensures the OS can regain control from user programs.
- q4: 
  - c: ✓ Correct! Caching uses fast memory for frequently accessed data.
  - w: True - caching stores frequently accessed data in fast memory to improve performance.
- q5: 
  - c: ✓ Correct! DMA transfers data without CPU intervention.
  - w: DMA (Direct Memory Access) handles large data transfers efficiently without CPU involvement.
- q6: 
  - c: ✓ Correct! Computer signals are digital, not analog.
  - w: Computer systems use digital (binary) signals, not analog signals.
- q7: 
  - c: ✓ Correct! Only main memory is directly accessible to CPU.
  - w: The-CPU-can-only-directly-access-main-memory-(RAM).-Other-storage-requires-I/O-operations.
- q8: 
  - c: ✓ Correct! All are process management activities.
  - w: Process management includes synchronization, deadlock handling, and communication mechanisms.
- q9: 
  - c: ✓ Correct! Virtualization allows OS within OS.
  - w: Virtualization technology allows one operating system to run as an application inside another OS.
- q10: 
  - c: ✓ Correct! In SMP, all processors perform all tasks.
  - w: Symmetric Multiprocessing means each processor performs identical tasks with equal access to resources.
- q11: 
  - c: ✓ Correct! Main memory is volatile.
  - w: Main memory loses data when power is off, while secondary storage retains data (non-volatile).
- q12: 
  - c: ✓ Correct! Timesharing enables interactive computing.
  - w: Timesharing systems allow users to interact with programs while they are executing.
- q13: 
  - c: ✓ Correct! Fault tolerance and increased throughput.
  - w: The main advantages are graceful degradation (fault tolerance) and increased throughput.
- q14: 
  - c: ✓ Correct! Traps are software-generated interrupts.
  - w: A trap (or exception) is generated by software during system calls or when errors occur.
- q15: 
  - c: ✓ Correct! Caching minimizes access time.
  - w: Caching is important because it reduces the time needed to access frequently used data.
- q16: 
  - c: ✓-Correct!-Converts-logical-I/O-to-physical-operations.
  - w: The-disk-controller-translates-logical-I/O-requests-into-physical-disk-operations.
- q17: 
  - c: ✓-Correct!-Overlaps-CPU-computation-with-I/O-waiting.
  - w: Multiprogramming-improves-CPU-utilization-by-ensuring-the-CPU-has-work-when-processes-wait-for-I/O.
- q18: 
  - c: ✓ Correct! OS acts as a resource allocator.
  - w: When managing conflicting resource requests, the OS functions as a resource allocator.
- q19: 
  - c: ✓ Correct! Prevents CPU monopolization by one process.
  - w: Timer interrupts ensure that no single process can monopolize the CPU indefinitely.
- q20: 
  - c: ✓ Correct! SSDs are faster and nonvolatile.
  - w: SSDs are faster than magnetic disks and retain data when power is off (non-volatile).
- q24: 
  - c: ✓ Correct! fork() creates new processes.
  - w: The-fork()-system-call-is-used-to-create-new-processes-in-Unix/Linux-systems.
- q25: 
  - c: ✓ Correct! Python API is not one of the three most common.
  - w: The three most common APIs for system calls are POSIX, Win32, and Java API.
- q26: 
  - c: ✓ Correct! System calls provide the OS interface.
  - w: System calls are the programming interface provided by the operating system.
- q27: 
  - c: ✓ Correct! Network protocol design isn't a system call category.
  - w: Network protocol design is done at a higher level, not through system call categories.
- q28: 
  - c: ✓ Correct! Microkernel moves functionality to user-space.
  - w: Microkernel design implements most OS functionality in user-space processes outside the kernel.
- q29: 
  - c: ✓ Correct! System calls can be invoked directly.
  - w: While uncommon and difficult, system calls can be invoked directly without library functions.
- q30: 
  - c: ✓ Correct! printf() is a library function, not a system call.
  - w: printf() is a C library function that may use system calls internally, but isn't itself a system call.
