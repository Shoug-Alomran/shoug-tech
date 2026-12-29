# CS331 | Chapter 9 Quiz - Transport Layer

Course: CS331  
Source: docs/academics/computer-science/cs331/exams/15-chapter-9-quiz/chapter-9-quiz.html

## Paper

### CS331 Chapter 9 Quiz: Transport Layer

-  15 questions over 4 concepts: every idea in the Chapter 9 slides is tested at least once.

-  Fill tables and diagrams like the exam: type into the boxes or pick from the menus, then press Check.

- Each question has a model answer that explains the working.

15Questions

17Marks

1Chapters

###  1. Transport services/3

 1.
 Transport services
Which delivery?

 Delivery |  Layer |

 Process to process |    [choose: choose… / Data link / Network / Transport] [answer: Transport]   |

 Host to host |    [choose: choose… / Data link / Network / Transport] [answer: Network]   |

 Node to node (hop) |    [choose: choose… / Data link / Network / Transport] [answer: Data link]   |

IP finds the host; the port finds the process.

 2.
 Transport services
 Transport duties include process-to-process delivery,  ____ [answer: addressing]  with port numbers, encapsulation,  ____ [answer: multiplexing]  and demultiplexing, connection control, flow and error control, and  ____ [answer: congestion]  control.

 Addressing, multiplexing, congestion control (plus the others listed).

 3.
 Transport services
Multiplexing or demultiplexing?

 Description |  Which |

  Many processes' messages go down into one network layer at the sender  |    [choose: choose… / Multiplexing / Demultiplexing] [answer: Multiplexing]   |

  Arriving segments are handed to the right process by port  |    [choose: choose… / Multiplexing / Demultiplexing] [answer: Demultiplexing]   |

Many-to-one going down, one-to-many going up.

###  2. Ports and sockets/4

 1.
 Ports and sockets
 A port number is  ____ [answer: 16]  bits, so ports range from 0 to  ____ [answer: 65535] . Well-known ports are 0 to  ____ [answer: 1023] .

16 bits; well-known 0–1023 (IANA).

 2.
 Ports and sockets
Well-known ports.

 Service |  Port |

 HTTP |    ____ [answer: 80]   |

 DNS |    ____ [answer: 53]   |

 SMTP |    ____ [answer: 25]   |

 Telnet |    ____ [answer: 23]   |

 FTP (control) |    ____ [answer: 21]   |

 HTTPS |    ____ [answer: 443]   |

 HTTP 80, DNS 53, SMTP 25, Telnet 23, FTP 21 (20 data), HTTPS 443.

 3.
 Ports and sockets
 A socket address is an IP  ____ [answer: address]  plus a  ____ [answer: port]  number.

IP + port identifies one process endpoint.

 4.
 Ports and sockets
 Which four values identify one TCP connection?

( ) a.Source IP, destination IP, source MAC, destination MAC

(x) b.Source IP, source port, destination IP, destination port

( ) c.Source port, destination port, sequence number, ACK

( ) d.Destination IP and destination port only
  [answer: 1]

 Different source ports let one client open several connections to the same server.

###  3. UDP vs TCP/2

 1.
 UDP vs TCP
TCP or UDP?

 Feature or use |  Protocol |

 Connection-oriented with a handshake |    [choose: choose… / TCP / UDP] [answer: TCP]   |

 No flow or error control, low overhead |    [choose: choose… / TCP / UDP] [answer: UDP]   |

 Reliable, ordered byte stream |    [choose: choose… / TCP / UDP] [answer: TCP]   |

 DNS queries |    [choose: choose… / TCP / UDP] [answer: UDP]   |

 Live video streaming |    [choose: choose… / TCP / UDP] [answer: UDP]   |

 Downloading a large file exactly |    [choose: choose… / TCP / UDP] [answer: TCP]   |

 Web pages (HTTP) |    [choose: choose… / TCP / UDP] [answer: TCP]   |

 TCP when every byte must arrive in order; UDP when speed matters or one short request is enough.

 2.
 UDP vs TCP
Flow control or congestion control?

 Purpose |  Mechanism |

  Stops the sender from overflowing the receiver's buffer  |    [choose: choose… / Flow control / Congestion control] [answer: Flow control]   |

 Reduces load when the network itself is overloaded |    [choose: choose… / Flow control / Congestion control] [answer: Congestion control]   |

 Flow control protects the receiver; congestion control protects the network.

###  4. TCP sequence numbers and connections/8

 1.
 TCP sequence numbers and connections
 Fill the flags, sequence number and acknowledgment number of each segment in the timeline.

[diagram: Client (ISN 8000) · Server (ISN 15000) · Segment 1 · Segment 2 · Segment 3 · Segment 4: 500 bytes of data · Segment 5]

 Segment |  Flags |  Sequence number |  Acknowledgment number |

 1 |    [choose: choose… / SYN / SYN + ACK / ACK / FIN] [answer: SYN]   |    ____ [answer: 8000]   |  — (none) |

 2 |    [choose: choose… / SYN / SYN + ACK / ACK / FIN] [answer: SYN + ACK]   |    ____ [answer: 15000]   |    ____ [answer: 8001]   |

 3 |    [choose: choose… / SYN / SYN + ACK / ACK / FIN] [answer: ACK]   |    ____ [answer: 8001]   |    ____ [answer: 15001]   |

 4 (500 data bytes) |  ACK + data |    ____ [answer: 8001]   |    ____ [answer: 15001]   |

 5 |    [choose: choose… / SYN / SYN + ACK / ACK / FIN] [answer: ACK]   |    ____ [answer: 15001]   |    ____ [answer: 8501]   |

 SYN consumes one sequence number, so the server acknowledges 8001. A pure ACK consumes none, so the first data byte is still 8001. After 500 bytes (8001–8500) the server acknowledges 8501.

 2.
 TCP sequence numbers and connections
 A 6,000-byte file is sent in 1,000-byte segments, the first byte numbered 10001. Segment 3 has sequence number  ____ [answer: 12001] , and segment 6 carries bytes 15001 to  ____ [answer: 16000] .

Segment k starts at 10001 + (k − 1) × 1000.

 3.
 TCP sequence numbers and connections
 A receiver has correctly received bytes up to 13000. Its acknowledgment number is  ____ [answer: 13001] .

 ACK = next byte expected = last byte received + 1.

 4.
 TCP sequence numbers and connections
 Connection termination uses  ____ [answer: FIN]  segments: FIN → ACK → FIN → ACK.

 Each side closes its direction with a FIN that the other acknowledges.

 5.
 TCP sequence numbers and connections
 True or false: TCP sequence numbers count segments, not bytes.

( ) i.True

(x) ii.False
  [answer: 1]

 They number bytes; each segment's number is the number of its first byte.

 6.
 TCP sequence numbers and connections
 True or false: The receive window (rwnd) tells the sender how many bytes it may send before waiting for an acknowledgment.

(x) i.True

( ) ii.False
  [answer: 0]

That is how TCP does flow control.
