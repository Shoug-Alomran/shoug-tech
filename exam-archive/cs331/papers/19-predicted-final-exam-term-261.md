# CS331 | Final Exam (Predicted) - Term 261 - Final Scope

Course: CS331  
Source: docs/academics/computer-science/cs331/exams/19-predicted-final-exam-term-261/predicted-final-exam-term-261.html

## Paper

### CS331 Final Exam, Term 261 (predicted)

-  Not on the final, so not in this paper: the Physical Layer (Chapter 2, both parts) and CRC and checksum calculations. CRC and the checksum appear only as concepts.

-  Not a real paper. It copies how the Term 261 majors were built: one part per chapter group, scenario stems with lettered parts, 0.25 and 0.5 mark pieces, word boxes, OSI matching, parity and bit-stuffing working, VLAN tables, subnetting on a drawn network, domain counting and switch learning.

-  Weighting assumes a 40-mark paper. Chapters 8, 9 and 10 have not been in a major yet, so each gets its own part.

-  Every number was recomputed; each question has a model answer.

35Questions

40Marks

8Chapters

 CS331 - Data Communications & Networking - Final Exam (Predicted) - Term 261

 Chapters 1, 3, 4, 6, 7, 8, 9, 10Marks = 40Score: /40

 Part 1: Multiple choice [0.5 each, 5 Marks]Total (  /5)

 1.
 Ch 1
 A company connects its office in Riyadh to its office in Dammam (about 400 km away) so employees can share files and printers. What type of network is this?

( ) A)LAN, because only one company owns it.

( ) B)MAN, because both offices are in Saudi Arabia.

(x) C)WAN, because it connects sites in different cities over a long distance.

( ) D)PAN, because only employees use it.
  [answer: 2]

 Size decides the type: LAN = a building or campus, MAN = one city, WAN = across cities or countries. Riyadh to Dammam spans two cities, so it is a WAN. Ownership doesn't decide it.

 2.
 Ch 1
 Two branch offices use a link on which both sides can send and receive at the same moment, like a telephone call. What is this data flow mode?

( ) A)Simplex

( ) B)Half-duplex

(x) C)Full-duplex

( ) D)Multipoint
  [answer: 2]

 Full-duplex = both directions at the same time (telephone). Half-duplex = both directions but one at a time (walkie-talkie). Simplex = one direction only (keyboard). Multipoint describes how many devices share a link, not the direction.

 3.
 Ch 3
 In byte-oriented framing, the data contains a byte with the same pattern as the flag. What does the sender do?

( ) A)Discards the frame and sends a NAK.

(x) B)Inserts an escape (ESC) byte before it (byte stuffing).

( ) C)Inserts a 0 after five consecutive 1s (bit stuffing).

( ) D)Changes the flag to a different pattern.
  [answer: 1]

 Byte stuffing: an ESC byte goes in front of any flag or ESC pattern in the data, and the receiver removes it. Inserting a 0 after five 1s is bit stuffing, used in bit-oriented framing.

 4.
 Ch 3
 A code has a minimum Hamming distance of 4. How many bit errors can it guarantee to DETECT?

( ) A)1

( ) B)2

(x) C)3

( ) D)4
  [answer: 2]

 To detect s errors you need dmin = s + 1, so s = 4 − 1 = 3. (To correct t errors you need dmin = 2t + 1, so this code corrects only 1.)

 5.
 Ch 4
 A frame arrives with destination address 4A:30:10:21:10:1A. What type of address is it?

(x) A)Unicast, because the second hex digit of the first byte is even.

( ) B)Multicast, because the address starts with 4.

( ) C)Broadcast, because it contains the digit A.

( ) D)Multicast, because the last byte is odd.
  [answer: 0]

 Look at the least significant bit of the first byte: 4A = 0100 1010, last bit 0 → unicast. If it were 1, it would be multicast. Broadcast is all Fs.

 6.
 Ch 6
 Which device can join two LAN segments and forward a frame only to the segment where the destination MAC address is?

( ) A)Hub

( ) B)Repeater

(x) C)Link-layer switch

( ) D)Passive hub
  [answer: 2]

 A switch has a MAC table and filters: it forwards only out of the port where the destination was learned. Hubs and repeaters work at layer 1 and copy bits to every port.

 7.
 Ch 7
 Why does a new computer send its DHCPDISCOVER message as a broadcast?

( ) A)Because DHCP only works with broadcasts.

(x) B)Because it does not yet have an IP address and does not know the DHCP server's address.

( ) C)To find the default gateway's MAC address.

( ) D)To ask the DNS server for its name.
  [answer: 1]

 Before DHCP the client has no IP and doesn't know where the server is, so it uses source 0.0.0.0 and destination 255.255.255.255. Finding a MAC address is ARP's job.

 8.
 Ch 8
 RIP is an example of which routing approach, and what metric does it use?

( ) A)Link state, using bandwidth

(x) B)Distance vector, using hop count

( ) C)Path vector, using AS paths

( ) D)Link state, using delay
  [answer: 1]

 RIP = distance vector with hop count (maximum 15; 16 = unreachable). OSPF is link state (Dijkstra); BGP is path vector between autonomous systems.

 9.
 Ch 9
 A video-calling application must keep delay low and can tolerate a few lost packets. Which transport protocol suits it?

( ) A)TCP, because it retransmits every lost segment.

(x) B)UDP, because it has no handshake or retransmission delay.

( ) C)TCP, because it guarantees order.

( ) D)Neither: video calls use IP directly.
  [answer: 1]

 Real-time audio and video prefer UDP: a retransmitted packet would arrive too late to play. File transfer, email and the web need TCP's reliability.

 10.
 Ch 10
 A local DNS server answers a repeated query for www.psu.edu.sa from its cache. What stops it from using that answer forever?

( ) A)The root server deletes it every hour.

(x) B)Each cached record has a Time-To-Live (TTL); it is removed when the TTL expires.

( ) C)The client sends an ARP request to refresh it.

( ) D)Caching is not allowed in DNS.
  [answer: 1]

 Cached records carry a TTL set by the authoritative server. When it runs out the entry is dropped, and the next query goes to the hierarchy again.

 Part 2: Overview and Layering [5 Marks]Total (  /5)

 2.
 Ch 1
 A college building has three departments. Admin has 5 computers, Finance has 4 and IT has 6; each department's computers connect to their own switch. The three switches are cabled to each other in a closed ring, as shown.

[diagram: Admin switch · Finance switch · IT switch]

 a) Name the hybrid topology. (0.5 mark)  ____

 b) Calculate the total number of cable links. (0.5 mark)  ____ [answer: 18]

 c) The whole building belongs to one college. Classify the network. (0.5 mark)  [choose: choose… / LAN / MAN / WAN] [answer: LAN]

 Each department is a star; the switches form a ring → star-ring. Links: 5 + 4 + 6 = 15 computer cables + 3 ring cables = 18. One building is a LAN. Note that switches cabled in a loop need the Spanning Tree Protocol (Part 4).

 3.
 Ch 1
 Find the corresponding OSI layer for each networking term. (0.25 each)

 Networking Term |  OSI Layer |

 Frame |    [choose: choose… / Physical / Data Link / Network / Transport / Session / Presentation / Application] [answer: Data Link]   |

 Segment |    [choose: choose… / Physical / Data Link / Network / Transport / Session / Presentation / Application] [answer: Transport]   |

 Choosing the best path through routers |    [choose: choose… / Physical / Data Link / Network / Transport / Session / Presentation / Application] [answer: Network]   |

 Dialog control (who talks, half or full duplex) |    [choose: choose… / Physical / Data Link / Network / Transport / Session / Presentation / Application] [answer: Session]   |

 Compression |    [choose: choose… / Physical / Data Link / Network / Transport / Session / Presentation / Application] [answer: Presentation]   |

 Bit synchronization |    [choose: choose… / Physical / Data Link / Network / Transport / Session / Presentation / Application] [answer: Physical]   |

 PDUs: bits (physical), frame (data link), packet/datagram (network), segment (transport). Routing = network. Dialog control and synchronization points = session. Translation, encryption and compression = presentation. Bit synchronization = physical.

 4.
 Ch 1
 Host A (10.0.1.5, MAC A) on LAN 1 sends a request to Server B (10.0.2.9, MAC B) on LAN 2. Router R joins the two LANs: its LAN 1 interface has MAC R1 and its LAN 2 interface has MAC R2.

 a) Destination MAC address of the frame on LAN 1:  [choose: choose… / MAC A / MAC R1 / MAC R2 / MAC B] [answer: MAC R1]

 b) Destination IP address of the packet on LAN 1:  [choose: choose… / 10.0.1.5 (Host A) / 10.0.1.1 (router R, LAN 1) / 10.0.2.1 (router R, LAN 2) / 10.0.2.9 (Server B)] [answer: 10.0.2.9 (Server B)]

 c) Source MAC address of the frame on LAN 2:  [choose: choose… / MAC A / MAC R1 / MAC R2 / MAC B] [answer: MAC R2]

 d) Up to which OSI layer does the router decapsulate before forwarding?  [choose: choose… / Physical / Data Link / Network / Transport / Session / Presentation / Application] [answer: Network]

 IP addresses stay the same end to end, so the packet is addressed to 10.0.2.9 on both LANs. MAC addresses change at every hop: on LAN 1 the frame goes to the router (MAC R1); on LAN 2 the router sends it from MAC R2 to MAC B. A router opens the frame up to the network layer, reads the destination IP, then builds a new frame.

 Part 3: Data Link Layer and Ethernet [7 Marks]Total (  /7)

 5a.
 Ch 3
 (a) Match each description to its error-detection method. (0.25 each)

 Description |  Method |

  Divides the data by a generator using modulo-2 (XOR); accepts when the remainder is 0  |    [choose: choose… / Parity / Checksum / CRC] [answer: CRC]   |

  One's complement sum of the words, inverted; used in the IPv4, TCP and UDP headers  |    [choose: choose… / Parity / Checksum / CRC] [answer: Checksum]   |

  The error-detection field in the Ethernet frame trailer  |    [choose: choose… / Parity / Checksum / CRC] [answer: CRC]   |

  Detects any odd number of flipped bits but cannot locate them  |    [choose: choose… / Parity / Checksum / CRC] [answer: Parity]   |

 CRC = modulo-2 division by a generator, remainder 0 = accept; it is the 4-byte CRC-32 in the Ethernet trailer. Checksum = one's complement sum, inverted; the receiver accepts when the sum is all 1s; used in IPv4, TCP and UDP. Parity counts 1s, so it catches an odd number of errors but cannot say which bit flipped.

 5b.
 Ch 3
 (b) A bit-oriented protocol uses the flag 01111110. The data to send is 0111111011111100.

 1. Data after bit stuffing:  ____ [answer: 011111010111110100]

 2. How many 0s were inserted?  ____ [answer: 2]

 Insert a 0 after every five consecutive 1s: 0 111110 1 0 111110 1 0 0 → 011111010111110100. Two 0s are inserted, so a flag pattern can never appear inside the data; the receiver removes any 0 that follows five 1s.

 5c.
 Ch 3
 (c) The receiver gets this block (even parity; the last column and last row are parity bits).

 1 |  1 |  0 |  1 |  1 |

 0 |  1 |  0 |  0 |  0 |

 1 |  0 |  0 |  1 |  0 |

 0 |  1 |  0 |  0 |  1 |

 0 |  1 |  1 |  0 |  0 |

Last column and last row are parity bits.

 Row of the error:  ____ [answer: 2]  Column:  ____ [answer: 3]  Corrected bit:  ____ [answer: 1]

 Row 2 = 0 1 0 0 | 0 has one 1 (odd); every other row is even. Column 3 = 0, 0, 0, 0 | 1 has one 1 (odd). They cross at row 2, column 3: the received 0 should be 1.

 6.
 Ch 3
 Stations on a shared Ethernet bus use CSMA/CD.

 a) Station A detects a collision while sending. List what it does next, in order. (0.75 mark)

____

Mark yourself:

 Model answer · 0.75 marks

- Stops transmitting its frame.

-  Sends a short jamming signal so every station knows there was a collision.

-  Waits a random backoff time (binary exponential backoff, 0 to 2K − 1 slots after K collisions).

-  Senses the medium again and retries; it gives up after too many attempts.

 b) Why must an Ethernet frame be at least 64 bytes? (0.5 mark)

____

Mark yourself:

 Model answer · 0.5 marks
 So the sender is still transmitting when news of a collision gets back. Frame transmission time must be at least twice the maximum propagation time (2 × Tp); otherwise the sender could finish, miss the collision, and think the frame was delivered.

 c) In a token passing network, what gives a station the right to send? (0.25 mark)  ____

 CSMA/CD: sense → send while monitoring → collision → stop, jam, random backoff, retry. Minimum frame 64 bytes (512 bits) so Tfr ≥ 2Tp. Controlled access: reservation (reserve a slot), polling (poll/select), token passing (the token).

 7.
 Ch 4
 Classify each Ethernet destination address. (0.25 each)

 Address |  Type |

 FF:FF:FF:FF:FF:FF |    [choose: choose… / Unicast / Multicast / Broadcast] [answer: Broadcast]   |

 47:20:1B:2E:08:EE |    [choose: choose… / Unicast / Multicast / Broadcast] [answer: Multicast]   |

 A4:6E:F4:59:83:AB |    [choose: choose… / Unicast / Multicast / Broadcast] [answer: Unicast]   |

 How many bytes is the data field at most, and why is padding added? (0.75 mark)

____

Mark yourself:

 Model answer · 0.75 marks
 The data field carries 46 to 1500 bytes. If the upper-layer data is shorter than 46 bytes, padding is added so the frame reaches the 64-byte minimum.

 Look at the last bit of the first byte: 47 = 0100 0111 → multicast; A4 = 1010 0100 → unicast; all Fs = broadcast. Frame = 64 to 1518 bytes; data 46 to 1500.

 8.
 Ch 3
 Fill the blanks from these choices (0.25 each):

 ALOHA |  CSMA/CA |  Polling |  Reservation |  FDMA |  TDMA |  CDMA |  Token passing |

 Wireless LANs cannot detect collisions while sending, so they avoid them with (1)  [choose: choose… / ALOHA / CSMA/CA / Polling / Reservation / FDMA / TDMA / CDMA / Token passing] [answer: CSMA/CA] . A primary station asks each secondary station in turn whether it has data to send: this is (2)  [choose: choose… / ALOHA / CSMA/CA / Polling / Reservation / FDMA / TDMA / CDMA / Token passing] [answer: Polling] . Each station gets its own repeating time slot in (3)  [choose: choose… / ALOHA / CSMA/CA / Polling / Reservation / FDMA / TDMA / CDMA / Token passing] [answer: TDMA] , while in (4)  [choose: choose… / ALOHA / CSMA/CA / Polling / Reservation / FDMA / TDMA / CDMA / Token passing] [answer: CDMA]  all stations send at the same time using different codes.

 Random access: ALOHA, CSMA, CSMA/CD (wired Ethernet), CSMA/CA (wireless). Controlled access: reservation, polling (primary asks the secondaries), token passing. Channelization: FDMA (frequency bands), TDMA (time slots), CDMA (codes, everyone at once).

 Part 4: Connecting Devices and VLANs [5 Marks]Total (  /5)

 9.
 Ch 6
 Consider the network below: hubs H1 and H2, switches S1 and S2 and router R1. (0.5 each)

[diagram: H1 · S1 · S2 · H2 · R1 · PC1 · PC2 · PC3 · PC4 · PC5 · PC6 · PC7 · PC8 · PC9]

 1. Total number of collision domains:  ____ [answer: 8]

 2. Total number of broadcast domains:  ____ [answer: 2]

 S1 ports: H1 group, PC4, PC5, R1-A = 4. S2 ports: R1-B, PC6, PC7, H2 group = 4. Total 8. One broadcast domain per router interface = 2.

 10.
 Ch 6
 A new switch (empty table) has A on port 1, B on port 2, C on port 3 and D on port 4. For each frame, in order, give the entry the switch learns and what it does with the frame. (0.25 each)

 Frame |  New entry (MAC → port) |  Action |

 1. A → D |   A →  ____ [answer: 1]   |    [choose: choose… / Send to specific destination port / Send to all ports (flooding) / Drop the frame] [answer: Send to all ports (flooding)]   |

 2. D → A |   D →  ____ [answer: 4]   |    [choose: choose… / Send to specific destination port / Send to all ports (flooding) / Drop the frame] [answer: Send to specific destination port]   |

 3. A → D |    [choose: choose… / No new entry / A → port 1 again / D → port 4 again] [answer: No new entry]   |    [choose: choose… / Send to specific destination port / Send to all ports (flooding) / Drop the frame] [answer: Send to specific destination port]   |

 Learn the source, decide by the destination. Frame 1: learn A/1, D unknown → flood. Frame 2: learn D/4, A known → port 1 only. Frame 3: both already in the table → nothing new, forward to port 4.

 11.
 Ch 6
 Two switches are joined by one backbone (trunk) link that carries every VLAN.

 VLAN |  Computers |

 VLAN 10 |  A, B (Switch 1), F (Switch 2) |

 VLAN 20 |  C (Switch 1), G, H (Switch 2) |

 VLAN 30 |  D, E (Switch 1), I, J (Switch 2) |

 VLAN 40 |  K (Switch 2) |

 a) How many broadcast domains?  ____ [answer: 4]

 b) A sends a broadcast. Which computers receive it?  ____ [answer: B,F|F,B|B and F|F and B]

 c) What device is needed for A to talk to C?  ____

 One broadcast domain per VLAN = 4 (K alone is still a VLAN). VLAN 10 spans both switches over the backbone, so B and F receive A's broadcast. Different VLANs need a router.

 12.
 Ch 6
Choose from the box (0.25 each).

 broadcast storm |  Spanning Tree Protocol |  blocking |  forwarding |  loop |  collision domain |

 Redundant switches create a  [choose: choose… / broadcast storm / Spanning Tree Protocol / blocking / forwarding / loop / collision domain] [answer: loop] . Broadcast frames circulate forever, a  [choose: choose… / broadcast storm / Spanning Tree Protocol / blocking / forwarding / loop / collision domain] [answer: broadcast storm] .  [choose: choose… / broadcast storm / Spanning Tree Protocol / blocking / forwarding / loop / collision domain] [answer: Spanning Tree Protocol]  prevents this by putting some ports in the  [choose: choose… / broadcast storm / Spanning Tree Protocol / blocking / forwarding / loop / collision domain] [answer: blocking]  state.

 Term 261 Major II asked the same chain with these words: loop → broadcast storm → spanning tree → blocked ports.

 Part 5: Network Layer: IPv4 [8 Marks]Total (  /8)

 13.
 Ch 7
 Identify the class, default mask and classful network address.

 IP address |  Class |  Default mask |  Network address |

 10.20.130.9 |    [choose: choose… / A / B / C / D / E] [answer: A]   |    ____   |    ____   |

 172.31.7.200 |    [choose: choose… / A / B / C / D / E] [answer: B]   |    ____   |    ____   |

 223.1.2.3 |    [choose: choose… / A / B / C / D / E] [answer: C]   |    ____   |    ____   |

 0–127 A, 128–191 B, 192–223 C. Zero the host part: 10.0.0.0 · 172.31.0.0 · 223.1.2.0.

 14.
 Ch 7
 One address of a classless block is 172.16.40.77/20. Find:

 a) First address:  ____

 b) Last address:  ____

 c) Number of addresses:  ____ [answer: 4096]

 /20 → the third byte keeps 4 network bits, block size 256 − 240 = 16 in that byte. 40 lies in 32–47. First = 172.16.32.0, last = 172.16.47.255, count = 232−20 = 4096.

 15.
 Ch 7
 The administrator divides 200.10.5.0/24 into 4 equal subnets for four labs.

 a) Subnet mask:  ____  b) Hosts per subnet:  ____ [answer: 62]

 c) The four subnet addresses:  ____   ____   ____   ____

 d) For subnet 3: default gateway (first usable)  ____ , last usable host  ____ , broadcast  ____

 4 subnets → borrow 2 bits → /26 = 255.255.255.192, block 64, hosts 26 − 2 = 62. Subnets .0, .64, .128, .192. Subnet 3 = 200.10.5.128: hosts .129–.190, broadcast .191.

 16.
 Ch 7
 A host in a LAN has private IP 10.1.1.25. The router's public IP is 130.50.60.8.

 a) The host knows 10.1.1.40 is on its LAN but not its MAC address. Which protocol finds it, and is the request unicast or broadcast?  ____

 b) Put the four DHCP messages in order.  [choose: choose… / Discover, Offer, Request, Ack / Request, Offer, Discover, Ack / Offer, Discover, Ack, Request / Discover, Request, Offer, Ack] [answer: Discover, Offer, Request, Ack]

 c) The host opens a web page on 200.53.25.67. What source IP does the web server see, and which technique changed it?  ____

 ARP request = broadcast, reply = unicast. DHCP = DORA: Discover, Offer, Request, Ack. NAT replaces the private source with the router's public address and remembers the mapping (with ports) for the reply.

 17.
 Ch 7
 Complete the NAT translation table after host 10.1.1.25 (port 3345) contacts the web server 200.53.25.67 (port 80). The router uses port 50001.

 Private address |  Private port |  External (public) address |  External port |  Transport |

   ____   |    ____ [answer: 3345]   |    ____   |    ____ [answer: 50001]   |    [choose: choose… / TCP / UDP] [answer: TCP]   |

 The router rewrites 10.1.1.25:3345 as 130.50.60.8:50001. HTTP runs over TCP. The reply to port 50001 is translated back using this row.

 Part 6: Routing [5 Marks]Total (  /5)

 18.
 Ch 8
 Router R1 has this forwarding table. Find the outgoing interface for each destination. (0.5 each)

 Network address / mask |  Interface |

 140.24.7.0/26 |  m0 |

 140.24.7.64/26 |  m1 |

 140.24.7.128/25 |  m2 |

 180.70.65.0/24 |  m3 |

 Default (0.0.0.0/0) |  m4 |

 a) 140.24.7.70 →  [choose: choose… / m0 / m1 / m2 / m3 / m4] [answer: m1]  b) 140.24.7.200 →  [choose: choose… / m0 / m1 / m2 / m3 / m4] [answer: m2]  c) 180.70.66.9 →  [choose: choose… / m0 / m1 / m2 / m3 / m4] [answer: m4]

 AND the destination with each mask, longest mask first. 140.24.7.70 AND /26 = 140.24.7.64 → m1. 140.24.7.200: /26 gives .192 (no match), /25 gives .128 → m2. 180.70.66.9 AND /24 = 180.70.66.0 ≠ 180.70.65.0 → no match → default m4.

 19.
 Ch 8
 Router A uses distance vector routing. Its link costs are A–B = 2, A–C = 7, A–D = 3. It receives these vectors from its neighbours:

 To |  B's vector |  C's vector |  D's vector |

 B |  0 |  3 |  4 |

 C |  3 |  0 |  5 |

 D |  4 |  5 |  0 |

 E |  6 |  2 |  7 |

 F |  9 |  1 |  4 |

 Using Bellman-Ford, complete A's new table. (0.2 each)

 To |  Cost |  Next hop |

 B |    ____ [answer: 2]   |    [choose: choose… / B / C / D] [answer: B]   |

 C |    ____ [answer: 5]   |    [choose: choose… / B / C / D] [answer: B]   |

 D |    ____ [answer: 3]   |    [choose: choose… / B / C / D] [answer: D]   |

 E |    ____ [answer: 8]   |    [choose: choose… / B / C / D] [answer: B]   |

 F |    ____ [answer: 7]   |    [choose: choose… / B / C / D] [answer: D]   |

 DA(y) = min { c(A,v) + Dv(y) }. B: min(2+0, 7+3, 3+4) = 2 via B. C: min(2+3, 7+0, 3+5) = 5 via B. D: min(2+4, 7+5, 3+0) = 3 via D. E: min(2+6, 7+2, 3+7) = 8 via B. F: min(2+9, 7+1, 3+4) = 7 via D. The direct link isn't always best: A reaches C more cheaply through B.

 20.
 Ch 8
Fill the blanks from the box (0.25 each).

 RIP |  OSPF |  BGP |  Dijkstra |  Bellman-Ford |  count to infinity |  flooding |

 Distance vector routers apply  [choose: choose… / RIP / OSPF / BGP / Dijkstra / Bellman-Ford / count to infinity / flooding] [answer: Bellman-Ford]  to their neighbours' vectors; their weakness is slow convergence, the  [choose: choose… / RIP / OSPF / BGP / Dijkstra / Bellman-Ford / count to infinity / flooding] [answer: count to infinity]  problem. Link state routers send their link costs to every router by  [choose: choose… / RIP / OSPF / BGP / Dijkstra / Bellman-Ford / count to infinity / flooding] [answer: flooding]  and then run  [choose: choose… / RIP / OSPF / BGP / Dijkstra / Bellman-Ford / count to infinity / flooding] [answer: Dijkstra] . Inside an autonomous system,  [choose: choose… / RIP / OSPF / BGP / Dijkstra / Bellman-Ford / count to infinity / flooding] [answer: OSPF]  is a link state protocol; between autonomous systems,  [choose: choose… / RIP / OSPF / BGP / Dijkstra / Bellman-Ford / count to infinity / flooding] [answer: BGP]  is used.

 DV: Bellman-Ford, neighbours only, count to infinity, RIP (hop count). LS: flooding of LSPs, Dijkstra, OSPF. Inter-AS: BGP (path vector).

 Part 7: Transport Layer [3 Marks]Total (  /3)

 21.
 Ch 9
 A TCP sender transfers a 4,000-byte file in 1,000-byte segments. The first byte is numbered 20,001.

 a) Sequence number of the third segment:  ____ [answer: 22001]

 b) ACK number after the receiver gets the first two segments:  ____ [answer: 22001]

 Segments start at 20,001, 21,001, 22,001, 23,001 → third = 22,001. After bytes 20,001–22,000 arrive, the ACK is the next byte expected: 22,001.

 22.
 Ch 9
 Choose TCP or UDP for each application. (0.25 each)

 File download (FTP) |    [choose: choose… / TCP / UDP] [answer: TCP]   |

 DNS query |    [choose: choose… / TCP / UDP] [answer: UDP]   |

 Online video call |    [choose: choose… / TCP / UDP] [answer: UDP]   |

 Sending an email (SMTP) |    [choose: choose… / TCP / UDP] [answer: TCP]   |

 Needs every byte (files, email, web) → TCP. Short request/reply or real-time (DNS, voice, video) → UDP.

 23.
 Ch 9
 Write the three segments of the TCP three-way handshake in order, and give the well-known port of HTTP and of DNS. (0.25 each)

 1.  ____ [answer: SYN]  2.  ____ [answer: SYN+ACK|SYN ACK|SYN-ACK|SYNACK]  3.  ____ [answer: ACK]

 HTTP port:  ____ [answer: 80]  DNS port:  ____ [answer: 53]

 SYN → SYN + ACK → ACK. Ports: FTP 20/21, Telnet 23, SMTP 25, DNS 53, HTTP 80, HTTPS 443.

 Part 8: DNS and the Application Layer [2 Marks]Total (  /2)

 24.
 Ch 10
 A student types lms.psu.edu.sa. Nothing is cached.

 a) Which label is the top-level domain?  ____ [answer: sa|.sa]  Which is the host?  ____ [answer: lms]

 b) Which sequence is a correct iterative lookup?  [choose: choose… / Client → local DNS server → root → .sa TLD → psu.edu.sa authoritative → local DNS server → client / Client → root → local DNS server → authoritative → client / Client → .sa TLD → root → local DNS server → client / Client → authoritative → .sa TLD → root → client] [answer: Client → local DNS server → root → .sa TLD → psu.edu.sa authoritative → local DNS server → client]

 c) In recursive resolution, who contacts the next server at each step?  [choose: choose… / Each server contacts the next one on the client's behalf / The local server contacts every server itself / The client contacts every server] [answer: Each server contacts the next one on the client's behalf]

 d) DNS normally runs over which transport protocol and port?  ____

 Read right to left: sa (TLD) → edu → psu → lms (host). Iterative: the local server asks root, then the TLD server, then the authoritative server, each returning a referral. Recursive: each server passes the query on and the answer travels back. DNS queries use UDP port 53 (TCP for zone transfers and large replies).
