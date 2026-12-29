# CS331 | Major Exam I (Semester 181) - Chapters 1 and 2

Course: CS331  
Source: docs/academics/computer-science/cs331/exams/02-major-exam-1-semester-181/major-exam-1-semester-181.html

## Paper

### CS331 Major Exam I, Semester 181, Version A

-  Answers are checked against the course slides, and each one explains the working.

- The tag on each question shows its course chapter.

-  Short answers are self-marked: open the model answer, then choose your mark.

13Questions

15Marks

2Chapters

CS 331 - Major Exam I - Semester 181

 Time Duration: 1 hourMarks = 15Score: /15

VERSION A

 Course Learning outcome 2:Total (  /11.5)

(Each objective 0.25 marks)

 1.
 Ch 2
Computer networks are the example of:

( ) a.Analog to Digital transmission

(x) b.Digital to Digital Transmission

( ) c.Analog to Analog Transmission
  [answer: 1]

 Computers produce digital data and send it as digital signals, which is digital-to-digital conversion (line coding).

 2.
 Ch 2
The bit rate for the below signal is:

[diagram: Level 4 · Level 3 · Level 2 · Level 1 · Amplitude · 11 · 10 · 01 · 01 · 00 · 00 · 00 · 10 · 1 s · Time]

( ) a.12

( ) b.8

(x) c.16
  [answer: 2]

 Eight signal elements fit in one second and each carries log24 = 2 bits, so the bit rate is 8 × 2 = 16 bps.

 3.
 Ch 2
 Which statement is true about the figure below

[diagram: Time]

( ) a.It is a composite signal with single sine wave in it.

(x) b.It is a composite signal with many sine waves in it

( ) c.It is a composite signal with only digital signals in it.
  [answer: 1]

 A composite signal is the sum of many sine waves. The ripple on each flat top shows the added harmonics.

 4.
 Ch 2
 Figure below is example of Today's Telephone networks; choose the statement true about it.

[diagram: Customer premises equipment · Computer · Modem · Digital (short cable) · Codec · End office · Customer premises equipment · Computer · Modem · Digital (short cable) · Codec · End office · Toll office]

( ) a.Today's Telephone network is only using Digital transmission

(x) b.Today's Telephone network is using combination of Analog and Digital transmissions

( ) c.Today's Telephone network is only using Analog Transmission
  [answer: 1]

 The local loop from modem to end office is analog. The codec at the end office converts it, and the trunk between offices is digital.

 5.
 Ch 2
 Periodic Digital Signals are used mostly in Computer Data Communications.

( ) a.True

(x) b.False
  [answer: 1]

 Data communication mostly uses nonperiodic digital signals, because real data does not repeat in a fixed pattern.

 6.
 Ch 2
 Figure below explains the problem between sender and receiver computer which is:

[diagram: Sent · 1 · 0 · 1 · 1 · 0 · 0 · 0 · 1 · Time · 1 · 1 · 0 · 1 · 1 · 1 · 0 · 0 · 0 · 0 · 1 · 1 · Time · Received]

( ) a.Phase disorientation

( ) b.distortion

(x) c.lacks synchronization
  [answer: 2]

 The receiver's clock runs faster, so 8 sent bits are read as 12. The bit intervals no longer line up, which is a synchronization problem.

Small Answer Questions (each 2 marks)

 1.
 Ch 2
 Briefly write in two lines about attenuation in signals? What devices are used to rectify the problem?

____

Mark yourself:

 Model answer · 2 marks
 Attenuation is the loss of signal energy as the signal travels, because the medium resists it. The signal gets weaker with distance.

 Fix: amplifiers boost analog signals. Repeaters regenerate digital signals.

 2.
 Ch 2
 Differentiate between Propagation time and Transmission time in your own words.

____

Mark yourself:

 Model answer · 2 marks
 Propagation time is how long one bit takes to travel from one node to the next: distance ÷ propagation speed. It depends on distance and the medium.

 Transmission time is how long it takes to put the whole message onto the link: message length in bits ÷ bandwidth. It depends on message size and bandwidth.

 3.
 Ch 1
 The Computer A wants to send data to Computer D. Draw the responsibility/scope of Data link layer, Network layer and transport layer in the communication from A to D.

[diagram: A · End system · Link · B · Intermediate · Link · C · Link · D · Link · E · Link · F · Intermediate · End system]

____

Mark yourself:

 Model answer · 2 marks

-  Data link layer: node to node, once per hop (A to B, B to C, C to D). Unit: frame.

-  Network layer: end to end, host A to host D across all the routers. Unit: packet.

-  Transport layer: process to process, from a process on A to a process on D. Unit: segment.

 4.
 Ch 2
 Define bandwidth delay product in measuring performance of a channel? What we get in result of this product?

____

Mark yourself:

 Model answer · 2 marks
 Bandwidth-delay product = bandwidth × delay. Think of the link as a pipe: bandwidth is its cross-section and delay is its length.

 The result is the number of bits that can fill the link, which is the length of the link in bits.

 5.
 Ch 2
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

 Course Learning outcome 1:Total (  /3.5)

 Ch 1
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

(2 marks)

 6.
 Ch 1
 Assume we want an internet connection for our home from an ISP. Draw a diagram showing how your home computer will be connected to different tiers of ISPs to access internet. Also name the two types of Connections between different tiers of ISPs?

Sketch it on paper, then compare.

____

Mark yourself:

 Model answer · 2 marks

[diagram: International · Tier 1 ISP · Tier 1 ISP · National · Tier 2 ISP · Tier 2 ISP · Local · Tier 3 ISP · Tier 3 ISP · Private peering point · IXP · Your home computer]

-  Private peering points: direct connections owned by the ISPs. International (Tier 1) ISPs connect this way.

-  Internet Exchange Points (IXP), or public peering: shared facilities run by a third party. National ISPs interconnect this way.
