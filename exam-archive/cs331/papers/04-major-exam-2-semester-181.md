# CS331 | Major Exam II (Semester 181) - Chapters 3, 4, 7 and 8

Course: CS331  
Source: docs/academics/computer-science/cs331/exams/04-major-exam-2-semester-181/major-exam-2-semester-181.html

## Paper

### CS331 Major Exam II, Semester 181

-  Answers are checked against the course slides, and each one explains the working.

- The tag on each question shows its course chapter.

15Questions

15Marks

4Chapters

CS331 - Major Exam II - Semester 181

 Part 1/5 |  Part 2/4 |  Part 3/6 |  Total /15 |

  |   |   |   |

 Total  /5

Part I (0.25X4=1 marks, Q5 = 4 marks)

 1.
 Ch 7
 The first address assigned to an organization in classless addressing ________.

( ) A)must be a power of 4

(x) B)must be fully divisible by the number of addresses

( ) C)must belong to one of the A, B, or C classes
  [answer: 1]

 A classless block must start on a boundary of its own size, so the first address is divisible by the number of addresses.

 2.
 Ch 7
 What is the first address of a block of classless addresses if one of the addresses is 12.2.2.76/10?

( ) A)12.2.2.0

( ) B)12.2.0.0

(x) C)12.0.0.0
  [answer: 2]

 Keep the first 10 bits and zero the rest: 12.00000010… becomes 12.00000000.0.0, so 12.0.0.0.

 3.
 Ch 7
 In a block, the mask in CIDR is /15; we can write the same as.

(x) A)255.254.0.0

( ) B)255.255.0.0

( ) C)255.224.0.0
  [answer: 0]

 Fifteen 1s: 11111111.11111110.0.0, which is 255.254.0.0.

 4.
 Ch 7
 Identify the class of the following IPv4 address: 192.1.2.3.

( ) A)Class A

( ) B)Class B

(x) C)Class C
  [answer: 2]

A first byte from 192 to 223 is Class C.

(4 marks)

 5.
 Ch 7
 A block with starting address of 204.15.5.0/24. Design variable length classless subneting according to the requirement below and also show the valid range of addresses each subnet will have?

 Network A with 50 hosts

Network B with 118 hosts

 To be marked automatically, allocate the largest network first, starting at the beginning of the block.

 Subnet |  Prefix |  Network address |  First valid host |  Last valid host |  Broadcast |

 Network B (118 hosts) |    ____ [answer: 25]   |    ____   |    ____   |    ____   |    ____   |

 Network A (50 hosts) |    ____ [answer: 26]   |    ____   |    ____   |    ____   |    ____   |

 Allocate the biggest first. B needs 118 + 2 = 120 addresses, so a block of 128 (/25): .0 to .127. A needs 50 + 2 = 52, so a block of 64 (/26): .128 to .191. Valid hosts exclude the network and broadcast addresses.

 Total  /4

Part II (Q6-Q9=0.25 marks)

 6.
 Ch 4
 In 1000Base F stands for 1000:  ____  F:  ____

 1000Base-F is Gigabit Ethernet over fiber: 1000 Mbps, baseband, F for fiber.

 7.
 Ch 7
 Routers in the path are not allowed to ________.

( ) A)fragment the packet they receive

( ) B)decapsulate the packet

(x) C)change source or destination address
  [answer: 2]

 Routers may fragment an IPv4 packet when it exceeds the next link's MTU. They never change the source or destination address. (c) follows the textbook rule; (b) is the closest alternative, since routers decapsulate only to fragment.

 8.
 Ch 7
 What is true about Time to Live (TTL) field of IP header:

( ) A)Router discards the packet when it value becomes 1.

(x) B)Router discards the packet when it value becomes 0.

( ) C)Router gives top priority to that packet when this field has 100.
  [answer: 1]

 Each router decrements TTL. When it reaches 0 the packet is discarded, which stops it looping forever.

 9.
 Ch 3
 Technique/s for sharing the transmission medium using channelization is/are:

( ) a.CDMA

( ) b.TDMA

(x) c.Both CDMA and TDMA
  [answer: 2]

 Channelization has three methods: FDMA, TDMA and CDMA.

 10.
 Ch 8
 See the below diagram showing R1 and R4, Write will the routers have RIP running or BGP or both?

[diagram: Autonomous system · Autonomous system · Autonomous system · Autonomous system · R1 · R2 · R3 · R4]

 R1:  [choose: choose… / RIP / BGP / Both RIP and BGP] [answer: Both RIP and BGP]  R4:  [choose: choose… / RIP / BGP / Both RIP and BGP] [answer: Both RIP and BGP]

 R1 and R4 both sit at the edge of an autonomous system. Each runs RIP inside its own AS and BGP to reach the neighbouring AS.

(1 mark)

 11.
 Ch 7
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

(1 mark)

 12.
 Ch 3
 Write the main difference between CSMA and CSMA/CD?

____

Mark yourself:

 Model answer · 1 marks
 CSMA senses the medium before sending, which reduces collisions, but it has no procedure once a collision happens.

 CSMA/CD adds collision detection: the station keeps monitoring while it transmits. On a collision it stops, sends a jamming signal, waits a random backoff time and retries.

 Total  /6

Part III (Q13 = 6 marks)

 13. A computer in a LAN with Private IP 10.4.4.65 wants to access a web server on internet with IP 200.53.25.67. The gateway of LAN is a router with Public IP 130.50.60.8.

 a.
 Ch 7
 How this computer can access web resources on internet? Write the technique and explain briefly how it works in your own words (minimum 4 lines)?

____

Mark yourself:

 Model answer · 2 marks
 NAT (Network Address Translation). The computer sends the packet to its gateway. The router replaces the private source address 10.4.4.65 with its public address 130.50.60.8 and records the mapping in a translation table, using port numbers (PAT) to tell hosts apart.

 When the reply from 200.53.25.67 comes back, the router looks up the table, restores 10.4.4.65 and forwards the packet into the LAN.

 b.
 Ch 7
 The same computer with IP 10.4.4.65 wants to send data within LAN to a computer with IP 10.4.4.89. How the source computer can get the physical address of that computer? Write the protocol and explain briefly how it works in your own words (4 lines atleast)?

____

Mark yourself:

 Model answer · 2 marks
 ARP (Address Resolution Protocol). The source first checks its ARP cache. If the address is missing, it broadcasts an ARP request asking who has 10.4.4.89.

 Every host on the LAN receives it, but only 10.4.4.89 answers, with a unicast ARP reply carrying its MAC address. The source stores the result in its cache and sends the frame.

 c.
 Ch 7
 The network administrator of above LAN is tired of manually giving IPs to this LAN of 200 computers? Suggest a solution to make his job easy?

____

Mark yourself:

 Model answer · 2 marks
 DHCP (Dynamic Host Configuration Protocol). A DHCP server automatically leases each computer an IP address, along with the subnet mask, default gateway and DNS server, so nothing has to be configured by hand.
