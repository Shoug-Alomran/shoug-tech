# CS330 Chapter 5 Exam

Course: CS330  
Source: docs/academics/computer-science/cs330/exams/05-chapter-5-quiz/chapter-5-quiz.html

## Paper

### 🖥️ CS330: Operating Systems

Chapter 5: CPU Scheduling - Comprehensive Exam

⏱️ Duration: 90 minutes

📊 Total Marks: 50

📝 Questions: 15

 Section 1: Multiple Choice Questions (20 Marks)

 Question 1 Past Exam 2 Marks

 Which of the following is NOT a function of the dispatcher?

 ( )  a) Switching context

 ( )  b) Loading the CPU with a new process

 ( )  c) Switching to user mode

 ( )  d) Jumping to the proper location in the user program to restart that program

 Question 2 Past Exam 2 Marks

 Which scheduling algorithm uses the concept of time-slicing to schedule processes?

 ( )  a) Priority Scheduling

 ( )  b) Shortest Job First

 ( )  c) Round Robin

 ( )  d) Multi-Level Queue Scheduling

 Question 3 Past Exam 2 Marks

 In Round Robin (RR) scheduling, what is the significance of the time quantum?

 ( )  a) It sets the maximum CPU time a process can have in one turn

 ( )  b) It determines the priority of processes

 ( )  c) It specifies the order of execution

 ( )  d) It defines the scheduling criteria

 Question 4 Past Exam 2 Marks

 In the First-Come-First-Serve (FCFS) scheduling algorithm, which process is selected to execute first?

 ( )  a) The process with the shortest burst time

 ( )  b) The process with the highest priority

 ( )  c) The process with the longest burst time

 ( )  d) The process that arrives first

 Question 5 Past Exam 2 Marks

 Which scheduling algorithm is less likely to cause starvation, preemptive SJF or non-preemptive SJF?

 ( )  a) Non-preemptive SJF is less likely to cause starvation

 ( )  b) Neither preemptive nor non-preemptive SJF can cause starvation

 ( )  c) Preemptive SJF is less likely to cause starvation

 ( )  d) Both are equally likely to cause starvation

 Question 6 Past Exam 2 Marks

 What is the difference between preemptive and non-preemptive scheduling?

 ( )  a) Preemptive scheduling allows processes to be interrupted; non-preemptive does not

 ( )  b) Non-preemptive scheduling allows processes to be interrupted; preemptive does not

 ( )  c) Both are the same

 ( )  d) Neither allows interruption of running processes

 Question 7 Past Exam 2 Marks

 In priority scheduling, how is starvation prevented?

 ( )  a) By increasing the priority of waiting processes over time (aging)

 ( )  b) By decreasing the priority of waiting processes

 ( )  c) By implementing round robin scheduling

 ( )  d) By using shortest job first scheduling

 Question 8 2 Marks

What is dispatch latency?

 ( )  a) The time it takes for the dispatcher to stop one process and start another running

 ( )  b) The time a process waits in the ready queue

 ( )  c) The time taken to complete a process

 ( )  d) The time taken for I/O operations

 Question 9 Past Exam 2 Marks

 Which scheduling algorithm can cause starvation of some processes?

 ( )  a) First Come First Serve

 ( )  b) Round Robin

 ( )  c) Priority Scheduling

 ( )  d) Shortest Job First

 Question 10 Past Exam 2 Marks

 What is the main drawback of the First Come First Serve scheduling algorithm?

 ( )  a) Starvation

 ( )  b) Long average waiting time

 ( )  c) Complex implementation

 ( )  d) Requires time slicing

 Section 2: Short Answer Questions (15 Marks)

 Question 11 Past Exam 3 Marks

 Define the following: (i) Turnaround time of a process (ii) Throughput of a system

____

 Question 12 Past Exam 4 Marks

 In Multi-Level Queue Scheduling, how are processes classified into different queues? Explain with an example.

____

 Question 13 4 Marks

 What is the convoy effect? Explain how it occurs in FCFS scheduling and provide an example scenario.

____

 Question 14 4 Marks

 Explain the relationship between time quantum size and system performance in Round Robin scheduling. What happens if the time quantum is too small or too large?

____

 Section 3: Problem Solving (15 Marks)

 Question 15 Past Exam 15 Marks

 Consider the following set of processes, with the length of the CPU-burst time given in milliseconds:

 Process |  Burst Time |  Priority |

 P1 |  4 |  3 |

 P2 |  3 |  1 |

 P3 |  8 |  4 |

 P4 |  7 |  2 |

 P5 |  5 |  3 |

 The processes are assumed to have arrived in the order P1, P2, P3, P4, P5, all at time 0.

 a) Draw Gantt charts for FCFS and SJF (non-preemptive) scheduling. (5 marks)

 b) Calculate the average waiting time for each algorithm. (5 marks)

 c) Calculate the average turnaround time for each algorithm. (5 marks)

____

 ____ 0/0

## Answer key

- q1: b
- q2: c
- q3: a
- q4: d
- q5: a
- q6: a
- q7: a
- q8: a
- q9: c
- q10: b

- q1: The dispatcher's functions are: switching context, switching to user mode, and jumping to the proper location. Loading the CPU with a new process is actually done by the CPU scheduler, not the dispatcher.
- q2: Round Robin is the scheduling algorithm that uses time-slicing. Each process gets a small unit of CPU time (time quantum), and processes are switched in a circular manner.
- q3: The time quantum in Round Robin sets the maximum CPU time a process can have in one turn. After this time elapses, the process is preempted and moved to the end of the ready queue.
- q4: FCFS (First-Come-First-Serve) selects the process that arrives first. It's a simple, non-preemptive scheduling algorithm that processes requests in the order they arrive.
- q5: Non-preemptive SJF is less likely to cause starvation because once a process starts executing, it runs to completion. In preemptive SJF, shorter processes can continuously preempt longer ones, causing potential starvation.
- q6: Preemptive-scheduling-allows-the-operating-system-to-interrupt-a-running-process-and-allocate-the-CPU-to-another-process.-Non-preemptive-scheduling-means-once-a-process-starts,-it-runs-until-completion-or-it-blocks-for-I/O.
- q7: Aging is used to prevent starvation in priority scheduling. The priority of waiting processes is gradually increased over time, ensuring that even low-priority processes eventually get CPU time.
- q8: Dispatch latency is the time it takes for the dispatcher to stop one process and start another running. It includes the time to save the state of one process and load the state of another.
- q9: Priority Scheduling can cause starvation because low-priority processes may never execute if high-priority processes keep arriving. This is why aging is used as a solution.
- q10: FCFS has a long average waiting time, especially when short processes arrive after long processes (convoy effect). It's simple but inefficient in terms of average waiting time.

- q11: 
  - keywords: turnaround | time | submission | completion | throughput | processes | unit
  - keyPhrases: time of submission | time of completion | processes complete | per time unit | per unit time
  - minKeywords: 5
  - mockAnswer: 
        (i)-Turnaround-time-is-the-interval-from-the-time-of-submission-of-a-process-to-the-time-of-completion.-It-includes-waiting-time-in-the-ready-queue,-execution-time-on-the-CPU,-and-I/O-time.
        
        (ii)-Throughput-is-the-number-of-processes-that-complete-their-execution-per-time-unit.-It-measures-the-amount-of-work-accomplished-by-the-system.
- q12: 
  - keywords: priority | queues | different | classified | foreground | background | system | interactive | batch
  - keyPhrases: based on priority | different queues | foreground processes | background processes | system processes
  - minKeywords: 5
  - mockAnswer: 
        In-Multi-Level-Queue-Scheduling,-processes-are-classified-into-different-queues-based-on-their-priority-or-type.-Each-queue-has-its-own-scheduling-algorithm.-For-example:
        
        -System-processes-(highest-priority)-use-FCFS
        -Interactive/Foreground-processes-(medium-priority)-use-Round-Robin
        -Batch/Background-processes-(lowest-priority)-use-FCFS
        
        Processes-remain-in-their-assigned-queue-and-cannot-move-between-queues.-Each-queue-is-given-a-certain-amount-of-CPU-time.
- q13: 
  - keywords: convoy | effect | fcfs | long | process | short | waiting | cpu-bound | io-bound
  - keyPhrases: convoy effect | long process | short processes | waiting time | cpu-bound process
  - minKeywords: 5
  - mockAnswer: 
        The-convoy-effect-occurs-in-FCFS-scheduling-when-a-long-CPU-bound-process-arrives-first,-causing-all-shorter-processes-behind-it-to-wait-for-a-long-time.-This-results-in-poor-average-waiting-time.
        
        Example:-If-a-CPU-bound-process-with-burst-time-100ms-arrives-first,-followed-by-several-I/O-bound-processes-with-burst-times-of-1ms-each,-all-the-short-processes-must-wait-for-the-long-process-to-complete,-even-though-they-could-finish-quickly.-This-is-inefficient-because-the-short-processes-could-have-completed-and-moved-to-I/O,-allowing-better-CPU-utilization.
- q14: 
  - keywords: time | quantum | small | large | context | switch | overhead | performance | response
  - keyPhrases: time quantum | too small | too large | context switch | overhead | response time
  - minKeywords: 6
  - mockAnswer: 
        Time quantum size has a significant impact on Round Robin performance:
        
        **Too Small:** If the time quantum is too small, there will be too many context switches, increasing overhead. The CPU spends more time switching between processes than executing them, reducing throughput and CPU utilization.
        
        **Too Large:** If the time quantum is too large, Round Robin behaves like FCFS, losing the benefit of time-sharing. Response time increases, and the system becomes less interactive.
        
        **Optimal:** The time quantum should be large compared to context switch time (typically 10-100ms). As a rule, 80% of CPU bursts should be shorter than the time quantum.
