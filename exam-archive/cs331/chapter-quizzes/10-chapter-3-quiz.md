# CS331 | Chapter 3 Quiz - Data Link Layer: Control and Media Access

Course: CS331  
Source: docs/academics/computer-science/cs331/exams/10-chapter-3-quiz/chapter-3-quiz.html

## Paper

### CS331 Chapter 3 Quiz: Data Link Layer: Control and Media Access

-  25 questions over 7 concepts: every idea in the Chapter 3 slides is tested at least once.

-  Fill tables and diagrams like the exam: type into the boxes or pick from the menus, then press Check.

- Each question has a model answer that explains the working.

25Questions

25Marks

1Chapters

###  1. Data link services and framing/5

 1.
 Data link services and framing
Which is NOT a data link layer service?

( ) a.Framing

( ) b.Flow control

( ) c.Error control

(x) d.Routing between networks
  [answer: 3]

 Routing belongs to the network layer. Data link: framing, addressing, flow control, error control, media access.

 2.
 Data link services and framing
 True or false: The data link layer delivers frames only across one link (node to node), not across the whole Internet.

(x) i.True

( ) ii.False
  [answer: 0]

 It works hop by hop; the network layer handles end-to-end delivery.

 3.
 Data link services and framing
 Bit stuffing: the data 0111111011111100 is sent as  ____ [answer: 011111010111110100] .

 Insert a 0 after every five consecutive 1s, even when a sixth 1 follows: 011111·0·1·0·11111·0·100 → 011111010111110100.

 4.
 Data link services and framing
 Byte stuffing: data A FLAG B ESC C is sent as A  ____ [answer: ESC]  FLAG B  ____ [answer: ESC]  ESC C.

 An ESC byte is inserted before every FLAG or ESC that appears inside the data.

 5.
 Data link services and framing
The flag 01111110 marks frame boundaries in…

(x) a.Bit-oriented framing

( ) b.Character-oriented framing only

( ) c.CSMA/CD

( ) d.Checksum
  [answer: 0]

 Bit-oriented protocols use the 01111110 flag and bit stuffing.

###  2. Error types/2

 1.
 Error types
Single-bit or burst error?

 Situation |  Error |

 Only bit 5 of the frame is flipped |    [choose: choose… / Single-bit / Burst] [answer: Single-bit]   |

 Bits 3 to 9 are damaged by noise |    [choose: choose… / Single-bit / Burst] [answer: Burst]   |

 A burst error affects two or more bits; its length runs from the first to the last corrupted bit.

 2.
 Error types
 A 1 ms burst of noise on a 10 kbps link affects  ____ [answer: 10]  bits; on a 100 Mbps link it affects  ____ [answer: 100000]  bits.

 Bits affected = rate × duration: 10,000 × 0.001 = 10; 10⁸ × 0.001 = 100,000.

###  3. Parity/3

 1.
 Parity
 With even parity, the dataword 1100101 is sent as  ____ [answer: 11001010] .

 It already has four 1s (even), so the parity bit is 0.

 2.
 Parity
 True or false: A simple parity check can detect and correct a single-bit error.

( ) i.True

(x) ii.False
  [answer: 1]

 Parity only detects an odd number of errors; it cannot locate or correct them.

 3.
 Parity
 Complete the two-dimensional even-parity block.

 Row |  Data |  Row parity |

 1 |  1011 |    ____ [answer: 1]   |

 2 |  0110 |    ____ [answer: 0]   |

 3 |  1110 |    ____ [answer: 1]   |

 Column parity |    ____ [answer: 0011]   |    ____ [answer: 0]   |

 Row parities make each row even (1011 → 1, 0110 → 0, 1110 → 1). Column parities: 0, 0, 1, 1 → 0011. The corner bit makes both the parity row and column even: 0.

###  4. CRC/4

 1.
 CRC
 Dataword 1010 with generator 1011: the CRC is  ____ [answer: 011]  and the codeword sent is  ____ [answer: 1010011] .

 Append three 0s: 1010000 ÷ 1011 (modulo 2) leaves remainder 011, so the codeword is 1010 011.

 2.
 CRC
 Dataword 1001 with generator 1011: the CRC is  ____ [answer: 110] .

1001000 → 0010000 → 0000110: remainder 110.

 3.
 CRC
 The receiver divides the received codeword by the generator. It accepts the frame when…

( ) a.The quotient is 1

(x) b.The remainder is all zeros

( ) c.The remainder equals the generator

( ) d.The parity is even
  [answer: 1]

A zero remainder means no error was detected.

 4.
 CRC
 True or false: A generator of degree r detects every burst error of length r or less.

(x) i.True

( ) ii.False
  [answer: 0]

That is the burst-detection property of CRC.

###  5. Checksum/2

 1.
 Checksum
 8-bit checksum of the words 10011001 and 11100010: their one's-complement sum is  ____ [answer: 01111100]  and the checksum is  ____ [answer: 10000011] .

 10011001 + 11100010 = 1 01111011; wrap the carry: 01111011 + 1 = 01111100. The checksum is its complement: 10000011.

 2.
 Checksum
 At the receiver, the one's-complement sum of all words including the checksum is all 1s. The packet is…

( ) a.Rejected

(x) b.Accepted

( ) c.Retransmitted twice

( ) d.Sent back
  [answer: 1]

 All 1s (whose complement is 0) means no error detected.

###  6. Error correction and flow control/3

 1.
 Error correction and flow control
 FEC with XOR: blocks C1 = 1011, C2 = 0110, C3 = 1100. The redundant block R =  ____ [answer: 0001] . If C2 is lost, C2 = R ⊕ C1 ⊕ C3 =  ____ [answer: 0110] .

 R = 1011 ⊕ 0110 ⊕ 1100 = 0001; 0001 ⊕ 1011 ⊕ 1100 = 0110.

 2.
 Error correction and flow control
 Which method is better for real-time multimedia where retransmission is too slow?

( ) a.Retransmission (ARQ)

(x) b.Forward error correction

( ) c.Stop-and-Wait

( ) d.Polling
  [answer: 1]

 FEC repairs data at the receiver without waiting for a resend.

 3.
 Error correction and flow control
 True or false: In Stop-and-Wait, the sender sends one frame and waits for its acknowledgment before sending the next.

(x) i.True

( ) ii.False
  [answer: 0]

 That is the whole protocol; it is simple but uses the link poorly on long delays.

###  7. Media access control/6

 1.
 Media access control
Classify each multiple-access method.

 Method |  Family |

 CSMA/CD |    [choose: choose… / Random access / Controlled access / Channelization] [answer: Random access]   |

 Token passing |    [choose: choose… / Random access / Controlled access / Channelization] [answer: Controlled access]   |

 Polling (select/poll) |    [choose: choose… / Random access / Controlled access / Channelization] [answer: Controlled access]   |

 Reservation |    [choose: choose… / Random access / Controlled access / Channelization] [answer: Controlled access]   |

 TDMA |    [choose: choose… / Random access / Controlled access / Channelization] [answer: Channelization]   |

 CDMA |    [choose: choose… / Random access / Controlled access / Channelization] [answer: Channelization]   |

 Random: ALOHA, CSMA, CSMA/CD, CSMA/CA. Controlled: reservation, polling, token passing. Channelization: FDMA, TDMA, CDMA.

 2.
 Media access control
Which persistence method?

 Behaviour when the channel is busy / idle |  Method |

 Sends immediately as soon as the line is idle |    [choose: choose… / 1-persistent / Non-persistent / p-persistent] [answer: 1-persistent]   |

 If busy, waits a random time and senses again |    [choose: choose… / 1-persistent / Non-persistent / p-persistent] [answer: Non-persistent]   |

  When idle, sends with probability p in the next slot  |    [choose: choose… / 1-persistent / Non-persistent / p-persistent] [answer: p-persistent]   |

 1-persistent sends at once (most collisions); non-persistent backs off; p-persistent uses slots and a probability.

 3.
 Media access control
In CSMA, the vulnerable time equals…

( ) a.The transmission time

(x) b.The maximum propagation time

( ) c.Twice the frame size

( ) d.The backoff time
  [answer: 1]

 A station that starts within one propagation time cannot yet hear the other signal.

 4.
 Media access control
 In CSMA/CD, when a collision is detected the station aborts and sends a  ____ [answer: 48] -bit jam signal, then waits a random backoff time.

 The 48-bit jam makes sure every station notices the collision.

 5.
 Media access control
FDMA, TDMA or CDMA?

 How the channel is shared |  Method |

 Each station gets its own frequency band |    [choose: choose… / FDMA / TDMA / CDMA] [answer: FDMA]   |

 Each station gets its own time slot |    [choose: choose… / FDMA / TDMA / CDMA] [answer: TDMA]   |

 All stations send at once, separated by codes |    [choose: choose… / FDMA / TDMA / CDMA] [answer: CDMA]   |

Frequency, time or code.

 6.
 Media access control
 A 10 Mbps channel shared fairly by 5 nodes gives each node  ____ [answer: 2]  Mbps on average.

R / M = 10 / 5 = 2 Mbps.
