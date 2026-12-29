# CS331 | Chapter 7 Quiz - Network Layer: Data Transfer

Course: CS331  
Source: docs/academics/computer-science/cs331/exams/13-chapter-7-quiz/chapter-7-quiz.html

## Paper

### CS331 Chapter 7 Quiz: Network Layer: Data Transfer

-  28 questions over 5 concepts: every idea in the Chapter 7 slides is tested at least once.

-  Fill tables and diagrams like the exam: type into the boxes or pick from the menus, then press Check.

- Each question has a model answer that explains the working.

28Questions

29Marks

1Chapters

###  1. Network layer duties and switching/4

 1.
 Network layer duties and switching
Match the duty.

 Description |  Duty |

 Encapsulating the payload in a packet at the source |    [choose: choose… / Packetizing / Routing / Forwarding] [answer: Packetizing]   |

 Running protocols to build the routing table |    [choose: choose… / Packetizing / Routing / Forwarding] [answer: Routing]   |

  Choosing the output interface for one arriving packet  |    [choose: choose… / Packetizing / Routing / Forwarding] [answer: Forwarding]   |

 Packetizing wraps, routing plans paths, forwarding moves each packet.

 2.
 Network layer duties and switching
The Internet's network layer uses…

( ) a.Virtual-circuit switching

(x) b.Datagram (connectionless) switching

( ) c.Circuit switching

( ) d.Token passing
  [answer: 1]

 Each datagram is routed independently, with no network-layer handshake.

 3.
 Network layer duties and switching
 True or false: In datagram switching, packets of one message can arrive out of order.

(x) i.True

( ) ii.False
  [answer: 0]

They may take different paths.

 4.
 Network layer duties and switching
 The four delays a packet meets are  ____ [answer: transmission] ,  ____ [answer: propagation] ,  ____ [answer: processing]  and  ____ [answer: queuing|queueing]  delay.

Transmission, propagation, processing, queuing.

###  2. IPv4 addresses and classes/6

 1.
 IPv4 addresses and classes
 An IPv4 address has  ____ [answer: 32]  bits, giving 2^32 =  ____ [answer: 4294967296]  addresses.

32 bits, 4,294,967,296 addresses.

 2.
 IPv4 addresses and classes
 11000000 10101000 00000001 00001010 in dotted decimal is  ____ .

 11000000 = 192, 10101000 = 168, 00000001 = 1, 00001010 = 10.

 3.
 IPv4 addresses and classes
Find the class.

 Address |  Class |

 10.20.30.40 |    [choose: choose… / A / B / C / D / E] [answer: A]   |

 172.16.5.4 |    [choose: choose… / A / B / C / D / E] [answer: B]   |

 200.1.2.3 |    [choose: choose… / A / B / C / D / E] [answer: C]   |

 230.0.0.1 |    [choose: choose… / A / B / C / D / E] [answer: D]   |

 245.1.1.1 |    [choose: choose… / A / B / C / D / E] [answer: E]   |

 First byte: A 0–127, B 128–191, C 192–223, D 224–239 (multicast), E 240–255.

 4.
 IPv4 addresses and classes
Which address is invalid?

( ) a.192.168.30.1

( ) b.10.0.0.255

(x) c.192.168.300.1

( ) d.172.31.0.9
  [answer: 2]

 300 is larger than 255, so it cannot be an octet.

 5.
 IPv4 addresses and classes
Private or public?

 Address |  Kind |

 10.5.6.7 |    [choose: choose… / Private / Public] [answer: Private]   |

 172.20.1.1 |    [choose: choose… / Private / Public] [answer: Private]   |

 172.32.1.1 |    [choose: choose… / Private / Public] [answer: Public]   |

 192.168.9.9 |    [choose: choose… / Private / Public] [answer: Private]   |

 8.8.8.8 |    [choose: choose… / Private / Public] [answer: Public]   |

 Private ranges: 10.0.0.0/8, 172.16.0.0–172.31.255.255, 192.168.0.0/16.

 6.
 IPv4 addresses and classes
 The default mask of class B is  ____ , written as / ____ [answer: 16] .

Class B: 16 network bits.

###  3. Network address, masks and CIDR/6

 1.
 Network address, masks and CIDR
 For 192.168.10.77/24 the network address is  ____  and the broadcast is  ____ .

 Zero the host byte for the network, set it to all 1s (255) for the broadcast.

 2.
 Network address, masks and CIDR
 172.16.45.200 AND 255.255.240.0 =  ____ .

 45 AND 240 = 00101101 AND 11110000 = 00100000 = 32.

 3.
 Network address, masks and CIDR
 The block containing 205.16.37.39/28 starts at  ____ , ends at  ____  and has  ____ [answer: 16]  addresses.

 /28 leaves 4 host bits (16 addresses). 39 AND 240 = 32, so 32 to 47.

 4.
 Network address, masks and CIDR
Hosts per subnet.

 Prefix |  Usable hosts |

 /24 |    ____ [answer: 254]   |

 /26 |    ____ [answer: 62]   |

 /27 |    ____ [answer: 30]   |

 /30 |    ____ [answer: 2]   |

2^(32 − prefix) − 2.

 5.
 Network address, masks and CIDR
 /27 written as a dotted mask is  ____ .

27 ones: the last byte is 11100000 = 224.

 6.
 Network address, masks and CIDR
255.255.255.255 is…

( ) a.A directed broadcast

(x) b.The limited broadcast (this network only)

( ) c.A loopback address

( ) d.A class A network
  [answer: 1]

 Limited broadcast stays on the local network; a directed broadcast targets all hosts of a named network.

###  4. Subnetting/4

 1.
 Subnetting
 Split 192.168.10.0/24 into 4 equal subnets. Fill the first two.

 Subnet |  Network |  First host |  Last host |  Broadcast |

 1 |    ____   |    ____   |    ____   |    ____   |

 2 |    ____   |    ____   |    ____   |    ____   |

 4 subnets need 2 borrowed bits → /26, blocks of 64: .0–.63 and .64–.127.

 2.
 Subnetting
 Splitting a class C network into 6 subnets needs  ____ [answer: 3]  borrowed bits, giving a / ____ [answer: 27]  mask.

6 − 1 = 5 = 101 in binary: 3 bits. 24 + 3 = 27.

 3.
 Subnetting
 Borrowing 4 bits from a class B network creates  ____ [answer: 16]  subnets.

2^(new prefix − classful prefix) = 2⁴ = 16.

###  5. DHCP, ARP, NAT and the IPv4 header/9

 1.
 DHCP, ARP, NAT and the IPv4 header
 DHCP gives a host four settings: IP  ____ [answer: address] , subnet  ____ [answer: mask] , default  ____ [answer: gateway|router]  and  ____ [answer: DNS]  server.

IP address, mask, gateway, DNS server.

 2.
 DHCP, ARP, NAT and the IPv4 header
Broadcast or unicast?

 Message |  Sent as |

 ARP request |    [choose: choose… / Broadcast / Unicast] [answer: Broadcast]   |

 ARP reply |    [choose: choose… / Broadcast / Unicast] [answer: Unicast]   |

 The requester does not know the MAC yet, so it asks everyone; the owner answers it directly.

 3.
 DHCP, ARP, NAT and the IPv4 header
 Host 10.1.1.5/24 sends to 10.1.2.9. Whose MAC address does it ask for with ARP?

( ) a.10.1.2.9

(x) b.Its default gateway

( ) c.The DNS server

( ) d.The broadcast address
  [answer: 1]

 The destination is on another network, so the frame goes to the router.

 4.
 DHCP, ARP, NAT and the IPv4 header
NAT mainly…

( ) a.Encrypts packets

(x) b.Lets many private hosts share a public IP address

( ) c.Assigns IP addresses

( ) d.Finds MAC addresses
  [answer: 1]

 It translates private addresses to a public one using a table.

 5.
 DHCP, ARP, NAT and the IPv4 header
IPv4 header facts.

 Question |  Answer |

 HLEN field value 5 means a header of … bytes |    ____ [answer: 20]   |

 Protocol field value for TCP |    ____ [answer: 6]   |

 Protocol field value for UDP |    ____ [answer: 17]   |

 Maximum total length (bytes) |    ____ [answer: 65535]   |

 HLEN counts 4-byte words (5 × 4 = 20); protocol 6 = TCP, 17 = UDP; total length is 16 bits.

 6.
 DHCP, ARP, NAT and the IPv4 header
 True or false: Every router decrements TTL and recomputes the header checksum.

(x) i.True

( ) ii.False
  [answer: 0]

 TTL changes, so the header checksum must be recomputed.

 7.
 DHCP, ARP, NAT and the IPv4 header
 A fragment has offset value 100: its first byte is byte number  ____ [answer: 800]  of the original data.

The offset counts 8-byte units: 100 × 8 = 800.

 8.
 DHCP, ARP, NAT and the IPv4 header
Fragmentation flags.

 Flag set |  Meaning |

 D = 1 |    [choose: choose… / Do not fragment / More fragments follow / Last fragment] [answer: Do not fragment]   |

 M = 1 |    [choose: choose… / Do not fragment / More fragments follow / Last fragment] [answer: More fragments follow]   |

 M = 0 with a non-zero offset |    [choose: choose… / Do not fragment / More fragments follow / Last fragment] [answer: Last fragment]   |

 D forbids fragmentation, M = 1 means more fragments follow, M = 0 marks the last one.

 9.
 DHCP, ARP, NAT and the IPv4 header
 True or false: Fragments are reassembled by each router along the path.

( ) i.True

(x) ii.False
  [answer: 1]

Only the destination reassembles them.
