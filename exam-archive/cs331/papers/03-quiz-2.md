# CS331 | Quiz 2 - Chapters 3 and 4

Course: CS331  
Source: docs/academics/computer-science/cs331/exams/03-quiz-2/quiz-2.html

## Paper

### CS331 Quiz 2

-  Answers are checked against the course slides, and each one explains the working.

- The tag on each question shows its course chapter.

-  Q8 is worth 2 marks; the split between its parts is an estimate.

8Questions

5Marks

2Chapters

CS 331

 Quiz 2 (5 marks)Time: 30 minScore: /5

Questions 1 - 6 = each 0.25 marks

 1.
 Ch 3
 To separate one frame from another a ________ is added at the beginning and end of the frame.

( ) A)CRC

(x) B)Flag

( ) C)Stuff Bits
  [answer: 1]

 Framing marks each frame's start and end with a flag. Stuffing only protects flag patterns that appear inside the data.

 2.
 Ch 4
 A2:34:45:11:92:F1 is ________ Physical address.

(x) A)Unicast

( ) B)Multicast

( ) C)Broadcast
  [answer: 0]

 Check the second hex digit from the left: 2 is even, so the last bit of the first byte is 0 and the address is unicast (Chapter 4 slides, even = unicast, odd = multicast). Multicast is the trap answer here.

 3.
 Ch 3
 If the receiver using checksum technique gets result a non zero value, the receiver will discard that data word.

(x) a.True

( ) b.False
  [answer: 0]

 The receiver accepts only when the checked result is zero. Any non-zero result means an error, so the data word is discarded.

 4.
 Ch 3
 Reed-Solomon code used today for both detection and correction is a ____ code.

( ) A)Block code

(x) B)Cyclic code

( ) C)Checksum code
  [answer: 1]

 Reed-Solomon is a cyclic code. Block code is the wider family, and a checksum detects errors only.

 5.
 Ch 3
 In which case the data link layer does need a second Sub Layer called MAC.

[diagram: Data-link layer · Data link control sublayer]

  ____

 A shared broadcast link has many stations competing for the medium, so it needs MAC to coordinate them. A point-to-point link has only two ends and does not need it.

 6.
 Ch 3
 What is shared between the Sender and Receiver computer using CRC technique.

[diagram: Sender · Receiver · Encoder · Decoder · Dataword · 000 · Generator · Remainder · Codeword · Codeword · Checker · Syndrome · Decision logic · Dataword · Shared · Unreliable transmission]

  ____

 Both sides must divide using the same predetermined divisor (generator). The syndrome is computed only at the receiver.

(1.5 marks)

 7.
 Ch 3
 Briefly write three features added in Stop and Wait protocol to improve the Simple Error and Flow Control Protocol?

____

Mark yourself:

 Model answer · 1.5 marks

-  Acknowledgment: the sender sends one frame at a time and waits for an ACK before sending the next (flow control).

-  Error detection: a CRC is added to each data frame, and a corrupted frame is silently discarded.

-  Timer and retransmission: the sender keeps a copy and starts a timer. If no ACK arrives before it expires, it resends the frame.

 Sequence and acknowledgment numbers are also added so the receiver can spot duplicates.

(2 marks)

 8.
 Ch 3
 Design an error detection technique for Dataword k=2 and Codeword n=3 using odd parity?

 a. List the valid code words for your technique?

 Dataword |  Codeword |

 00 |    ____ [answer: 001]   |

 01 |    ____ [answer: 010]   |

 10 |    ____ [answer: 100]   |

 11 |    ____ [answer: 111]   |

 b. Calculate the minimum Hamming distance of your designed code?  ____ [answer: 2]

 c. How many single bit errors can be detected?  ____ [answer: 1]

 d. If the receiver using this coding scheme gets a codeword with 2 single bits error, will the receiver able to detect it?  [choose: choose… / Yes / No] [answer: No]

 Odd parity makes the count of 1s odd in every codeword: 001, 010, 100, 111. Every pair differs in 2 bits, so dmin = 2 and s = dmin − 1 = 1. Two flipped bits keep the count odd, turning one valid codeword into another, so the error goes undetected. The answer sheet appended 1 to every dataword (001, 011, 101, 111), which is not odd parity.
