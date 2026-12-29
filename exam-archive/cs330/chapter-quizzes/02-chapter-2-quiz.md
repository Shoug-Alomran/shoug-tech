# OS Chapter 2 - Comprehensive Exam

Course: CS330  
Source: docs/academics/computer-science/cs330/exams/02-chapter-2-quiz/chapter-2-quiz.html

## Paper

### 📚 Operating Systems

Chapter 2: Operating-System Structures

Comprehensive Examination

 Course Code CS 330

 Duration 120 Minutes

 Total Marks 70 Marks

 Total Questions 45 Questions

 Section 1: Operating System Services (12 marks)

 Q1 [1 mark]
 Which of the following is NOT an operating system service that helps users?

-  ( )  a) User Interface (CLI, GUI)

-  ( )  b) Program Execution

-  (x)  c) Resource Allocation

-  ( )  d) File-system Manipulation

  [answer: c]

 Q2 [1 mark]
 _____________ is one of the operating system services; it keeps track of which users use how much and what kinds of computer resources for billing and statistics purposes.

-  ( )  a) Access control

-  ( )  b) Resource allocation

-  (x)  c) Accounting

-  ( )  d) Protection and security

  [answer: c]

 Q3 [2 marks]
 Explain the difference between "Protection" and "Security" as operating system services.
____

 Q4 [2 marks]
 List TWO operating system services that help ensure efficient system operation rather than helping users directly.
____

 Q5 [2 marks]
 What does the "Error Detection" service do in an operating system? Give an example of where errors might be detected.
____

 Q6 [2 marks]
 Explain why the "Communications" service is important. What are the two methods of implementing communications between processes?
____

 Q7 [1 mark]
 Which service allows programs to read, write, create, and delete files?

-  ( )  a) I/O Operations

-  (x)  b) File-system Manipulation

-  ( )  c) Program Execution

-  ( )  d) Communications

  [answer: b]

 Q8 [1 mark]
 The I/O operations service is needed because:

-  ( )  a) Users prefer graphical interfaces

-  ( )  b) Files need to be manipulated

-  ( )  c) Programs need to communicate

-  (x)  d) User programs cannot execute I/O operations directly

  [answer: d]

 Section 2: User Interfaces (8 marks)

 Q9 [1 mark]
 In a Command-Line Interface (CLI), the interpreters are sometimes known as:

- ( )  a) Kernels

- (x)  b) Shells

- ( )  c) APIs

-  ( )  d) System calls

  [answer: b]

 Q10 [2 marks]
 What are the advantages and disadvantages of CLI compared to GUI?
____

 Q11 [1 mark]
 Touchscreen interfaces require new types of interactions. What are gestures used for in touchscreen interfaces?

-  ( )  a) Only for scrolling

-  (x)  b) For actions and selection

-  ( )  c) Only for text entry

-  ( )  d) For voice commands

  [answer: b]

 Q12 [2 marks]
 Describe the difference between a command interpreter that has built-in commands versus one where commands are just names of programs.
____

 Q13 [1 mark]
 Which operating system was the first to use GUI extensively?

- ( )  a) MS-DOS

- ( )  b) UNIX

-  (x)  c) Xerox PARC

- ( )  d) Linux

  [answer: c]

 Q14 [1 mark]
 Modern operating systems typically include:

-  ( )  a) Only CLI

-  ( )  b) Only GUI

-  ( )  c) Either CLI or GUI but not both

-  (x)  d) Both CLI and GUI interfaces

  [answer: d]

Section 3: System Calls (15 marks)

 Q15 [1 mark]
 To access the services of the operating system, the interface is provided by:

-  ( )  a) Library

-  (x)  b) System calls

-  ( )  c) Assembly instructions

- ( )  d) API

  [answer: b]

 Q16 [2 marks]
 What intercepts function calls in the API and invokes the necessary system calls within the operating system?
____

 Q17 [2 marks]
 System calls are made available through an API. What are the advantages of using an API instead of calling system calls directly?
____

 Q18 [2 marks]
 Name THREE common APIs mentioned in the chapter.
____

 Q19 [3 marks]
 What are the three general methods used to pass parameters to the operating system during a system call?
____

 Q20 [2 marks]
 Why do the block and stack methods of parameter passing NOT limit the number or length of parameters being passed, but the register method does?
____

 Q21 [3 marks]
 List the SIX categories of system calls and give one example of each.
____

 Section 4: Operating System Structure (15 marks)

 Q22 [1 mark]
 Which operating system structure(s) allow(s) direct communication among all operating system services?

-  ( )  a) Layered approach

-  ( )  b) Microkernel approach

-  (x)  c) Modular approach

-  ( )  d) All of the above

  [answer: c]

 Q23 [2 marks]
 In the layered approach to OS design, what is the main principle regarding how layers interact?
____

 Q24 [1 mark]
 A microkernel is a kernel that:

-  ( )  a) Contains many components that are optimized to reduce resident memory size

-  ( )  b) Is compressed before loading to reduce resident memory size

-  ( )  c) Is compiled to produce the smallest size possible when stored to disk

-  (x)  d) Is stripped of all nonessential components

  [answer: d]

 Q25 [3 marks]
 What are THREE benefits of the microkernel approach?
____

 Q26 [2 marks]
 How does the modular approach differ from the layered approach? What makes it more flexible?
____

 Q27 [1 mark]
 Linux uses which type of kernel structure?

-  ( )  a) Pure microkernel

-  ( )  b) Pure layered

-  (x)  c) Monolithic plus modular

-  ( )  d) Simple structure

  [answer: c]

 Q28 [2 marks]
 Why are most modern operating systems considered "hybrid" systems?
____

 Q29 [1 mark]
 In microkernel systems, how do client programs communicate with services?

-  ( )  a) Direct function calls

-  (x)  b) Message passing

-  ( )  c) Shared memory only

-  ( )  d) Hardware interrupts

  [answer: b]

 Q30 [2 marks]
 What are the disadvantages of the layered approach?
____

 Section 5: System Programs and Debugging (7 marks)

 Q31 [1 mark]
 System programs are:

-  ( )  a) Part of the kernel

-  ( )  b) Application programs

-  (x)  c) Programs that ship with the OS but are not part of the kernel

-  ( )  d) Hardware controllers

  [answer: c]

 Q32 [2 marks]
 What is the difference between a "core dump" and a "crash dump"?
____

 Q33 [2 marks]
 Explain the difference between "profiling" and "trace listings" in OS debugging.
____

 Q34 [1 mark]
 When an application fails, what file is generated?

-  (x)  a) Core dump file

-  ( )  b) Crash dump file

-  ( )  c) Log file

-  ( )  d) Trace file

  [answer: a]

 Q35 [1 mark]
 Performance tuning can optimize system performance using:

-  ( )  a) Only crash dumps

-  (x)  b) Trace listings and profiling

-  ( )  c) Only core dumps

-  ( )  d) Hardware replacement

  [answer: b]

 Section 6: OS Design, Implementation, and Generation (8 marks)

 Q36 [2 marks]
 What are TWO important principles to consider when designing an operating system?
____

 Q37 [1 mark]
 What are the advantages of implementing an OS in a high-level language like C or C++?

-  ( )  a) Faster execution

-  (x)  b) Easier to understand and debug, more portable

-  ( )  c) Smaller code size

-  ( )  d) Better hardware control

  [answer: b]

 Q38 [2 marks]
 What is SYSGEN (System Generation) and why is it necessary?
____

 Q39 [2 marks]
 What is the difference between mechanism and policy in OS design?
____

 Q40 [1 mark]
 Most operating systems are written in:

-  (x)  a) A combination of assembly and high-level languages

-  ( )  b) Pure assembly language

- ( )  c) Pure C

- ( )  d) Java

  [answer: a]

Section 7: System Boot (5 marks)

 Q41 [1 mark]
 The bootstrap program is typically stored in:

- ( )  a) RAM

-  ( )  b) Hard disk

-  (x)  c) ROM or EPROM (firmware)

-  ( )  d) Cache memory

  [answer: c]

 Q42 [2 marks]
 Describe the boot process from power-on to OS running.
____

 Q43 [2 marks]
 What is the purpose of a boot loader?
____

### Exam Results

Operating Systems (CS 330) - Chapter 2 Examination

Prepared by: Shoug Alomran

 ____ 0/0

## Answer key

- q3: 
  - keywords: protection | mechanism | controlling access | security | defense | attacks | authentication
  - model: Protection involves ensuring that all access to system resources is controlled - it's a mechanism for controlling access of processes or users to resources. Security is the defense of the system against internal and external attacks, including denial-of-service, worms, viruses, identity theft, and theft of service. Protection is about controlling who can access what, while security is about defending against malicious attempts to breach the system.
  - explanation: Protection is internal (within the OS) while Security is external (defending against threats). Protection uses access control mechanisms, while Security uses authentication and encryption.
- q4: 
  - keywords: resource allocation | accounting | protection | security
  - model: Two services for efficient system operation are: 1) Resource allocation - allocating resources to multiple users or jobs running concurrently. 2) Accounting - keeping track of which users use how much and what kinds of computer resources for account billing or accumulating usage statistics.
  - explanation: These services help the OS itself operate efficiently, not directly helping users. Other valid answers include Protection and Security services.
- q5: 
  - keywords: error detection | ensure correct computing | cpu | memory | i/o | hardware | user programs
  - model: Error-detection-ensures-correct-computing-by-detecting-errors-in-the-CPU-and-memory-hardware,-in-I/O-devices,-or-in-user-programs.-Examples-include:-detecting-memory-errors-(parity-errors),-CPU-errors,-I/O-device-failures-(printer-out-of-paper),-and-user-program-errors-(division-by-zero,-illegal-memory-access).
  - explanation: The OS must constantly monitor for hardware and software errors to maintain system stability.
- q6: 
  - keywords: communications | exchange | information | shared memory | message passing | processes
  - model: Communications allows exchange of information between processes executing either on the same computer or on different systems tied together by a network. The two methods are: 1) Shared memory - processes share a region of memory. 2) Message passing - packets of information are moved by the OS between processes.
  - explanation: Shared memory is faster but requires synchronization. Message passing is easier to implement but has more overhead.
- q10: 
  - keywords: cli | gui | faster | expert | user-friendly | mouse | commands | memory
  - model: CLI advantages: Faster for expert users, requires less memory, can automate tasks with scripts, direct and powerful. CLI disadvantages: Difficult for beginners, requires memorizing commands. GUI advantages: User-friendly, intuitive, easy to learn, visual feedback. GUI disadvantages: Requires more memory and processing power, slower for experienced users.
  - explanation: CLI is preferred by system administrators and developers for its power and efficiency, while GUI is better for casual users.
- q12: 
  - keywords: built-in | commands | interpreter | programs | shell | modification | features
  - model: Built-in commands: The command interpreter itself contains the code to execute commands. Adding new features requires modifying the shell. Commands as program names: The interpreter uses the command to identify a file to load and execute. Adding new features doesn't require shell modification - just add new program files.
  - explanation: The second approach (commands as programs) is more flexible and allows easier system extension without modifying the shell.
- q16: 
  - keywords: system call interface | api | intercepts
  - model: The system-call interface intercepts function calls in the API and invokes the necessary system calls within the operating system. It acts as a bridge between the API and the actual OS system calls.
  - explanation: This interface maintains a table indexed by system call numbers and handles the translation from API calls to actual system calls.
- q17: 
  - keywords: portability | programs | easier | operating systems | system calls | different
  - model: Advantages of using an API: 1) Program portability - programs written using an API can work on any system that supports that API, even if the underlying system calls are different. 2) Easier to use - APIs provide a simpler, higher-level interface than raw system calls. 3) The programmer doesn't need to know the details of system call implementation.
  - explanation: APIs abstract away OS-specific details. For example, a program using POSIX API will work on Linux, Mac OS X, and other POSIX-compliant systems without modification.
- q18: 
  - keywords: win32 | posix | java | api
  - model: Three common APIs are: 1) Win32 API for Windows. 2) POSIX API for POSIX-based systems (including virtually all versions of UNIX, Linux, and Mac OS X). 3) Java API for the Java virtual machine (JVM).
  - explanation: These are the three most common APIs mentioned in the textbook. Each provides a standard interface for applications.
- q19: 
  - keywords: registers | block | table | memory | stack | parameters
  - model: Three methods to pass parameters: 1) Pass parameters in registers - simplest but limited by number of registers. 2) Parameters stored in a block or table in memory, and address of block passed as parameter in a register - used by Linux and Solaris. 3) Parameters placed (pushed) onto the stack by the program and popped off the stack by the OS.
  - explanation: The choice depends on the number and complexity of parameters. Registers are fastest but limited, while block and stack methods can handle unlimited parameters.
- q20: 
  - keywords: registers | limited | block | stack | memory | unlimited | number
  - model: Registers are limited in number (typically 8-16 general-purpose registers in modern CPUs). If there are more parameters than available registers, this method cannot be used. Block and stack methods store parameters in memory, which has much larger capacity, so they can accommodate any number and length of parameters.
  - explanation: This-is-why-Linux-and-Solaris-use-the-block/table-method-it's more flexible and can handle complex system calls with many parameters.
- q21: 
  - keywords: 
    0. process control
    1. file management
    2. device management
    3. information maintenance
    4. communications
    5. protection
  - model: Six-categories:-1)-Process-control-create/terminate-process,-load,-execute-(e.g.,-fork(),-exit()).-2)-File-management-create/delete-file,-open,-close,-read,-write-(e.g.,-open(),-read()).-3)-Device-management-request/release-device,-read,-write-(e.g.,-ioctl()).-4)-Information-maintenance-get/set-time-or-date,-get/set-system-data-(e.g.,-getpid(),-time()).-5)-Communications-create/delete-connection,-send/receive-messages-(e.g.,-pipe(),-shmget()).-6)-Protection-control-access-to-resources,-get/set-permissions-(e.g.,-chmod(),-umask()).
  - explanation: These six categories cover all major OS functionality that user programs need to access through system calls.
- q23: 
  - keywords: layer | uses | functions | services | lower-level | below
  - model: In the layered approach, each layer uses functions and services of only lower-level layers. Layer N can only call functions from layers N-1, N-2, etc., never from higher layers. The bottom layer (layer 0) is the hardware, and the highest layer (layer N) is the user interface.
  - explanation: This creates a hierarchy where each layer builds on the functionality of layers below it, making the system easier to debug and verify.
- q25: 
  - keywords: easier | extend | port | reliable | secure | kernel | user
  - model: Three benefits: 1) Easier to extend - adding new services doesn't require modifying the kernel, just adding user-level programs. 2) Easier to port - only the small kernel needs to be modified for different hardware. 3) More reliable and secure - most services run as user-level processes rather than in kernel mode, so their failures won't crash the system.
  - explanation: The microkernel approach minimizes what runs in kernel mode, making the system more stable and maintainable.
- q26: 
  - keywords: modular | call | any | module | flexible | layered | lower
  - model: The modular approach uses an object-oriented design where each core component is separate and each can call any other module through known interfaces. This is more flexible than the layered approach because any module can call any other module, whereas in layered systems, layers can only call lower layers.
  - explanation: Modular design combines benefits of layered (organization) and monolithic (performance) approaches. Modern systems like Linux and Solaris use this.
- q28: 
  - keywords: hybrid | combine | multiple | approaches | performance | security
  - model: Modern operating systems are hybrid because they combine multiple approaches to address performance, security, and usability needs. For example, Linux is mostly monolithic but uses loadable kernel modules. Windows is mostly monolithic but has microkernel features for certain subsystems.
  - explanation: Pure approaches have limitations, so modern OSes mix different design principles to get the best of each approach.
- q30: 
  - keywords: difficult | define | layers | less efficient | overhead | performance
  - model: Disadvantages of layered approach: 1) Difficult to appropriately define the various layers and their functionality. 2) Less efficient than other approaches because each layer adds overhead - a user program request must pass through multiple layers before reaching hardware. 3) Performance impact from crossing multiple layers.
  - explanation: The strict layering, while good for structure, creates performance penalties as requests must traverse many layers.
- q32: 
  - keywords: core dump | application | process | memory | crash dump | kernel | operating system
  - model: A core dump file captures the memory of a process when an application fails. A crash dump file contains kernel memory when the operating system itself fails. Core dumps are for application debugging, crash dumps are for OS debugging.
  - explanation: Core dumps help developers debug application failures, while crash dumps help OS developers diagnose system crashes.
- q33: 
  - keywords: profiling | periodic sampling | statistical | trace | recorded | activities
  - model: Profiling is periodic sampling of the instruction pointer to look for statistical trends - it shows which parts of code are executed most frequently. Trace listings are recordings of activities, showing the sequence of operations that occurred. Profiling shows WHERE time is spent, traces show WHAT happened.
  - explanation: Profiling is used for performance optimization, while traces help understand program behavior and find bugs.
- q36: 
  - keywords: mechanism | policy | separation | user goals | system goals
  - model: Two-important-principles:-1)-Separation-of-mechanism-and-policy-mechanisms-determine-HOW-to-do-something,-policies-determine-WHAT-will-be-done.-2)-Consider-both-user-goals-(convenient,-easy-to-use,-reliable,-safe,-fast)-and-system-goals-(easy-to-design/implement/maintain,-flexible,-reliable,-efficient).
  - explanation: Separating mechanism from policy allows the system to be flexible - policies can change without changing mechanisms.
- q38: 
  - keywords: sysgen | system generation | configure | hardware | specific system
  - model: SYSGEN (System Generation) is the process of configuring or generating an operating system for a specific computer site. It's necessary because each computer system has different hardware configurations (amount of memory, devices present, etc.), and the OS needs to be configured to match the specific hardware it will run on.
  - explanation: SYSGEN asks questions about the hardware configuration and creates a customized OS image for that specific system.
- q39: 
  - keywords: mechanism | how | policy | what | separation | flexible
  - model: Mechanism determines HOW to do something (implementation details). Policy determines WHAT will be done (decisions, strategies). Example: A mechanism might provide priority scheduling capabilities, while policy decides which processes get what priorities. Separating them allows flexibility - you can change policies without changing mechanisms.
  - explanation: This separation is crucial for OS design flexibility. For example, the timer mechanism can be used for different scheduling policies.
- q42: 
  - keywords: bootstrap | rom | eprom | firmware | initialize | kernel | load | execute
  - model: Boot-process:-1)-Power-on-the-computer.-2)-Bootstrap-program-(stored-in-ROM/EPROM/firmware)-is-executed.-3)-Bootstrap-initializes-all-aspects-of-system-(CPU-registers,-device-controllers,-memory).-4)-Bootstrap-loads-the-OS-kernel-from-disk-into-memory.-5)-Kernel-starts-executing.-6)-Kernel-initializes-services-and-loads-system-programs.-7)-System-is-ready-for-user-interaction.
  - explanation: The bootstrap is crucial because when power is first applied, there's no program in RAM to execute - it must come from non-volatile ROM.
- q43: 
  - keywords: boot loader | load | kernel | disk | memory | locate | start
  - model: A boot loader's purpose is to locate the operating system kernel on disk, load it into memory, and start its execution. It knows how to access the file system to find the kernel file and how to set up the initial environment for the OS to run.
  - explanation: Boot loaders like GRUB (Linux) or Windows Boot Manager handle the transition from firmware to OS, including selecting which OS to boot in multi-boot systems.

- q1: Resource Allocation is a service for efficient SYSTEM operation, not directly for users. The other three are user-helping services.
- q2: Accounting-tracks-resource-usage-for-billing/statistics-it's explicitly mentioned in the chapter as keeping track of 'which users use how much'.
- q7: File-system manipulation specifically handles file operations like read, write, create, and delete.
- q8: User-programs-run-in-user-mode-and-cannot-directly-access-I/O-devices-they-need-OS-services.
- q9: Shells are command interpreters - examples include bash, csh, ksh on UNIX systems.
- q11: Gestures in touchscreen interfaces are used for actions and selection - swiping, pinching, tapping, etc.
- q13: Xerox PARC invented the GUI in the early 1970s, which later inspired Apple's Macintosh.
- q14: Modern OSes provide both interfaces - e.g., Windows has GUI with command prompt, Linux has GUI with terminal.
- q15: System calls are the programming interface to OS services - they're the fundamental way to access OS functionality.
- q22: Modular approach allows modules to call any other module. Layered only allows calling lower layers, microkernel requires message passing.
- q24: A microkernel removes all nonessential components from the kernel and implements them as user-level programs.
- q27: Linux uses a monolithic kernel structure but with loadable kernel modules for flexibility.
- q29: Microkernels use message passing for communication since services run as separate user-level processes.
- q31: System programs ship with the OS but aren't part of the kernel - examples: compilers, text editors, file management programs.
- q34: Core dumps are generated when an application fails and capture the process memory for debugging.
- q35: Performance tuning uses trace listings (recording activities) and profiling (sampling to find bottlenecks).
- q37: High-level languages make OS code easier to write, understand, debug, and port to different hardware.
- q40: Most-OSes-use-assembly-for-low-level-hardware-access-(boot-code,-interrupt-handlers)-and-C/C++-for-higher-level-functionality.
- q41: Bootstrap-is-in-ROM/EPROM-(firmware)-because-it-must-be-available-when-power-is-first-applied-(RAM-is-empty).
