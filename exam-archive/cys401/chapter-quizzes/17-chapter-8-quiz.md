# CYS401 | Chapter 8 Quiz

Course: CYS401  
Source: docs/academics/cybersecurity/cys401/exams/17-chapter-8-quiz/chapter-8-quiz.html

## Paper

CYS401 · Fundamentals of Cybersecurity

### Chapter 8 Quiz

 Practice quiz · Security Vulnerabilities, Threats and Countermeasures · 25 questions

 Hardware and memory protection, firmware, client and server protection, databases, cloud, IoT, web, mobile and operating system mechanisms.

 Answered 0 of 25 · Correct 0

### Part A · Hardware, memory and firmware
 Choose the best option

Q1

 In which type of multiprocessing does each processor have its own operating system and memory?

( )  a)Multitasking

( )  b)Multithreading

( )  c)Massive Parallel Processing (MPP)

( )  d)Symmetric Multi Processor (SMP)

Q2

 In the protection ring model, which code has the highest privilege?

( )  a)Code in the outermost ring

( )  b)User-mode applications

( )  c)All rings are equal after a system call

( )  d)Code in the innermost ring, the kernel

Q3

 In which operating state must all access requests be checked against credentials before being granted or denied?

( )  a)Running state

( )  b)Supervisory state

( )  c)Ready state

( )  d)Problem state

Q4

Match each mechanism to what it does.

 Randomizes memory addresses so attackers cannot easily locate target code
  [choose: Choose… / ASLR / DEP / MMU / Protection Keys (MPK) / Paging and segmentation]

Marks memory regions as non-executable
  [choose: Choose… / ASLR / DEP / MMU / Protection Keys (MPK) / Paging and segmentation]

 Translates virtual addresses to physical ones and checks access permissions
  [choose: Choose… / ASLR / DEP / MMU / Protection Keys (MPK) / Paging and segmentation]

 Assigns a numeric key to memory blocks for fast permission changes
  [choose: Choose… / ASLR / DEP / MMU / Protection Keys (MPK) / Paging and segmentation]

 Divides memory into chunks with specific read, write or execute rights
  [choose: Choose… / ASLR / DEP / MMU / Protection Keys (MPK) / Paging and segmentation]

Q5

 A backup is kept physically separated from the network so that an online attacker cannot reach it. What is this called?

( )  a)Air-gapping

( )  b)Full-disk encryption

( )  c)Object locking

( )  d)Port control

Q6

 Ransomware reaches a backup server but cannot encrypt or delete the stored copies, because they are read-only. Which protection is working?

( )  a)ASLR

( )  b)Multithreading

( )  c)Immutable backups

( )  d)Data masking

Q7

 Where is the BIOS usually stored, and what is updating it called?

( )  a)On a hard disk; patching the kernel

( )  b)On an EEPROM chip; flashing the BIOS

( )  c)On a RAM module; flashing the BIOS

( )  d)On an EEPROM chip; phlashing the BIOS

Q8

 The interface that has been used since 2011 to replace the BIOS is ______.

  ____

### Part B · Systems, cloud and the web
 Choose the best option

Q9

 Which control protects web applications specifically against SQL injection and cross-site scripting?

( )  a)A degausser

( )  b)Secure cookie attributes alone

( )  c)A Web Application Firewall

( )  d)Load balancing

Q10

 A malicious website delivers code to a vulnerable browser on an employee's laptop. What is this?

( )  a)A client-side attack

( )  b)A server-side data flow failure

( )  c)SQL injection

( )  d)A hypervisor escape

Q11

 Developers copy production customer data to a test environment, but hide the sensitive fields first. Which practice is this?

( )  a)Least privilege

( )  b)Object locking

( )  c)Vulnerability scanning

( )  d)Data masking

Q12

 Under the shared responsibility model, which task belongs to the customer?

( )  a)Securing the provider's physical data centers

( )  b)Securing their data, apps and access

( )  c)Securing the provider's global network

( )  d)Maintaining the underlying cloud hardware

Q13

 What do the slides call the leading cause of cloud breaches?

( )  a)Overuse of encryption

( )  b)Elasticity

( )  c)Hardware failure at the provider

( )  d)Misconfigurations

Q14

 Which component creates, manages and operates virtual machines?

( )  a)The hypervisor

( )  b)The WAF

( )  c)The MMU

( )  d)CSPM

Q15

 Why should IoT devices sit on a separate network?

( )  a)So that they can use default passwords safely

( )  b)So that firmware updates are no longer necessary

( )  c)So that their traffic does not need any monitoring

( )  d)So a compromised device cannot reach other systems

Q16

 Match each web threat to its mitigation from the slides.

SQL injection
  [choose: Choose… / Validating and sanitizing user input / Escaping user-provided content / DDoS mitigation services / Strict authentication mechanisms]

Cross-site scripting
  [choose: Choose… / Validating and sanitizing user input / Escaping user-provided content / DDoS mitigation services / Strict authentication mechanisms]

Traffic flood against servers
  [choose: Choose… / Validating and sanitizing user input / Escaping user-provided content / DDoS mitigation services / Strict authentication mechanisms]

Broken access control
  [choose: Choose… / Validating and sanitizing user input / Escaping user-provided content / DDoS mitigation services / Strict authentication mechanisms]

### Part C · Mobile and operating systems
 Choose or answer in your own words

Q17

 An organization allows only approved apps to run on devices, and blocks everything else by default. What is this?

( )  a)Storage segmentation

( )  b)Application whitelisting

( )  c)Blacklisting

( )  d)Geotagging

Q18

 A company buys phones and lets staff also use them personally. Which model is this?

( )  a)COPE

( )  b)VDI

( )  c)CYOD

( )  d)BYOD

Q19

 A BYOD phone is lost and holds both personal photos and company files. Which BYOD concern is raised by the question of whether to remote wipe it?

( )  a)Onboarding and offboarding

( )  b)Data ownership

( )  c)Antivirus management

( )  d)Support ownership

Q20

 Where do most cryptosystem failures come from, according to the mobile application security slide?

( )  a)Screen locks

( )  b)GPS accuracy

( )  c)The algorithms themselves

( )  d)Key management

Q21

 Match each operating system protection mechanism to its description.

 A structure similar to the ring model used for operating modes
  [choose: Choose… / Layering / Abstraction / Data hiding / Process isolation / Hardware segmentation]

Access rights are assigned to groups of objects
  [choose: Choose… / Layering / Abstraction / Data hiding / Process isolation / Hardware segmentation]

 Objects are placed in security containers away from subjects without a need to know
  [choose: Choose… / Layering / Abstraction / Data hiding / Process isolation / Hardware segmentation]

 The OS gives each process separate memory for instructions and data
  [choose: Choose… / Layering / Abstraction / Data hiding / Process isolation / Hardware segmentation]

Separation is enforced by physical hardware controls
  [choose: Choose… / Layering / Abstraction / Data hiding / Process isolation / Hardware segmentation]

Q22

 The policy mechanism requiring a task to be assigned to more than one person is separation of ______.

  ____

Q23

 List three key protection strategies for input/output devices and explain why they matter.

____

Q24

 Compare memory protection in hardware and in software, and explain why it is needed.

____

Q25

 Explain three concerns a BYOD policy must address.

____

 ____ 0/0

## Questions with answers (14)

Answer numbers count from 0, matching the numbered options.

### 1

0. Randomizes memory addresses so attackers cannot easily locate target code
1. ASLR
2. Address Space Layout Randomization.

### 2

0. Marks memory regions as non-executable
1. DEP
2. Data Execution Prevention stops malware running code from those regions.

### 3

0. Translates virtual addresses to physical ones and checks access permissions
1. MMU
2. This is the hardware mechanism inside the CPU.

### 4

0. Assigns a numeric key to memory blocks for fast permission changes
1. Protection Keys (MPK)
2. Memory Protection Keys.

### 5

0. Divides memory into chunks with specific read, write or execute rights
1. Paging and segmentation
2. Rights are applied per chunk.

### 6

0. SQL injection
1. Validating and sanitizing user input
2. Stops attackers manipulating database queries.

### 7

0. Cross-site scripting
1. Escaping user-provided content
2. Stops injected scripts running in trusted pages.

### 8
Traffic flood against servers | DDoS mitigation services | Absorbs or filters the traffic.

### 9

0. Broken access control
1. Strict authentication mechanisms
2. Prevents unauthorized access to accounts or data.

### 10

0. A structure similar to the ring model used for operating modes
1. Layering
2. Levels of access are arranged in rings.

### 11

0. Access rights are assigned to groups of objects
1. Abstraction
2. Groups are managed rather than each object.

### 12

0. Objects are placed in security containers away from subjects without a need to know
1. Data hiding
2. Important in multilevel secure systems.

### 13

0. The OS gives each process separate memory for instructions and data
1. Process isolation
2. Separation is logical and imposed by the OS.

### 14

0. Separation is enforced by physical hardware controls
1. Hardware segmentation
2. Like process isolation, but in hardware.

## Answer key

- q1: 
  - type: mcq
  - options: 
    0. Multitasking
    1. Multithreading
    2. Massive Parallel Processing (MPP)
    3. Symmetric Multi Processor (SMP)
  - correct: 2
  - why: SMP shares an OS and memory across all processors, while MPP gives each processor its own.
  - wrong: 
    - 0: Multitasking handles two or more tasks at the same time, not separate OS copies.
    - 1: Multithreading runs concurrent program parts on a single processor.
    - 3: SMP processors share one OS and memory.
- q2: 
  - type: mcq
  - options: 
    0. Code in the outermost ring
    1. User-mode applications
    2. All rings are equal after a system call
    3. Code in the innermost ring, the kernel
  - correct: 3
  - why: The deeper inside the circle, the higher the privilege level of the code in that ring.
  - wrong: 
    - 0: Privilege rises as you move inward.
    - 1: User mode is less privileged and must use mediated access.
    - 2: A system call is mediated access. It does not equalize privilege.
- q3: 
  - type: mcq
  - options: Running state | Supervisory state | Ready state | Problem state
  - correct: 3
  - why: In the problem (user) state, privileges are low and access is limited based on authorization.
  - wrong: 
    - 0: Running is a process state, not an operating state.
    - 1: Supervisory state is privileged and can execute all instructions.
    - 2: Ready is also a process state.
- q4: 
  - type: match
  - options: ASLR | DEP | MMU | Protection Keys (MPK) | Paging and segmentation
  - items: 
    0. 0. Randomizes memory addresses so attackers cannot easily locate target code
       1. ASLR
       2. Address Space Layout Randomization.
    1. 0. Marks memory regions as non-executable
       1. DEP
       2. Data Execution Prevention stops malware running code from those regions.
    2. 0. Translates virtual addresses to physical ones and checks access permissions
       1. MMU
       2. This is the hardware mechanism inside the CPU.
    3. 0. Assigns a numeric key to memory blocks for fast permission changes
       1. Protection Keys (MPK)
       2. Memory Protection Keys.
    4. 0. Divides memory into chunks with specific read, write or execute rights
       1. Paging and segmentation
       2. Rights are applied per chunk.
- q5: 
  - type: mcq
  - options: Air-gapping | Full-disk encryption | Object locking | Port control
  - correct: 0
  - why: Air-gapping maintains physical separation between secondary storage and the network, isolating backups from cyber-attacks.
  - wrong: 
    - 1: Encryption protects confidentiality, but the disk can still be reached.
    - 2: Object locking makes copies read-only but does not need physical separation.
    - 3: Port control disables unused connection ports on devices.
- q6: 
  - type: mcq
  - options: ASLR | Multithreading | Immutable backups | Data masking
  - correct: 2
  - why: Immutable backups and object locking create read-only copies that cannot be modified, encrypted or deleted by ransomware.
  - wrong: 
    - 0: ASLR protects memory addresses.
    - 1: This is an execution type, not a protection.
    - 3: Masking hides sensitive data in non-production environments.
- q7: 
  - type: mcq
  - options: 
    0. On a hard disk; patching the kernel
    1. On an EEPROM chip; flashing the BIOS
    2. On a RAM module; flashing the BIOS
    3. On an EEPROM chip; phlashing the BIOS
  - correct: 1
  - why: The BIOS is usually stored on an EEPROM chip. A legitimate update is flashing, and malicious code being embedded this way is phlashing.
  - wrong: 
    - 0: The BIOS sits on a chip and is not updated through the kernel.
    - 2: RAM is volatile. The BIOS must survive power loss.
    - 3: Phlashing is the malicious act of embedding code into the BIOS.
- q8: 
  - type: fill
  - accept: uefi | unified extensible firmware interface
  - answer: UEFI (Unified Extensible Firmware Interface)
  - why: UEFI is a more advanced interface between the hardware and the operating system.
- q9: 
  - type: mcq
  - options: A degausser | Secure cookie attributes alone | A Web Application Firewall | Load balancing
  - correct: 2
  - why: A WAF protects against application-layer attacks such as SQL injection and XSS, and filters HTTP traffic between web apps and the internet.
  - wrong: 
    - 0: A degausser sanitizes magnetic media.
    - 1: HttpOnly, Secure and SameSite are client-side measures and do not stop SQL injection.
    - 3: Load balancing manages data flow and availability.
- q10: 
  - type: mcq
  - options: A client-side attack | A server-side data flow failure | SQL injection | A hypervisor escape
  - correct: 0
  - why: A client-side attack is any attack able to harm a client, and a malicious site sending code to a vulnerable browser is the slides' example.
  - wrong: 
    - 1: The harm lands on the client, not on a server's data flow.
    - 2: SQL injection manipulates database queries on the server side.
    - 3: Nothing here involves virtual machines.
- q11: 
  - type: mcq
  - options: Least privilege | Object locking | Vulnerability scanning | Data masking
  - correct: 3
  - why: Data masking hides sensitive data in non-production environments.
  - wrong: 
    - 0: Least privilege limits who has access rather than hiding field values.
    - 1: Object locking makes stored copies read-only.
    - 2: Scanning tests for weaknesses.
- q12: 
  - type: mcq
  - options: 
    0. Securing the provider's physical data centers
    1. Securing their data, apps and access
    2. Securing the provider's global network
    3. Maintaining the underlying cloud hardware
  - correct: 1
  - why: The CSP secures the infrastructure ("of" the cloud), and the customer secures data, applications and access ("in" the cloud).
  - wrong: 
    - 0: That is part of securing the infrastructure, which the provider does.
    - 2: This is also security "of" the cloud.
    - 3: That is the provider's infrastructure.
- q13: 
  - type: mcq
  - options: Overuse of encryption | Elasticity | Hardware failure at the provider | Misconfigurations
  - correct: 3
  - why: Misconfigurations, where services are improperly secured, are the leading cause. Others listed are account hijacking, insecure APIs and insider threats.
  - wrong: 
    - 0: Encryption is a recommended protection.
    - 1: Elasticity is a benefit, the ability to scale up or down.
    - 2: This is not named as a leading cause.
- q14: 
  - type: mcq
  - options: The hypervisor | The WAF | The MMU | CSPM
  - correct: 0
  - why: The hypervisor, or virtual machine monitor, is the virtualization component that creates, manages and operates VMs.
  - wrong: 
    - 1: The WAF filters web traffic.
    - 2: The MMU translates memory addresses.
    - 3: Cloud Security Posture Management monitors configurations.
- q15: 
  - type: mcq
  - options: 
    0. So that they can use default passwords safely
    1. So that firmware updates are no longer necessary
    2. So that their traffic does not need any monitoring
    3. So a compromised device cannot reach other systems
  - correct: 3
  - why: Compromised IoT devices can act as gateways to more sensitive networks, so network segmentation isolates them.
  - wrong: 
    - 0: The slides say to change default passwords immediately.
    - 1: Firmware must still be updated regularly.
    - 2: Segmentation limits the blast radius and does not replace monitoring.
- q16: 
  - type: match
  - options: 
    0. Validating and sanitizing user input
    1. Escaping user-provided content
    2. DDoS mitigation services
    3. Strict authentication mechanisms
  - items: 
    0. 0. SQL injection
       1. Validating and sanitizing user input
       2. Stops attackers manipulating database queries.
    1. 0. Cross-site scripting
       1. Escaping user-provided content
       2. Stops injected scripts running in trusted pages.
    2. Traffic flood against servers | DDoS mitigation services | Absorbs or filters the traffic.
    3. 0. Broken access control
       1. Strict authentication mechanisms
       2. Prevents unauthorized access to accounts or data.
- q17: 
  - type: mcq
  - options: Storage segmentation | Application whitelisting | Blacklisting | Geotagging
  - correct: 1
  - why: Whitelisting prohibits unauthorized software from executing: deny by default and allow by exception.
  - wrong: 
    - 0: Storage segmentation separates data types on a device.
    - 2: Blacklisting allows by default and denies by exception.
    - 3: Geotagging records location.
- q18: 
  - type: mcq
  - options: COPE | VDI | CYOD | BYOD
  - correct: 0
  - why: COPE means Company Owned, Personally Enabled.
  - wrong: 
    - 1: VDI hosts a virtual desktop rather than a personal device model.
    - 2: CYOD has the employee choosing from a set of devices.
    - 3: With BYOD the employee owns the device.
- q19: 
  - type: mcq
  - options: Onboarding and offboarding | Data ownership | Antivirus management | Support ownership
  - correct: 1
  - why: Personal and business data mix on the device, and not all devices can segment them, so a remote wipe raises data ownership issues.
  - wrong: 
    - 0: That concerns how devices enter and leave the program.
    - 2: That concerns which scanners must be installed.
    - 3: That concerns who repairs or replaces the device.
- q20: 
  - type: mcq
  - options: Screen locks | GPS accuracy | The algorithms themselves | Key management
  - correct: 3
  - why: Most failures of a cryptosystem are based on key management rather than on the algorithms.
  - wrong: 
    - 0: Screen locks are a device feature unrelated to cryptosystem design.
    - 1: Location accuracy has nothing to do with cryptosystems.
    - 2: The slide says failures are based on key management rather than algorithms.
- q21: 
  - type: match
  - options: Layering | Abstraction | Data hiding | Process isolation | Hardware segmentation
  - items: 
    0. 0. A structure similar to the ring model used for operating modes
       1. Layering
       2. Levels of access are arranged in rings.
    1. 0. Access rights are assigned to groups of objects
       1. Abstraction
       2. Groups are managed rather than each object.
    2. 0. Objects are placed in security containers away from subjects without a need to know
       1. Data hiding
       2. Important in multilevel secure systems.
    3. 0. The OS gives each process separate memory for instructions and data
       1. Process isolation
       2. Separation is logical and imposed by the OS.
    4. 0. Separation is enforced by physical hardware controls
       1. Hardware segmentation
       2. Like process isolation, but in hardware.
- q22: 
  - type: fill
  - accept: duties | duty
  - answer: duties
  - why: Separation of duties sits alongside least privilege and accountability among the policy mechanisms.
- q23: 
  - type: short
  - concepts: 
    0. physical | lock | surveillance | badge | port | usb
    1. update | patch | firmware | driver
    2. segment | encrypt | tls | authentication | validation
  - answer: Physical security and port control, such as locks and disabling unused USB ports, prevent tampering and malware insertion. Firmware and driver updates patch vulnerabilities. Network segmentation stops one compromised peripheral from affecting the main network, and TLS encryption protects data moving between devices.
  - why: Any three from the slide are fine. Those listed are physical security, port control, software updates, authentication, network segmentation, encryption and input validation.
- q24: 
  - type: short
  - concepts: 
    0. mmu | memory management unit | hardware
    1. kernel | software | operating system | os
    2. process | another | interfere | isolat
  - answer: In hardware, the Memory Management Unit in the CPU translates virtual addresses to physical ones and enforces access permissions in real time. In software, the OS kernel allocates and protects memory spaces. It is needed so one process cannot access another's memory, preventing data corruption, crashes and unauthorized data access.
  - why: Name the hardware part and the software part, then say what would go wrong without them.
- q25: 
  - type: short
  - concepts: 
    0. data ownership | ownership | wipe
    1. support | patch | update | antivirus
    2. forensic | privacy | onboarding | offboarding
  - answer: Data ownership: personal and business data mix, which complicates remote wiping. Patch and antivirus management: the policy must say who updates the device and which scanners are required. Privacy and forensics: the user often loses some privacy, and the policy must cover investigations involving personal devices.
  - why: Any three listed concerns work, as long as you explain each: data ownership, support ownership, patch management, antivirus management, forensics, privacy, onboarding and offboarding.
