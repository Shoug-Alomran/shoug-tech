# CS331 | All Questions by Chapter

Course: CS331  
Source: docs/academics/computer-science/cs331/exams/07-questions-by-chapter/questions-by-chapter.html

## Paper

### CS331 Questions by Chapter

-  The same questions as the past papers, grouped by course chapter. Each one names its source paper.

- No past question covers Chapter 9, Chapter 10.

82Questions

84Marks

7Chapters

###  Chapter 1: Introduction to Data Communications and Networking/23.5

 1.
 Quiz 1 · Q1a · 0.25 mk
True or False:

 Well-defined layers interfaces allow changing the implementation of one layer with a completely different implementation without affecting the other layers.

(x) i.True

( ) ii.False
  [answer: 0]

 Layers talk only through their interfaces, so one layer's implementation can be replaced while its interface stays the same.

 2.
 Quiz 1 · Q1b · 0.25 mk
True or False:

 Physical and data link are implemented in hardware in the network interface card (NIC)

(x) i.True

( ) ii.False
  [answer: 0]

 The NIC holds the physical and data link layers. The upper layers run in software.

 3.
 Quiz 1 · Q1c · 0.25 mk
True or False:

 Semantics of protocol means structure or format of the data message, and their order.

( ) i.True

(x) ii.False
  [answer: 1]

 That describes syntax. Semantics is the meaning of each section of bits.

 4.
 Quiz 1 · Q1d · 0.25 mk
True or False:

 National ISPs (Tier-2 ISPs) connect to each other at private peering points.

( ) i.True

(x) ii.False
  [answer: 1]

 National ISPs interconnect at IXPs (public peering). Private peering points are how international ISPs connect.

 5.
 Quiz 1 · Q2 · 1 mk
 Match the following table with appropriate OSI Layers.

 1 |  Packet delivery from source to destination. |    [choose: choose… / Physical / Data Link / Network / Transport / Session / Presentation / Application] [answer: Network]   |

 2 |   Deals with Physical characteristics of transmission medium  |    [choose: choose… / Physical / Data Link / Network / Transport / Session / Presentation / Application] [answer: Physical]   |

 3 |   Deals with Physical addresses and node to node delivery of frames  |    [choose: choose… / Physical / Data Link / Network / Transport / Session / Presentation / Application] [answer: Data Link]   |

 4 |  Routers works on this layer |    [choose: choose… / Physical / Data Link / Network / Transport / Session / Presentation / Application] [answer: Network]   |

 Network layer: source-to-destination packets and routers. Data link: node-to-node frames and physical addresses. Physical: the medium itself.

 6.
 Quiz 1 · Q3 · 1 mk
 For each of the following networks, write about is the network robust if one computer connection fails?

 i. Five devices arranged in a star topology  [choose: choose… / The network still works / The whole network fails] [answer: The network still works]

 ii. Five devices arranged in a ring topology  [choose: choose… / The network still works / The whole network fails] [answer: The whole network fails]

 In a star, only the device on the failed link drops out. In a simple ring, a single break stops the signal going around, so the entire network fails.

 7.
 Quiz 1 · Q4 · 1 mk
 Computer with IP address A wants to send packet to computer IP address H. Show the Packet and frames encapsulated by source computer A and then by the next node Router.

[diagram: 10 | A · 87 | E · Bus · 20 | F · T | 99 · H · 71]

 Frame |  Source physical |  Destination physical |  Packet source (logical) |  Packet destination (logical) |

 Frame sent by computer A |    ____ [answer: 10]   |    ____ [answer: 20]   |    ____ [answer: A]   |    ____ [answer: H]   |

 Frame sent by the router |    ____ [answer: 99]   |    ____ [answer: 71]   |    ____ [answer: A]   |    ____ [answer: H]   |

 Logical addresses A and H stay the same end to end. Physical addresses change on every hop: 10 to 20 on the first link, then 99 to 71 after the router.

 8.
 Quiz 1 · Q5 · 1 mk
 A new company XYZ has opened in KSA. The company is planning to have two offices; one in Al Waha, Riyadh and other one in Dariya, Riyadh. Company has hired 5 employees for Riyadh office and 4 employees for Jeddah office. The company wants to establish a network between the two offices.

 i. Draw a network diagram for the company XYZ two offices using star topology. Sketch it on paper, then compare.

____

Mark yourself:

 Model answer · 0.5 marks
 Each office is a star: its computers connect to one central hub or switch (5 at one office, 4 at the other). The two central devices are then linked to join the offices.

[diagram: Dariya office · Hub · Al Waha office · Hub · Link between offices]

 ii. Name the type of network you designed.  ____

 Al Waha and Dariya are both in Riyadh, so a network spanning one city is a MAN, not a WAN. The paper mentions Jeddah by mistake: the graded copy corrected WAN to MAN.

 9.
 Major I (181) · Short 3 · 2 mk
 The Computer A wants to send data to Computer D. Draw the responsibility/scope of Data link layer, Network layer and transport layer in the communication from A to D.

[diagram: A · End system · Link · B · Intermediate · Link · C · Link · D · Link · E · Link · F · Intermediate · End system]

____

Mark yourself:

 Model answer · 2 marks

-  Data link layer: node to node, once per hop (A to B, B to C, C to D). Unit: frame.

-  Network layer: end to end, host A to host D across all the routers. Unit: packet.

-  Transport layer: process to process, from a process on A to a process on D. Unit: segment.

 10.
 Major I (181) · Match · 1.5 mk
Match the following: (each 0.25 marks)

   [choose: choose… / A / B / C / D / E / F / G / H] [answer: G]   |  WAN |   A. Devices are used to find best path from Source to Destination computer  |

   [choose: choose… / A / B / C / D / E / F / G / H] [answer: H]   |  Star |  B. Type of network within a city |

   [choose: choose… / A / B / C / D / E / F / G / H] [answer: F]   |  Logical Address |   C. This network topology is not Robust and entire network fails if one link in network fails  |

   [choose: choose… / A / B / C / D / E / F / G / H] [answer: D]   |  Port numbers |   D. One of the OSI layer uses this address to find the target Process  |

   [choose: choose… / A / B / C / D / E / F / G / H] [answer: A]   |  Routers |   E. One of the OSI layer uses this address for sending frames from one node to next node  |

   [choose: choose… / A / B / C / D / E / F / G / H] [answer: B]   |  MAN |   F. One of the OSI layer uses this address to send packets from Source computer to Destination computer  |

  |   |   G. Type of networks with covers long distance geographical areas  |

  |   |  H. Topology used mostly in today's LANs |

 Ring (C) and physical address (E) are distractors: no term on the left uses them.

 11.
 Major I (181) · Q6 (CLO1) · 2 mk
 Assume we want an internet connection for our home from an ISP. Draw a diagram showing how your home computer will be connected to different tiers of ISPs to access internet. Also name the two types of Connections between different tiers of ISPs?

Sketch it on paper, then compare.

____

Mark yourself:

 Model answer · 2 marks

[diagram: International · Tier 1 ISP · Tier 1 ISP · National · Tier 2 ISP · Tier 2 ISP · Local · Tier 3 ISP · Tier 3 ISP · Private peering point · IXP · Your home computer]

-  Private peering points: direct connections owned by the ISPs. International (Tier 1) ISPs connect this way.

-  Internet Exchange Points (IXP), or public peering: shared facilities run by a third party. National ISPs interconnect this way.

 12.
 Major I (261) · Q1 · 1.5 mk
 Lab A has 6 computers connected to Switch 1, and Lab B has another 6 computers connected to Switch 2. Switch 1 and Switch 2 are connected through a single shared backbone cable. Both labs are located within the same university campus.

[diagram: Switch 1 · Lab A · Switch 2 · Lab B · Shared backbone cable]

 a) Based on the connection structure, determine the hybrid topology used. (0.5 mark)  ____

 b) Calculate the total number of cable links, including the shared backbone cable. (0.5 mark)  ____ [answer: 13]

 c) Classify this network as LAN, MAN, or WAN, and briefly justify your answer. (0.5 mark)  [choose: choose… / LAN / MAN / WAN] [answer: LAN]

____

Mark yourself:

 Model answer · 0.25 marks
 Both labs are on one campus, a small area owned and run by one organization, so it is a LAN. A MAN spans a city; a WAN spans countries.

 Each lab is a star (computers around one switch); the backbone between the switches is a bus, so the hybrid is star-bus. Links: 6 + 6 computer-to-switch cables + 1 backbone = 13. One campus = LAN.

 13.
 Major I (261) · Q2 · 1.5 mk
 Find the corresponding OSI layer for each networking term.

 Networking Term |  OSI Layer |

 IP Address |    [choose: choose… / Physical / Data Link / Network / Transport / Session / Presentation / Application] [answer: Network]   |

 MAC Address |    [choose: choose… / Physical / Data Link / Network / Transport / Session / Presentation / Application] [answer: Data Link]   |

 Encryption/decryption |    [choose: choose… / Physical / Data Link / Network / Transport / Session / Presentation / Application] [answer: Presentation]   |

 Port Address |    [choose: choose… / Physical / Data Link / Network / Transport / Session / Presentation / Application] [answer: Transport]   |

 Synchronization checkpoints |    [choose: choose… / Physical / Data Link / Network / Transport / Session / Presentation / Application] [answer: Session]   |

 Data Rate (number of bits sent per second) |    [choose: choose… / Physical / Data Link / Network / Transport / Session / Presentation / Application] [answer: Physical]   |

 Logical (IP) address = network · physical (MAC) address = data link · encryption and compression = presentation · port address = transport (process to process) · checkpoints (synchronization points) = session · data rate and bit synchronization = physical.

 14.
 Online quiz, Ch 1 · Q1 · 1 mk
 A company has 10 computers that need to be connected in a fully connected mesh topology. How many dedicated links are required?

( ) a.20

(x) b.45

( ) c.90

( ) d.10
  [answer: 1]

 A fully connected mesh with 10 computers requires 10×9÷2 = 45 dedicated links.

 15.
 Online quiz, Ch 1 · Q2 · 1 mk
 Scenario: Your company needs to set up a network where devices can be easily added or removed, and failure of one device should not affect others. However, if the central connecting point fails, the entire network stops working. Which topology best fits this scenario?

( ) a.Mesh topology

( ) b.Bus topology

( ) c.Ring topology

(x) d.Star topology
  [answer: 3]

 A star topology connects devices through a central connecting point, so failure of that point can stop the network.

 16.
 Online quiz, Ch 1 · Q3 · 1 mk
 In the OSI model, which layer is responsible for moving frames from one hop (node) to the next?

(x) a.Data Link layer

( ) b.Transport layer

( ) c.Physical layer

( ) d.Network layer
  [answer: 0]

 The Data Link layer is responsible for node-to-node delivery of frames.

 17.
 Online quiz, Ch 1 · Q4 · 1 mk
 A user wants to send a large file over the Internet. Which of the following correctly describes the flow of data from the user's application to the network cable?

(x) a.Data → Application → Presentation → Session → Transport → Network → Data Link → Physical

( ) b.Data → Transport → Network → Data Link → Physical

( ) c.Data → Data Link → Network → Transport → Physical

( ) d.Data → Network → Transport → Data Link → Physical
  [answer: 0]

 The OSI data flow toward the medium passes through Application, Presentation, Session, Transport, Network, Data Link, and Physical layers.

 18.
 Online quiz, Ch 1 · Q5 · 1 mk
 Scenario: Two computers are communicating. Computer A is sending data to Computer B. At the Transport layer of Computer A, a TCP header is added. When Computer B receives the data, which layer will read and process this TCP header?

( ) a.Physical layer of Computer B

( ) b.Data Link layer of Computer B

(x) c.Transport layer of Computer B

( ) d.Network layer of Computer B
  [answer: 2]

 The Transport layer processes the TCP header at the receiving computer.

 19.
 Online quiz, Ch 1 · Q6 · 1 mk
 Which type of network connection uses a dedicated link between exactly two devices?

( ) a.Broadcast connection

( ) b.Multipoint connection

(x) c.Point-to-point connection

( ) d.Shared connection
  [answer: 2]

 A point-to-point connection provides a dedicated link between exactly two devices.

 20.
 Online quiz, Ch 1 · Q7 · 1 mk
 What is the PDU (Protocol Data Unit) called at the Network layer of the OSI model?

( ) a.Frame

( ) b.Segment

( ) c.Bit

(x) d.Packet or Datagram
  [answer: 3]

 Packet or datagram is the PDU associated with the Network layer.

 21.
 Online quiz, Ch 1 · Q8 · 1 mk
 The physical layer is responsible for all of the following EXCEPT:

( ) a.Representation of bits into electrical or optical signals

( ) b.Data rate (bandwidth)

(x) c.Process-to-process delivery

( ) d.Synchronization of bits
  [answer: 2]

 Process-to-process delivery is a Transport layer responsibility, not a Physical layer responsibility.

 22.
 Online quiz, Ch 1 · Q9 · 1 mk
 Scenario: You are downloading multiple files simultaneously from a web server. Which layer of the OSI model is responsible for keeping these different application data separate from each other?

( ) a.Network layer

( ) b.Transport layer

( ) c.Presentation layer

(x) d.Session layer
  [answer: 3]

 The Session layer is responsible for managing sessions and keeping different application activities logically separate.

 23.
 Online quiz, Ch 1 · Q10 · 1 mk
 In the OSI model, which of the following layers is implemented in hardware (in the Network Interface Card)?

(x) a.Physical and Data Link layers

( ) b.Session and Transport layers

( ) c.Transport and Network layers

( ) d.Application and Presentation layers
  [answer: 0]

 The Physical and Data Link layers are implemented in the network interface hardware.

###  Chapter 2: Physical Layer/13.5

 1.
 Major I (181) · Q1 · 0.25 mk
Computer networks are the example of:

( ) a.Analog to Digital transmission

(x) b.Digital to Digital Transmission

( ) c.Analog to Analog Transmission
  [answer: 1]

 Computers produce digital data and send it as digital signals, which is digital-to-digital conversion (line coding).

 2.
 Major I (181) · Q2 · 0.25 mk
The bit rate for the below signal is:

[diagram: Level 4 · Level 3 · Level 2 · Level 1 · Amplitude · 11 · 10 · 01 · 01 · 00 · 00 · 00 · 10 · 1 s · Time]

( ) a.12

( ) b.8

(x) c.16
  [answer: 2]

 Eight signal elements fit in one second and each carries log24 = 2 bits, so the bit rate is 8 × 2 = 16 bps.

 3.
 Major I (181) · Q3 · 0.25 mk
 Which statement is true about the figure below

[diagram: Time]

( ) a.It is a composite signal with single sine wave in it.

(x) b.It is a composite signal with many sine waves in it

( ) c.It is a composite signal with only digital signals in it.
  [answer: 1]

 A composite signal is the sum of many sine waves. The ripple on each flat top shows the added harmonics.

 4.
 Major I (181) · Q4 · 0.25 mk
 Figure below is example of Today's Telephone networks; choose the statement true about it.

[diagram: Customer premises equipment · Computer · Modem · Digital (short cable) · Codec · End office · Customer premises equipment · Computer · Modem · Digital (short cable) · Codec · End office · Toll office]

( ) a.Today's Telephone network is only using Digital transmission

(x) b.Today's Telephone network is using combination of Analog and Digital transmissions

( ) c.Today's Telephone network is only using Analog Transmission
  [answer: 1]

 The local loop from modem to end office is analog. The codec at the end office converts it, and the trunk between offices is digital.

 5.
 Major I (181) · Q5 · 0.25 mk
 Periodic Digital Signals are used mostly in Computer Data Communications.

( ) a.True

(x) b.False
  [answer: 1]

 Data communication mostly uses nonperiodic digital signals, because real data does not repeat in a fixed pattern.

 6.
 Major I (181) · Q6 · 0.25 mk
 Figure below explains the problem between sender and receiver computer which is:

[diagram: Sent · 1 · 0 · 1 · 1 · 0 · 0 · 0 · 1 · Time · 1 · 1 · 0 · 1 · 1 · 1 · 0 · 0 · 0 · 0 · 1 · 1 · Time · Received]

( ) a.Phase disorientation

( ) b.distortion

(x) c.lacks synchronization
  [answer: 2]

 The receiver's clock runs faster, so 8 sent bits are read as 12. The bit intervals no longer line up, which is a synchronization problem.

 7.
 Major I (181) · Short 1 · 2 mk
 Briefly write in two lines about attenuation in signals? What devices are used to rectify the problem?

____

Mark yourself:

 Model answer · 2 marks
 Attenuation is the loss of signal energy as the signal travels, because the medium resists it. The signal gets weaker with distance.

 Fix: amplifiers boost analog signals. Repeaters regenerate digital signals.

 8.
 Major I (181) · Short 2 · 2 mk
 Differentiate between Propagation time and Transmission time in your own words.

____

Mark yourself:

 Model answer · 2 marks
 Propagation time is how long one bit takes to travel from one node to the next: distance ÷ propagation speed. It depends on distance and the medium.

 Transmission time is how long it takes to put the whole message onto the link: message length in bits ÷ bandwidth. It depends on message size and bandwidth.

 9.
 Major I (181) · Short 4 · 2 mk
 Define bandwidth delay product in measuring performance of a channel? What we get in result of this product?

____

Mark yourself:

 Model answer · 2 marks
 Bandwidth-delay product = bandwidth × delay. Think of the link as a pipe: bandwidth is its cross-section and delay is its length.

 The result is the number of bits that can fill the link, which is the length of the link in bits.

 10.
 Major I (181) · Short 5 · 2 mk
 Fill in the missing blanks in sentence below and the figure?

  ____  Technique is used to convert  ____  data to  ____  signal.

  ____

↓

  ____

↓

  ____

  ____

↓

  ____

↓

Binary encoding

 0001100000100110 …

Binary data

↓

Line coding

↓

  ____

 PCM has three steps: sampling turns the analog signal into PAM pulses, quantization assigns each sample a level, and binary encoding turns levels into bits. Line coding then produces the digital signal.

 11.
 Major I (261) · Q3a · 1 mk
 A company is setting up a communication link between two offices located 12,000 km apart. The network administrator configures the link with a bandwidth of 1 Mbps and needs to send a 5 Mbyte image file. The signal travels through the medium at a speed of 2.4 × 108 m/s. The administrator notices that: the image takes a noticeably long time to arrive; the received signal is weaker than the transmitted signal; the shape of the signal has changed during transmission.

 A company is setting up a communication link between two offices located 12,000 km apart. The network administrator configures the link with a bandwidth of 1 Mbps and needs to send a 5 Mbyte image file. The signal travels through the medium at a speed of 2.4 × 108 m/s. The administrator notices that: the image takes a noticeably long time to arrive; the received signal is weaker than the transmitted signal; the shape of the signal has changed during transmission.

 (a) Calculate the propagation time and transmission time for the 5 Mbyte image. Which one is the dominant factor in this scenario? (1 mark)

 Propagation time (seconds):  ____ [answer: 0.05]

 Transmission time (seconds):  ____ [answer: 40]

 Dominant factor:  [choose: choose… / Propagation time / Transmission time] [answer: Transmission time]

 Propagation = distance ÷ speed = 12,000,000 m ÷ 2.4 × 108 m/s = 0.05 s. Transmission = message ÷ bandwidth = (5 × 106 × 8) bits ÷ 106 bps = 40 s (41.94 s if you take 1 MB = 220 bytes). 40 s is 800 times 0.05 s, so transmission time dominates: a big file on a slow link. Convert bytes to bits (× 8) first.

 12.
 Major I (261) · Q3b · 1 mk
 A company is setting up a communication link between two offices located 12,000 km apart. The network administrator configures the link with a bandwidth of 1 Mbps and needs to send a 5 Mbyte image file. The signal travels through the medium at a speed of 2.4 × 108 m/s. The administrator notices that: the image takes a noticeably long time to arrive; the received signal is weaker than the transmitted signal; the shape of the signal has changed during transmission.

 (b) Identify and briefly explain the two transmission impairments responsible for the weakened and distorted signal in this scenario. (1 mark)

 Weaker signal:  ____  Changed shape:  ____

____

Mark yourself:

 Model answer · 0.5 marks
 Attenuation: the signal loses energy as it travels through the medium, so it arrives weaker. Amplifiers or repeaters fix it.

 Distortion: the signal changes shape because its frequency components travel at different speeds and arrive at different times (out of phase).

 Weaker = attenuation (energy loss). Different shape = distortion (components arrive out of phase). The third impairment, noise, adds unwanted energy; the scenario does not describe it.

 13.
 Major I (261) · Q4 · 2 mk
 Please fill the blanks from these choices (0.5 for each correct choice):

 RJ-45 |  Infra-red |  Cat-6 UTP |  Cross-over Copper Cable |  Microwave |  fiber-optic |  RJ-11 |  Straight Through Copper Cable |

 A. For the backbone connection between two separate office buildings located 2 kilometers apart, you need a high-bandwidth guided medium that can transfer data at extremely high speeds without needing repeaters over this distance and is completely immune to Electromagnetic Interference (EMI). You decide to install (1)  [choose: choose… / RJ-45 / Infra-red / Cat-6 UTP / Cross-over Copper Cable / Microwave / fiber-optic / RJ-11 / Straight Through Copper Cable] [answer: fiber-optic]  cables.

 B. Inside the office rooms, computers are connected directly to local Ethernet switches. To connect a standard PC to a switch, you must use a (2)  [choose: choose… / RJ-45 / Infra-red / Cat-6 UTP / Cross-over Copper Cable / Microwave / fiber-optic / RJ-11 / Straight Through Copper Cable] [answer: Straight Through Copper Cable]  Ethernet cable terminated with an (3)  [choose: choose… / RJ-45 / Infra-red / Cat-6 UTP / Cross-over Copper Cable / Microwave / fiber-optic / RJ-11 / Straight Through Copper Cable] [answer: RJ-45]  connector.

 C. Additionally, the company wants to set up a point-to-point wireless link between two rooftop antennas to connect local networks line-of-sight. Because radio waves below 300 MHz propagate omnidirectionally, you instead select (4)  [choose: choose… / RJ-45 / Infra-red / Cat-6 UTP / Cross-over Copper Cable / Microwave / fiber-optic / RJ-11 / Straight Through Copper Cable] [answer: Microwave]  signals, which operate between 300 MHz and 300 GHz and travel in a unidirectional line-of-sight path.

 Fiber: light, so immune to EMI, high bandwidth, long runs without repeaters. PC to switch = straight-through (unlike devices); cross-over is for like devices (PC to PC, switch to switch). Ethernet uses RJ-45; RJ-11 is the telephone plug. 300 MHz to 300 GHz, unidirectional line of sight = microwave; infrared is above 300 GHz and short range. Cat-6 UTP and infra-red are distractors.

###  Chapter 3: Data Link Layer/15.5

 1.
 Quiz 2 · Q1 · 0.25 mk
 To separate one frame from another a ________ is added at the beginning and end of the frame.

( ) A)CRC

(x) B)Flag

( ) C)Stuff Bits
  [answer: 1]

 Framing marks each frame's start and end with a flag. Stuffing only protects flag patterns that appear inside the data.

 2.
 Quiz 2 · Q3 · 0.25 mk
 If the receiver using checksum technique gets result a non zero value, the receiver will discard that data word.

(x) a.True

( ) b.False
  [answer: 0]

 The receiver accepts only when the checked result is zero. Any non-zero result means an error, so the data word is discarded.

 3.
 Quiz 2 · Q4 · 0.25 mk
 Reed-Solomon code used today for both detection and correction is a ____ code.

( ) A)Block code

(x) B)Cyclic code

( ) C)Checksum code
  [answer: 1]

 Reed-Solomon is a cyclic code. Block code is the wider family, and a checksum detects errors only.

 4.
 Quiz 2 · Q5 · 0.25 mk
 In which case the data link layer does need a second Sub Layer called MAC.

[diagram: Data-link layer · Data link control sublayer]

  ____

 A shared broadcast link has many stations competing for the medium, so it needs MAC to coordinate them. A point-to-point link has only two ends and does not need it.

 5.
 Quiz 2 · Q6 · 0.25 mk
 What is shared between the Sender and Receiver computer using CRC technique.

[diagram: Sender · Receiver · Encoder · Decoder · Dataword · 000 · Generator · Remainder · Codeword · Codeword · Checker · Syndrome · Decision logic · Dataword · Shared · Unreliable transmission]

  ____

 Both sides must divide using the same predetermined divisor (generator). The syndrome is computed only at the receiver.

 6.
 Quiz 2 · Q7 · 1.5 mk
 Briefly write three features added in Stop and Wait protocol to improve the Simple Error and Flow Control Protocol?

____

Mark yourself:

 Model answer · 1.5 marks

-  Acknowledgment: the sender sends one frame at a time and waits for an ACK before sending the next (flow control).

-  Error detection: a CRC is added to each data frame, and a corrupted frame is silently discarded.

-  Timer and retransmission: the sender keeps a copy and starts a timer. If no ACK arrives before it expires, it resends the frame.

 Sequence and acknowledgment numbers are also added so the receiver can spot duplicates.

 7.
 Quiz 2 · Q8 · 2 mk
 Design an error detection technique for Dataword k=2 and Codeword n=3 using odd parity?

 a. List the valid code words for your technique?

 Dataword |  Codeword |

 00 |    ____ [answer: 001]   |

 01 |    ____ [answer: 010]   |

 10 |    ____ [answer: 100]   |

 11 |    ____ [answer: 111]   |

 b. Calculate the minimum Hamming distance of your designed code?  ____ [answer: 2]

 c. How many single bit errors can be detected?  ____ [answer: 1]

 d. If the receiver using this coding scheme gets a codeword with 2 single bits error, will the receiver able to detect it?  [choose: choose… / Yes / No] [answer: No]

 Odd parity makes the count of 1s odd in every codeword: 001, 010, 100, 111. Every pair differs in 2 bits, so dmin = 2 and s = dmin − 1 = 1. Two flipped bits keep the count odd, turning one valid codeword into another, so the error goes undetected. The answer sheet appended 1 to every dataword (001, 011, 101, 111), which is not odd parity.

 8.
 Major II (181) · Q9 · 0.25 mk
 Technique/s for sharing the transmission medium using channelization is/are:

( ) a.CDMA

( ) b.TDMA

(x) c.Both CDMA and TDMA
  [answer: 2]

 Channelization has three methods: FDMA, TDMA and CDMA.

 9.
 Major II (181) · Q12 · 1 mk
 Write the main difference between CSMA and CSMA/CD?

____

Mark yourself:

 Model answer · 1 marks
 CSMA senses the medium before sending, which reduces collisions, but it has no procedure once a collision happens.

 CSMA/CD adds collision detection: the station keeps monitoring while it transmits. On a collision it stops, sends a jamming signal, waits a random backoff time and retries.

 10.
 Major I (261) · Q5a · 1 mk
 (a) A receiver receives two 8-bit data blocks and one 8-bit checksum: Data bits: 10110110 01101101 Checksum: 00100110. Using the CHECKSUM technique (show the steps):

 Final complement result:  ____ [answer: 10110101]

 Determine whether an error is detected and WHY:  [choose: choose… / Error detected / No error] [answer: Error detected]

____

Mark yourself:

 Model answer · 0.25 marks
 The complement is not all 0s, so the receiver detects an error and discards the data.

 10110110 + 01101101 = 1 00100011 → wrap the carry: 00100011 + 1 = 00100100. Add the checksum: 00100100 + 00100110 = 01001010. Complement: 10110101. Not zero, so an error is detected. (The sender's checksum should have been 11011011.)

 11.
 Major I (261) · Q5b · 1 mk
 (b) A dataword is: 1011011 The generator is: x3 + x + 1. The sender transmits the resulting CRC codeword.

 1. Write the Divisor:  ____ [answer: 1011]

 2. The resultant remainder bits are one less than the number of bits of  ____

 3. Write the CRC codeword:  ____ [answer: 1011011101]

 x3 + x + 1 = 1·x3 + 0·x2 + 1·x + 1 → divisor 1011 (4 bits), so the remainder has 3 bits and you append 3 zeros: 1011011000. XOR-divide: 1011 ⊕ 1011 = 0000, bring down bits until the leading bit is 1: 1100 ⊕ 1011 = 0111, 1110 ⊕ 1011 = 0101 → remainder 101. Codeword = dataword + remainder = 1011011101 (dividing it by 1011 leaves 000).

 12.
 Major I (261) · Q5c · 1 mk
 (c) The receiver gets the following block. The last column and last row contain the parity bits.

 1 |  0 |  1 |  0 |  1 |

 1 |  1 |  0 |  0 |  0 |

 0 |  1 |  1 |  0 |  0 |

 1 |  0 |  0 |  0 |  0 |

 0 |  0 |  0 |  1 |  1 |

Last column and last row are parity bits.

Using even parity:

 1. Determine whether an error occurred.  [choose: choose… / Yes, an error occurred / No error] [answer: Yes, an error occurred]

 2. If there is exactly one bit error, identify its row and column and give the corrected bit.

____

Mark yourself:

 Model answer · 0.75 marks
 Count the 1s in every row and column. Row 1 (3 ones) and row 4 (1 one) are odd; column 1 (3 ones) and column 4 (1 one) are odd.

 Two rows and two columns fail, so this is not a single-bit error. At least two bits are wrong: either (row 1, col 1) and (row 4, col 4), or (row 1, col 4) and (row 4, col 1). Two-dimensional parity detects this but cannot locate or correct it, so the block is discarded and resent.

 For a single-bit error, exactly one row and one column fail; the bit where they cross is flipped.

 As printed, rows 1 and 4 and columns 1 and 4 all have odd parity. That pattern can't come from one flipped bit, so state that an error is detected, that it involves at least two bits, and that 2D parity can't correct it. If your instructor's key names a single bit, the block on the paper probably has a typo; the method (find the one odd row and the one odd column, flip the bit where they cross) is what the marks are for.

 13.
 Major I (261) · Q6 · 2.5 mk
 Stations A and B both have a frame ready while the channel is busy.

 Stations A and B both have a frame ready while the channel is busy.

 a. If they use 1-persistent CSMA, what will each station do when the channel becomes idle, and what is the likely result? [0.5 mark, 0.25 each]

____

Mark yourself:

 Model answer · 0.5 marks
 Each station keeps sensing and transmits immediately (probability 1) the moment the channel goes idle. Both send at the same time, so the likely result is a collision.

 b. Explain why nonpersistent CSMA reduces the chance of that result (found in question a). [0.5 mark]

____

Mark yourself:

 Model answer · 0.5 marks
 In nonpersistent CSMA a station that finds the line busy waits a random amount of time before sensing again, instead of sensing continuously. A and B pick different random times, so they are unlikely to find the line idle and transmit at the same instant.

 c. Suppose they instead use 0.2-persistent CSMA. At the start of an idle time slot, what is each station's probability of transmitting and of waiting? [0.5 mark, 0.25 each]

 Transmit:  ____ [answer: 0.2]  Wait:  ____ [answer: 0.8]

 d. The network changes to centralized polling. The primary (A) asks station B whether it has data to send. Name the frame the primary sends and B's response if it has no data. [0.5 mark, 0.25 each]

 Primary sends:  ____  B replies:  ____

 e. An engineer proposes giving each station a recurring time slot. Name this channelization method. [0.5 mark]

  ____

 1-persistent = send as soon as idle, so both collide. Nonpersistent = random wait before re-sensing. p-persistent with p = 0.2: send with 0.2, wait one slot with 1 − 0.2 = 0.8. Polling: the primary sends a poll; a secondary with nothing to send answers NAK (with data it sends a data frame, and the primary ACKs). Recurring time slot per station = TDMA (FDMA gives each a frequency band, CDMA a code).

 14.
 Online quiz, Ch 3 · Item 1 · 1 mk
 If a CRC generator polynomial has a degree of r, how many zero bits are appended to the dataword during CRC encoding?

( ) a.r + 1 zeros

( ) b.2r zeros

( ) c.r - 1 zeros

(x) d.r zeros
  [answer: 3]

 The remainder has r bits, so r zeros are appended before dividing.

 15.
 Online quiz, Ch 3 · Item 2 · 1 mk
What is Forward Error Correction (FEC)?

(x) a.A technique to detect and correct a limited number of errors without needing retransmission.

( ) b.An encryption standard for securing L2 frames.

( ) c.A protocol requiring the sender to resend all corrupted data blocks automatically.

( ) d.A mechanism for doubling physical link bandwidth capacity.
  [answer: 0]

 FEC adds enough redundancy for the receiver to repair limited errors by itself, without retransmission.

 16.
 Online quiz, Ch 3 · Item 3 · 1 mk
 In p-persistent CSMA, what step does a station take when it finds the medium idle?

( ) a.Sends a polling frame to the central coordinator.

( ) b.Transmits immediately with probability 1 without waiting.

(x) c.Transmits with probability p, OR waits one time slot with probability (1 - p) and then re-senses.

( ) d.Waits a random exponential backoff time before sensing again.
  [answer: 2]

 Transmitting with probability 1 is 1-persistent. p-persistent transmits with probability p, otherwise waits one slot and senses again.

 17.
 Online quiz, Ch 3 · Item 4 · 1 mk
 CSMA/CD is widely used in which network topology when a hub is deployed?

( ) a.Mesh topology

( ) b.Point-to-point satellite link

(x) c.Star topology

( ) d.Ring topology
  [answer: 2]

 Stations cabled to a hub form a physical star, and the hub makes them share one collision domain, so CSMA/CD applies.

###  Chapter 4: Ethernet and LANs/3

 1.
 Quiz 2 · Q2 · 0.25 mk
 A2:34:45:11:92:F1 is ________ Physical address.

(x) A)Unicast

( ) B)Multicast

( ) C)Broadcast
  [answer: 0]

 Check the second hex digit from the left: 2 is even, so the last bit of the first byte is 0 and the address is unicast (Chapter 4 slides, even = unicast, odd = multicast). Multicast is the trap answer here.

 2.
 Major II (181) · Q6 · 0.25 mk
 In 1000Base F stands for 1000:  ____  F:  ____

 1000Base-F is Gigabit Ethernet over fiber: 1000 Mbps, baseband, F for fiber.

 3.
 Major I (261) · Q7 · 2.5 mk
 A network engineer is troubleshooting an Ethernet connection between a computer and a switch. The following diagram shows the Ethernet frame format.

 A network engineer is troubleshooting an Ethernet connection between a computer and a switch. The following diagram shows the Ethernet frame format.

 Preamble |  SFD |  Destination address |  Source address |  Type |  Data and padding |  CRC |

 a. Before transmission of the actual frame information, the receiver must synchronize with the incoming signal. Which field provides this function? [0.5 pts]  [choose: choose… / Preamble / SFD / Destination address / Source address / Type / Data and padding / CRC] [answer: Preamble]

 b. The network engineer wants to determine the maximum amount of information that can be transmitted in one Ethernet frame. What is the maximum frame length? [0.5 pts]  ____

 c. The network engineer suspects that interference may have corrupted some bits during transmission. Which frame field allows the receiver to detect errors? Explain its purpose. [0.5 pts]  [choose: choose… / Preamble / SFD / Destination address / Source address / Type / Data and padding / CRC] [answer: CRC]

____

Mark yourself:

 Model answer · 0.25 marks
 The CRC (CRC-32) is computed over the addresses, type and data. The receiver recomputes it; if the values differ, the frame is corrupted and is discarded.

 d. If the network engineer wants the connection to operate in full-duplex mode, what four conditions must be satisfied for reliable full-duplex Ethernet communication? [1.0 mark, 0.25 each]

____

Mark yourself:

 Model answer · 1 marks

-  The computer is connected to a switch (a dedicated point-to-point link), not a hub or a shared bus.

-  The cable gives separate paths to send and to receive (separate wire pairs or fibers).

-  Both the NIC and the switch port support and are set to full duplex (auto-negotiation agrees on duplex and speed).

-  CSMA/CD is turned off: with no collisions possible, there is no carrier sensing or collision detection.

 Preamble: 7 bytes of alternating 1s and 0s that let the receiver lock its clock; the SFD (10101011) then marks where the frame starts. Maximum frame = 6 + 6 + 2 + 1500 + 4 = 1518 bytes (minimum 64), not counting preamble and SFD. CRC = error detection. Full duplex needs a switched point-to-point link with separate transmit and receive paths, both ends set to full duplex, and no CSMA/CD.

###  Chapter 6: Interconnecting Devices and VLANs/9.5

 1.
 Major II (261) · Q1-1 · 0.5 mk
 A company has a computer belonging to the "HR Department" located in a room full of "IT Department" computers. The HR computer needs to be on the same broadcast domain as other HR computers in a different building, but the company does not want to run new physical cables to separate the departments. What is the technology that can solve this issue?

( ) A)VLANs physically move the HR computer to the IT room by changing the switch port wiring.

(x) B)VLANs divide the physical LAN into logical LANs using software, allowing the HR computer to be grouped with other HR devices regardless of physical location.

( ) C)VLANs require the HR computer to have two Network Interface Cards (NICs) to connect to both broadcast domains.

( ) D)VLANs increase the collision domain size to include the entire building, allowing the HR computer to communicate with everyone.
  [answer: 1]

 A VLAN groups stations by software configuration, not by where they are plugged in, so no recabling is needed. VLANs create broadcast domains; they don't move wiring, need two NICs or enlarge collision domains.

 2.
 Major II (261) · Q1-3 · 0.5 mk
 A company places its HR and Sales departments in separate VLANs. What is one benefit?

(x) A)Separating their broadcast traffic

( ) B)Automatically encrypting their files

( ) C)Eliminating the need for IP addresses

( ) D)Increasing the physical speed of their cables
  [answer: 0]

 Each VLAN is its own broadcast domain, so HR broadcasts never reach Sales (less traffic, more security). VLANs don't encrypt, remove IP addressing or change cable speed.

 3.
 Major II (261) · Q1-6 · 0.5 mk
 What is the primary function of Virtual LAN (VLAN) technology, and how does a switch manage device membership?

( ) A)It groups computers physically, and switches use routing tables to map device locations.

(x) B)It divides a physical LAN into logical LANs, and switches maintain a lookup table to determine which VLAN a machine belongs to.

( ) C)It replaces physical switches with software routers that rely on dynamic IP allocation.

( ) D)It combines multiple physical networks into a single physical segment without using lookup tables.
  [answer: 1]

 VLAN = logical LANs on one physical LAN. The switch keeps a table mapping each port (or MAC) to its VLAN. Switches don't use routing tables.

 4.
 Major II (261) · Q2-1 · 0.5 mk
 Eight computers connect to one switch: VLAN 10 (A, B, C), VLAN 20 (D, E, F), VLAN 30 (G, H).

 Given eight computers connected to a single switch configured with VLAN 10 (A, B, C), VLAN 20 (D, E, F), and VLAN 30 (G, H), how many broadcast domains exist?

( ) A)1 broadcast domain, because all computers are connected to the same physical switch.

(x) B)3 broadcast domains, corresponding to VLAN 10, VLAN 20, and VLAN 30.

( ) C)8 broadcast domains, because each computer operates in its own isolated domain.

( ) D)4 broadcast domains, including a native management VLAN.
  [answer: 1]

 One broadcast domain per VLAN: 3. Without VLANs the switch would be 1 broadcast domain. (8 would be the number of collision domains, one per port.)

 5.
 Major II (261) · Q2-2 · 0.5 mk
 Eight computers connect to one switch: VLAN 10 (A, B, C), VLAN 20 (D, E, F), VLAN 30 (G, H).

 If computer A (belonging to VLAN 10) sends an Ethernet broadcast across the switch, which other computers will receive the broadcast?

( ) A)All seven other computers (B, C, D, E, F, G, and H) connected to the switch.

( ) B)Only computers D, E, and F, because they share the same physical port group.

(x) C)Only computers B and C, since A's incoming port is excluded from flooding within VLAN 10.

( ) D)No other computers, because Layer 2 switches drop all broadcast traffic by default.
  [answer: 2]

 A broadcast is flooded only to ports in the same VLAN, and never back out the port it arrived on: B and C.

 6.
 Major II (261) · Q2-3 · 0.5 mk
 Eight computers connect to one switch: VLAN 10 (A, B, C), VLAN 20 (D, E, F), VLAN 30 (G, H).

 Can computer A communicate directly with computer D using only Layer 2 switching?

( ) A)Yes, because both computers are plugged into the exact same physical switch.

( ) B)Yes, provided that the switch ports are configured in trunking mode.

(x) C)No, because A belongs to VLAN 10 while D belongs to VLAN 20, and Layer 2 switching keeps these VLANs separate.

( ) D)No, unless both computers share the exact same MAC address table entry.
  [answer: 2]

 Different VLANs = different broadcast domains. Traffic between them needs a router (layer 3). A trunk only carries several VLANs between switches; it doesn't join them.

 7.
 Major II (261) · Q4 Part 1 · 2 mk
 A network has been designed but there seems to be some design problems. Three switches are connected as shown in the diagram below. [0.5 each, total 2 marks]

[diagram: Switch0 · Switch1 · Switch2]

 Choose the correct answers from the box below (only 04 keywords should be used)

 loop |  Virtual Local Area Network (VLAN) |  packet fragmentation overflow |  blocked |  disabled |  broadcast storm |  Spanning Tree Protocol |  collision domain |

 a) When a computer sends a broadcast frame, the first switch floods it through its other forwarding ports. The other switches receive and re-flood it. Because the switches form a  [choose: choose… / loop / Virtual Local Area Network (VLAN) / packet fragmentation overflow / blocked / disabled / broadcast storm / Spanning Tree Protocol / collision domain] [answer: loop] , copies can return to switches that have already forwarded them and continue circulating.

 b) A  [choose: choose… / loop / Virtual Local Area Network (VLAN) / packet fragmentation overflow / blocked / disabled / broadcast storm / Spanning Tree Protocol / collision domain] [answer: broadcast storm]  is defined as the uncontrolled circulation and replication of broadcast frames, consuming bandwidth and device resources.

 c)  [choose: choose… / loop / Virtual Local Area Network (VLAN) / packet fragmentation overflow / blocked / disabled / broadcast storm / Spanning Tree Protocol / collision domain] [answer: Spanning Tree Protocol]  creates a loop-free logical topology by placing selected redundant ports into a non-forwarding state while ensuring all switches remain reachable through the remaining active paths.

 d) Redundant links provide alternative paths if an active link fails, allowing STP to recalculate the topology and activate an appropriate previously  [choose: choose… / loop / Virtual Local Area Network (VLAN) / packet fragmentation overflow / blocked / disabled / broadcast storm / Spanning Tree Protocol / collision domain] [answer: blocked]  path.

 Redundant switches form a loop → broadcasts circulate forever → broadcast storm. Spanning Tree puts some ports in the blocking state so the active topology is a tree; if a link fails, a blocked port is brought back to forwarding. "Disabled" is the trap for (d): STP blocks ports, it doesn't disable them.

 8.
 Major II (261) · Q5 Part 1 · 1 mk
 Consider the network shown below. It contains router R1, two switches S1, S2, and two hubs H1, H2, and several computers. [0.5 each, total 1 mark]

[diagram: H1 · S1 · S2 · H2 · R1 · A · B · PC1 · PC2 · PC3 · PC6 · PC4 · PC5]

 1. Calculate the total number of collision domains.  ____ [answer: 6]

 2. Calculate the total number of broadcast domains.  ____ [answer: 2]

 Every switch port is its own collision domain; a hub and everything on it is one. S1: H1 side (H1 + PC1 + PC2), PC3, link to R1-A = 3. S2: link to R1-B, PC6, H2 side (H2 + PC4 + PC5) = 3. Total 6. Only the router splits broadcasts: one per router interface = 2.

 9.
 Major II (261) · Q5 Part 2 · 3.5 mk
 The switch is just switched on and is in the learning mode (starts with an empty switching table). The figure shows the PC with physical addresses (MAC) as 10 to 35. [0.5 each, total 3.5 marks]

[diagram: Switch · 1 · 2 · 3 · 4 · 5 · 6 · 7 · 8 · 10 · 20 · 30 · 15 · 25 · 35]

 a) Using the switch's source-address learning mechanism, indicate the new entry added to the switching table as a result of each sequential transmission below: I. Case 1: PC (10) sends a frame to PC (25) · II. Case 2: PC (25) sends a frame to PC (10) · III. Case 3: PC (20) sends a frame to FF:FF:FF:FF:FF:FF

  |  Physical Address (Source - MAC) |  Source Port # |

 i) |  10 (Example) |    ____ [answer: 1]   |

 ii) |    ____ [answer: 25]   |  7 (Example) |

 iii) |    ____ [answer: 20]   |    ____ [answer: 2]   |

 b) Also explain how the switch will forward the received frame to destination in each case.

 I. Case 1 Forwarding:  [choose: choose… / Send to specific destination port / Send to all ports (flooding)] [answer: Send to all ports (flooding)]

 II. Case 2 Forwarding:  [choose: choose… / Send to specific destination port / Send to all ports (flooding)] [answer: Send to specific destination port]

 III. Case 3 Forwarding:  [choose: choose… / Send to specific destination port / Send to all ports (flooding)] [answer: Send to all ports (flooding)]

 The switch learns from the source and decides from the destination. Case 1: learns 10 → port 1; 25 is unknown → flood. Case 2: learns 25 → port 7; 10 is known (port 1) → forward to port 1 only. Case 3: learns 20 → port 2; FF:FF:FF:FF:FF:FF is broadcast → flood (every port except 2).

###  Chapter 7: Network Layer Data Transfer/18

 1.
 Major II (181) · Q1 · 0.25 mk
 The first address assigned to an organization in classless addressing ________.

( ) A)must be a power of 4

(x) B)must be fully divisible by the number of addresses

( ) C)must belong to one of the A, B, or C classes
  [answer: 1]

 A classless block must start on a boundary of its own size, so the first address is divisible by the number of addresses.

 2.
 Major II (181) · Q2 · 0.25 mk
 What is the first address of a block of classless addresses if one of the addresses is 12.2.2.76/10?

( ) A)12.2.2.0

( ) B)12.2.0.0

(x) C)12.0.0.0
  [answer: 2]

 Keep the first 10 bits and zero the rest: 12.00000010… becomes 12.00000000.0.0, so 12.0.0.0.

 3.
 Major II (181) · Q3 · 0.25 mk
 In a block, the mask in CIDR is /15; we can write the same as.

(x) A)255.254.0.0

( ) B)255.255.0.0

( ) C)255.224.0.0
  [answer: 0]

 Fifteen 1s: 11111111.11111110.0.0, which is 255.254.0.0.

 4.
 Major II (181) · Q4 · 0.25 mk
 Identify the class of the following IPv4 address: 192.1.2.3.

( ) A)Class A

( ) B)Class B

(x) C)Class C
  [answer: 2]

A first byte from 192 to 223 is Class C.

 5.
 Major II (181) · Q5 · 4 mk
 A block with starting address of 204.15.5.0/24. Design variable length classless subneting according to the requirement below and also show the valid range of addresses each subnet will have?

 Network A with 50 hosts

Network B with 118 hosts

 To be marked automatically, allocate the largest network first, starting at the beginning of the block.

 Subnet |  Prefix |  Network address |  First valid host |  Last valid host |  Broadcast |

 Network B (118 hosts) |    ____ [answer: 25]   |    ____   |    ____   |    ____   |    ____   |

 Network A (50 hosts) |    ____ [answer: 26]   |    ____   |    ____   |    ____   |    ____   |

 Allocate the biggest first. B needs 118 + 2 = 120 addresses, so a block of 128 (/25): .0 to .127. A needs 50 + 2 = 52, so a block of 64 (/26): .128 to .191. Valid hosts exclude the network and broadcast addresses.

 6.
 Major II (181) · Q7 · 0.25 mk
 Routers in the path are not allowed to ________.

( ) A)fragment the packet they receive

( ) B)decapsulate the packet

(x) C)change source or destination address
  [answer: 2]

 Routers may fragment an IPv4 packet when it exceeds the next link's MTU. They never change the source or destination address. (c) follows the textbook rule; (b) is the closest alternative, since routers decapsulate only to fragment.

 7.
 Major II (181) · Q8 · 0.25 mk
 What is true about Time to Live (TTL) field of IP header:

( ) A)Router discards the packet when it value becomes 1.

(x) B)Router discards the packet when it value becomes 0.

( ) C)Router gives top priority to that packet when this field has 100.
  [answer: 1]

 Each router decrements TTL. When it reaches 0 the packet is discarded, which stops it looping forever.

 8.
 Major II (181) · Q11 · 1 mk
 What interface the router will choose to forward packet if it gets a packet with destination IP:180.70.65.132. Fill in the blank below:

 Network address/mask |  Next hop |  Interface |

 180.70.65.192/26 |  — |  m2 |

 180.70.65.128/25 |  — |  m0 |

 201.4.22.0/24 |  — |  m3 |

 201.4.16.0/22 |  — |  m1 |

 Default |  180.70.65.200 |  m2 |

[diagram: 180.70.65.128/25 · 180.70.65.135/25 · m0 · 201.4.16.0/22 · 201.4.16.2/22 · m1 · 201.4.22.0/24 · 201.4.22.3/24 · m3 · R1 · m2 · 180.70.65.194/26 · 180.70.65.192/26 · 180.70.65.200/26 · Rest of the Internet]

 Router will choose interface  ____ [answer: m0]  as it use  ____ [answer: AND|bitwise AND|ANDing]  operation between  ____  &  ____ . It gets result  ____ .

 Try the longest prefix first. /26: .132 AND .192 = .128, which is not 180.70.65.192. /25: .132 AND .128 = .128, which matches 180.70.65.128/25, so the packet leaves on m0.

 9.
 Major II (181) · Q13a · 2 mk
 A computer in a LAN with Private IP 10.4.4.65 wants to access a web server on internet with IP 200.53.25.67. The gateway of LAN is a router with Public IP 130.50.60.8.

 How this computer can access web resources on internet? Write the technique and explain briefly how it works in your own words (minimum 4 lines)?

____

Mark yourself:

 Model answer · 2 marks
 NAT (Network Address Translation). The computer sends the packet to its gateway. The router replaces the private source address 10.4.4.65 with its public address 130.50.60.8 and records the mapping in a translation table, using port numbers (PAT) to tell hosts apart.

 When the reply from 200.53.25.67 comes back, the router looks up the table, restores 10.4.4.65 and forwards the packet into the LAN.

 10.
 Major II (181) · Q13b · 2 mk
 A computer in a LAN with Private IP 10.4.4.65 wants to access a web server on internet with IP 200.53.25.67. The gateway of LAN is a router with Public IP 130.50.60.8.

 The same computer with IP 10.4.4.65 wants to send data within LAN to a computer with IP 10.4.4.89. How the source computer can get the physical address of that computer? Write the protocol and explain briefly how it works in your own words (4 lines atleast)?

____

Mark yourself:

 Model answer · 2 marks
 ARP (Address Resolution Protocol). The source first checks its ARP cache. If the address is missing, it broadcasts an ARP request asking who has 10.4.4.89.

 Every host on the LAN receives it, but only 10.4.4.89 answers, with a unicast ARP reply carrying its MAC address. The source stores the result in its cache and sends the frame.

 11.
 Major II (181) · Q13c · 2 mk
 A computer in a LAN with Private IP 10.4.4.65 wants to access a web server on internet with IP 200.53.25.67. The gateway of LAN is a router with Public IP 130.50.60.8.

 The network administrator of above LAN is tired of manually giving IPs to this LAN of 200 computers? Suggest a solution to make his job easy?

____

Mark yourself:

 Model answer · 2 marks
 DHCP (Dynamic Host Configuration Protocol). A DHCP server automatically leases each computer an IP address, along with the subnet mask, default gateway and DNS server, so nothing has to be configured by hand.

 12.
 Major II (261) · Q1-2 · 0.5 mk
 A network administrator is manually configuring a new desktop computer to connect to the corporate network. The administrator inputs the IP Address 172.16.5.20 and the Subnet Mask 255.255.0.0. However, the computer cannot access the internet, only local network resources. Which crucial piece of information did the administrator likely forget to configure?

( ) A)The MAC address of the switch port.

(x) B)The Default Gateway IP address.

( ) C)The VLAN ID for the department.

( ) D)The Spanning Tree Protocol priority.
  [answer: 1]

 Local traffic works with an IP and mask alone. Anything outside the network must go to the router, the default gateway. Without it the host has nowhere to send off-network packets.

 13.
 Major II (261) · Q1-4 · 0.5 mk
 When a client requests an IP configuration from a DHCP server, which database does the server check first before selecting an address from the dynamic pool?

( ) A)DNS host resolution table

(x) B)Static IP addresses database

( ) C)Default gateway forwarding table

( ) D)Dynamic temporary address pool
  [answer: 1]

 A DHCP server has a static database (fixed physical-to-IP bindings) and a dynamic pool. It checks the static database first; only if the client isn't there does it lease a temporary address from the pool.

 14.
 Major II (261) · Q1-5 · 0.5 mk
 Why does a NAT-enabled border router inherently provide basic firewall protection for devices on an internal network?

( ) A)NAT automatically strips and drops all incoming UDP protocol packets at the interface.

( ) B)Internal private IP addresses are fully encrypted before leaving the local subnet.

(x) C)External hosts cannot initiate connections to an internal machine unless an internal machine initiates the communication session first.

( ) D)NAT converts all incoming external packets into local ARP broadcast messages.
  [answer: 2]

 The translation table only gets an entry when an inside host sends first. An unsolicited packet from outside matches no entry, so the router can't tell which private host it is for and drops it. NAT doesn't encrypt or drop UDP.

 15.
 Major II (261) · Q3 · 2 mk
 For each address below, identify its class. For each class write the default subnet mask and classful network address. [0.25 each, total 2.0 marks]

 IP address |  Class |  Default mask |  Classful network address |

 25.18.7.9 |    [choose: choose… / A / B / C / D / E] [answer: A]   |  255.0.0.0/8 (given as example) |    ____   |

 150.40.12.8 |    [choose: choose… / A / B / C / D / E] [answer: B]   |    ____   |    ____   |

 200.16.5.70 |    [choose: choose… / A / B / C / D / E] [answer: C]   |    ____   |    ____   |

 First byte: 0–127 = A (/8), 128–191 = B (/16), 192–223 = C (/24). Classful network = keep the network bytes, zero the host bytes: 25.18.7.9 → 25.0.0.0 · 150.40.12.8 → 150.40.0.0 · 200.16.5.70 → 200.16.5.0.

 16.
 Major II (261) · Q4 Part 2 · 2 mk
 For the given network address 195.11.22.0 for below network, find the following: [total 2 marks]

[diagram: Cloud1 · Router6 · Switch2 · 195.11.22.0 · Switch0 · PC0 · PC1 · PC2 · PC3 · Switch1 · PC4 · PC5 · PC6 · PC7]

 The network administrator of the network (shown in Part 1) wants to create two subnets to improve the performance and management of the network. To complete his job network administrator needs to find the following:

 a. Write the subnet mask(s) for both the LANs in Decimal? (0.25 marks)  ____

 b. Write the two subnet addresses? (0.25+0.25 marks) Subnet 1:  ____  Subnet 2:  ____

 c. How many hosts addresses each subnet can have? (0.25 marks)  ____ [answer: 126]

 d. What is the default gateway of subnet 1 and subnet 2? (0.25+0.25 marks) Subnet 1:  ____  Subnet 2:  ____

 e. Write the broadcast address for both the subnets? (0.25+0.25 marks) Subnet 1:  ____  Subnet 2:  ____

 195.11.22.0 is Class C (/24). Two subnets → borrow 1 bit (21 = 2) → /25 = 255.255.255.128, block size 256 − 128 = 128. Subnets: 195.11.22.0 (.1–.126, broadcast .127) and 195.11.22.128 (.129–.254, broadcast .255). Hosts = 27 − 2 = 126. Gateway = the router interface, normally the first usable address: .1 and .129 (the last usable, .126 and .254, is also accepted).

###  Chapter 8: Network Layer Routing/1

 1.
 Major II (181) · Q10 · 1 mk
 See the below diagram showing R1 and R4, Write will the routers have RIP running or BGP or both?

[diagram: Autonomous system · Autonomous system · Autonomous system · Autonomous system · R1 · R2 · R3 · R4]

 R1:  [choose: choose… / RIP / BGP / Both RIP and BGP] [answer: Both RIP and BGP]  R4:  [choose: choose… / RIP / BGP / Both RIP and BGP] [answer: Both RIP and BGP]

 R1 and R4 both sit at the edge of an autonomous system. Each runs RIP inside its own AS and BGP to reach the neighbouring AS.
