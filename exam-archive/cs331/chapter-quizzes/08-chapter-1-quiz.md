# CS331 | Chapter 1 Quiz - Data Communications, Networks and Layering

Course: CS331  
Source: docs/academics/computer-science/cs331/exams/08-chapter-1-quiz/chapter-1-quiz.html

## Paper

###  CS331 Chapter 1 Quiz: Data Communications, Networks and Layering

-  25 questions over 5 concepts: every idea in the Chapter 1 slides is tested at least once.

-  Fill tables and diagrams like the exam: type into the boxes or pick from the menus, then press Check.

- Each question has a model answer that explains the working.

25Questions

27Marks

1Chapters

###  1. Data communication/5

 1.
 Data communication
 The five components of a data communication system are the message, the  ____ [answer: sender|source] , the  ____ [answer: receiver|destination] , the  ____ [answer: transmission medium|medium]  and the  ____ [answer: protocol|protocols] .

 Message, sender, receiver, transmission medium and protocol.

 2.
 Data communication
Match each data flow mode to an example.

 Device |  Data flow |

 Keyboard to computer |    [choose: choose… / Simplex / Half-duplex / Full-duplex] [answer: Simplex]   |

 Walkie-talkie |    [choose: choose… / Simplex / Half-duplex / Full-duplex] [answer: Half-duplex]   |

 Telephone call |    [choose: choose… / Simplex / Half-duplex / Full-duplex] [answer: Full-duplex]   |

 Simplex is one way only; half-duplex is both ways but one at a time; full-duplex is both ways at once.

 3.
 Data communication
 Which network criterion covers the frequency of failures and the time a network takes to recover?

( ) a.Performance

(x) b.Reliability

( ) c.Security

( ) d.Topology
  [answer: 1]

 Reliability is measured by how often failures happen, the recovery time and robustness in a catastrophe.

 4.
 Data communication
 True or false: Throughput and delay are both performance measures, and raising throughput usually increases delay.

(x) i.True

( ) ii.False
  [answer: 0]

 More throughput means more traffic in the network, which increases queuing, so the two often conflict.

 5.
 Data communication
A link shared by more than two devices is a…

( ) a.Point-to-point connection

(x) b.Multipoint (multidrop) connection

( ) c.Mesh link

( ) d.Simplex link
  [answer: 1]

 Multipoint links are shared by several devices; point-to-point links connect exactly two.

###  2. Topologies/5

 1.
 Topologies
 A full mesh of 7 devices needs  ____ [answer: 21]  links, and each device needs  ____ [answer: 6]  I/O ports.

 Links = n(n − 1)/2 = 7 × 6 / 2 = 21; ports per device = n − 1 = 6.

 2.
 Topologies
 Fill the number of links needed for 10 devices.

 Topology |  Links |

 Star (to a hub) |    ____ [answer: 10]   |

 Ring |    ____ [answer: 10]   |

 Full mesh |    ____ [answer: 45]   |

 Star: one link per device. Ring: n links. Mesh: n(n − 1)/2 = 45.

 3.
 Topologies
 In which topology does one broken cable in the main backbone stop the whole network?

( ) a.Star

( ) b.Mesh

(x) c.Bus

( ) d.Hybrid star
  [answer: 2]

 Every device taps the single bus backbone, so a break in it disconnects everyone.

 4.
 Topologies
 Which topology gives privacy, robustness and easy fault isolation but needs the most cabling?

(x) a.Mesh

( ) b.Star

( ) c.Bus

( ) d.Ring
  [answer: 0]

 Dedicated links between every pair of devices: robust and private, but expensive.

 5.
 Topologies
 True or false: In a star topology, if the hub fails the whole network fails.

(x) i.True

( ) ii.False
  [answer: 0]

Every link goes through the hub.

###  3. Network types, Internet and standards/5

 1.
 Network types, Internet and standards
Classify each network.

 Network |  Type |

 The computers in one school building |    [choose: choose… / LAN / MAN / WAN] [answer: LAN]   |

 A cable TV network covering a city |    [choose: choose… / LAN / MAN / WAN] [answer: MAN]   |

  A company's offices in Riyadh, Dubai and London joined together  |    [choose: choose… / LAN / MAN / WAN] [answer: WAN]   |

 LAN = building or campus, MAN = city, WAN = country or continent.

 2.
 Network types, Internet and standards
 STC and Mobily are examples of which ISP level?

( ) a.Tier 1 (international backbone)

(x) b.Tier 2 (national)

( ) c.Tier 3 (local)

( ) d.Customer network
  [answer: 1]

 National ISPs are tier 2; Sprint and AT&T are tier 1 backbones.

 3.
 Network types, Internet and standards
 True or false: National (tier 2) ISPs connect to each other at private peering points.

( ) i.True

(x) ii.False
  [answer: 1]

 National ISPs meet at Internet Exchange Points (public peering). Private peering points join international ISPs.

 4.
 Network types, Internet and standards
 The three elements of a protocol are  ____ [answer: syntax]  (format of the data),  ____ [answer: semantics]  (meaning of each section) and  ____ [answer: timing]  (when and how fast).

Syntax, semantics, timing.

 5.
 Network types, Internet and standards
 Which organization creates standards for LANs and MANs (802.x)?

( ) a.ISO

( ) b.ITU-T

(x) c.IEEE

( ) d.W3C
  [answer: 2]

IEEE 802 covers LANs and MANs.

###  4. Layering and the OSI model/5

 1.
 Layering and the OSI model
Put the OSI layers in order (7 = top).

 Number |  Layer |

 7 |    ____ [answer: Application]   |

 6 |    ____ [answer: Presentation]   |

 5 |    ____ [answer: Session]   |

 4 |    ____ [answer: Transport]   |

 3 |    ____ [answer: Network]   |

 2 |    ____ [answer: Data link|Datalink]   |

 1 |    ____ [answer: Physical]   |

All People Seem To Need Data Processing.

 2.
 Layering and the OSI model
Which OSI layer is responsible for each job?

 Job |  Layer |

 Encryption, compression and translation |    [choose: choose… / Physical / Data link / Network / Transport / Session / Presentation / Application] [answer: Presentation]   |

 Dialog control and synchronization points |    [choose: choose… / Physical / Data link / Network / Transport / Session / Presentation / Application] [answer: Session]   |

 Routing packets across networks |    [choose: choose… / Physical / Data link / Network / Transport / Session / Presentation / Application] [answer: Network]   |

 Node-to-node delivery of frames |    [choose: choose… / Physical / Data link / Network / Transport / Session / Presentation / Application] [answer: Data link]   |

 Process-to-process delivery, segmentation |    [choose: choose… / Physical / Data link / Network / Transport / Session / Presentation / Application] [answer: Transport]   |

 Transmitting bits over the medium |    [choose: choose… / Physical / Data link / Network / Transport / Session / Presentation / Application] [answer: Physical]   |

 Presentation translates and encrypts; session manages dialogs; network routes; data link delivers frames hop to hop; transport delivers to processes; physical sends bits.

 3.
 Layering and the OSI model
 True or false: Well-defined interfaces let one layer's implementation be replaced without affecting the other layers.

(x) i.True

( ) ii.False
  [answer: 0]

 Layers only use the services of the layer below through its interface.

 4.
 Layering and the OSI model
 True or false: The physical and data link layers are implemented in hardware on the network interface card.

(x) i.True

( ) ii.False
  [answer: 0]

 The NIC holds layers 1 and 2; upper layers run in software.

 5.
 Layering and the OSI model
 Peer-to-peer communication between layers means that…

(x) a.Each layer talks directly to the same layer on the other machine through headers

( ) b.Two computers share one cable

( ) c.Layers skip the layers below them

( ) d.Every layer adds a trailer
  [answer: 0]

 Logically, layer n on one machine communicates with layer n on the other, using the headers it adds.

###  5. TCP/IP, encapsulation and addresses/7

 1.
 TCP/IP, encapsulation and addresses
 Fill the TCP/IP layer, its data unit and the address it uses.

 Layer |  Data unit |  Address |

 Application |    ____ [answer: Message|Messages]   |    [choose: choose… / Physical / Logical (IP) / Port / Specific (URL/email)] [answer: Specific (URL/email)]   |

 Transport |    ____ [answer: Segment|User datagram|Segments]   |    [choose: choose… / Physical / Logical (IP) / Port / Specific (URL/email)] [answer: Port]   |

 Network |    ____ [answer: Packet|Datagram]   |    [choose: choose… / Physical / Logical (IP) / Port / Specific (URL/email)] [answer: Logical (IP)]   |

 Data link |    ____ [answer: Frame|Frames]   |    [choose: choose… / Physical / Logical (IP) / Port / Specific (URL/email)] [answer: Physical]   |

 Physical |    ____ [answer: Bits|Bit]   |  — |

 Message → segment → packet → frame → bits; specific, port, logical and physical addresses.

 2.
 TCP/IP, encapsulation and addresses
 True or false: During encapsulation every layer adds a header, and the data link layer usually adds a trailer too.

(x) i.True

( ) ii.False
  [answer: 0]

 The trailer carries the error-detection field (for example the CRC).

 3.
 TCP/IP, encapsulation and addresses
 Host A sends a packet to host B through two routers. Fill the addresses in each frame.

[diagram: A · phys 11 · R1 · phys 22 · phys 33 · LAN 2 · R2 · phys 44 · phys 55 · B · phys 66 · LAN 1 · LAN 3 · Logical (IP) addresses: A and B. Process on A uses port
                    51000; web server on B uses port 80.]

 Link |  Source physical |  Destination physical |  Source IP |  Destination IP |  Destination port |

 LAN 1 (A → R1) |    ____ [answer: 11]   |    ____ [answer: 22]   |    ____ [answer: A]   |    ____ [answer: B]   |    ____ [answer: 80]   |

 LAN 2 (R1 → R2) |    ____ [answer: 33]   |    ____ [answer: 44]   |    ____ [answer: A]   |    ____ [answer: B]   |    ____ [answer: 80]   |

 LAN 3 (R2 → B) |    ____ [answer: 55]   |    ____ [answer: 66]   |    ____ [answer: A]   |    ____ [answer: B]   |    ____ [answer: 80]   |

 Physical addresses change on every link (sending interface → next interface). The IP addresses A and B and the port 80 stay the same end to end.

 4.
 TCP/IP, encapsulation and addresses
 Which delivery is the network layer responsible for?

( ) a.Hop-to-hop

(x) b.Host-to-host (source to destination)

( ) c.Process-to-process

( ) d.Bit-to-bit
  [answer: 1]

 Data link = hop to hop, network = host to host, transport = process to process.

 5.
 TCP/IP, encapsulation and addresses
 True or false: OSI has seven layers while the original TCP/IP suite has five, because session and presentation are folded into the application layer.

(x) i.True

( ) ii.False
  [answer: 0]

 TCP/IP merges session and presentation into application.
