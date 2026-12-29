# CS331 | Major Exam I (Term 261) - Chapters 1, 2, 3 and 4

Course: CS331  
Source: docs/academics/computer-science/cs331/exams/17-major-exam-1-term-261/major-exam-1-term-261.html

## Paper

### CS331 Major Exam I, Term 261

-  Transcribed from the Term 261 paper. Answers are worked out here and checked against the course slides; each one explains the working.

- The tag on each question shows its course chapter.

-  Written parts are self-marked: open the model answer, then choose your mark.

-  Q5c: the block as printed has two odd rows and two odd columns, so it is not a single-bit error. The model answer explains how to handle it.

10Questions

15Marks

4Chapters

 CS331 - Data Communications & Networking - Major Exam I - Term 261

 Chapters 1 to 4Marks = 15Score: /15

 Section 1: Overview of Data Communications and Networking [3 Marks]Total (  /3)

Question 1 [1.5 Marks]

 1.
 Ch 1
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

Question 2 [1.5 Marks]

 2.
 Ch 1
 Find the corresponding OSI layer for each networking term.

 Networking Term |  OSI Layer |

 IP Address |    [choose: choose… / Physical / Data Link / Network / Transport / Session / Presentation / Application] [answer: Network]   |

 MAC Address |    [choose: choose… / Physical / Data Link / Network / Transport / Session / Presentation / Application] [answer: Data Link]   |

 Encryption/decryption |    [choose: choose… / Physical / Data Link / Network / Transport / Session / Presentation / Application] [answer: Presentation]   |

 Port Address |    [choose: choose… / Physical / Data Link / Network / Transport / Session / Presentation / Application] [answer: Transport]   |

 Synchronization checkpoints |    [choose: choose… / Physical / Data Link / Network / Transport / Session / Presentation / Application] [answer: Session]   |

 Data Rate (number of bits sent per second) |    [choose: choose… / Physical / Data Link / Network / Transport / Session / Presentation / Application] [answer: Physical]   |

 Logical (IP) address = network · physical (MAC) address = data link · encryption and compression = presentation · port address = transport (process to process) · checkpoints (synchronization points) = session · data rate and bit synchronization = physical.

 Part 2: Physical Layer [4 Marks]Total (  /4)

Question 3 [2 Marks]

 3.
 Ch 2
 A company is setting up a communication link between two offices located 12,000 km apart. The network administrator configures the link with a bandwidth of 1 Mbps and needs to send a 5 Mbyte image file. The signal travels through the medium at a speed of 2.4 × 108 m/s. The administrator notices that: the image takes a noticeably long time to arrive; the received signal is weaker than the transmitted signal; the shape of the signal has changed during transmission.

 (a) Calculate the propagation time and transmission time for the 5 Mbyte image. Which one is the dominant factor in this scenario? (1 mark)

 Propagation time (seconds):  ____ [answer: 0.05]

 Transmission time (seconds):  ____ [answer: 40]

 Dominant factor:  [choose: choose… / Propagation time / Transmission time] [answer: Transmission time]

 Propagation = distance ÷ speed = 12,000,000 m ÷ 2.4 × 108 m/s = 0.05 s. Transmission = message ÷ bandwidth = (5 × 106 × 8) bits ÷ 106 bps = 40 s (41.94 s if you take 1 MB = 220 bytes). 40 s is 800 times 0.05 s, so transmission time dominates: a big file on a slow link. Convert bytes to bits (× 8) first.

 Ch 2
 (b) Identify and briefly explain the two transmission impairments responsible for the weakened and distorted signal in this scenario. (1 mark)

 Weaker signal:  ____  Changed shape:  ____

____

Mark yourself:

 Model answer · 0.5 marks
 Attenuation: the signal loses energy as it travels through the medium, so it arrives weaker. Amplifiers or repeaters fix it.

 Distortion: the signal changes shape because its frequency components travel at different speeds and arrive at different times (out of phase).

 Weaker = attenuation (energy loss). Different shape = distortion (components arrive out of phase). The third impairment, noise, adds unwanted energy; the scenario does not describe it.

Question 4 [2 Marks]

 4.
 Ch 2
 Please fill the blanks from these choices (0.5 for each correct choice):

 RJ-45 |  Infra-red |  Cat-6 UTP |  Cross-over Copper Cable |  Microwave |  fiber-optic |  RJ-11 |  Straight Through Copper Cable |

 A. For the backbone connection between two separate office buildings located 2 kilometers apart, you need a high-bandwidth guided medium that can transfer data at extremely high speeds without needing repeaters over this distance and is completely immune to Electromagnetic Interference (EMI). You decide to install (1)  [choose: choose… / RJ-45 / Infra-red / Cat-6 UTP / Cross-over Copper Cable / Microwave / fiber-optic / RJ-11 / Straight Through Copper Cable] [answer: fiber-optic]  cables.

 B. Inside the office rooms, computers are connected directly to local Ethernet switches. To connect a standard PC to a switch, you must use a (2)  [choose: choose… / RJ-45 / Infra-red / Cat-6 UTP / Cross-over Copper Cable / Microwave / fiber-optic / RJ-11 / Straight Through Copper Cable] [answer: Straight Through Copper Cable]  Ethernet cable terminated with an (3)  [choose: choose… / RJ-45 / Infra-red / Cat-6 UTP / Cross-over Copper Cable / Microwave / fiber-optic / RJ-11 / Straight Through Copper Cable] [answer: RJ-45]  connector.

 C. Additionally, the company wants to set up a point-to-point wireless link between two rooftop antennas to connect local networks line-of-sight. Because radio waves below 300 MHz propagate omnidirectionally, you instead select (4)  [choose: choose… / RJ-45 / Infra-red / Cat-6 UTP / Cross-over Copper Cable / Microwave / fiber-optic / RJ-11 / Straight Through Copper Cable] [answer: Microwave]  signals, which operate between 300 MHz and 300 GHz and travel in a unidirectional line-of-sight path.

 Fiber: light, so immune to EMI, high bandwidth, long runs without repeaters. PC to switch = straight-through (unlike devices); cross-over is for like devices (PC to PC, switch to switch). Ethernet uses RJ-45; RJ-11 is the telephone plug. 300 MHz to 300 GHz, unidirectional line of sight = microwave; infrared is above 300 GHz and short range. Cat-6 UTP and infra-red are distractors.

 Part 3: Data Link Layer [8 Marks]Total (  /8)

Question 5 [3 Marks]

 5.
 Ch 3
 (a) A receiver receives two 8-bit data blocks and one 8-bit checksum: Data bits: 10110110 01101101 Checksum: 00100110. Using the CHECKSUM technique (show the steps):

 Final complement result:  ____ [answer: 10110101]

 Determine whether an error is detected and WHY:  [choose: choose… / Error detected / No error] [answer: Error detected]

____

Mark yourself:

 Model answer · 0.25 marks
 The complement is not all 0s, so the receiver detects an error and discards the data.

 10110110 + 01101101 = 1 00100011 → wrap the carry: 00100011 + 1 = 00100100. Add the checksum: 00100100 + 00100110 = 01001010. Complement: 10110101. Not zero, so an error is detected. (The sender's checksum should have been 11011011.)

 Ch 3
 (b) A dataword is: 1011011 The generator is: x3 + x + 1. The sender transmits the resulting CRC codeword.

 1. Write the Divisor:  ____ [answer: 1011]

 2. The resultant remainder bits are one less than the number of bits of  ____

 3. Write the CRC codeword:  ____ [answer: 1011011101]

 x3 + x + 1 = 1·x3 + 0·x2 + 1·x + 1 → divisor 1011 (4 bits), so the remainder has 3 bits and you append 3 zeros: 1011011000. XOR-divide: 1011 ⊕ 1011 = 0000, bring down bits until the leading bit is 1: 1100 ⊕ 1011 = 0111, 1110 ⊕ 1011 = 0101 → remainder 101. Codeword = dataword + remainder = 1011011101 (dividing it by 1011 leaves 000).

 Ch 3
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

Question 6 [2.5 Marks]

 6.
 Ch 3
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

Question 7 [2.5 Marks]

 7.
 Ch 4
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
