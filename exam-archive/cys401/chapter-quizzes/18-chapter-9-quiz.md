# CYS401 | Chapter 9 Quiz

Course: CYS401  
Source: docs/academics/cybersecurity/cys401/exams/18-chapter-9-quiz/chapter-9-quiz.html

## Paper

CYS401 · Fundamentals of Cybersecurity

### Chapter 9 Quiz

 Practice quiz · ICS/SCADA System Security for CPS · 26 questions

 Cyber-physical systems, IT versus OT, the Purdue model, SCADA components and protocols, threats and challenges, security objectives, requirements and governance.

 Answered 0 of 26 · Correct 0

### Part A · Foundations and architecture
 Choose the best option

Q1

 What makes cyber-physical systems different from ordinary ICT, according to the slides?

( )  a)They only process financial data for utility companies

( )  b)They never use networks to reach their controllers

( )  c)They are limited to wearable and consumer devices

( )  d)Embedded processors reach the physical world via sensors and actuators

Q2

Why is securing ICS/SCADA especially critical?

( )  a)It is always directly exposed to home users

( )  b)It has more frequent updates than IT systems

( )  c)An attack can cause physical hazards to life and safety

( )  d)Its data is more valuable to advertisers

Q3

Which statement correctly contrasts IT and OT?

( )  a)IT focuses on physical processes; OT focuses on data processing

( )  b)OT has short lifecycles and frequent patching

( )  c)IT and OT share identical priorities

( )  d)OT puts availability first; IT puts confidentiality first

Q4

Match each Purdue level to what sits there.

Physical process
  [choose: Choose… / Level 0 / Level 1 / Level 2 / Level 3 / Level 4 / Level 5]

Sensors and actuators
  [choose: Choose… / Level 0 / Level 1 / Level 2 / Level 3 / Level 4 / Level 5]

PLCs and RTUs
  [choose: Choose… / Level 0 / Level 1 / Level 2 / Level 3 / Level 4 / Level 5]

SCADA and HMI
  [choose: Choose… / Level 0 / Level 1 / Level 2 / Level 3 / Level 4 / Level 5]

Enterprise IT systems
  [choose: Choose… / Level 0 / Level 1 / Level 2 / Level 3 / Level 4 / Level 5]

Cloud and external networks
  [choose: Choose… / Level 0 / Level 1 / Level 2 / Level 3 / Level 4 / Level 5]

Q5

 Which component is called the heart of the SCADA system, initiating all communication and collecting data?

( )  a)Remote Terminal Unit (RTU)

( )  b)Master Terminal Unit (MTU)

( )  c)Actuator

( )  d)OPC server

Q6

 A rugged industrial computer watches sensor inputs and changes actuator outputs according to its custom programming. What is it?

( )  a)An HMI

( )  b)A PLC

( )  c)A historian server

( )  d)A modem

Q7

 Which device collects information from field sensors, sends it to the MTU and carries out control commands from the MTU?

( )  a)IED

( )  b)HMI

( )  c)OPC server

( )  d)RTU

Q8

What does OPC stand for in the slides?

( )  a)Open Protocol for Controllers

( )  b)Operator Process Console

( )  c)OLE for Process Control

( )  d)Online PLC Communication

Q9

 Which network topology is mostly recommended for critical control applications?

( )  a)A shared public network

( )  b)A single point-to-point link

( )  c)Redundant topology

( )  d)A dial-up modem chain

Q10

 Match each SCADA protocol to its default port from the slides.

Modbus
  [choose: Choose… / 502 / 20000 / 2222 / 34980]

DNP3
  [choose: Choose… / 502 / 20000 / 2222 / 34980]

EtherNet/IP
  [choose: Choose… / 502 / 20000 / 2222 / 34980]

EtherCAT
  [choose: Choose… / 502 / 20000 / 2222 / 34980]

Q11

 Which protocol has the highest security rating because it is encrypted and authenticated?

( )  a)DNP3

( )  b)Modbus

( )  c)Dial-up

( )  d)OPC UA

### Part B · Vulnerabilities, threats and objectives
 Choose or fill in

Q12

 A contractor accidentally misconfigures a controller through lack of knowledge. What kind of threat is this?

( )  a)Purposeful

( )  b)Unintentional

( )  c)Electronic terrorism

( )  d)Industrial espionage

Q13

Which is listed as a purposeful threat?

( )  a)An annoyed employee carrying out sabotage

( )  b)An earthquake damaging a substation

( )  c)A device crashing through machine failure

( )  d)A careless contractor

Q14

 What is the priority order of security objectives in ICS/SCADA?

( )  a)Availability, integrity, confidentiality

( )  b)Confidentiality, integrity, availability

( )  c)Availability, confidentiality, integrity

( )  d)Integrity, confidentiality, availability

Q15

 Why is confidentiality ranked lower in ICS/SCADA?

( )  a)Encryption is banned in industrial systems

( )  b)Integrity already includes confidentiality

( )  c)Field data is state-based and valid only briefly

( )  d)Attackers cannot read sensor traffic

Q16

 A plant moves from full automation, to emergency operation with operators involved, to full manual status. Which objective does this meet?

( )  a)Configuration hardening

( )  b)Application whitelisting

( )  c)Data masking

( )  d)Systematic degradation

Q17

 Why can't security teams simply run a standard penetration test on an active ICS network?

( )  a)PLCs have no network connection at all

( )  b)Live production cannot be tested without risking operations

( )  c)Penetration testing is only legal in IT environments

( )  d)OT systems are patched too often for tests to stay valid

Q18

 Which tool uses passive, behavior-based monitoring to detect abnormal activity on SCADA networks without affecting operations?

( )  a)Application whitelisting

( )  b)A dial-up modem

( )  c)A mantrap

( )  d)NDR

Q19

 Which physical technique is recommended for controlling entry to ICS/SCADA facilities?

( )  a)A shared operator account

( )  b)An open-access lobby

( )  c)A mantrap

( )  d)A leased line

Q20

What does hardening an ICS/SCADA system involve?

( )  a)Adding as many services as possible for redundancy

( )  b)Removing idle components and configuring securely

( )  c)Disabling all patches for stability

( )  d)Publishing configuration settings to vendors

Q21

 Smart substation devices, such as electronic circuit breakers and power monitors, are called ______.

  ____

Q22

 Security information and event management is abbreviated as ______.

  ____

### Part C · Written answers
 Answer in your own words

Q23

 Why does governance of ICS/SCADA often have security gaps?

( )  a)Separate OT and IT departments blur responsibility

( )  b)Laws forbid IT staff from working with OT

( )  c)IT staff manage every field device directly

( )  d)OT devices have no owners at all

Q24

 Give three reasons why ICS/SCADA systems are vulnerable or hard to protect.

____

Q25

 Explain the four main components of the ICS/SCADA infrastructure.

____

Q26

 Compare traditional SCADA with AI-integrated SCADA on two features.

____

 ____ 0/0

## Questions with answers (10)

Answer numbers count from 0, matching the numbered options.

### 1
Physical process | Level 0 | The real-world process itself.

### 2
Sensors and actuators | Level 1 | Field instruments.

### 3
PLCs and RTUs | Level 2 | Local controllers.

### 4
SCADA and HMI | Level 3 | Supervisory control.

### 5
Enterprise IT systems | Level 4 | Business systems.

### 6
Cloud and external networks | Level 5 | Outside the enterprise.

### 7
Modbus | 502 | Modbus has no encryption or authentication.

### 8
DNP3 | 20000 | DNP3 supports secure authentication.

### 9
EtherNet/IP | 2222 | A common industrial protocol.

### 10
EtherCAT | 34980 | Another industrial protocol.

## Answer key

- q1: 
  - type: mcq
  - options: 
    0. They only process financial data for utility companies
    1. They never use networks to reach their controllers
    2. They are limited to wearable and consumer devices
    3. Embedded processors reach the physical world via sensors and actuators
  - correct: 3
  - why: CPSs are collections of ICT and embedded microprocessors connected to the physical world through sensors and actuators.
  - wrong: 
    - 0: CPS applications include grids, water, oil and transport.
    - 1: CPS and SCADA use many communication networks.
    - 2: The slides use critical infrastructure like the smart grid.
- q2: 
  - type: mcq
  - options: 
    0. It is always directly exposed to home users
    1. It has more frequent updates than IT systems
    2. An attack can cause physical hazards to life and safety
    3. Its data is more valuable to advertisers
  - correct: 2
  - why: Attacks can cause physical hazards to CPS applications, which might affect human life, national safety or the economy.
  - wrong: 
    - 0: The slides do not make this claim.
    - 1: OT allows limited downtime, so patching is slower.
    - 3: The concern is physical consequences, not advertising value.
- q3: 
  - type: mcq
  - options: 
    0. IT focuses on physical processes; OT focuses on data processing
    1. OT has short lifecycles and frequent patching
    2. IT and OT share identical priorities
    3. OT puts availability first; IT puts confidentiality first
  - correct: 3
  - why: IT focuses on data processing with confidentiality first, frequent updates and short lifecycles. OT focuses on physical processes with availability and safety first.
  - wrong: 
    - 0: These are reversed.
    - 1: OT has long lifecycles and limited downtime.
    - 2: The slides set them in direct contrast.
- q4: 
  - type: match
  - options: Level 0 | Level 1 | Level 2 | Level 3 | Level 4 | Level 5
  - items: 
    0. Physical process | Level 0 | The real-world process itself.
    1. Sensors and actuators | Level 1 | Field instruments.
    2. PLCs and RTUs | Level 2 | Local controllers.
    3. SCADA and HMI | Level 3 | Supervisory control.
    4. Enterprise IT systems | Level 4 | Business systems.
    5. Cloud and external networks | Level 5 | Outside the enterprise.
- q5: 
  - type: mcq
  - options: Remote Terminal Unit (RTU) | Master Terminal Unit (MTU) | Actuator | OPC server
  - correct: 1
  - why: The MTU can be a dedicated computer, a PLC or a server. It communicates with field RTUs, stores data and gives operators interfaces.
  - wrong: 
    - 0: RTUs operate in the field and send data to the MTU.
    - 2: Actuators take action in the field.
    - 3: An OPC server is a software interface to industrial hardware.
- q6: 
  - type: mcq
  - options: An HMI | A PLC | A historian server | A modem
  - correct: 1
  - why: A PLC is a rugged industrial computer that makes logic-based decisions from its inputs to control its outputs.
  - wrong: 
    - 0: An HMI gives the operator a graphical view.
    - 2: A historian stores process data.
    - 3: A modem provides a communication link.
- q7: 
  - type: mcq
  - options: IED | HMI | OPC server | RTU
  - correct: 3
  - why: An RTU gathers information from field sites, sends it to the MTU, and controls actuators according to the commands it receives.
  - wrong: 
    - 0: IEDs are smart substation devices such as electronic breakers.
    - 1: The HMI is the operator's display in the control room.
    - 2: OPC enables Windows software to talk to industrial hardware.
- q8: 
  - type: mcq
  - options: 
    0. Open Protocol for Controllers
    1. Operator Process Console
    2. OLE for Process Control
    3. Online PLC Communication
  - correct: 2
  - why: OPC means OLE (object linking and embedding) for Process Control, allowing Windows software to communicate with industrial hardware.
  - wrong: 
    - 0: This is not the expansion given.
    - 1: This is not the expansion given.
    - 3: This is not the expansion given.
- q9: 
  - type: mcq
  - options: 
    0. A shared public network
    1. A single point-to-point link
    2. Redundant topology
    3. A dial-up modem chain
  - correct: 2
  - why: The topology depends on the application, but redundancy is mostly recommended for critical control.
  - wrong: 
    - 0: Exposing OT to public networks is a listed challenge.
    - 1: A single link has no failover.
    - 3: Old modems have weak security and the slides warn against them.
- q10: 
  - type: match
  - options: 502 | 20000 | 2222 | 34980
  - items: 
    0. Modbus | 502 | Modbus has no encryption or authentication.
    1. DNP3 | 20000 | DNP3 supports secure authentication.
    2. EtherNet/IP | 2222 | A common industrial protocol.
    3. EtherCAT | 34980 | Another industrial protocol.
- q11: 
  - type: mcq
  - options: DNP3 | Modbus | Dial-up | OPC UA
  - correct: 3
  - why: OPC UA is encrypted and authenticated. IEC 61850, used in smart grids, is also rated high.
  - wrong: 
    - 0: DNP3 is rated medium, because it supports secure authentication.
    - 1: Modbus has no encryption or authentication, so it is rated low.
    - 2: Dial-up is a legacy connection type rather than a SCADA protocol.
- q12: 
  - type: mcq
  - options: Purposeful | Unintentional | Electronic terrorism | Industrial espionage
  - correct: 1
  - why: Unintentional threats arise from people, devices or nature. Neglect, carelessness and lack of knowledge are human examples.
  - wrong: 
    - 0: Purposeful threats are deliberate, such as sabotage or espionage.
    - 2: That is a purposeful threat.
    - 3: That is a purposeful threat.
- q13: 
  - type: mcq
  - options: 
    0. An annoyed employee carrying out sabotage
    1. An earthquake damaging a substation
    2. A device crashing through machine failure
    3. A careless contractor
  - correct: 0
  - why: Purposeful threats include annoyed employees, espionage, sabotage, hackers, malware, physical theft and electronic terrorism.
  - wrong: 
    - 1: Natural disasters are unintentional threats.
    - 2: Machine failure is unintentional.
    - 3: Carelessness is unintentional.
- q14: 
  - type: mcq
  - options: 
    0. Availability, integrity, confidentiality
    1. Confidentiality, integrity, availability
    2. Availability, confidentiality, integrity
    3. Integrity, confidentiality, availability
  - correct: 0
  - why: Availability is first for continuous service. Integrity comes second, so operators can trust the data. Confidentiality matters less because state-based data is only valid briefly.
  - wrong: 
    - 1: That reflects IT priorities, not the ICS order.
    - 2: Integrity is second, so operators can trust readings.
    - 3: Availability comes first in ICS/SCADA.
- q15: 
  - type: mcq
  - options: 
    0. Encryption is banned in industrial systems
    1. Integrity already includes confidentiality
    2. Field data is state-based and valid only briefly
    3. Attackers cannot read sensor traffic
  - correct: 2
  - why: Transmitted data is state-based, valid for a specific time, and discarded after processing and storage in the historian.
  - wrong: 
    - 0: The slides identify the lack of encryption as a challenge, so it is not banned.
    - 1: They are separate objectives.
    - 3: Clear text traffic is a listed challenge.
- q16: 
  - type: mcq
  - options: Configuration hardening | Application whitelisting | Data masking | Systematic degradation
  - correct: 3
  - why: Systems should be designed to degrade systematically from normal to emergency to full manual status, keeping functions running in hard conditions.
  - wrong: 
    - 0: Hardening removes unneeded components.
    - 1: Whitelisting controls what can run.
    - 2: Data masking hides data.
- q17: 
  - type: mcq
  - options: 
    0. PLCs have no network connection at all
    1. Live production cannot be tested without risking operations
    2. Penetration testing is only legal in IT environments
    3. OT systems are patched too often for tests to stay valid
  - correct: 1
  - why: Being unable to pen-test in production real time is on the slides' list, alongside downtime for maintenance and unsupported OSs.
  - wrong: 
    - 0: PLCs are connected through communication networks.
    - 2: The slides cite a practical challenge, not a legal one.
    - 3: Patching in OT is slow.
- q18: 
  - type: mcq
  - options: Application whitelisting | A dial-up modem | A mantrap | NDR
  - correct: 3
  - why: Network Detection and Response passively monitors SCADA and IT networks in real time without impacting operations.
  - wrong: 
    - 0: Whitelisting controls what can run on a host.
    - 1: This is a legacy remote connection that weakens security.
    - 2: A mantrap controls physical entry.
- q19: 
  - type: mcq
  - options: A shared operator account | An open-access lobby | A mantrap | A leased line
  - correct: 2
  - why: The electronic and physical perimeter requirements include adopting the mantrap technique.
  - wrong: 
    - 0: Shared accounts are a listed challenge.
    - 1: Security perimeters must identify and control people's access.
    - 3: Leased lines are old communication technology and not physical access control.
- q20: 
  - type: mcq
  - options: 
    0. Adding as many services as possible for redundancy
    1. Removing idle components and configuring securely
    2. Disabling all patches for stability
    3. Publishing configuration settings to vendors
  - correct: 1
  - why: Hardening removes idle, needless or unknown modules, services or ports, selects secure configurations and installs security patches.
  - wrong: 
    - 0: Hardening removes needless services and ports.
    - 2: Installing security patches is part of hardening.
    - 3: This is not part of the slide's definition.
- q21: 
  - type: fill
  - accept: ied | intelligent electronic device
  - answer: IEDs (intelligent electronic devices)
  - why: IEDs cooperate with PLCs and RTUs to send collected data to the substation computer and on to the central SCADA system.
- q22: 
  - type: fill
  - accept: siem
  - answer: SIEM
  - why: SIEM provides real-time analysis with data aggregation, correlation, alerting, dashboards, compliance and forensics.
- q23: 
  - type: mcq
  - options: 
    0. Separate OT and IT departments blur responsibility
    1. Laws forbid IT staff from working with OT
    2. IT staff manage every field device directly
    3. OT devices have no owners at all
  - correct: 0
  - why: Without coordination, doubt about which department is responsible can create serious gaps in security competencies.
  - wrong: 
    - 1: No such law is described.
    - 2: OT is managed separately from IT.
    - 3: OT devices are managed by operating, engineering or automation departments.
- q24: 
  - type: short
  - concepts: 
    0. patch | update
    1. clear text | encrypt | old | legacy | unsupported
    2. authentication | shared account | scanning | monitor | traffic | remote
  - answer: Patching is slow and some firmware is never updated. Messages are often sent in clear text on old designs that did not consider security. Weak or shared authentication and limited real-time scanning and traffic visibility mean that attackers can get in and go unnoticed.
  - why: Any three listed vulnerabilities or challenges work, as long as each is explained.
- q25: 
  - type: short
  - concepts: 
    0. control center | control room | server | hmi
    1. communication | network
    2. plc | rtu
    3. field | sensor | actuator
  - answer: The control center has OPC and database servers, end-user computers and the HMI. Communication networks link the control room, PLCs, RTUs and field instruments. PLCs and RTUs control and report on the field. Field instruments are the sensors and actuators that sense or act on the physical process.
  - why: Name all four and state each one's role.
- q26: 
  - type: short
  - concepts: 
    0. reactive | predictive | proactive
    1. rule | machine learning | signature | ai-driven | human | automated
  - answer: Traditional SCADA monitors reactively, while AI-integrated SCADA is predictive and proactive. Anomaly detection moves from rule-based to machine learning, security from signature-based detection to AI-driven threat detection, and decision-making from human-driven to AI-assisted or automated.
  - why: Choose any two rows from the comparison table and give both sides.
