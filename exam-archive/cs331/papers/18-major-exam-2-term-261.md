# CS331 | Major Exam II (Term 261) - Chapters 6 and 7

Course: CS331  
Source: docs/academics/computer-science/cs331/exams/18-major-exam-2-term-261/major-exam-2-term-261.html

## Paper

### CS331 Major Exam II, Term 261

-  Transcribed from the Term 261 blank copy. Answers are worked out here and checked against the course slides; each one explains the working.

- The tag on each question shows its course chapter.

14Questions

15Marks

2Chapters

CS331 - Major Exam II - Term 261

 Chapters 6 and 7Total: 15Score: /15

 Total  /3

Question #1 MCQs [0.5 each, total 3.0 marks]

 Please read each scenario and question carefully. Select the best answer from the choices provided (A, B, C, or D).

 1.
 Ch 6
 A company has a computer belonging to the "HR Department" located in a room full of "IT Department" computers. The HR computer needs to be on the same broadcast domain as other HR computers in a different building, but the company does not want to run new physical cables to separate the departments. What is the technology that can solve this issue?

( ) A)VLANs physically move the HR computer to the IT room by changing the switch port wiring.

(x) B)VLANs divide the physical LAN into logical LANs using software, allowing the HR computer to be grouped with other HR devices regardless of physical location.

( ) C)VLANs require the HR computer to have two Network Interface Cards (NICs) to connect to both broadcast domains.

( ) D)VLANs increase the collision domain size to include the entire building, allowing the HR computer to communicate with everyone.
  [answer: 1]

 A VLAN groups stations by software configuration, not by where they are plugged in, so no recabling is needed. VLANs create broadcast domains; they don't move wiring, need two NICs or enlarge collision domains.

 2.
 Ch 7
 A network administrator is manually configuring a new desktop computer to connect to the corporate network. The administrator inputs the IP Address 172.16.5.20 and the Subnet Mask 255.255.0.0. However, the computer cannot access the internet, only local network resources. Which crucial piece of information did the administrator likely forget to configure?

( ) A)The MAC address of the switch port.

(x) B)The Default Gateway IP address.

( ) C)The VLAN ID for the department.

( ) D)The Spanning Tree Protocol priority.
  [answer: 1]

 Local traffic works with an IP and mask alone. Anything outside the network must go to the router, the default gateway. Without it the host has nowhere to send off-network packets.

 3.
 Ch 6
 A company places its HR and Sales departments in separate VLANs. What is one benefit?

(x) A)Separating their broadcast traffic

( ) B)Automatically encrypting their files

( ) C)Eliminating the need for IP addresses

( ) D)Increasing the physical speed of their cables
  [answer: 0]

 Each VLAN is its own broadcast domain, so HR broadcasts never reach Sales (less traffic, more security). VLANs don't encrypt, remove IP addressing or change cable speed.

 4.
 Ch 7
 When a client requests an IP configuration from a DHCP server, which database does the server check first before selecting an address from the dynamic pool?

( ) A)DNS host resolution table

(x) B)Static IP addresses database

( ) C)Default gateway forwarding table

( ) D)Dynamic temporary address pool
  [answer: 1]

 A DHCP server has a static database (fixed physical-to-IP bindings) and a dynamic pool. It checks the static database first; only if the client isn't there does it lease a temporary address from the pool.

 5.
 Ch 7
 Why does a NAT-enabled border router inherently provide basic firewall protection for devices on an internal network?

( ) A)NAT automatically strips and drops all incoming UDP protocol packets at the interface.

( ) B)Internal private IP addresses are fully encrypted before leaving the local subnet.

(x) C)External hosts cannot initiate connections to an internal machine unless an internal machine initiates the communication session first.

( ) D)NAT converts all incoming external packets into local ARP broadcast messages.
  [answer: 2]

 The translation table only gets an entry when an inside host sends first. An unsolicited packet from outside matches no entry, so the router can't tell which private host it is for and drops it. NAT doesn't encrypt or drop UDP.

 6.
 Ch 6
 What is the primary function of Virtual LAN (VLAN) technology, and how does a switch manage device membership?

( ) A)It groups computers physically, and switches use routing tables to map device locations.

(x) B)It divides a physical LAN into logical LANs, and switches maintain a lookup table to determine which VLAN a machine belongs to.

( ) C)It replaces physical switches with software routers that rely on dynamic IP allocation.

( ) D)It combines multiple physical networks into a single physical segment without using lookup tables.
  [answer: 1]

 VLAN = logical LANs on one physical LAN. The switch keeps a table mapping each port (or MAC) to its VLAN. Switches don't use routing tables.

 Total  /1.5

Question #2 [0.5 each, total 1.5 marks]

Eight computers connect to one switch:

 VLAN |  Connected computers |

 VLAN 10 |  A, B, C |

 VLAN 20 |  D, E, F |

 VLAN 30 |  G, H |

 1)
 Ch 6
 Given eight computers connected to a single switch configured with VLAN 10 (A, B, C), VLAN 20 (D, E, F), and VLAN 30 (G, H), how many broadcast domains exist?

( ) A)1 broadcast domain, because all computers are connected to the same physical switch.

(x) B)3 broadcast domains, corresponding to VLAN 10, VLAN 20, and VLAN 30.

( ) C)8 broadcast domains, because each computer operates in its own isolated domain.

( ) D)4 broadcast domains, including a native management VLAN.
  [answer: 1]

 One broadcast domain per VLAN: 3. Without VLANs the switch would be 1 broadcast domain. (8 would be the number of collision domains, one per port.)

 2)
 Ch 6
 If computer A (belonging to VLAN 10) sends an Ethernet broadcast across the switch, which other computers will receive the broadcast?

( ) A)All seven other computers (B, C, D, E, F, G, and H) connected to the switch.

( ) B)Only computers D, E, and F, because they share the same physical port group.

(x) C)Only computers B and C, since A's incoming port is excluded from flooding within VLAN 10.

( ) D)No other computers, because Layer 2 switches drop all broadcast traffic by default.
  [answer: 2]

 A broadcast is flooded only to ports in the same VLAN, and never back out the port it arrived on: B and C.

 3)
 Ch 6
 Can computer A communicate directly with computer D using only Layer 2 switching?

( ) A)Yes, because both computers are plugged into the exact same physical switch.

( ) B)Yes, provided that the switch ports are configured in trunking mode.

(x) C)No, because A belongs to VLAN 10 while D belongs to VLAN 20, and Layer 2 switching keeps these VLANs separate.

( ) D)No, unless both computers share the exact same MAC address table entry.
  [answer: 2]

 Different VLANs = different broadcast domains. Traffic between them needs a router (layer 3). A trunk only carries several VLANs between switches; it doesn't join them.

 Total  /2

Question #3

 Ch 7
 For each address below, identify its class. For each class write the default subnet mask and classful network address. [0.25 each, total 2.0 marks]

 IP address |  Class |  Default mask |  Classful network address |

 25.18.7.9 |    [choose: choose… / A / B / C / D / E] [answer: A]   |  255.0.0.0/8 (given as example) |    ____   |

 150.40.12.8 |    [choose: choose… / A / B / C / D / E] [answer: B]   |    ____   |    ____   |

 200.16.5.70 |    [choose: choose… / A / B / C / D / E] [answer: C]   |    ____   |    ____   |

 First byte: 0–127 = A (/8), 128–191 = B (/16), 192–223 = C (/24). Classful network = keep the network bytes, zero the host bytes: 25.18.7.9 → 25.0.0.0 · 150.40.12.8 → 150.40.0.0 · 200.16.5.70 → 200.16.5.0.

 Total  /4

Question #4: Part 1

 Ch 6
 A network has been designed but there seems to be some design problems. Three switches are connected as shown in the diagram below. [0.5 each, total 2 marks]

[diagram: Switch0 · Switch1 · Switch2]

 Choose the correct answers from the box below (only 04 keywords should be used)

 loop |  Virtual Local Area Network (VLAN) |  packet fragmentation overflow |  blocked |  disabled |  broadcast storm |  Spanning Tree Protocol |  collision domain |

 a) When a computer sends a broadcast frame, the first switch floods it through its other forwarding ports. The other switches receive and re-flood it. Because the switches form a  [choose: choose… / loop / Virtual Local Area Network (VLAN) / packet fragmentation overflow / blocked / disabled / broadcast storm / Spanning Tree Protocol / collision domain] [answer: loop] , copies can return to switches that have already forwarded them and continue circulating.

 b) A  [choose: choose… / loop / Virtual Local Area Network (VLAN) / packet fragmentation overflow / blocked / disabled / broadcast storm / Spanning Tree Protocol / collision domain] [answer: broadcast storm]  is defined as the uncontrolled circulation and replication of broadcast frames, consuming bandwidth and device resources.

 c)  [choose: choose… / loop / Virtual Local Area Network (VLAN) / packet fragmentation overflow / blocked / disabled / broadcast storm / Spanning Tree Protocol / collision domain] [answer: Spanning Tree Protocol]  creates a loop-free logical topology by placing selected redundant ports into a non-forwarding state while ensuring all switches remain reachable through the remaining active paths.

 d) Redundant links provide alternative paths if an active link fails, allowing STP to recalculate the topology and activate an appropriate previously  [choose: choose… / loop / Virtual Local Area Network (VLAN) / packet fragmentation overflow / blocked / disabled / broadcast storm / Spanning Tree Protocol / collision domain] [answer: blocked]  path.

 Redundant switches form a loop → broadcasts circulate forever → broadcast storm. Spanning Tree puts some ports in the blocking state so the active topology is a tree; if a link fails, a blocked port is brought back to forwarding. "Disabled" is the trap for (d): STP blocks ports, it doesn't disable them.

Question #4: Part 2

 Ch 7
 For the given network address 195.11.22.0 for below network, find the following: [total 2 marks]

[diagram: Cloud1 · Router6 · Switch2 · 195.11.22.0 · Switch0 · PC0 · PC1 · PC2 · PC3 · Switch1 · PC4 · PC5 · PC6 · PC7]

 The network administrator of the network (shown in Part 1) wants to create two subnets to improve the performance and management of the network. To complete his job network administrator needs to find the following:

 a. Write the subnet mask(s) for both the LANs in Decimal? (0.25 marks)  ____

 b. Write the two subnet addresses? (0.25+0.25 marks) Subnet 1:  ____  Subnet 2:  ____

 c. How many hosts addresses each subnet can have? (0.25 marks)  ____ [answer: 126]

 d. What is the default gateway of subnet 1 and subnet 2? (0.25+0.25 marks) Subnet 1:  ____  Subnet 2:  ____

 e. Write the broadcast address for both the subnets? (0.25+0.25 marks) Subnet 1:  ____  Subnet 2:  ____

 195.11.22.0 is Class C (/24). Two subnets → borrow 1 bit (21 = 2) → /25 = 255.255.255.128, block size 256 − 128 = 128. Subnets: 195.11.22.0 (.1–.126, broadcast .127) and 195.11.22.128 (.129–.254, broadcast .255). Hosts = 27 − 2 = 126. Gateway = the router interface, normally the first usable address: .1 and .129 (the last usable, .126 and .254, is also accepted).

 Total  /4.5

Question #5: Part 1

 Ch 6
 Consider the network shown below. It contains router R1, two switches S1, S2, and two hubs H1, H2, and several computers. [0.5 each, total 1 mark]

[diagram: H1 · S1 · S2 · H2 · R1 · A · B · PC1 · PC2 · PC3 · PC6 · PC4 · PC5]

 1. Calculate the total number of collision domains.  ____ [answer: 6]

 2. Calculate the total number of broadcast domains.  ____ [answer: 2]

 Every switch port is its own collision domain; a hub and everything on it is one. S1: H1 side (H1 + PC1 + PC2), PC3, link to R1-A = 3. S2: link to R1-B, PC6, H2 side (H2 + PC4 + PC5) = 3. Total 6. Only the router splits broadcasts: one per router interface = 2.

Question #5: Part 2

 Ch 6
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
