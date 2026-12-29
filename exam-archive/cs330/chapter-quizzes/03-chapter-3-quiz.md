# OS Chapter 3 - Comprehensive Exam

Course: CS330  
Source: docs/academics/computer-science/cs330/exams/03-chapter-3-quiz/chapter-3-quiz.html

## Paper

### 📚 Operating Systems

Chapter 3: Processes

Comprehensive Examination

 Course Code CS 330

 Duration 120 Minutes

 Total Marks 75 Marks

 Total Questions 50 Questions

 Section 1: Process Concept (12 marks)

 Q1 [1 mark]
 A process is:

-  ( )  a) A program stored on disk

-  (x)  b) A program in execution

-  ( )  c) The same as a thread

-  ( )  d) A section of memory

  [answer: b]

 Q2 [1 mark]
 Which of the following is NOT a section of a process in memory?

-  ( )  a) Text section

-  ( )  b) Data section

- ( )  c) Heap

- (x)  d) Cache

  [answer: d]

 Q3 [2 marks]
 What is the difference between a program and a process?
____

 Q4 [2 marks]
 Describe what is stored in the Stack section and the Heap section of a process.
____

 Q5 [1 mark]
 The text section of a process contains:

-  ( )  a) Global variables

-  ( )  b) Function parameters

-  (x)  c) Program code (executable instructions)

-  ( )  d) Dynamically allocated memory

  [answer: c]

 Q6 [3 marks]
 Explain the difference between an I/O-bound process and a CPU-bound process. Give an example of each.
____

 Q7 [1 mark]
 One program can be:

-  (x)  a) Several processes (multiple users executing the same program)

-  ( )  b) Only one process at a time

-  ( )  c) Part of multiple programs

-  ( )  d) None of the above

  [answer: a]

 Q8 [1 mark]
 A program becomes a process when:

-  ( )  a) It is compiled

-  (x)  b) An executable file is loaded into memory

-  ( )  c) It is saved to disk

-  ( )  d) The operating system starts

  [answer: b]

Section 2: Process State (10 marks)

 Q9 [3 marks]
 Name and briefly describe the FIVE process states.
____

 Q10 [1 mark]
 A process that is currently in the 'Running' state can next go to which states? (From old exam)

-  ( )  a) Only terminated state

-  ( )  b) Only waiting or ready state

-  (x)  c) Terminated, waiting, or ready state

-  ( )  d) Only new state

  [answer: c]

 Q11 [1 mark]
 When a process is waiting for I/O to complete, it is in which state?

-  ( )  a) Ready state

-  (x)  b) Waiting state

-  ( )  c) Running state

-  ( )  d) Terminated state

  [answer: b]

 Q12 [1 mark]
 Only ONE process can be running on any processor core at any instant. True or False?

- (x)  a) True

- ( )  b) False

  [answer: a]

 Q13 [2 marks]
 What causes a process to move from the running state to the waiting state?
____

 Q14 [2 marks]
 What causes a process to move from the waiting state to the ready state?
____

 Section 3: Process Control Block (PCB) (8 marks)

 Q15 [3 marks]
 What is a Process Control Block (PCB)? List at least FOUR pieces of information stored in a PCB.
____

 Q16 [1 mark]
 The PCB is also called:

-  ( )  a) Process State Block

-  (x)  b) Task Control Block

-  ( )  c) Memory Control Block

-  ( )  d) Thread Control Block

  [answer: b]

 Q17 [1 mark]
 (True/False - From old exam) The program counter, the register values and the stack pointer values are stored in the text section of a process during context switch.

- (x)  a) False

- ( )  b) True

  [answer: a]

 Q18 [3 marks]
 Explain what happens during a context switch. Why is context switching considered overhead?
____

 Section 4: Process Scheduling (12 marks)

 Q19 [2 marks]
 What is the main objective of multiprogramming? (From old exam)
____

 Q20 [1 mark]
 The degree of multiprogramming is defined as:

-  ( )  a) The speed of the CPU

-  ( )  b) The number of CPUs in the system

-  (x)  c) The number of processes in memory

-  ( )  d) The size of the memory

  [answer: c]

 Q21 [3 marks]
 Explain the difference between the ready queue and the wait queue.
____

 Q22 [3 marks]
 Describe the difference between short-term scheduler, medium-term scheduler, and long-term scheduler.
____

 Q23 [1 mark]
 Which scheduler is also called the CPU scheduler?

-  (x)  a) Short-term scheduler

-  ( )  b) Long-term scheduler

-  ( )  c) Medium-term scheduler

-  ( )  d) Job scheduler

  [answer: a]

 Q24 [2 marks]
 What is the role of the medium-term scheduler? What process is it involved in?
____

 Section 5: Operations on Processes (15 marks)

 Q25 [1 mark]
 In UNIX, which system call creates a new process?

- (x)  a) fork()

- ( )  b) exec()

- ( )  c) wait()

- ( )  d) exit()

  [answer: a]

 Q26 [2 marks]
 What is the return value of fork() in the parent process and in the child process?
____

 Q27 [2 marks]
 What is the purpose of the exec() system call? How does it differ from fork()?
____

 Q28 [2 marks]
 Consider the following C program from old exams:
 #include <sys/types.h> #include <stdio.h> #include <unistd.h> int value = 5; int main() { pid_t pid; pid = fork(); if (pid == 0) { /* child process */ value += 15; return 0; } else if (pid > 0) { /* parent process */ wait(NULL); printf("PARENT: value = %d", value); return 0; } }
 What will be the output at the printf statement?

-  ( )  a) PARENT: value = 20

-  (x)  b) PARENT: value = 5

-  ( )  c) PARENT: value = 15

-  ( )  d) PARENT: value = 0

  [answer: b]

 Q29 [2 marks]
 Including the initial parent process, how many processes are created by this program?
 int main() { fork(); // fork #1 fork(); // fork #2 fork(); // fork #3 return 0; }

-  ( )  a) 3 processes

-  ( )  b) 4 processes

-  ( )  c) 6 processes

-  (x)  d) 8 processes

  [answer: d]

 Q30 [2 marks]
 Including the initial parent process, how many processes are created?
 int main() { int i; for (i = 0; i < 4; i++) fork(); return 0; }

-  ( )  a) 4 processes

-  ( )  b) 8 processes

-  (x)  c) 16 processes

-  ( )  d) 32 processes

  [answer: c]

 Q31 [2 marks]
 What is a zombie process? What is an orphan process?
____

 Q32 [1 mark]
 What is cascading termination?

-  ( )  a) When a process terminates normally

-  (x)  b) When a parent terminates, all its children and descendants are also terminated

-  ( )  c) When multiple processes terminate at the same time

-  ( )  d) When a process fails and crashes

  [answer: b]

 Q33 [1 mark]
 (True/False - From old exam) A process gets created when an icon of an executable file is double-clicked.

- (x)  a) True

- ( )  b) False

  [answer: a]

 Section 6: Interprocess Communication (IPC) (18 marks)

 Q34 [3 marks]
 What is the difference between independent processes and cooperating processes? Give reasons why processes might cooperate.
____

 Q35 [3 marks]
 Describe the TWO fundamental models of interprocess communication (IPC). What are the advantages and disadvantages of each?
____

 Q36 [1 mark]
 In shared memory IPC, who controls the communication?

-  ( )  a) The operating system

-  (x)  b) The user processes

-  ( )  c) The kernel

-  ( )  d) The hardware

  [answer: b]

 Q37 [2 marks]
 What is the Producer-Consumer problem? Briefly describe it.
____

 Q38 [2 marks]
 What is the difference between bounded-buffer and unbounded-buffer in the Producer-Consumer problem?
____

 Q39 [1 mark]
 In message passing IPC, processes communicate by:

-  ( )  a) Sharing a region of memory

-  (x)  b) Sending and receiving messages

-  ( )  c) Using global variables

-  ( )  d) Modifying each other's stack

  [answer: b]

 Q40 [2 marks]
 What is the difference between direct and indirect communication in message passing?
____

 Q41 [2 marks]
 Explain the difference between blocking (synchronous) and non-blocking (asynchronous) message passing.
____

 Q42 [1 mark]
 In indirect communication, messages are sent to and received from:

-  ( )  a) Specific process IDs

-  ( )  b) Shared memory segments

-  (x)  c) Mailboxes (or ports)

-  ( )  d) The operating system kernel

  [answer: c]

 Q43 [1 mark]
 Which IPC mechanism is generally faster?

-  (x)  a) Shared memory

-  ( )  b) Message passing

-  ( )  c) Both are equally fast

-  ( )  d) It depends on the OS

  [answer: a]

 Section 7: Additional Concepts (Bonus: 10 marks)

 Q44 [2 marks]
 Assume a single processor multiprogramming system: If process P1 is executing and wants to perform I/O operation, what state transitions occur? What happens with the PCB?
____

 Q45 [2 marks]
 Consider the following code (from old exam):
 #include <sys/types.h> #include <stdio.h> #include <unistd.h> int main() { pid_t pid, pid1; pid = fork(); if (pid == 0) { pid1 = getpid(); printf("child: pid = %d",pid); /* A */ printf("child: pid1 = %d",pid1); /* B */ } else { pid1 = getpid(); printf("parent: pid = %d",pid); /* C */ printf("parent: pid1 = %d",pid1); /* D */ wait(NULL); } return 0; }
 Assume actual pids are: parent=2600, child=2603. What is printed at line C?

-  ( )  a) parent: pid = 2600

-  (x)  b) parent: pid = 2603

-  ( )  c) parent: pid = 0

-  ( )  d) parent: pid = 1

  [answer: b]

 Q46 [2 marks]
 What are pipes? How are they used for IPC in UNIX systems?
____

 Q47 [2 marks]
 What is the Chrome browser's multiprocess architecture? Why does Chrome use multiple processes?
____

 Q48 [1 mark]
 Chrome's renderer processes run in a:

-  ( )  a) Kernel mode

-  ( )  b) Supervisor mode

-  ( )  c) System mode

-  (x)  d) Sandbox (restricted environment)

  [answer: d]

 Q49 [Bonus 3 marks]
 Explain the race condition problem with the Producer-Consumer example where both producer and consumer modify a shared counter variable. Why does this problem occur?
____

 Q50 [Bonus 3 marks]
 Compare and contrast processes and threads. When would you use multiple processes vs. multiple threads?
____

### Exam Results

Operating Systems (CS 330) - Chapter 3 Examination

Prepared by: Shoug Alomran

 ____ 0/0

## Answer key

- q3: 
  - keywords: program | passive | disk | process | active | execution | memory
  - model: A program is a passive entity stored on disk as an executable file containing instructions. A process is an active entity - it's a program in execution. When an executable file is loaded into memory and begins executing, it becomes a process. One program can create multiple processes (e.g., multiple users running the same program).
  - explanation: Program = code on disk (passive). Process = program running in memory (active). This is a fundamental distinction in OS.
- q4: 
  - keywords: stack | function | parameters | local variables | return addresses | heap | dynamically allocated | runtime
  - model: Stack-contains-temporary-data:-function-parameters,-return-addresses,-and-local-variables.-It-grows-and-shrinks-as-functions-are-called-and-return.-Heap-contains-memory-dynamically-allocated-during-runtime-(e.g.,-malloc-in-C,-new-in-C++/Java).-It-grows-as-memory-is-allocated-and-shrinks-when-memory-is-freed.
  - explanation: Stack is for temporary, structured data (automatic). Heap is for dynamic, programmer-controlled allocation.
- q6: 
  - keywords: 
    0. i/o-bound
    1. spends more time
    2. i/o
    3. short cpu bursts
    4. cpu bound
    5. computations
    6. long cpu bursts
    7. infrequent-i/o
  - model: I/O-bound-process:-Spends-more-time-doing-I/O-than-computations.-Has-many-short-CPU-bursts.-Example:-word-processor,-web-browser,-database-query.-CPU-bound-process:-Spends-more-time-doing-computations.-Has-few-very-long-CPU-bursts.-Generates-I/O-requests-infrequently.-Example:-scientific-calculations,-video-encoding,-mathematical-computations.
  - explanation: I/O-bound-=-waits-for-input/output-frequently.-CPU-bound-=-constantly-computing.-The-OS-needs-a-good-mix-of-both-for-efficiency.
- q9: 
  - keywords: 
    0. new
    1. being created
    2. ready
    3. waiting
    4. assigned
    5. processor
    6. running
    7. executing
    8. waiting
    9. event
    10. terminated
    11. finished
  - model: Five-process-states:-1)-New:-The-process-is-being-created.-2)-Ready:-The-process-is-waiting-to-be-assigned-to-a-processor-(has-all-resources-except-CPU).-3)-Running:-Instructions-are-being-executed-on-the-CPU.-4)-Waiting-(Blocked):-The-process-is-waiting-for-some-event-to-occur-(like-I/O-completion).-5)-Terminated:-The-process-has-finished-execution.
  - explanation: These five states represent the lifecycle of a process from creation to termination. Understanding state transitions is crucial.
- q13: 
  - keywords: i/o-request | wait | event | system call | block
  - model: A-process-moves-from-running-to-waiting-when-it-makes-an-I/O-request-or-needs-to-wait-for-an-event.-For-example:-requesting-to-read-from-disk,-waiting-for-user-input,-waiting-for-a-network-packet,-requesting-a-resource-that's not available, or calling wait() for a child process.
  - explanation: The process voluntarily gives up the CPU because it cannot proceed without some external event completing.
- q14: 
  - keywords: event | completion | i/o | finished | ready queue
  - model: A-process-moves-from-waiting-to-ready-when-the-event-it-was-waiting-for-completes.-For-example:-I/O-operation-finishes,-data-arrives-from-network,-user-provides-input,-a-child-process-terminates,-or-a-requested-resource-becomes-available.-The-process-then-joins-the-ready-queue.
  - explanation: Once the event completes, the process has everything it needs except CPU time, so it becomes ready to run again.
- q15: 
  - keywords: 
    0. process control block
    1. pcb
    2. information
    3. process state
    4. program counter
    5. cpu registers
    6. scheduling
    7. memory management
    8. accounting
    9. i/o-status
  - model: A-Process-Control-Block-(PCB)-is-a-data-structure-containing-all-information-about-a-process.-Information-stored-includes:-1)-Process-state-(running,-ready,-waiting,-etc.).-2)-Program-counter-(address-of-next-instruction).-3)-CPU-registers-(contents-of-all-process-centric-registers).-4)-CPU-scheduling-information-(priorities,-queue-pointers).-5)-Memory-management-information-(page-tables,-memory-limits).-6)-Accounting-information-(CPU-time-used,-time-limits).-7)-I/O-status-information-(list-of-open-files,-allocated-devices).
  - explanation: The PCB is essential for context switching - it stores everything needed to pause and resume a process.
- q18: 
  - keywords: context switch | save | state | pcb | load | overhead | no useful work
  - model: During a context switch: 1) The OS saves the state of the currently running process (registers, program counter, etc.) to its PCB. 2) The OS loads the saved state of the next process from its PCB. 3) The CPU begins executing the new process. Context switching is overhead because the system does no useful work while switching - it's purely administrative work to change processes.
  - explanation: Context switch time is pure overhead. The faster the hardware support (e.g., multiple register sets), the faster the switch.
- q19: 
  - keywords: maximize | cpu utilization | keep cpu busy | efficient
  - model: The-main-objective-of-multiprogramming-is-to-maximize-CPU-utilization-by-keeping-the-CPU-busy-at-all-times.-When-one-process-waits-for-I/O,-the-OS-switches-to-another-process.-This-ensures-the-CPU-always-has-something-to-execute,-improving-overall-system-efficiency.
  - explanation: Without-multiprogramming,-the-CPU-would-sit-idle-whenever-a-process-waits-for-I/O,-wasting-valuable-computing-resources.
- q21: 
  - keywords: ready queue | ready | waiting | cpu | wait queue | event | i/o
  - model: Ready-queue:-Contains-all-processes-that-are-in-the-ready-state-waiting-to-be-assigned-to-a-CPU.-They-have-everything-they-need-except-CPU-time.-Wait-queue(s):-Contains-processes-in-the-waiting-state-waiting-for-specific-events-to-occur-(like-I/O-completion).-There-can-be-multiple-wait-queues,-one-for-each-event-type.
  - explanation: Ready = can run immediately if given CPU. Waiting = blocked, cannot run until some event happens.
- q22: 
  - keywords: 
    0. long-term
    1. job scheduler
    2. which processes
    3. ready queue
    4. degree of multiprogramming
    5. short-term
    6. cpu scheduler
    7. which process
    8. execute
    9. medium-term
    10. swapping
    11. remove
    12. memory
  - model: Long-term scheduler (job scheduler): Selects which processes should be brought into the ready queue from the job pool. Controls degree of multiprogramming. Invoked infrequently (seconds, minutes). Short-term scheduler (CPU scheduler): Selects which process from ready queue should be executed next. Invoked frequently (milliseconds). Must be very fast. Medium-term scheduler (swapper): Temporarily removes processes from memory to disk (swapping) to reduce degree of multiprogramming, later swaps them back in.
  - explanation: Long-term controls HOW MANY processes. Short-term controls WHICH process runs NOW. Medium-term controls swapping.
- q24: 
  - keywords: medium-term | swapping | remove | memory | disk | degree of multiprogramming
  - model: The medium-term scheduler temporarily removes processes from memory and stores them on disk to reduce the degree of multiprogramming. This is called swapping. Later, the process can be swapped back into memory. This is useful when there are too many processes competing for memory or when the system needs to free up memory.
  - explanation: Medium-term scheduling is about memory management through swapping, balancing the number of processes in memory.
- q26: 
  - keywords: parent | positive | pid | child | zero | return
  - model: In the parent process, fork() returns a positive value - the process ID (PID) of the newly created child process. In the child process, fork() returns zero (0). If fork() fails, it returns -1 to the parent.
  - explanation: This return value difference allows the same code to distinguish whether it's executing in parent or child after fork().
- q27: 
  - keywords: exec | replace | memory space | new program | fork | creates | copy
  - model: The exec() system call replaces the current process's memory space with a new program. It loads a new program into the current process. fork() creates a new process that is a copy of the parent. Typically, exec() is called after fork() - fork creates a child process, then exec() in the child loads a new program.
  - explanation: fork() = create new process (duplicate). exec() = replace current process with new program. Often used together.
- q31: 
  - keywords: zombie | terminated | parent | wait | exit status | orphan | parent terminated | adopted
  - model: Zombie process: A process that has terminated but whose parent has not yet called wait() to collect its exit status. The PCB remains in the system. Orphan process: A process whose parent has terminated without calling wait(). The orphan is typically adopted by the init process (PID 1) which will call wait() for it.
  - explanation: Zombie = dead process waiting for parent to collect status. Orphan = living process whose parent died.
- q34: 
  - keywords: 
    0. independent
    1. cannot affect
    2. cooperating
    3. can affect
    4. share data
    5. information sharing
    6. computation speedup
    7. modularity
    8. convenience
  - model: Independent processes: Cannot affect or be affected by other processes. Don't share data. Cooperating processes: Can affect or be affected by other processes. Share data. Reasons for cooperation: 1) Information sharing - multiple users need same data. 2) Computation speedup - break task into subtasks running in parallel. 3) Modularity - divide system into separate processes/modules. 4) Convenience - work on multiple tasks simultaneously.
  - explanation: Most-modern-applications-use-cooperating-processes/threads-for-parallel-processing-and-data-sharing.
- q35: 
  - keywords: shared memory | message passing | fast | synchronization | kernel | send | receive | easier
  - model: Two-IPC-models:-1)-Shared-Memory:-Processes-share-a-region-of-memory.-Advantages:-Fast-(no-kernel-intervention-after-setup).-Disadvantages:-Requires-explicit-synchronization,-harder-to-implement.-2)-Message-Passing:-Processes-exchange-messages-via-send/receive.-Advantages:-Easier-to-implement,-good-for-small-data.-Disadvantages:-Slower-(kernel-involvement),-overhead-for-each-message.
  - explanation: Shared memory is faster but requires careful synchronization. Message passing is easier but has more overhead.
- q37: 
  - keywords: producer | consumer | produces | information | consumed | buffer | paradigm
  - model: The-Producer-Consumer-problem-is-a-classic-synchronization-problem-and-paradigm-for-cooperating-processes.-A-producer-process-produces-information/data-that-is-consumed-by-a-consumer-process.-They-share-a-buffer.-The-challenge-is-coordinating-access-to-the-buffer-so-the-producer-doesn't write to a full buffer and the consumer doesn't read from an empty buffer.
  - explanation: This is one of the most common patterns in concurrent programming - one process generates data, another processes it.
- q38: 
  - keywords: bounded | fixed | size | producer waits | full | unbounded | no practical limit | producer never waits
  - model: Bounded-buffer: Fixed buffer size. Producer must wait if all buffers are full. Consumer waits if buffer is empty. Unbounded-buffer: No practical limit on buffer size. Producer never waits (can always produce). Consumer still waits if buffer is empty.
  - explanation: Bounded is more realistic but requires both producer and consumer to potentially wait. Unbounded simplifies producer logic.
- q40: 
  - keywords: direct | name | explicitly | send | receive | indirect | mailbox | port
  - model: Direct communication: Processes must explicitly name each other. Example: send(P, message) sends to process P, receive(Q, message) receives from process Q. Exactly one link between each pair. Indirect communication: Messages sent to and received from mailboxes (or ports). Processes don't name each other, they name mailboxes. Multiple processes can share a mailbox.
  - explanation: Direct = point-to-point, processes know each other. Indirect = through intermediary, more flexible.
- q41: 
  - keywords: 
    0. blocking
    1. synchronous
    2. sender waits
    3. receiver waits
    4. non-blocking
    5. asynchronous
    6. sender continues
    7. receiver continues
  - model: Blocking (synchronous): Blocking send - sender blocks until message is received. Blocking receive - receiver blocks until message is available. Non-blocking (asynchronous): Non-blocking send - sender sends message and continues. Non-blocking receive - receiver receives valid message or null and continues.
  - explanation: Blocking = wait until operation completes. Non-blocking = operation returns immediately, may or may not have completed.
- q44: 
  - keywords: running | waiting | i/o | save | pcb | context switch | ready queue | execute
  - model: P1-moves-from-running-to-waiting-state-when-it-requests-I/O.-The-OS-saves-P1's state (registers, PC, etc.) to P1's PCB. The OS then selects a new process P2 from the ready queue, loads P2's PCB (context switch), and P2 begins executing. When P1's-I/O-completes,-P1-moves-from-waiting-to-ready-and-joins-the-ready-queue.
  - explanation: This-demonstrates-multiprogramming-while-P1-waits-for-I/O,-the-CPU-can-do-useful-work-by-running-P2.
- q46: 
  - keywords: pipe | communication | channel | unidirectional | parent | child | ordinary | named
  - model: Pipes are a mechanism for IPC that acts as a conduit allowing two processes to communicate. Ordinary pipes: Unidirectional, require parent-child relationship, created with pipe() system call. One process writes to one end, another reads from the other end. Named pipes (FIFOs): Bidirectional, don't require parent-child relationship, persist beyond process lifetime.
  - explanation: Pipes are one of the earliest and simplest IPC mechanisms in UNIX, still widely used today.
- q47: 
  - keywords: chrome | multiprocess | browser process | renderer | plugin | sandbox | isolate | crash
  - model: Chrome-uses-three-types-of-processes:-1)-Browser-process-manages-UI,-disk/network-I/O.-2)-Renderer-process-renders-web-pages,-handles-HTML/JavaScript.-A-new-renderer-is-created-for-each-website.-Runs-in-sandbox-to-restrict-disk/network-I/O.-3)-Plug-in-process-for-each-type-of-plug-in.-Benefits:-If-one-website-crashes,-others-continue-working.-Security:-exploits-contained-to-renderer-sandbox.
  - explanation: Multiprocess architecture provides isolation and stability - one bad website can't crash the entire browser.
- q49: 
  - keywords: race condition | counter | increment | decrement | concurrent | interleaving | unpredictable | synchronization
  - model: Race condition occurs when multiple processes access and manipulate shared data concurrently, and the outcome depends on the order of execution. Example: Producer increments counter (counter++), Consumer decrements it (counter--). These operations are NOT atomic - they involve multiple machine instructions (load, modify, store). If interleaved improperly (e.g., both read count=5, producer writes 6, consumer writes 4), the final value is incorrect. This occurs because there's no synchronization to ensure mutual exclusion.
  - explanation: Race conditions are a fundamental problem in concurrent programming, solved by synchronization mechanisms like locks and semaphores.
- q50: 
  - keywords: process | address space | resources | thread | share | lightweight | context switch | overhead
  - model: Processes:-Independent-address-spaces,-separate-resources,-heavyweight,-expensive-to-create/switch.-Communication-requires-IPC.-Threads:-Share-address-space-and-resources,-lightweight,-fast-to-create/switch.-Direct-communication-through-shared-memory.-Use-multiple-processes-when:-need-isolation,-fault-tolerance,-distributed-systems.-Use-multiple-threads-when:-need-sharing,-speed,-within-same-application.
  - explanation: Threads are like lightweight processes within a process. Most modern applications are multithreaded for performance.

- q1: A process is a program in execution - the fundamental unit of work in a modern OS. A program is passive (on disk), a process is active (in memory, executing).
- q2: Cache is a hardware component, not a process memory section. The four sections are: Text (code), Data (global variables), Heap (dynamic), Stack (temporary).
- q5: The text section contains the executable code - the machine instructions that make up the program.
- q7: One program can create multiple processes - for example, when multiple users run the same program (like a text editor), each creates their own process.
- q8: A program becomes a process when its executable file is loaded into memory for execution. Before that, it's just a file on disk.
- q10: From-running,-a-process-can-go-to:-terminated-(finishes),-waiting-(I/O-request),-or-ready-(time-slice-expires-in-preemptive-scheduling).
- q11: Waiting-(or-blocked)-state-is-when-a-process-is-waiting-for-an-event-like-I/O-completion.-It-cannot-proceed-until-the-event-occurs.
- q12: True. Only one process can execute on a single processor core at any instant. Multiple processes can be ready or waiting, but only one runs.
- q16: PCB is also called Task Control Block (TCB). Both terms refer to the data structure containing process information.
- q17: False. These are stored in the PCB (Process Control Block), not the text section. Text section contains program code only.
- q20: Degree of multiprogramming = number of processes currently in memory. Higher degree = more processes competing for CPU.
- q23: The short-term scheduler (CPU scheduler) selects which ready process executes next. It runs very frequently (milliseconds).
- q25: fork() creates a new process in UNIX. It's one of the most important system calls for process creation.
- q28: The child modifies its OWN copy of value (child processes get separate memory). The parent's value remains 5.
- q29: Each fork doubles the processes: 1 → 2 → 4 → 8. So 2³ = 8 total processes including the original.
- q30: Loop executes 4 times, each iteration doubles processes: 1→2→4→8→16. Formula: 2⁴ = 16 processes.
- q32: Cascading termination: when a parent terminates, all descendants are also terminated by the OS.
- q33: True. Double-clicking an executable icon causes the OS to create a process from that program.
- q36: In shared memory, user processes control communication. OS just sets up the shared region, then stays out.
- q39: Message passing uses send() and receive() operations. Processes explicitly exchange messages through the OS.
- q42: Indirect communication uses mailboxes (also called ports). Multiple processes can share a mailbox.
- q43: Shared memory is faster - no kernel intervention after initial setup. Message passing requires kernel calls for each message.
- q45: In the parent, fork() returns the child's PID (2603). So pid=2603 in the parent.
- q48: Chrome's renderer processes run in a sandbox - a restricted environment that limits disk/network access for security.
