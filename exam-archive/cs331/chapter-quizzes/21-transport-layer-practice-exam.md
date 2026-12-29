# CS331 Transport Layer Practice Exam

Course: CS331  
Source: docs/academics/computer-science/cs331/exams/21-transport-layer-practice-exam/transport-layer-practice-exam.html

## Paper

### Transport Layer — Practice Exam

 CS331 · Chapter 6 · UDP, TCP, flow, error & congestion control

103 questions covering the whole transport chapter: MCQ, fill-the-diagram (seq / ack / rwnd), header decoding, calculations, and written answers. One question at a time, with instant feedback. You can go back at any time.
 Sections

In diagrams, tap the dashed orange boxes (a), (b)… and type the value right in the segment. Faded rows marked “given” are already filled in for you. Keys: 1–4 to pick an option, Enter to check or go next.

## Questions with answers (103)

Answer numbers count from 0, matching the numbered options.

### 1

- s: basics
- type: mcq
- q: The transport layer is responsible for ___ delivery.
- o: Node-to-node | Host-to-host | Process-to-process | Network-to-network
- a: 2
- e: Data link = node-to-node (hop), network = host-to-host, transport = process-to-process (uses port numbers to reach the right application).
- CORRECT ANSWER: Process-to-process

### 2

- s: basics
- type: mcq
- q: A socket address is the combination of:
- o: 
  0. MAC address + IP address
  1. IP address + port number
  2. Port number + sequence number
  3. IP address + protocol field
- a: 1
- e: Socket address = IP address (finds the host) + port number (finds the process on that host).
- CORRECT ANSWER: IP address + port number

### 3

- s: basics
- type: mcq
- q: How many bits is a port number?
- o: 8 | 16 | 32 | 48
- a: 1
- e: Port numbers are 16 bits → 0 to 65,535.
- CORRECT ANSWER: 16

### 4

- s: basics
- type: mcq
- q: Port number 53 falls in which range?
- o: 
  0. Well-known (0–1023)
  1. Registered (1024–49,151)
  2. Dynamic / private (49,152–65,535)
  3. Reserved, cannot be used
- a: 0
- e: 0–1023 well-known (assigned by ICANN), 1024–49,151 registered, 49,152–65,535 dynamic (ephemeral). 53 = DNS.
- CORRECT ANSWER: Well-known (0–1023)

### 5

- s: basics
- type: mcq
- q: Port number 8080 falls in which range?
- o: Well-known | Registered | Dynamic / private | Invalid
- a: 1
- e: 8080 is between 1024 and 49,151 → registered.
- CORRECT ANSWER: Registered

### 6

- s: basics
- type: mcq
- q: Port number 52,100 falls in which range?
- o: Well-known | Registered | Dynamic / private (ephemeral) | Invalid
- a: 2
- e: Anything from 49,152 to 65,535 is dynamic/ephemeral — typically picked by the client.
- CORRECT ANSWER: Dynamic / private (ephemeral)

### 7

- s: basics
- type: mcq
- q: Which statement about client/server port numbers is correct?
- o: 
  0. Both use well-known ports
  1. Server uses an ephemeral port, client a well-known port
  2. Client uses an ephemeral port, server a well-known port
  3. Both use ephemeral ports
- a: 2
- e: The server listens on a well-known port so clients can find it; the client picks a temporary (ephemeral) port.
- CORRECT ANSWER: Client uses an ephemeral port, server a well-known port

### 8

- s: basics
- type: mcq
- q: Multiplexing and demultiplexing happen at:
- o: 
  0. Sender multiplexes, receiver demultiplexes
  1. Sender demultiplexes, receiver multiplexes
  2. Both happen only at routers
  3. Only at the receiver
- a: 0
- e: Sender: many processes → one transport layer (many-to-one = multiplexing). Receiver: one transport layer → the correct process by port (one-to-many = demultiplexing).
- CORRECT ANSWER: Sender multiplexes, receiver demultiplexes

### 9

- s: basics
- type: mcq
- q: Which service–port pair is correct?
- o: TELNET → 22 | DNS → 67 | SMTP → 25 | HTTP → 443
- a: 2
- e: SMTP 25, TELNET 23, SSH 22, DNS 53, DHCP 67/68, HTTP 80, HTTPS 443, FTP 20/21, TFTP 69, SNMP 161/162, POP3 110.
- CORRECT ANSWER: SMTP → 25

### 10

- s: basics
- type: mcq
- q: Which of these is NOT a transport-layer duty?
- o: Flow control | Error control | Congestion control | Routing packets between networks
- a: 3
- e: Routing is the network layer’s job.
- CORRECT ANSWER: Routing packets between networks

### 11

- s: basics
- type: mcq
- q: Why are port addresses only 16 bits while IP addresses are 32 bits?
- o: 
  0. Ports must be unique worldwide
  1. Ports only need to identify processes within one host
  2. Ports are encrypted
  3. Ports include the MAC address
- a: 1
- e: A port only has to be unique inside one host (per protocol), so a much smaller space is enough. IP addresses must be unique across the whole Internet.
- CORRECT ANSWER: Ports only need to identify processes within one host

### 12

- s: udp
- type: mcq
- q: The UDP header is:
- o: Fixed 8 bytes | Fixed 20 bytes | 20–60 bytes | Variable, up to 40 bytes
- a: 0
- e: UDP header = 4 fields × 2 bytes = 8 bytes, fixed.
- CORRECT ANSWER: Fixed 8 bytes

### 13

- s: udp
- type: mcq
- q: Which set lists the UDP header fields?
- o: 
  0. Source port, destination port, sequence number, checksum
  1. Source port, destination port, total length, checksum
  2. Source port, destination port, HLEN, window
  3. Source IP, destination IP, length, checksum
- a: 1
- e: UDP: source port (16) · destination port (16) · total length (16) · checksum (16).
- CORRECT ANSWER: Source port, destination port, total length, checksum

### 14

- s: udp
- type: fill
- q: Give the minimum and maximum size (in bytes) of a UDP user datagram (header + data).
- fields: 
  0. - l: Minimum size
     - a: 8
  1. - l: Maximum size
     - a: 65535
- e: Minimum = header only = 8 bytes. Maximum = largest value of the 16-bit length field = 65,535 bytes.

### 15

- s: udp
- type: fill
- q: A UDP datagram is carried in an IPv4 datagram with a 20-byte header. What is the maximum number of application data bytes UDP can carry?
- fields: 
  0. - l: Max data (bytes)
     - a: 65507
- e: 65,535 (max IP datagram) − 20 (IP header) − 8 (UDP header) = 65,507 bytes.

### 16

- s: udp
- type: fill
- q: The total-length field of a UDP header is 100. How many bytes of data does it carry?
- fields: 
  0. - l: Data (bytes)
     - a: 92
- e: Data = total length − 8 = 100 − 8 = 92 bytes.

### 17

- s: udp
- type: fill
- q: 
      A UDP header in hex is:
      <code>CB84 000D 001C 001C</code>
      Find each value (in decimal).
- fields: 
  0. - l: Source port
     - a: 52100
  1. - l: Destination port
     - a: 13
  2. - l: Total length (bytes)
     - a: 28
  3. - l: Data length (bytes)
     - a: 20
- e: CB84₁₆ = 52,100 · 000D₁₆ = 13 · 001C₁₆ = 28 → data = 28 − 8 = 20 bytes. The last 001C is the checksum.

### 18

- s: udp
- type: mcq
- q: A UDP header in hex is CB84 000D 001C 001C . The packet is travelling:
- o: From server to client | From client to server | Between two servers | Cannot be determined
- a: 1
- e: Destination port 13 is well-known (Daytime) and source port 52,100 is ephemeral → client → server.
- CORRECT ANSWER: From client to server

### 19

- s: udp
- type: mcq
- q: In IPv4, the UDP checksum is:
- o: 
  0. Mandatory
  1. Optional (all 0s means it was not computed)
  2. Not part of the header
  3. Calculated by the router
- a: 1
- e: UDP checksum is optional in IPv4 (field = all 0s if not used). TCP checksum is mandatory.
- CORRECT ANSWER: Optional (all 0s means it was not computed)

### 20

- s: udp
- type: mcq
- q: The UDP/TCP checksum pseudoheader includes:
- o: 
  0. MAC addresses and type
  1. Source IP, destination IP, protocol and UDP length
  2. Only the port numbers
  3. TTL and identification
- a: 1
- e: Pseudoheader = source IP, destination IP, zeros, protocol (17 for UDP), UDP total length. It protects against delivery to the wrong host.
- CORRECT ANSWER: Source IP, destination IP, protocol and UDP length

### 21

- s: udp
- type: mcq
- q: What is the value of the protocol field in the IP header when it carries UDP?
- o: 6 | 17 | 1 | 89
- a: 1
- e: UDP = 17, TCP = 6, ICMP = 1, OSPF = 89.
- CORRECT ANSWER: 17

### 22

- s: udp
- type: mcq
- q: Which application is the best fit for UDP?
- o: 
  0. Downloading a software update
  1. Sending an email with an attachment
  2. A DNS query
  3. Submitting an online form
- a: 2
- e: DNS: a small request and reply, speed matters, the app can just ask again. Also: SNMP, TFTP, RIP, DHCP, real-time audio/video.
- CORRECT ANSWER: A DNS query

### 23

- s: udp
- type: mcq
- q: UDP is best described as:
- o: 
  0. Connection-oriented, reliable, byte-stream
  1. Connectionless, unreliable, message-oriented
  2. Connectionless, reliable, byte-stream
  3. Connection-oriented, unreliable, message-oriented
- a: 1
- e: UDP keeps message boundaries (one message = one datagram), has no connection setup, and does no retransmission.
- CORRECT ANSWER: Connectionless, unreliable, message-oriented

### 24

- s: udp
- type: mcq
- q: Which of these does UDP provide?
- o: 
  0. Flow control
  1. Retransmission of lost datagrams
  2. Error detection through the checksum
  3. Ordering of datagrams
- a: 2
- e: UDP gives only error detection (checksum). A corrupted datagram is silently discarded, not retransmitted.
- CORRECT ANSWER: Error detection through the checksum

### 25

- s: tcp
- type: mcq
- q: TCP is:
- o: 
  0. Connectionless and message-oriented
  1. Connection-oriented, reliable, byte-stream and full-duplex
  2. Connection-oriented but simplex
  3. Unreliable but ordered
- a: 1
- e: TCP sets up a connection, numbers bytes, retransmits, and data flows both ways at the same time.
- CORRECT ANSWER: Connection-oriented, reliable, byte-stream and full-duplex

### 26

- s: tcp
- type: mcq
- q: The size of the TCP header is:
- o: Fixed 8 bytes | Fixed 20 bytes | 20–60 bytes | 8–60 bytes
- a: 2
- e: 20 bytes without options, up to 60 with 40 bytes of options.
- CORRECT ANSWER: 20–60 bytes

### 27

- s: tcp
- type: fill
- q: The HLEN field of a TCP header is 8 (decimal). Find:
- fields: 
  0. - l: Header length (bytes)
     - a: 32
  1. - l: Options (bytes)
     - a: 12
- e: HLEN counts 4-byte words: 8 × 4 = 32 bytes. Options = 32 − 20 = 12 bytes.

### 28

- s: tcp
- type: fill
- q: The HLEN field of a TCP header is 0111 (binary). What is the header length in bytes?
- fields: 
  0. - l: Header length (bytes)
     - a: 28
- e: 0111₂ = 7 → 7 × 4 = 28 bytes (8 bytes of options).

### 29

- s: tcp
- type: mcq
- q: Which HLEN value can never appear in a valid TCP header?
- o: 0101 | 0110 | 0100 | 1111
- a: 2
- e: 0100 = 4 × 4 = 16 bytes, but the minimum header is 20 bytes (HLEN = 5). 1111 = 60 bytes (maximum).
- CORRECT ANSWER: 0100

### 30

- s: tcp
- type: fill
- q: 
      A TCP header dump in hex:
      <code>05320017 00000001 00000000 500207FF 00000000</code>
      Find (in decimal):
- fields: 
  0. - l: Source port
     - a: 1330
  1. - l: Destination port
     - a: 23
  2. - l: Sequence number
     - a: 1
  3. - l: Acknowledgment number
     - a: 0
  4. - l: Header length (bytes)
     - a: 20
  5. - l: Window size
     - a: 2047
- e: 0532₁₆ = 1330 · 0017₁₆ = 23 · seq = 1 · ack = 0 · HLEN nibble 5 → 20 bytes · 07FF₁₆ = 2047.

### 31

- s: tcp
- type: mcq
- q: 
      A TCP header dump in hex:
      <code>05320017 00000001 00000000 500207FF 00000000</code>
      Which control flag is set, and what does that mean?
- o: 
  0. ACK — a pure acknowledgment
  1. SYN — a connection request
  2. FIN — closing the connection
  3. RST — resetting the connection
- a: 1
- e: 0x5002 → HLEN 0101 | reserved 000000 | flags 000010. Flag order URG ACK PSH RST SYN FIN → SYN. Destination port 23 = TELNET, so a client is asking a TELNET server to connect.
- CORRECT ANSWER: SYN — a connection request

### 32

- s: tcp
- type: mcq
- q: Which flag aborts (resets) a connection?
- o: FIN | URG | RST | PSH
- a: 2
- e: RST resets / refuses a connection. FIN closes it normally.
- CORRECT ANSWER: RST

### 33

- s: tcp
- type: mcq
- q: Which flag asks the receiver to deliver data to the application right away instead of waiting for the buffer to fill?
- o: URG | PSH | ACK | SYN
- a: 1
- e: PSH = push. URG marks urgent data, using the urgent pointer.
- CORRECT ANSWER: PSH

### 34

- s: tcp
- type: mcq
- q: The urgent pointer field is valid only if:
- o: The SYN flag is set | The URG flag is set | The window is zero | HLEN > 5
- a: 1
- e: The urgent pointer is used only when URG = 1. It gives the end of the urgent data.
- CORRECT ANSWER: The URG flag is set

### 35

- s: tcp
- type: mcq
- q: The sequence-number field of a TCP segment holds:
- o: 
  0. The segment number (1, 2, 3 …)
  1. The number of the first data byte in that segment
  2. The number of the last byte received
  3. The number of the next byte expected
- a: 1
- e: TCP numbers bytes, not segments. Seq = the number of the first byte in the segment. (The next byte expected is the ACK number.)
- CORRECT ANSWER: The number of the first data byte in that segment

### 36

- s: tcp
- type: mcq
- q: The acknowledgment number in TCP is:
- o: 
  0. The number of the last byte received
  1. The number of the next byte expected (cumulative)
  2. The number of segments received
  3. Always ISN + 1
- a: 1
- e: TCP ACKs are cumulative: ack = number of the next byte the receiver expects.
- CORRECT ANSWER: The number of the next byte expected (cumulative)

### 37

- s: tcp
- type: fill
- q: TCP is sending a 6000-byte file. The first byte is numbered 10,010. Segments 1–4 carry 1000 bytes each; segment 5 carries 2000 bytes. Find:
- fields: 
  0. - l: Seq of segment 3
     - a: 12010
  1. - l: Seq of segment 5
     - a: 14010
  2. - l: Last byte number in segment 5
     - a: 16009
- e: Seg1 10,010 · Seg2 11,010 · Seg3 12,010 · Seg4 13,010 · Seg5 14,010. Seg 5 covers 14,010 → 14,010 + 2000 − 1 = 16,009.

### 38

- s: tcp
- type: mcq
- q: The initial sequence number (ISN) is:
- o: Always 0 | Always 1 | A random number between 0 and 2³² − 1 | The port number
- a: 2
- e: The ISN is random, so old duplicate segments and attackers can’t easily guess sequence numbers. The seq field is 32 bits.
- CORRECT ANSWER: A random number between 0 and 2³² − 1

### 39

- s: tcp
- type: mcq
- q: The window-size field is 16 bits, so the maximum window is:
- o: 1,024 bytes | 65,535 bytes | 4,294,967,295 bytes | Unlimited
- a: 1
- e: 2¹⁶ − 1 = 65,535 bytes (without the window-scale option).
- CORRECT ANSWER: 65,535 bytes

### 40

- s: tcp
- type: mcq
- q: Unlike UDP, the TCP checksum is:
- o: Optional | Mandatory | Calculated only over the header | Not used
- a: 1
- e: TCP checksum is mandatory and covers pseudoheader + header + data.
- CORRECT ANSWER: Mandatory

### 41

- s: hs
- type: mcq
- q: Which segment carries no data but still consumes ONE sequence number?
- o: A pure ACK | A SYN segment | A window-update ACK | A duplicate ACK
- a: 1
- e: SYN and FIN each consume one sequence number. A pure ACK consumes none.
- CORRECT ANSWER: A SYN segment

### 42

- s: hs
- type: mcq
- q: A pure ACK segment (no data):
- o: 
  0. Consumes 1 sequence number
  1. Consumes no sequence numbers
  2. Consumes 2 sequence numbers
  3. Has no sequence number field
- a: 1
- e: It still carries a seq number in the header, but doesn’t consume one, so the next data segment reuses the same seq.
- CORRECT ANSWER: Consumes no sequence numbers

### 43

- s: hs
- type: mcq
- q: In the 3-way handshake, the flags of the 3 segments are, in order:
- o: SYN → ACK → ACK | SYN → SYN + ACK → ACK | SYN + ACK → SYN → ACK | SYN → FIN → ACK
- a: 1
- e: Client SYN → server SYN + ACK → client ACK.
- CORRECT ANSWER: SYN → SYN + ACK → ACK

### 44

- s: hs
- type: fill
- q: Exercise 1a. Client ISN = 4000, client rwnd = 6000. Server ISN = 9000, server rwnd = 3000. Fill in the blanks.
- dg: 
  0. - d: r
     - t: SYN
     - f: seq: 4000
  1. - d: l
     - t: SYN + ACK
     - f: seq: {a} | ack: {b} | rwnd: {c}
  2. - d: r
     - t: ACK
     - f: seq: {d} | ack: {e} | rwnd: {f}
- fields: 
  0. - l: (a) seq
     - a: 9000
  1. - l: (b) ack
     - a: 4001
  2. - l: (c) rwnd
     - a: 3000
  3. - l: (d) seq
     - a: 4001
  4. - l: (e) ack
     - a: 9001
  5. - l: (f) rwnd
     - a: 6000
- e: 
      SYN+ACK: seq = server ISN 9000, ack = 4000 + 1 (the SYN used a number), rwnd = the SERVER’s window 3000.
      ACK: seq = 4001, ack = 9001, rwnd = the CLIENT’s window 6000.
      Rule: each side advertises its own rwnd.

### 45

- s: hs
- type: fill
- q: Exercise 1b. Client ISN = 4000, client rwnd = 6000. Server ISN = 9000, server rwnd = 3000. The handshake is done (given rows below). The client then sends 3000 bytes in 2 segments of 1500. The server replies with 2000 bytes in one segment, and the client ACKs it.
- dg: 
  0. - d: r
     - t: SYN
     - f: seq: 4000
     - given: 1
  1. - d: l
     - t: SYN + ACK
     - f: seq: 9000 | ack: 4001 | rwnd: 3000
     - given: 1
  2. - d: r
     - t: ACK
     - f: seq: 4001 | ack: 9001 | rwnd: 6000
     - given: 1
  3. - d: r
     - t: Data: 1500
     - f: seq: {a} | ack: 9001
  4. - d: r
     - t: Data: 1500
     - f: seq: {b} | ack: 9001
  5. - d: l
     - t: Data: 2000
     - f: seq: {c} | ack: {d} | rwnd: 3000
  6. - d: r
     - t: ACK
     - f: seq: {e} | ack: {f} | rwnd: 6000
- fields: 
  0. - l: (a) seq
     - a: 4001
  1. - l: (b) seq
     - a: 5501
  2. - l: (c) seq
     - a: 9001
  3. - l: (d) ack
     - a: 7001
  4. - l: (e) seq
     - a: 7001
  5. - l: (f) ack
     - a: 11001
- e: Client bytes 4001–5500 then 5501–7000. Server bytes 9001–11000, ack = 7001. Final ACK: seq 7001 (pure ACK uses no number), ack = 9001 + 2000 = 11001.

### 46

- s: hs
- type: fill
- q: Exercise 2 (handshake). Client ISN 2500, client rwnd 4000. Server ISN 7200, server rwnd 1500.
- dg: 
  0. - d: r
     - t: SYN
     - f: seq: 2500
  1. - d: l
     - t: SYN + ACK
     - f: seq: 7200 | ack: {a} | rwnd: {b}
  2. - d: r
     - t: ACK
     - f: seq: {c} | ack: {d} | rwnd: {e}
- fields: 
  0. - l: (a) ack
     - a: 2501
  1. - l: (b) rwnd
     - a: 1500
  2. - l: (c) seq
     - a: 2501
  3. - l: (d) ack
     - a: 7201
  4. - l: (e) rwnd
     - a: 4000
- e: SYN+ACK: ack 2501, server rwnd 1500. ACK: seq 2501, ack 7201, client rwnd 4000.

### 47

- s: hs
- type: fill
- q: Exercise 2 (data). Client ISN 2500, client rwnd 4000. Server ISN 7200, server rwnd 1500. The handshake is done (given rows). The client sends 3000 bytes and the server sends 2400 bytes in 2 equal segments. They take turns C, S, C, S, and each segment must fit the receiver’s rwnd.
- dg: 
  0. - d: r
     - t: SYN
     - f: seq: 2500
     - given: 1
  1. - d: l
     - t: SYN + ACK
     - f: seq: 7200 | ack: 2501 | rwnd: 1500
     - given: 1
  2. - d: r
     - t: ACK
     - f: seq: 2501 | ack: 7201 | rwnd: 4000
     - given: 1
  3. - d: r
     - t: Data: {a}
     - f: seq: {b} | ack: 7201
  4. - d: l
     - t: Data: 1200
     - f: seq: {c} | ack: {d}
  5. - d: r
     - t: Data: {a}
     - f: seq: {e} | ack: {f}
  6. - d: l
     - t: Data: 1200
     - f: seq: {g} | ack: {h}
- fields: 
  0. - l: (a) client segment size
     - a: 1500
  1. - l: (b) seq
     - a: 2501
  2. - l: (c) seq
     - a: 7201
  3. - l: (d) ack
     - a: 4001
  4. - l: (e) seq
     - a: 4001
  5. - l: (f) ack
     - a: 8401
  6. - l: (g) seq
     - a: 8401
  7. - l: (h) ack
     - a: 5501
- e: Server rwnd 1500 → client sends 2 × 1500. C1: 2501–4000. S1: 7201–8400, ack 4001. C2: 4001–5500, ack 8401. S2: 8401–9600, ack 5501.

### 48

- s: hs
- type: fill
- q: Exercise 3 (handshake). Server ISN = 15000 and the server’s SYN + ACK carries ack: 6201. Client rwnd 2000, server rwnd 2500.
- dg: 
  0. - d: r
     - t: SYN
     - f: seq: {a}
  1. - d: l
     - t: SYN + ACK
     - f: seq: 15000 | ack: 6201 | rwnd: {b}
  2. - d: r
     - t: ACK
     - f: seq: {c} | ack: {d} | rwnd: {e}
- fields: 
  0. - l: (a) client ISN
     - a: 6200
  1. - l: (b) rwnd
     - a: 2500
  2. - l: (c) seq
     - a: 6201
  3. - l: (d) ack
     - a: 15001
  4. - l: (e) rwnd
     - a: 2000
- e: ack 6201 = client ISN + 1 → ISN = 6200. Then: server rwnd 2500 · ACK seq 6201, ack 15001, client rwnd 2000.

### 49

- s: hs
- type: fill
- q: Exercise 3 (data). Client ISN 6200, client rwnd 2000. Server ISN 15000, server rwnd 2500. The handshake is done (given rows). The client sends 5000 bytes using the fewest segments the server’s rwnd (2500) allows. The server then replies with 3000 bytes using the fewest segments the client’s rwnd (2000) allows, largest first. The client ACKs.
- dg: 
  0. - d: r
     - t: SYN
     - f: seq: 6200
     - given: 1
  1. - d: l
     - t: SYN + ACK
     - f: seq: 15000 | ack: 6201 | rwnd: 2500
     - given: 1
  2. - d: r
     - t: ACK
     - f: seq: 6201 | ack: 15001 | rwnd: 2000
     - given: 1
  3. - d: r
     - t: Data: 2500
     - f: seq: 6201 | ack: 15001
  4. - d: r
     - t: Data: 2500
     - f: seq: {a} | ack: 15001
  5. - d: l
     - t: Data: {b}
     - f: seq: 15001 | ack: {c}
  6. - d: l
     - t: Data: {d}
     - f: seq: {e} | ack: 11201
  7. - d: r
     - t: ACK
     - f: seq: 11201 | ack: {f}
- fields: 
  0. - l: (a) seq
     - a: 8701
  1. - l: (b) size
     - a: 2000
  2. - l: (c) ack
     - a: 11201
  3. - l: (d) size
     - a: 1000
  4. - l: (e) seq
     - a: 17001
  5. - l: (f) ack
     - a: 18001
  6. - l: Last byte sent by client
     - a: 11200
  7. - l: Last byte sent by server
     - a: 18000
- e: Client: 6201–8700, 8701–11200 → last byte 11200. Server: 2000 bytes (15001–17000) then 1000 bytes (17001–18000) → last byte 18000. Final ack = 18001.

### 50

- s: hs
- type: fill
- q: Past-exam style. Fill in the blanks for a), b) and c).
- dg: 
  0. - d: r
     - t: Data Length: 3000
     - f: Seq#: 1300 | Rwnd: 5000
  1. - d: l
     - t: Data Length: 1500
     - f: Seq#: 1000 | Ack#: {a} | Rwnd: 8000
  2. - d: r
     - t: pure ACK
     - f: Seq#: {b} | Ack#: {c} | Rwnd: 3000
- L: Web Client
- R: Web Server
- fields: 
  0. - l: (a) Ack#
     - a: 4300
  1. - l: (b) Seq#
     - a: 4300
  2. - l: (c) Ack#
     - a: 2500
  3. - l: Max bytes the client can now send without waiting (server’s rwnd)
     - a: 8000
- e: 
      (a) Ack = 1300 + 3000 = 4300.
      (b) Client’s next byte = 4300 (its last byte was 4299). Ack = 1000 + 1500 = 2500.
      The server last advertised rwnd = 8000, so the client may have up to 8000 unacknowledged bytes outstanding.

### 51

- s: hs
- type: fill
- q: Assignment scenario. A sends 8 bytes; B replies with 10 bytes, but that segment (which carries the ACK) is lost. A’s timer expires.
- L: Host A
- R: Host B
- dg: 
  0. - d: r
     - t: 8 bytes data
     - f: Seq=100 | Ack=20
  1. - d: l
     - t: 10 bytes data
     - f: Seq=20 | ACK={a}
     - lost: true
  2. - d: r
     - t: 8 bytes data
     - f: Seq={b} | ACK={c}
     - timeout: timeout
  3. - d: l
     - t: 10 bytes data
     - f: Seq={d} | ACK={e}
- fields: 
  0. - l: (a) ACK
     - a: 108
  1. - l: (b) Seq
     - a: 100
  2. - l: (c) ACK
     - a: 20
  3. - l: (d) Seq
     - a: 20
  4. - l: (e) ACK
     - a: 108
- e: B’s ACK = 100 + 8 = 108 (lost). A never got an ACK, so it retransmits the same segment: Seq 100, ACK 20. B gets a duplicate, throws it away, and sends again: Seq 20, ACK 108.

### 52

- s: hs
- type: fill
- q: Host A sends a segment with Seq = 50, Ack = 400 and 120 bytes of data. B replies with Seq = 400 and 550 bytes of data.
- L: Host A
- R: Host B
- dg: 
  0. - d: r
     - t: 120 bytes
     - f: Seq=50 | Ack=400
  1. - d: l
     - t: 550 bytes
     - f: Seq=400 | Ack={a}
  2. - d: r
     - t: next segment
     - f: Seq={b} | Ack={c}
- fields: 
  0. - l: (a) Ack
     - a: 170
  1. - l: (b) Seq
     - a: 170
  2. - l: (c) Ack
     - a: 950
- e: B acks 50 + 120 = 170. A’s next seq = 170, and A acks 400 + 550 = 950.

### 53

- s: hs
- type: fill
- q: The client ISN is 8000. The handshake completes and the client then sends its first data segment. What is the seq of that segment?
- fields: 
  0. - l: Seq
     - a: 8001
- e: SYN used 8000. The third (ACK) segment has seq 8001 but no data, so it uses nothing. The first data byte is 8001.

### 54

- s: hs
- type: mcq
- q: A SYN-flooding attack:
- o: 
  0. Sends many FIN segments to close connections
  1. Sends many SYNs with fake source IPs so the server reserves resources for half-open connections
  2. Floods the server with data segments
  3. Changes the window size to 0
- a: 1
- e: It’s a denial-of-service attack. Defences: SYN cookies, limiting half-open connections, filtering fake addresses.
- CORRECT ANSWER: Sends many SYNs with fake source IPs so the server reserves resources for half-open connections

### 55

- s: hs
- type: mcq
- q: The server does a ___ open and the client does an ___ open.
- o: active, passive | passive, active | active, active | passive, passive
- a: 1
- e: The server does a passive open (LISTEN); the client does an active open by sending the SYN.
- CORRECT ANSWER: passive, active

### 56

- s: hs
- type: fill
- q: The server advertised rwnd = 3000. The sender has already sent 1000 bytes that are not yet acknowledged. How many more bytes can it send right now?
- fields: 
  0. - l: Bytes
     - a: 2000
- e: Usable window = rwnd − bytes sent but not yet acknowledged = 3000 − 1000 = 2000.

### 57

- s: term
- type: fill
- q: Three-way termination. The last data byte sent by the client was 5000 and by the server was 9000. No data is carried with the FINs.
- dg: 
  0. - d: r
     - t: FIN
     - f: seq: {a} | ack: 9001
  1. - d: l
     - t: FIN + ACK
     - f: seq: {b} | ack: {c}
  2. - d: r
     - t: ACK
     - f: seq: {d} | ack: {e}
- fields: 
  0. - l: (a) seq
     - a: 5001
  1. - l: (b) seq
     - a: 9001
  2. - l: (c) ack
     - a: 5002
  3. - l: (d) seq
     - a: 5002
  4. - l: (e) ack
     - a: 9002
- e: FIN uses one number: client FIN = 5001 → server acks 5002. Server FIN = 9001 → client acks 9002. The last ACK has seq 5002.

### 58

- s: term
- type: mcq
- q: Half-close means:
- o: 
  0. Both sides stop at the same time
  1. One side stops sending data but can still receive
  2. The connection is reset
  3. The window is halved
- a: 1
- e: E.g. the client sends FIN after uploading but keeps receiving the server’s data. This is 4-way termination: FIN, ACK, (data…), FIN, ACK.
- CORRECT ANSWER: One side stops sending data but can still receive

### 59

- s: term
- type: mcq
- q: How long does a TCP endpoint stay in the TIME-WAIT state?
- o: 1 RTT | 2 MSL (Maximum Segment Lifetime) | Until the next SYN | 500 ms
- a: 1
- e: 2 MSL: it can resend the last ACK if it is lost, and old duplicates die out before a new connection reuses the same socket pair.
- CORRECT ANSWER: 2 MSL (Maximum Segment Lifetime)

### 60

- s: term
- type: mcq
- q: A server that is waiting for connection requests is in state:
- o: SYN-SENT | LISTEN | ESTABLISHED | CLOSE-WAIT
- a: 1
- e: Passive open → LISTEN. Client after sending SYN → SYN-SENT.
- CORRECT ANSWER: LISTEN

### 61

- s: term
- type: mcq
- q: The client has sent FIN and received its ACK, but hasn’t yet received the server’s FIN. Its state is:
- o: FIN-WAIT-1 | FIN-WAIT-2 | TIME-WAIT | LAST-ACK
- a: 1
- e: FIN-WAIT-1 (FIN sent) → ACK received → FIN-WAIT-2 → server FIN received & ACKed → TIME-WAIT.
- CORRECT ANSWER: FIN-WAIT-2

### 62

- s: term
- type: mcq
- q: The server has received the client’s FIN and acknowledged it, but hasn’t sent its own FIN yet. Its state is:
- o: CLOSE-WAIT | LAST-ACK | FIN-WAIT-2 | CLOSED
- a: 0
- e: Server: CLOSE-WAIT → sends FIN → LAST-ACK → gets ACK → CLOSED.
- CORRECT ANSWER: CLOSE-WAIT

### 63

- s: term
- type: mcq
- q: Which segment consumes a sequence number when it carries no data?
- o: ACK only | FIN | Window update | Keepalive
- a: 1
- e: FIN (like SYN) consumes one sequence number.
- CORRECT ANSWER: FIN

### 64

- s: flow
- type: fill
- q: The receiver’s buffer is 5000 bytes. It has received 1000 bytes that the application hasn’t read yet. What rwnd does it advertise?
- fields: 
  0. - l: rwnd (bytes)
     - a: 4000
- e: rwnd = buffer size − bytes waiting to be pulled = 5000 − 1000 = 4000.

### 65

- s: flow
- type: fill
- q: rwnd = 5000 bytes and cwnd = 3000 bytes. What is the sender’s window size?
- fields: 
  0. - l: Window (bytes)
     - a: 3000
- e: Sender window = min(rwnd, cwnd) = 3000.

### 66

- s: flow
- type: mcq
- q: Flow control in TCP is mainly done using:
- o: The checksum | The receiver window (rwnd) | The urgent pointer | The congestion window only
- a: 1
- e: The receiver advertises rwnd so the sender can’t overflow the receiver’s buffer.
- CORRECT ANSWER: The receiver window (rwnd)

### 67

- s: flow
- type: mcq
- q: Silly window syndrome caused by the SENDER is solved by:
- o: Clark’s solution | Nagle’s algorithm | Karn’s algorithm | Slow start
- a: 1
- e: Nagle: send the first piece, then gather data until an ACK arrives or a full segment is ready.
- CORRECT ANSWER: Nagle’s algorithm

### 68

- s: flow
- type: mcq
- q: Silly window syndrome caused by the RECEIVER is solved by:
- o: Nagle’s algorithm | Clark’s solution or delayed acknowledgment | Fast retransmit | SYN cookies
- a: 1
- e: Clark: advertise a zero window until there’s room for a full segment or half the buffer is free. Or delay the ACK.
- CORRECT ANSWER: Clark’s solution or delayed acknowledgment

### 69

- s: flow
- type: mcq
- q: The three tools TCP uses for error control are:
- o: 
  0. Checksum, acknowledgment, time-out & retransmission
  1. Ports, sockets, flags
  2. rwnd, cwnd, ssthresh
  3. SYN, FIN, RST
- a: 0
- e: A corrupted segment is detected by the checksum and dropped. A missing ACK leads to a time-out (or 3 duplicate ACKs) and a retransmission.
- CORRECT ANSWER: Checksum, acknowledgment, time-out & retransmission

### 70

- s: flow
- type: mcq
- q: Fast retransmission is triggered when the sender receives:
- o: 1 duplicate ACK | 2 duplicate ACKs | 3 duplicate ACKs | A RST
- a: 2
- e: 3 duplicate ACKs (4 identical ACKs in total) → resend the missing segment without waiting for the RTO.
- CORRECT ANSWER: 3 duplicate ACKs

### 71

- s: flow
- type: mcq
- q: A receiver gets an out-of-order segment (a gap is detected). It:
- o: 
  0. Discards it silently
  1. Stores it and immediately sends an ACK with the next expected byte (a duplicate ACK)
  2. Waits 500 ms and then ACKs
  3. Sends RST
- a: 1
- e: Modern TCP stores out-of-order segments, but the ACK still names the first missing byte, which creates the duplicate ACKs that trigger fast retransmit.
- CORRECT ANSWER: Stores it and immediately sends an ACK with the next expected byte (a duplicate ACK)

### 72

- s: flow
- type: mcq
- q: A receiver with no data to send gets an in-order segment and the previous one was already ACKed. It:
- o: 
  0. ACKs immediately
  1. Delays the ACK until another segment arrives or about 500 ms pass
  2. Never ACKs
  3. Sends a FIN
- a: 1
- e: The delayed-ACK rule cuts down on ACK traffic.
- CORRECT ANSWER: Delays the ACK until another segment arrives or about 500 ms pass

### 73

- s: flow
- type: mcq
- q: The ACK for segment 1 is lost, but the ACK for segment 2 arrives before the timer for segment 1 expires. What happens?
- o: 
  0. Segment 1 is retransmitted
  1. Nothing — the cumulative ACK covers both segments
  2. Both are retransmitted
  3. The connection resets
- a: 1
- e: Cumulative ACKs mean a lost ACK is often harmless.
- CORRECT ANSWER: Nothing — the cumulative ACK covers both segments

### 74

- s: flow
- type: mcq
- q: Can a TCP receiver shrink its window (move the right edge to the left)?
- o: 
  0. Yes, any time
  1. No — shrinking is strongly discouraged / not allowed
  2. Only during slow start
  3. Only when URG is set
- a: 1
- e: The right wall shouldn’t move left, because the sender may already have sent bytes into that space. The receiver can close the window (rwnd = 0) instead.
- CORRECT ANSWER: No — shrinking is strongly discouraged / not allowed

### 75

- s: cong
- type: mcq
- q: In slow start, cwnd grows:
- o: Linearly (+1 MSS per RTT) | Exponentially (doubles every RTT) | Stays constant | Halves every RTT
- a: 1
- e: +1 MSS per ACK → doubles each RTT, until it reaches ssthresh.
- CORRECT ANSWER: Exponentially (doubles every RTT)

### 76

- s: cong
- type: mcq
- q: In congestion avoidance, cwnd grows:
- o: Exponentially | Additively, about +1 MSS per RTT | By 3 MSS per ACK | Not at all
- a: 1
- e: Additive increase. Together with halving on loss (multiplicative decrease) this is AIMD.
- CORRECT ANSWER: Additively, about +1 MSS per RTT

### 77

- s: cong
- type: fill
- q: Slow start begins with cwnd = 1 MSS and ssthresh = 16 MSS. There is no loss. Find cwnd after:
- fields: 
  0. - l: 4 RTTs
     - a: 16
  1. - l: 6 RTTs
     - a: 18
- e: 1 → 2 → 4 → 8 → 16 (4 RTTs, ssthresh reached). Then congestion avoidance: 17 → 18 after 6 RTTs.

### 78

- s: cong
- type: fill
- q: TCP Tahoe: a time-out happens when cwnd = 20 MSS. Find the new values.
- fields: 
  0. - l: New ssthresh
     - a: 10
  1. - l: New cwnd
     - a: 1
- e: ssthresh = cwnd / 2 = 10. cwnd goes back to 1 MSS and slow start starts again.

### 79

- s: cong
- type: mcq
- q: In TCP Reno, 3 duplicate ACKs arrive. TCP:
- o: 
  0. Sets cwnd = 1 and starts slow start
  1. Sets ssthresh = cwnd/2 and enters fast recovery (doesn’t drop to 1)
  2. Ignores them
  3. Closes the connection
- a: 1
- e: 3 duplicate ACKs mean light congestion (later segments are still getting through) → fast recovery. A time-out means heavy congestion → cwnd = 1.
- CORRECT ANSWER: Sets ssthresh = cwnd/2 and enters fast recovery (doesn’t drop to 1)

### 80

- s: cong
- type: mcq
- q: Which event is treated as the stronger sign of congestion?
- o: 3 duplicate ACKs | A time-out | A window update | Receiving a SYN
- a: 1
- e: A time-out means nothing is getting through, so TCP reacts most strongly (cwnd = 1).
- CORRECT ANSWER: A time-out

### 81

- s: cong
- type: fill
- q: RTT estimation (α = 1/8, β = 1/4). Currently RTTs = 1.5 s and RTTd = 0.75 s. A new RTTm = 2.5 s is measured. Find (round to 2 decimals):
- fields: 
  0. - l: New RTTs
     - a: 1.625
     - t: 0.01
  1. - l: New RTTd
     - a: 0.78
     - t: 0.01
  2. - l: RTO
     - a: 4.75
     - t: 0.02
- e: 
      RTTs = 7/8(1.5) + 1/8(2.5) = 1.625
      RTTd = 3/4(0.75) + 1/4|1.625 − 2.5| = 0.5625 + 0.21875 ≈ 0.78
      RTO = RTTs + 4·RTTd = 1.625 + 3.125 ≈ 4.75 s

### 82

- s: cong
- type: fill
- q: This is the FIRST RTT measurement for a connection: RTTm = 2 s. Find:
- fields: 
  0. - l: RTTs
     - a: 2
  1. - l: RTTd
     - a: 1
  2. - l: RTO
     - a: 6
- e: First measurement: RTTs = RTTm = 2, RTTd = RTTm/2 = 1, RTO = 2 + 4(1) = 6 s. (Before any measurement, RTO starts at 6 s.)

### 83

- s: cong
- type: mcq
- q: Karn’s algorithm says:
- o: 
  0. Double cwnd every RTT
  1. Don’t use the RTT of a retransmitted segment when updating RTTs
  2. Send 3 duplicate ACKs
  3. Use a fixed RTO of 1 s
- a: 1
- e: When a segment was retransmitted, you can’t tell which copy the ACK is for. Ignore that sample and use exponential backoff for the RTO.
- CORRECT ANSWER: Don’t use the RTT of a retransmitted segment when updating RTTs

### 84

- s: cong
- type: mcq
- q: The persistence timer is used to:
- o: 
  0. Measure RTT
  1. Prevent deadlock after the receiver advertises a zero window (send probes)
  2. Close idle connections
  3. Wait 2 MSL
- a: 1
- e: If the ACK that reopens the window is lost, both sides would wait forever. Probes avoid that.
- CORRECT ANSWER: Prevent deadlock after the receiver advertises a zero window (send probes)

### 85

- s: cong
- type: mcq
- q: Which timer stops a long-idle connection from staying open forever (e.g. after the client crashes)?
- o: Retransmission | Persistence | Keepalive | TIME-WAIT
- a: 2
- e: Keepalive: after a long idle time (often 2 hours) send probes; if there’s no response, close the connection.
- CORRECT ANSWER: Keepalive

### 86

- s: cong
- type: mcq
- q: Which are TCP’s four timers?
- o: 
  0. Retransmission, persistence, keepalive, TIME-WAIT
  1. Slow start, RTT, FIN, SYN
  2. RTO, ACK, PSH, URG
  3. Nagle, Clark, Karn, Jacobson
- a: 0
- e: Retransmission (RTO) · persistence · keepalive · TIME-WAIT (2 MSL).
- CORRECT ANSWER: Retransmission, persistence, keepalive, TIME-WAIT

### 87

- s: arq
- type: mcq
- q: Stop-and-Wait uses sequence numbers:
- o: 0 to 7 | 0 and 1 (modulo 2) | Only 1 | 0 to 2ᵐ − 1 with m = 4
- a: 1
- e: With one outstanding packet, you only need to tell “new” from “duplicate” → modulo 2.
- CORRECT ANSWER: 0 and 1 (modulo 2)

### 88

- s: arq
- type: fill
- q: The sequence number field is m = 4 bits. Find:
- fields: 
  0. - l: Largest sequence number
     - a: 15
  1. - l: Max send window — Go-Back-N
     - a: 15
  2. - l: Max send window — Selective Repeat
     - a: 8
- e: Sequence numbers 0 to 2⁴ − 1 = 15. GBN send window ≤ 2ᵐ − 1 = 15. SR window ≤ 2ᵐ⁻¹ = 8.

### 89

- s: arq
- type: mcq
- q: The receive-window size in Go-Back-N is:
- o: 1 | 2ᵐ − 1 | 2ᵐ⁻¹ | Same as the send window
- a: 0
- e: GBN receiver accepts only the next expected packet. In SR the receive window = send window = 2ᵐ⁻¹.
- CORRECT ANSWER: 1

### 90

- s: arq
- type: mcq
- q: Go-Back-N: packets 0–6 are sent and packet 3 is lost. When packet 3’s timer expires, the sender resends:
- o: Only 3 | 3, 4, 5, 6 | 0 to 6 | Nothing
- a: 1
- e: GBN resends every outstanding packet from the lost one on. (The receiver threw away 4–6.)
- CORRECT ANSWER: 3, 4, 5, 6

### 91

- s: arq
- type: mcq
- q: Selective Repeat: packets 0–6 are sent and packet 3 is lost. When packet 3’s timer expires, the sender resends:
- o: Only 3 | 3, 4, 5, 6 | 0 to 6 | 4, 5, 6
- a: 0
- e: SR buffers out-of-order packets and resends only the lost one.
- CORRECT ANSWER: Only 3

### 92

- s: arq
- type: mcq
- q: In Go-Back-N, the sender receives an ACK with ackNo = 5. This means:
- o: 
  0. Packet 5 arrived
  1. Packets up to 4 arrived; packet 5 is expected next
  2. Packet 5 was lost
  3. Resend everything
- a: 1
- e: GBN ACKs are cumulative and give the next expected packet.
- CORRECT ANSWER: Packets up to 4 arrived; packet 5 is expected next

### 93

- s: arq
- type: mcq
- q: Stop-and-Wait: the ACK is lost, the sender times out and resends. The receiver:
- o: 
  0. Delivers the duplicate to the application
  1. Spots the duplicate by its sequence number, discards it, and resends the ACK
  2. Sends RST
  3. Waits forever
- a: 1
- e: That’s why sequence numbers are needed even in Stop-and-Wait.
- CORRECT ANSWER: Spots the duplicate by its sequence number, discards it, and resends the ACK

### 94

- s: arq
- type: mcq
- q: Why must the SR window be at most 2ᵐ⁻¹?
- o: 
  0. To save bandwidth
  1. So that new and retransmitted packets with the same seq number can’t be confused when all ACKs are lost
  2. To make the header smaller
  3. Because of the checksum
- a: 1
- e: A bigger window lets the receiver’s window wrap around and accept an old duplicate as new data.
- CORRECT ANSWER: So that new and retransmitted packets with the same seq number can’t be confused when all ACKs are lost

### 95

- s: short
- type: short
- q: (Past exam) An email with a large attachment is to be sent in 10 transport segments. Give one problem that can happen if UDP is used instead of TCP.
- m: 
      Any one of these:
      • A lost segment is never retransmitted → the attachment arrives incomplete/corrupted.
      • Segments can arrive out of order and UDP has no sequence numbers to reorder them → the file is scrambled.
      • Duplicates can’t be detected.
      • No flow/congestion control → the sender can overflow the receiver or the network, causing more loss.

### 96

- s: short
- type: short
- q: Are both UDP and IP unreliable to the same degree? Why or why not?
- m: No. Neither does retransmission, flow control or ordering. But the UDP checksum (optional) covers the pseudoheader + header + DATA, while the IPv4 checksum covers only the IP header. So UDP can detect corrupted data and IP can’t → UDP is slightly more reliable.

### 97

- s: short
- type: short
- q: Do port addresses need to be unique? Why or why not? Why are they shorter than IP addresses?
- m: They must be unique only within one host (per transport protocol), not worldwide. The IP address picks the host; the port just picks the process on that host. Since a host runs a limited number of processes, 16 bits is enough, while IP addresses must identify every host on the Internet (32 bits).

### 98

- s: short
- type: short
- q: List the fields in the TCP header that are missing from the UDP header, and explain why.
- m: 
      Missing: sequence number, acknowledgment number, HLEN, control flags (URG, ACK, PSH, RST, SYN, FIN), window size, urgent pointer, options.
      Reason: UDP is connectionless and unreliable, so it has no connection setup/teardown (flags), no reliability (seq/ack), no flow control (window), no urgent data, and a fixed 8-byte header (no HLEN or options).

### 99

- s: short
- type: short
- q: Give three differences between TCP and UDP.
- m: 
      • Connection-oriented (TCP) vs connectionless (UDP)
      • Reliable — seq/ack, retransmission (TCP) vs unreliable (UDP)
      • Byte-stream (TCP) vs message-oriented (UDP)
      • Flow & congestion control (TCP) vs none (UDP)
      • Header 20–60 B (TCP) vs fixed 8 B (UDP)
      • Checksum mandatory (TCP) vs optional in IPv4 (UDP)

### 100

- s: short
- type: short
- q: Why does TCP use a three-way handshake instead of a two-way one?
- m: Both sides must agree on and confirm each other’s ISN (and rwnd). With 2 messages the server can’t know the client got its ISN. The third ACK also protects against an old, delayed duplicate SYN opening an unwanted connection.

### 101

- s: short
- type: short
- q: Why does the side that closes first stay in TIME-WAIT for 2 MSL?
- m: 
      1) If the final ACK is lost, the other side resends its FIN. The waiting side must still be there to ACK it again.
      2) It lets old duplicate segments from this connection die out, so they can’t be mistaken for a new connection using the same socket pair.

### 102

- s: short
- type: short
- q: Explain the difference between flow control and congestion control in TCP.
- m: 
      Flow control protects the RECEIVER: the sender is limited by rwnd, which the receiver advertises from its free buffer space.
      Congestion control protects the NETWORK: the sender limits itself with cwnd (slow start, congestion avoidance, reaction to time-outs and duplicate ACKs).
      Actual window = min(rwnd, cwnd).

### 103

- s: short
- type: short
- q: Why does TCP need sequence numbers if IP already delivers packets?
- m: IP may lose, duplicate or reorder packets. Sequence numbers let the receiver put bytes back in order, detect duplicates and gaps, and send cumulative ACKs so lost data can be retransmitted.
