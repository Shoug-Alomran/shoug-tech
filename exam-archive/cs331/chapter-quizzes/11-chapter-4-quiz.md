# CS331 | Chapter 4 Quiz - Ethernet and LANs

Course: CS331  
Source: docs/academics/computer-science/cs331/exams/11-chapter-4-quiz/chapter-4-quiz.html

## Paper

### CS331 Chapter 4 Quiz: Ethernet and LANs

-  16 questions over 4 concepts: every idea in the Chapter 4 slides is tested at least once.

-  Fill tables and diagrams like the exam: type into the boxes or pick from the menus, then press Check.

- Each question has a model answer that explains the working.

16Questions

16Marks

1Chapters

###  1. IEEE 802 and Ethernet sublayers/2

 1.
 IEEE 802 and Ethernet sublayers
Which sublayer does each job?

 Job |  Sublayer |

 Framing and the access method (CSMA/CD) |    [choose: choose… / MAC / LLC] [answer: MAC]   |

 Flow and error control common to all LANs |    [choose: choose… / MAC / LLC] [answer: LLC]   |

 IEEE splits the data link layer into LLC (common) and MAC (specific to each LAN technology).

 2.
 IEEE 802 and Ethernet sublayers
 True or false: Ethernet is the dominant wired LAN technology and is standardized as IEEE 802.3.

(x) i.True

( ) ii.False
  [answer: 0]

Ethernet = IEEE 802.3.

###  2. Frame format/5

 1.
 Frame format
 Fill the size of each Ethernet frame field in bytes.

[diagram: Preamble · SFD · Destination · Source · Type · Data + padding · CRC · Fill the size of each field below (in bytes).]

 Field |  Bytes |

 Preamble |    ____ [answer: 7]   |

 SFD |    ____ [answer: 1]   |

 Destination address |    ____ [answer: 6]   |

 Source address |    ____ [answer: 6]   |

 Type / length |    ____ [answer: 2]   |

 CRC |    ____ [answer: 4]   |

 Preamble 7, SFD 1, destination 6, source 6, type 2, CRC 4.

 2.
 Frame format
 The data field carries  ____ [answer: 46]  to  ____ [answer: 1500]  bytes, so a frame (without preamble and SFD) is  ____ [answer: 64]  to  ____ [answer: 1518]  bytes.

 Minimum 46 data bytes (64-byte frame); maximum 1500 (1518-byte frame).

 3.
 Frame format
 An upper layer gives only 30 bytes of data. The MAC adds  ____ [answer: 16]  bytes of padding.

46 − 30 = 16 bytes of padding.

 4.
 Frame format
 The SFD byte 10101011 tells the receiver that…

( ) a.The frame has ended

(x) b.The next field is the destination address

( ) c.A collision happened

( ) d.Padding follows
  [answer: 1]

 The start frame delimiter's final 11 marks the end of synchronization.

 5.
 Frame format
 True or false: A type/length value of 0x0800 is a type (IPv4) because it is at least 1536.

(x) i.True

( ) ii.False
  [answer: 0]

 Values ≥ 0x0600 (1536) are types; values ≤ 1500 are lengths.

###  3. MAC addresses/3

 1.
 MAC addresses
 An Ethernet address is  ____ [answer: 48]  bits long, written as  ____ [answer: 12]  hexadecimal digits.

6 bytes = 48 bits = 12 hex digits.

 2.
 MAC addresses
Unicast, multicast or broadcast?

 Destination address |  Type |

 4A:30:10:21:10:1A |    [choose: choose… / Unicast / Multicast / Broadcast] [answer: Unicast]   |

 47:20:1B:2E:08:EE |    [choose: choose… / Unicast / Multicast / Broadcast] [answer: Multicast]   |

 FF:FF:FF:FF:FF:FF |    [choose: choose… / Unicast / Multicast / Broadcast] [answer: Broadcast]   |

 A2:34:45:11:92:F1 |    [choose: choose… / Unicast / Multicast / Broadcast] [answer: Unicast]   |

 Look at the second hex digit: even (A, 2) = unicast, odd (7) = multicast; all Fs = broadcast.

 3.
 MAC addresses
 True or false: A source MAC address can be a multicast address.

( ) i.True

(x) ii.False
  [answer: 1]

The source is always unicast.

###  4. Standards and duplex/6

 1.
 Standards and duplex
Decode the standard.

 Name |  Speed (Mbps) |  Medium |

 10Base-T |    ____ [answer: 10]   |    [choose: choose… / Twisted pair / Thick coax / Thin coax / Fiber] [answer: Twisted pair]   |

 10Base5 |    ____ [answer: 10]   |    [choose: choose… / Twisted pair / Thick coax / Thin coax / Fiber] [answer: Thick coax]   |

 10Base2 |    ____ [answer: 10]   |    [choose: choose… / Twisted pair / Thick coax / Thin coax / Fiber] [answer: Thin coax]   |

 1000Base-F / -SX |    ____ [answer: 1000]   |    [choose: choose… / Twisted pair / Thick coax / Thin coax / Fiber] [answer: Fiber]   |

 The number is the rate in Mbps, Base means baseband, and the suffix is the medium (T twisted pair, F/SX/LX fibre, 5 thick coax 500 m, 2 thin coax ~185 m).

 2.
 Standards and duplex
 A full-duplex 100 Mbps switched link can carry a total of  ____ [answer: 200]  Mbps.

100 Mbps in each direction at once.

 3.
 Standards and duplex
 Which is NOT needed for full-duplex Ethernet?

( ) a.Full-duplex NICs

( ) b.A switch instead of a hub

( ) c.Point-to-point links

(x) d.CSMA/CD
  [answer: 3]

 With dedicated full-duplex links there are no collisions, so CSMA/CD is turned off.

 4.
 Standards and duplex
 True or false: Half-duplex Ethernet (hub or shared medium) uses CSMA/CD.

(x) i.True

( ) ii.False
  [answer: 0]

 Stations share the medium, so collisions are possible and must be detected.

 5.
 Standards and duplex
 Why does Ethernet have a minimum frame length of 64 bytes?

( ) a.To fit the IP header

(x) b.So a sender is still transmitting when a collision comes back, letting CSMA/CD detect it

( ) c.To make the CRC stronger

( ) d.To match the 1500-byte maximum
  [answer: 1]

 A frame shorter than the round-trip collision window could finish before the collision is heard.

 6.
 Standards and duplex
Which Ethernet generation?

 Speed |  Generation |

 10 Mbps |    [choose: choose… / Standard Ethernet / Fast Ethernet / Gigabit Ethernet / 10-Gigabit Ethernet] [answer: Standard Ethernet]   |

 100 Mbps |    [choose: choose… / Standard Ethernet / Fast Ethernet / Gigabit Ethernet / 10-Gigabit Ethernet] [answer: Fast Ethernet]   |

 1000 Mbps |    [choose: choose… / Standard Ethernet / Fast Ethernet / Gigabit Ethernet / 10-Gigabit Ethernet] [answer: Gigabit Ethernet]   |

 Standard 10, Fast 100, Gigabit 1000, 10-Gigabit 10,000 Mbps.
