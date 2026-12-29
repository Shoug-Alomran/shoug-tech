# CS331 | Quiz 1 - Chapter 1

Course: CS331  
Source: docs/academics/computer-science/cs331/exams/01-quiz-1/quiz-1.html

## Paper

### CS331 Quiz 1

-  Answers are checked against the course slides, and each one explains the working.

- The tag on each question shows its course chapter.

8Questions

5Marks

1Chapters

CS-331 (Computer Networks)

 Quiz 1 (5 marks)Time (30 minutes)Score: /5

1. True/ False (1 mark)

 a)
 Ch 1
 Well-defined layers interfaces allow changing the implementation of one layer with a completely different implementation without affecting the other layers.

(x) i.True

( ) ii.False
  [answer: 0]

 Layers talk only through their interfaces, so one layer's implementation can be replaced while its interface stays the same.

 b)
 Ch 1
 Physical and data link are implemented in hardware in the network interface card (NIC)

(x) i.True

( ) ii.False
  [answer: 0]

 The NIC holds the physical and data link layers. The upper layers run in software.

 c)
 Ch 1
 Semantics of protocol means structure or format of the data message, and their order.

( ) i.True

(x) ii.False
  [answer: 1]

 That describes syntax. Semantics is the meaning of each section of bits.

 d)
 Ch 1
 National ISPs (Tier-2 ISPs) connect to each other at private peering points.

( ) i.True

(x) ii.False
  [answer: 1]

 National ISPs interconnect at IXPs (public peering). Private peering points are how international ISPs connect.

(1 mark)

 2.
 Ch 1
 Match the following table with appropriate OSI Layers.

 1 |  Packet delivery from source to destination. |    [choose: choose… / Physical / Data Link / Network / Transport / Session / Presentation / Application] [answer: Network]   |

 2 |   Deals with Physical characteristics of transmission medium  |    [choose: choose… / Physical / Data Link / Network / Transport / Session / Presentation / Application] [answer: Physical]   |

 3 |   Deals with Physical addresses and node to node delivery of frames  |    [choose: choose… / Physical / Data Link / Network / Transport / Session / Presentation / Application] [answer: Data Link]   |

 4 |  Routers works on this layer |    [choose: choose… / Physical / Data Link / Network / Transport / Session / Presentation / Application] [answer: Network]   |

 Network layer: source-to-destination packets and routers. Data link: node-to-node frames and physical addresses. Physical: the medium itself.

(1 mark)

 3.
 Ch 1
 For each of the following networks, write about is the network robust if one computer connection fails?

 i. Five devices arranged in a star topology  [choose: choose… / The network still works / The whole network fails] [answer: The network still works]

 ii. Five devices arranged in a ring topology  [choose: choose… / The network still works / The whole network fails] [answer: The whole network fails]

 In a star, only the device on the failed link drops out. In a simple ring, a single break stops the signal going around, so the entire network fails.

(1 mark)

 4.
 Ch 1
 Computer with IP address A wants to send packet to computer IP address H. Show the Packet and frames encapsulated by source computer A and then by the next node Router.

[diagram: 10 | A · 87 | E · Bus · 20 | F · T | 99 · H · 71]

 Frame |  Source physical |  Destination physical |  Packet source (logical) |  Packet destination (logical) |

 Frame sent by computer A |    ____ [answer: 10]   |    ____ [answer: 20]   |    ____ [answer: A]   |    ____ [answer: H]   |

 Frame sent by the router |    ____ [answer: 99]   |    ____ [answer: 71]   |    ____ [answer: A]   |    ____ [answer: H]   |

 Logical addresses A and H stay the same end to end. Physical addresses change on every hop: 10 to 20 on the first link, then 99 to 71 after the router.

(1 mark)

 5.
 Ch 1
 A new company XYZ has opened in KSA. The company is planning to have two offices; one in Al Waha, Riyadh and other one in Dariya, Riyadh. Company has hired 5 employees for Riyadh office and 4 employees for Jeddah office. The company wants to establish a network between the two offices.

 i. Draw a network diagram for the company XYZ two offices using star topology. Sketch it on paper, then compare.

____

Mark yourself:

 Model answer · 0.5 marks
 Each office is a star: its computers connect to one central hub or switch (5 at one office, 4 at the other). The two central devices are then linked to join the offices.

[diagram: Dariya office · Hub · Al Waha office · Hub · Link between offices]

 ii. Name the type of network you designed.  ____

 Al Waha and Dariya are both in Riyadh, so a network spanning one city is a MAN, not a WAN. The paper mentions Jeddah by mistake: the graded copy corrected WAN to MAN.
