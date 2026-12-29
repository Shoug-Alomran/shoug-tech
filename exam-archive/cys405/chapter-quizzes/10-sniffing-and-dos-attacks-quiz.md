# CYS405 · Chapter 10 Quiz — Eavesdropping the Wire: Sniffing & DoS Attacks

Course: CYS405  
Source: docs/academics/cybersecurity/cys405/exams/10-sniffing-and-dos-attacks-quiz/sniffing-and-dos-attacks-quiz.html

## Paper

SELF-GRADED · COMPREHENSIVE PRACTICE

### Eavesdropping the Wire: Sniffing & DoS Attacks

 Apply the chapter’s definitions, distinctions, techniques, and quality implications. Submit for instant grading; every item includes an explanation or model answer.

 93 questions81 MCQ + 12 short answer105 points140 minutes

### Multiple Choice — Concept Application

Q1
Which concept best matches this statement? “A sniffer is an application or device that captures ("sniffs") network traffic as it moves across the wire or through the air. It's a technology used to steal or observe information — email passwords, web passwords, FTP credentials, email contents, and transferred files can all be exposed.”

( )  A. What Is a Sniffer?

( )  B. Types of Sniffing

( )  C. Switch Basics & the CAM Table

( )  D. ARP Protocol Basics

Q2
During a review, the team identifies this concern: “Network sniffing (eavesdropping): A type of attack where the attacker captures packets across a wire or wireless connection. The main goal: capture unencrypted credentials traveling across the network.” Which topic should guide the response?

( )  A. Types of Sniffing

( )  B. Switch Basics & the CAM Table

( )  C. ARP Protocol Basics

( )  D. What Is a Sniffer?

Q3
Which chapter area includes the following principle or practice? “Why it matters: Anything sent in plaintext — old FTP, HTTP, Telnet — is fair game for a sniffer. Encryption is the #1 defense against this entire chapter's worth of attacks.”

( )  A. Switch Basics & the CAM Table

( )  B. ARP Protocol Basics

( )  C. What Is a Sniffer?

( )  D. Types of Sniffing

Q4
Which concept best matches this statement? “Core concepts, distinctions, and defensive implications of Types of Sniffing.”

( )  A. ARP Protocol Basics

( )  B. Types of Sniffing

( )  C. What Is a Sniffer?

( )  D. Switch Basics & the CAM Table

Q5
During a review, the team identifies this concern: “Detectability: Passive sniffing is very hard to detect — no extra traffic generated (only clue: NIC in promiscuous mode, or odd CPU/disk usage). Active sniffing is easier to detect — IDS can spot unusual ARP traffic, MAC address flapping, and duplicate IP addresses.” Which topic should guide the response?

( )  A. Types of Sniffing

( )  B. What Is a Sniffer?

( )  C. Switch Basics & the CAM Table

( )  D. ARP Protocol Basics

Q6
Which chapter area includes the following principle or practice? “Works only in a common collision domain (unswitched/unbridged segment)”

( )  A. What Is a Sniffer?

( )  B. Switch Basics & the CAM Table

( )  C. ARP Protocol Basics

( )  D. Types of Sniffing

Q7
Which concept best matches this statement? “Hubs are outdated; most networks use switches now”

( )  A. Switch Basics & the CAM Table

( )  B. ARP Protocol Basics

( )  C. Types of Sniffing

( )  D. What Is a Sniffer?

Q8
During a review, the team identifies this concern: “Methods: compromising physical security (plug in a laptop), or a Trojan with built-in sniffing capability” Which topic should guide the response?

( )  A. ARP Protocol Basics

( )  B. Types of Sniffing

( )  C. What Is a Sniffer?

( )  D. Switch Basics & the CAM Table

Q9
Which chapter area includes the following principle or practice? “ARP spoofing/poisoning — redirect traffic through the attacker”

( )  A. Types of Sniffing

( )  B. What Is a Sniffer?

( )  C. Switch Basics & the CAM Table

( )  D. ARP Protocol Basics

Q10
Which concept best matches this statement? “MAC flooding — overflow the CAM table, forcing hub-like flooding behavior”

( )  A. What Is a Sniffer?

( )  B. Switch Basics & the CAM Table

( )  C. ARP Protocol Basics

( )  D. Types of Sniffing

Q11
During a review, the team identifies this concern: “Every switch keeps a Content Addressable Memory (CAM) table — a fixed-size table mapping MAC addresses to switch ports (plus VLAN info). When a frame arrives, the switch learns the source MAC and updates the table. If a destination MAC isn't found, the switch floods the frame to all ports in that VLAN.” Which topic should guide the response?

( )  A. Types of Sniffing

( )  B. ARP Protocol Basics

( )  C. Switch Basics & the CAM Table

( )  D. What Is a Sniffer?

Q12
Which chapter area includes the following principle or practice? “ARP (Address Resolution Protocol) resolves IP addresses to MAC addresses, bridging the Network Layer (IP) and Data Link Layer (MAC), within a LAN.”

( )  A. Switch Basics & the CAM Table

( )  B. ARP Protocol Basics

( )  C. What Is a Sniffer?

( )  D. Types of Sniffing

Q13
Which concept best matches this statement? “Check ARP Cache: Host checks if it already has a mapping for the target IP.”

( )  A. ARP Protocol Basics

( )  B. What Is a Sniffer?

( )  C. Types of Sniffing

( )  D. Switch Basics & the CAM Table

Q14
During a review, the team identifies this concern: “ARP Request (broadcast): "Who has IP X.X.X.X?" sent to everyone on the LAN.” Which topic should guide the response?

( )  A. What Is a Sniffer?

( )  B. Types of Sniffing

( )  C. Switch Basics & the CAM Table

( )  D. ARP Protocol Basics

Q15
Which chapter area includes the following principle or practice? “ARP Reply (unicast): Target host replies: "IP X.X.X.X is at MAC XX:XX:XX:XX:XX:XX."”

( )  A. Types of Sniffing

( )  B. Switch Basics & the CAM Table

( )  C. ARP Protocol Basics

( )  D. What Is a Sniffer?

Q16
Which concept best matches this statement? “Cache the Mapping: Stored in the ARP cache for a duration that varies by OS.”

( )  A. Switch Basics & the CAM Table

( )  B. ARP Protocol Basics

( )  C. What Is a Sniffer?

( )  D. Types of Sniffing

Q17
During a review, the team identifies this concern: “The core weakness: ARP is a trust-based protocol — devices accept ARP replies even without sending a request, and there's no way to verify an IP–MAC mapping is legitimate. This is exactly why ARP poisoning works.” Which topic should guide the response?

( )  A. ARP Protocol Basics

( )  B. What Is a Sniffer?

( )  C. Types of Sniffing

( )  D. Switch Basics & the CAM Table

Q18
Which chapter area includes the following principle or practice? “Stateless: No session or verification mechanism exists.”

( )  A. What Is a Sniffer?

( )  B. Types of Sniffing

( )  C. Switch Basics & the CAM Table

( )  D. ARP Protocol Basics

Q19
Which concept best matches this statement? “No Authentication: Replies are automatically trusted → vulnerable to spoofing.”

( )  A. Types of Sniffing

( )  B. Switch Basics & the CAM Table

( )  C. ARP Protocol Basics

( )  D. What Is a Sniffer?

Q20
During a review, the team identifies this concern: “Local Scope Only: Operates within a LAN; does not cross routers.” Which topic should guide the response?

( )  A. Switch Basics & the CAM Table

( )  B. ARP Protocol Basics

( )  C. What Is a Sniffer?

( )  D. Types of Sniffing

Q21
Which chapter area includes the following principle or practice? “A Layer 2 attack targeting a switch's CAM table. The attacker floods the switch with frames using random, spoofed source MAC addresses , filling the table until legitimate entries get evicted.”

( )  A. MAC Flooding Attack

( )  B. What Is a Sniffer?

( )  C. Types of Sniffing

( )  D. Switch Basics & the CAM Table

Q22
Which concept best matches this statement? “Defense: Port Security: Port security restricts a switch port to a limited set of authorized MAC addresses.”

( )  A. What Is a Sniffer?

( )  B. Types of Sniffing

( )  C. Switch Basics & the CAM Table

( )  D. MAC Flooding Attack

Q23
During a review, the team identifies this concern: “Violation Triggers” Which topic should guide the response?

( )  A. Types of Sniffing

( )  B. Switch Basics & the CAM Table

( )  C. MAC Flooding Attack

( )  D. What Is a Sniffer?

Q24
Which chapter area includes the following principle or practice? “Configuration Methods”

( )  A. Switch Basics & the CAM Table

( )  B. MAC Flooding Attack

( )  C. What Is a Sniffer?

( )  D. Types of Sniffing

Q25
Which concept best matches this statement? “Benefits of Port Security: Limits MAC flooding, locks ports to authorized devices only, and can send SNMP traps for monitoring/alerts.”

( )  A. MAC Flooding Attack

( )  B. What Is a Sniffer?

( )  C. Types of Sniffing

( )  D. Switch Basics & the CAM Table

Q26
During a review, the team identifies this concern: “Max number of secure MACs reached on a port” Which topic should guide the response?

( )  A. What Is a Sniffer?

( )  B. Types of Sniffing

( )  C. Switch Basics & the CAM Table

( )  D. MAC Flooding Attack

Q27
Which chapter area includes the following principle or practice? “An unrecognized MAC tries to access the port”

( )  A. Types of Sniffing

( )  B. Switch Basics & the CAM Table

( )  C. MAC Flooding Attack

( )  D. What Is a Sniffer?

Q28
Which concept best matches this statement? “Manually configure secure MACs ( switchport port-security mac-address )”

( )  A. Switch Basics & the CAM Table

( )  B. MAC Flooding Attack

( )  C. What Is a Sniffer?

( )  D. Types of Sniffing

Q29
During a review, the team identifies this concern: “Dynamically learn from connected devices” Which topic should guide the response?

( )  A. MAC Flooding Attack

( )  B. What Is a Sniffer?

( )  C. Types of Sniffing

( )  D. Switch Basics & the CAM Table

Q30
Which chapter area includes the following principle or practice? “The attacker sends forged ARP messages to manipulate the ARP tables (caches) of other devices. Goal: associate the attacker's MAC address with the IP of a legitimate device (often the default gateway).”

( )  A. What Is a Sniffer?

( )  B. Types of Sniffing

( )  C. Switch Basics & the CAM Table

( )  D. ARP Poisoning / ARP Spoofing

Q31
Which concept best matches this statement? “Reconnaissance: Identify the IP addresses of the target victim and the default gateway.”

( )  A. Types of Sniffing

( )  B. Switch Basics & the CAM Table

( )  C. ARP Poisoning / ARP Spoofing

( )  D. What Is a Sniffer?

Q32
During a review, the team identifies this concern: “The Poisoning: Send forged ARP replies: tell the victim "I am the gateway"; tell the gateway "I am the victim" — both point to the attacker's MAC, sent continuously.” Which topic should guide the response?

( )  A. Switch Basics & the CAM Table

( )  B. ARP Poisoning / ARP Spoofing

( )  C. What Is a Sniffer?

( )  D. Types of Sniffing

Q33
Which chapter area includes the following principle or practice? “The Redirection: Both sides update their ARP caches with false mappings; all traffic between them now flows through the attacker.”

( )  A. ARP Poisoning / ARP Spoofing

( )  B. What Is a Sniffer?

( )  C. Types of Sniffing

( )  D. Switch Basics & the CAM Table

Q34
Which concept best matches this statement? “The Attack: Sniff (steal data), Modify (alter packets in transit), or Block (drop traffic → DoS).”

( )  A. What Is a Sniffer?

( )  B. Types of Sniffing

( )  C. Switch Basics & the CAM Table

( )  D. ARP Poisoning / ARP Spoofing

Q35
During a review, the team identifies this concern: “ARP Spoofing Prevention” Which topic should guide the response?

( )  A. Types of Sniffing

( )  B. Switch Basics & the CAM Table

( )  C. ARP Poisoning / ARP Spoofing

( )  D. What Is a Sniffer?

Q36
Which chapter area includes the following principle or practice? “1. Encryption (mitigation, not prevention): VPN encrypts traffic so intercepted data is unreadable. Doesn't stop the spoofing itself, only its impact.”

( )  A. Switch Basics & the CAM Table

( )  B. ARP Poisoning / ARP Spoofing

( )  C. What Is a Sniffer?

( )  D. Types of Sniffing

Q37
Which concept best matches this statement? “2. Static ARP Entries: Manually bind IP↔MAC pairs so devices reject fake replies. Not scalable for large networks.”

( )  A. ARP Poisoning / ARP Spoofing

( )  B. What Is a Sniffer?

( )  C. Types of Sniffing

( )  D. Switch Basics & the CAM Table

Q38
During a review, the team identifies this concern: “3. Packet Filtering & Monitoring: IDS/IPS detects conflicting IP–MAC mappings and suspicious ARP traffic, blocking malicious packets.” Which topic should guide the response?

( )  A. What Is a Sniffer?

( )  B. Types of Sniffing

( )  C. Switch Basics & the CAM Table

( )  D. ARP Poisoning / ARP Spoofing

Q39
Which chapter area includes the following principle or practice? “Core concepts, distinctions, and defensive implications of Sniffing Tools & Countermeasures.”

( )  A. Types of Sniffing

( )  B. Switch Basics & the CAM Table

( )  C. Sniffing Tools & Countermeasures

( )  D. What Is a Sniffer?

Q40
Which concept best matches this statement? “Wireshark: Industry-standard packet capture & analysis tool.”

( )  A. Switch Basics & the CAM Table

( )  B. Sniffing Tools & Countermeasures

( )  C. What Is a Sniffer?

( )  D. Types of Sniffing

Q41
During a review, the team identifies this concern: “Tcpdump / Windump: Command-line packet sniffers (Linux/Windows).” Which topic should guide the response?

( )  A. Sniffing Tools & Countermeasures

( )  B. What Is a Sniffer?

( )  C. Types of Sniffing

( )  D. Switch Basics & the CAM Table

Q42
Which chapter area includes the following principle or practice? “Omnipeek: Commercial network analysis tool.”

( )  A. What Is a Sniffer?

( )  B. Types of Sniffing

( )  C. Switch Basics & the CAM Table

( )  D. Sniffing Tools & Countermeasures

Q43
Which concept best matches this statement? “Dsniff: Suite of tools for network auditing/penetration testing including sniffing.”

( )  A. Types of Sniffing

( )  B. Switch Basics & the CAM Table

( )  C. Sniffing Tools & Countermeasures

( )  D. What Is a Sniffer?

Q44
During a review, the team identifies this concern: “EtherApe: Graphical network monitor.” Which topic should guide the response?

( )  A. Switch Basics & the CAM Table

( )  B. Sniffing Tools & Countermeasures

( )  C. What Is a Sniffer?

( )  D. Types of Sniffing

Q45
Which chapter area includes the following principle or practice? “MSN Sniffer: Captures MSN messenger traffic.”

( )  A. Sniffing Tools & Countermeasures

( )  B. What Is a Sniffer?

( )  C. Types of Sniffing

( )  D. Switch Basics & the CAM Table

Q46
Which concept best matches this statement? “NetWitness NextGen: Network forensics/analysis platform.”

( )  A. What Is a Sniffer?

( )  B. Types of Sniffing

( )  C. Switch Basics & the CAM Table

( )  D. Sniffing Tools & Countermeasures

Q47
During a review, the team identifies this concern: “Throwing Star LAN Tap: Physical passive network tap device.” Which topic should guide the response?

( )  A. Types of Sniffing

( )  B. Switch Basics & the CAM Table

( )  C. Sniffing Tools & Countermeasures

( )  D. What Is a Sniffer?

Q48
Which chapter area includes the following principle or practice? “Session hijacking is when an attacker takes over an active, valid TCP session between a client and a server.”

( )  A. Switch Basics & the CAM Table

( )  B. Session Hijacking

( )  C. What Is a Sniffer?

( )  D. Types of Sniffing

Q49
Which concept best matches this statement? “How it works”

( )  A. Session Hijacking

( )  B. What Is a Sniffer?

( )  C. Types of Sniffing

( )  D. Switch Basics & the CAM Table

Q50
During a review, the team identifies this concern: “Three Ways to Obtain a Session ID” Which topic should guide the response?

( )  A. What Is a Sniffer?

( )  B. Types of Sniffing

( )  C. Switch Basics & the CAM Table

( )  D. Session Hijacking

Q51
Which chapter area includes the following principle or practice? “Stealing: Physical access to session ID files/memory, or sniffing traffic with tools like Wireshark / SteelCentral Packet Analyzer.”

( )  A. Types of Sniffing

( )  B. Switch Basics & the CAM Table

( )  C. Session Hijacking

( )  D. What Is a Sniffer?

Q52
Which concept best matches this statement? “Guessing: Observing session variables to guess IDs — only effective when the server uses weak/flawed session-ID generation.”

( )  A. Switch Basics & the CAM Table

( )  B. Session Hijacking

( )  C. What Is a Sniffer?

( )  D. Types of Sniffing

Q53
During a review, the team identifies this concern: “Brute Forcing: Trying all possible permutations. A DSL attacker can generate up to 1,000 session IDs/second — most useful when the ID algorithm is non-random.” Which topic should guide the response?

( )  A. Session Hijacking

( )  B. What Is a Sniffer?

( )  C. Types of Sniffing

( )  D. Switch Basics & the CAM Table

Q54
Which chapter area includes the following principle or practice? “Authentication typically happens only once, at the start of a session”

( )  A. What Is a Sniffer?

( )  B. Types of Sniffing

( )  C. Switch Basics & the CAM Table

( )  D. Session Hijacking

Q55
Which concept best matches this statement? “The server then relies on a session ID / cookie to maintain the connection”

( )  A. Types of Sniffing

( )  B. Switch Basics & the CAM Table

( )  C. Session Hijacking

( )  D. What Is a Sniffer?

Q56
During a review, the team identifies this concern: “The attacker captures this session ID (via sniffing or MITM)” Which topic should guide the response?

( )  A. Switch Basics & the CAM Table

( )  B. Session Hijacking

( )  C. What Is a Sniffer?

( )  D. Types of Sniffing

Q57
Which chapter area includes the following principle or practice? “Hijacking builds on sniffing but goes further — the attacker must find and take control of an already-authenticated session. This is hard due to network segmentation, switched networks, and encryption.”

( )  A. Identifying an Active Session

( )  B. What Is a Sniffer?

( )  C. Types of Sniffing

( )  D. Switch Basics & the CAM Table

Q58
Which concept best matches this statement? “Sequence Number Facts: To hijack a session, the attacker must predict or obtain valid sequence numbers.”

( )  A. What Is a Sniffer?

( )  B. Types of Sniffing

( )  C. Switch Basics & the CAM Table

( )  D. Identifying an Active Session

Q59
During a review, the team identifies this concern: “3-Way Handshake & ISN Prediction: Each side selects an Initial Sequence Number (ISN). Modern systems use pseudo-random ISNs, but if they're predictable, an attacker can forge packets, spoof an IP, establish a connection, and potentially hijack the session.” Which topic should guide the response?

( )  A. Types of Sniffing

( )  B. Switch Basics & the CAM Table

( )  C. Identifying an Active Session

( )  D. What Is a Sniffer?

Q60
Which chapter area includes the following principle or practice? “Spoofing vs Hijacking: IP spoofing forges a source address to impersonate a host before a session exists. Session hijacking takes over a session that is already active . Hijacking is the more powerful, harder-to-detect version.”

( )  A. Switch Basics & the CAM Table

( )  B. Identifying an Active Session

( )  C. What Is a Sniffer?

( )  D. Types of Sniffing

Q61
Which concept best matches this statement? “TCP sequence numbers are 32-bit values → over 4 billion combinations”

( )  A. Identifying an Active Session

( )  B. What Is a Sniffer?

( )  C. Types of Sniffing

( )  D. Switch Basics & the CAM Table

Q62
During a review, the team identifies this concern: “They ensure packets are ordered correctly and reassembled properly at the destination” Which topic should guide the response?

( )  A. What Is a Sniffer?

( )  B. Types of Sniffing

( )  C. Switch Basics & the CAM Table

( )  D. Identifying an Active Session

Q63
Which chapter area includes the following principle or practice? “Core concepts, distinctions, and defensive implications of Session Hijacking Tools.”

( )  A. Types of Sniffing

( )  B. Switch Basics & the CAM Table

( )  C. Session Hijacking Tools

( )  D. What Is a Sniffer?

Q64
Which concept best matches this statement? “Ettercap: Multiplatform tool for MITM attacks, ARP spoofing, and session hijacking.”

( )  A. Switch Basics & the CAM Table

( )  B. Session Hijacking Tools

( )  C. What Is a Sniffer?

( )  D. Types of Sniffing

Q65
During a review, the team identifies this concern: “Hunt: Works on Ethernet-based networks in passive and active modes.” Which topic should guide the response?

( )  A. Session Hijacking Tools

( )  B. What Is a Sniffer?

( )  C. Types of Sniffing

( )  D. Switch Basics & the CAM Table

Q66
Which chapter area includes the following principle or practice? “Juggernaut: Linux network sniffer with the ability to hijack TCP sessions.”

( )  A. What Is a Sniffer?

( )  B. Types of Sniffing

( )  C. Switch Basics & the CAM Table

( )  D. Session Hijacking Tools

Q67
Which concept best matches this statement? “Paros HTTP Hijacker: Java HTTP/HTTPS proxy that intercepts and edits HTTP messages in real time.”

( )  A. Types of Sniffing

( )  B. Switch Basics & the CAM Table

( )  C. Session Hijacking Tools

( )  D. What Is a Sniffer?

Q68
During a review, the team identifies this concern: “IP-Watcher: Commercial-grade tool for session hijacking and connection monitoring.” Which topic should guide the response?

( )  A. Switch Basics & the CAM Table

( )  B. Session Hijacking Tools

( )  C. What Is a Sniffer?

( )  D. Types of Sniffing

Q69
Which chapter area includes the following principle or practice? “T-sight: Commercial tool that can hijack TCP sessions on a network.”

( )  A. Session Hijacking Tools

( )  B. What Is a Sniffer?

( )  C. Types of Sniffing

( )  D. Switch Basics & the CAM Table

Q70
Which concept best matches this statement? “Thwarting Session Hijacking: Be proactive with encryption; configure routers to block spoofed traffic from outside the protected network; use an intrusion detection system (IDS).”

( )  A. What Is a Sniffer?

( )  B. Types of Sniffing

( )  C. Switch Basics & the CAM Table

( )  D. Session Hijacking Tools

Q71
During a review, the team identifies this concern: “A DoS attack prevents authorized users from accessing a computer or network by targeting network bandwidth or connectivity .” Which topic should guide the response?

( )  A. Types of Sniffing

( )  B. Switch Basics & the CAM Table

( )  C. Denial of Service (DoS) Attacks

( )  D. What Is a Sniffer?

Q72
Which chapter area includes the following principle or practice? “DoS Attack Techniques (7 kinds)”

( )  A. Switch Basics & the CAM Table

( )  B. Denial of Service (DoS) Attacks

( )  C. What Is a Sniffer?

( )  D. Types of Sniffing

Q73
Which concept best matches this statement? “Bandwidth Attacks: Flood the network pipe with volume until it's saturated.”

( )  A. Denial of Service (DoS) Attacks

( )  B. What Is a Sniffer?

( )  C. Types of Sniffing

( )  D. Switch Basics & the CAM Table

Q74
During a review, the team identifies this concern: “Service Request Floods: Flood a service with repeated legitimate-looking requests to exhaust it.” Which topic should guide the response?

( )  A. What Is a Sniffer?

( )  B. Types of Sniffing

( )  C. Switch Basics & the CAM Table

( )  D. Denial of Service (DoS) Attacks

Q75
Which chapter area includes the following principle or practice? “ICMP Flood Attack: Two variants — Smurf attack and ping flood (details below).”

( )  A. Types of Sniffing

( )  B. Switch Basics & the CAM Table

( )  C. Denial of Service (DoS) Attacks

( )  D. What Is a Sniffer?

Q76
Which concept best matches this statement? “SYN Flooding: Sends a flood of TCP SYN packets, never completing the handshake, exhausting connection tables.”

( )  A. Switch Basics & the CAM Table

( )  B. Denial of Service (DoS) Attacks

( )  C. What Is a Sniffer?

( )  D. Types of Sniffing

Q77
During a review, the team identifies this concern: “Peer-to-Peer Attacks: Exploits P2P clients/servers to redirect huge numbers of clients toward a victim.” Which topic should guide the response?

( )  A. Denial of Service (DoS) Attacks

( )  B. What Is a Sniffer?

( )  C. Types of Sniffing

( )  D. Switch Basics & the CAM Table

Q78
Which chapter area includes the following principle or practice? “Application-Level Flood Attacks: Targets application layer resources/logic rather than raw bandwidth.”

( )  A. What Is a Sniffer?

( )  B. Types of Sniffing

( )  C. Switch Basics & the CAM Table

( )  D. Denial of Service (DoS) Attacks

Q79
Which concept best matches this statement? “ICMP Flood — Two Variants: Attacker sends traffic to a network's broadcast address with the victim's IP spoofed as the source. Every host on that network replies — flooding the victim, not the attacker.”

( )  A. Types of Sniffing

( )  B. Switch Basics & the CAM Table

( )  C. Denial of Service (DoS) Attacks

( )  D. What Is a Sniffer?

Q80
During a review, the team identifies this concern: “A Distributed Denial-of-Service (DDoS) attack uses a multitude of compromised systems to attack a single target at once, causing denial of service for that system's legitimate users.” Which topic should guide the response?

( )  A. Switch Basics & the CAM Table

( )  B. DDoS Attacks & Botnets

( )  C. What Is a Sniffer?

( )  D. Types of Sniffing

Q81
Which chapter area includes the following principle or practice? “Botnet: Bots are software applications that run automated tasks over the internet — normally benign things like web spidering or search indexing. A botnet is a huge network of compromised systems an attacker hijacks to launch DoS/DDoS attacks at scale.”

( )  A. DDoS Attacks & Botnets

( )  B. What Is a Sniffer?

( )  C. Types of Sniffing

( )  D. Switch Basics & the CAM Table

### Short Answer — Explain and Connect

Q82
In 1–2 sentences, explain What Is a Sniffer? and include one important detail.

____

Q83
In 1–2 sentences, explain Types of Sniffing and include one important detail.

____

Q84
In 1–2 sentences, explain Switch Basics & the CAM Table and include one important detail.

____

Q85
In 1–2 sentences, explain ARP Protocol Basics and include one important detail.

____

Q86
In 1–2 sentences, explain MAC Flooding Attack and include one important detail.

____

Q87
In 1–2 sentences, explain ARP Poisoning / ARP Spoofing and include one important detail.

____

Q88
In 1–2 sentences, explain Sniffing Tools & Countermeasures and include one important detail.

____

Q89
In 1–2 sentences, explain Session Hijacking and include one important detail.

____

Q90
In 1–2 sentences, explain Identifying an Active Session and include one important detail.

____

Q91
In 1–2 sentences, explain Session Hijacking Tools and include one important detail.

____

Q92
In 1–2 sentences, explain Denial of Service (DoS) Attacks and include one important detail.

____

Q93
In 1–2 sentences, explain DDoS Attacks & Botnets and include one important detail.

____

## Questions with answers (93)

Answer numbers count from 0, matching the numbered options.

### 1

- q: Which concept best matches this statement? “A sniffer is an application or device that captures ("sniffs") network traffic as it moves across the wire or through the air. It's a technology used to steal or observe information — email passwords, web passwords, FTP credentials, email contents, and transferred files can all be exposed.”
- options: What Is a Sniffer? | Types of Sniffing | Switch Basics & the CAM Table | ARP Protocol Basics
- correct: 0
- why: What Is a Sniffer? is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Eavesdropping the Wire: Sniffing & DoS Attacks.
- CORRECT ANSWER: What Is a Sniffer?

### 2

- q: During a review, the team identifies this concern: “Network sniffing (eavesdropping): A type of attack where the attacker captures packets across a wire or wireless connection. The main goal: capture unencrypted credentials traveling across the network.” Which topic should guide the response?
- options: Types of Sniffing | Switch Basics & the CAM Table | ARP Protocol Basics | What Is a Sniffer?
- correct: 3
- why: What Is a Sniffer? is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Eavesdropping the Wire: Sniffing & DoS Attacks.
- CORRECT ANSWER: What Is a Sniffer?

### 3

- q: Which chapter area includes the following principle or practice? “Why it matters: Anything sent in plaintext — old FTP, HTTP, Telnet — is fair game for a sniffer. Encryption is the #1 defense against this entire chapter's worth of attacks.”
- options: Switch Basics & the CAM Table | ARP Protocol Basics | What Is a Sniffer? | Types of Sniffing
- correct: 2
- why: What Is a Sniffer? is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Eavesdropping the Wire: Sniffing & DoS Attacks.
- CORRECT ANSWER: What Is a Sniffer?

### 4

- q: Which concept best matches this statement? “Core concepts, distinctions, and defensive implications of Types of Sniffing.”
- options: ARP Protocol Basics | Types of Sniffing | What Is a Sniffer? | Switch Basics & the CAM Table
- correct: 1
- why: Types of Sniffing is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Eavesdropping the Wire: Sniffing & DoS Attacks.
- CORRECT ANSWER: Types of Sniffing

### 5

- q: During a review, the team identifies this concern: “Detectability: Passive sniffing is very hard to detect — no extra traffic generated (only clue: NIC in promiscuous mode, or odd CPU/disk usage). Active sniffing is easier to detect — IDS can spot unusual ARP traffic, MAC address flapping, and duplicate IP addresses.” Which topic should guide the response?
- options: Types of Sniffing | What Is a Sniffer? | Switch Basics & the CAM Table | ARP Protocol Basics
- correct: 0
- why: Types of Sniffing is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Eavesdropping the Wire: Sniffing & DoS Attacks.
- CORRECT ANSWER: Types of Sniffing

### 6

- q: Which chapter area includes the following principle or practice? “Works only in a common collision domain (unswitched/unbridged segment)”
- options: What Is a Sniffer? | Switch Basics & the CAM Table | ARP Protocol Basics | Types of Sniffing
- correct: 3
- why: Types of Sniffing is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Eavesdropping the Wire: Sniffing & DoS Attacks.
- CORRECT ANSWER: Types of Sniffing

### 7

- q: Which concept best matches this statement? “Hubs are outdated; most networks use switches now”
- options: Switch Basics & the CAM Table | ARP Protocol Basics | Types of Sniffing | What Is a Sniffer?
- correct: 2
- why: Types of Sniffing is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Eavesdropping the Wire: Sniffing & DoS Attacks.
- CORRECT ANSWER: Types of Sniffing

### 8

- q: During a review, the team identifies this concern: “Methods: compromising physical security (plug in a laptop), or a Trojan with built-in sniffing capability” Which topic should guide the response?
- options: ARP Protocol Basics | Types of Sniffing | What Is a Sniffer? | Switch Basics & the CAM Table
- correct: 1
- why: Types of Sniffing is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Eavesdropping the Wire: Sniffing & DoS Attacks.
- CORRECT ANSWER: Types of Sniffing

### 9

- q: Which chapter area includes the following principle or practice? “ARP spoofing/poisoning — redirect traffic through the attacker”
- options: Types of Sniffing | What Is a Sniffer? | Switch Basics & the CAM Table | ARP Protocol Basics
- correct: 0
- why: Types of Sniffing is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Eavesdropping the Wire: Sniffing & DoS Attacks.
- CORRECT ANSWER: Types of Sniffing

### 10

- q: Which concept best matches this statement? “MAC flooding — overflow the CAM table, forcing hub-like flooding behavior”
- options: What Is a Sniffer? | Switch Basics & the CAM Table | ARP Protocol Basics | Types of Sniffing
- correct: 3
- why: Types of Sniffing is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Eavesdropping the Wire: Sniffing & DoS Attacks.
- CORRECT ANSWER: Types of Sniffing

### 11

- q: During a review, the team identifies this concern: “Every switch keeps a Content Addressable Memory (CAM) table — a fixed-size table mapping MAC addresses to switch ports (plus VLAN info). When a frame arrives, the switch learns the source MAC and updates the table. If a destination MAC isn't found, the switch floods the frame to all ports in that VLAN.” Which topic should guide the response?
- options: Types of Sniffing | ARP Protocol Basics | Switch Basics & the CAM Table | What Is a Sniffer?
- correct: 2
- why: Switch Basics & the CAM Table is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Eavesdropping the Wire: Sniffing & DoS Attacks.
- CORRECT ANSWER: Switch Basics & the CAM Table

### 12

- q: Which chapter area includes the following principle or practice? “ARP (Address Resolution Protocol) resolves IP addresses to MAC addresses, bridging the Network Layer (IP) and Data Link Layer (MAC), within a LAN.”
- options: Switch Basics & the CAM Table | ARP Protocol Basics | What Is a Sniffer? | Types of Sniffing
- correct: 1
- why: ARP Protocol Basics is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Eavesdropping the Wire: Sniffing & DoS Attacks.
- CORRECT ANSWER: ARP Protocol Basics

### 13

- q: Which concept best matches this statement? “Check ARP Cache: Host checks if it already has a mapping for the target IP.”
- options: ARP Protocol Basics | What Is a Sniffer? | Types of Sniffing | Switch Basics & the CAM Table
- correct: 0
- why: ARP Protocol Basics is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Eavesdropping the Wire: Sniffing & DoS Attacks.
- CORRECT ANSWER: ARP Protocol Basics

### 14

- q: During a review, the team identifies this concern: “ARP Request (broadcast): "Who has IP X.X.X.X?" sent to everyone on the LAN.” Which topic should guide the response?
- options: What Is a Sniffer? | Types of Sniffing | Switch Basics & the CAM Table | ARP Protocol Basics
- correct: 3
- why: ARP Protocol Basics is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Eavesdropping the Wire: Sniffing & DoS Attacks.
- CORRECT ANSWER: ARP Protocol Basics

### 15

- q: Which chapter area includes the following principle or practice? “ARP Reply (unicast): Target host replies: "IP X.X.X.X is at MAC XX:XX:XX:XX:XX:XX."”
- options: Types of Sniffing | Switch Basics & the CAM Table | ARP Protocol Basics | What Is a Sniffer?
- correct: 2
- why: ARP Protocol Basics is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Eavesdropping the Wire: Sniffing & DoS Attacks.
- CORRECT ANSWER: ARP Protocol Basics

### 16

- q: Which concept best matches this statement? “Cache the Mapping: Stored in the ARP cache for a duration that varies by OS.”
- options: Switch Basics & the CAM Table | ARP Protocol Basics | What Is a Sniffer? | Types of Sniffing
- correct: 1
- why: ARP Protocol Basics is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Eavesdropping the Wire: Sniffing & DoS Attacks.
- CORRECT ANSWER: ARP Protocol Basics

### 17

- q: During a review, the team identifies this concern: “The core weakness: ARP is a trust-based protocol — devices accept ARP replies even without sending a request, and there's no way to verify an IP–MAC mapping is legitimate. This is exactly why ARP poisoning works.” Which topic should guide the response?
- options: ARP Protocol Basics | What Is a Sniffer? | Types of Sniffing | Switch Basics & the CAM Table
- correct: 0
- why: ARP Protocol Basics is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Eavesdropping the Wire: Sniffing & DoS Attacks.
- CORRECT ANSWER: ARP Protocol Basics

### 18

- q: Which chapter area includes the following principle or practice? “Stateless: No session or verification mechanism exists.”
- options: What Is a Sniffer? | Types of Sniffing | Switch Basics & the CAM Table | ARP Protocol Basics
- correct: 3
- why: ARP Protocol Basics is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Eavesdropping the Wire: Sniffing & DoS Attacks.
- CORRECT ANSWER: ARP Protocol Basics

### 19

- q: Which concept best matches this statement? “No Authentication: Replies are automatically trusted → vulnerable to spoofing.”
- options: Types of Sniffing | Switch Basics & the CAM Table | ARP Protocol Basics | What Is a Sniffer?
- correct: 2
- why: ARP Protocol Basics is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Eavesdropping the Wire: Sniffing & DoS Attacks.
- CORRECT ANSWER: ARP Protocol Basics

### 20

- q: During a review, the team identifies this concern: “Local Scope Only: Operates within a LAN; does not cross routers.” Which topic should guide the response?
- options: Switch Basics & the CAM Table | ARP Protocol Basics | What Is a Sniffer? | Types of Sniffing
- correct: 1
- why: ARP Protocol Basics is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Eavesdropping the Wire: Sniffing & DoS Attacks.
- CORRECT ANSWER: ARP Protocol Basics

### 21

- q: Which chapter area includes the following principle or practice? “A Layer 2 attack targeting a switch's CAM table. The attacker floods the switch with frames using random, spoofed source MAC addresses , filling the table until legitimate entries get evicted.”
- options: MAC Flooding Attack | What Is a Sniffer? | Types of Sniffing | Switch Basics & the CAM Table
- correct: 0
- why: MAC Flooding Attack is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Eavesdropping the Wire: Sniffing & DoS Attacks.
- CORRECT ANSWER: MAC Flooding Attack

### 22

- q: Which concept best matches this statement? “Defense: Port Security: Port security restricts a switch port to a limited set of authorized MAC addresses.”
- options: What Is a Sniffer? | Types of Sniffing | Switch Basics & the CAM Table | MAC Flooding Attack
- correct: 3
- why: MAC Flooding Attack is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Eavesdropping the Wire: Sniffing & DoS Attacks.
- CORRECT ANSWER: MAC Flooding Attack

### 23

- q: During a review, the team identifies this concern: “Violation Triggers” Which topic should guide the response?
- options: Types of Sniffing | Switch Basics & the CAM Table | MAC Flooding Attack | What Is a Sniffer?
- correct: 2
- why: MAC Flooding Attack is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Eavesdropping the Wire: Sniffing & DoS Attacks.
- CORRECT ANSWER: MAC Flooding Attack

### 24

- q: Which chapter area includes the following principle or practice? “Configuration Methods”
- options: Switch Basics & the CAM Table | MAC Flooding Attack | What Is a Sniffer? | Types of Sniffing
- correct: 1
- why: MAC Flooding Attack is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Eavesdropping the Wire: Sniffing & DoS Attacks.
- CORRECT ANSWER: MAC Flooding Attack

### 25

- q: Which concept best matches this statement? “Benefits of Port Security: Limits MAC flooding, locks ports to authorized devices only, and can send SNMP traps for monitoring/alerts.”
- options: MAC Flooding Attack | What Is a Sniffer? | Types of Sniffing | Switch Basics & the CAM Table
- correct: 0
- why: MAC Flooding Attack is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Eavesdropping the Wire: Sniffing & DoS Attacks.
- CORRECT ANSWER: MAC Flooding Attack

### 26

- q: During a review, the team identifies this concern: “Max number of secure MACs reached on a port” Which topic should guide the response?
- options: What Is a Sniffer? | Types of Sniffing | Switch Basics & the CAM Table | MAC Flooding Attack
- correct: 3
- why: MAC Flooding Attack is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Eavesdropping the Wire: Sniffing & DoS Attacks.
- CORRECT ANSWER: MAC Flooding Attack

### 27

- q: Which chapter area includes the following principle or practice? “An unrecognized MAC tries to access the port”
- options: Types of Sniffing | Switch Basics & the CAM Table | MAC Flooding Attack | What Is a Sniffer?
- correct: 2
- why: MAC Flooding Attack is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Eavesdropping the Wire: Sniffing & DoS Attacks.
- CORRECT ANSWER: MAC Flooding Attack

### 28

- q: Which concept best matches this statement? “Manually configure secure MACs ( switchport port-security mac-address )”
- options: Switch Basics & the CAM Table | MAC Flooding Attack | What Is a Sniffer? | Types of Sniffing
- correct: 1
- why: MAC Flooding Attack is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Eavesdropping the Wire: Sniffing & DoS Attacks.
- CORRECT ANSWER: MAC Flooding Attack

### 29

- q: During a review, the team identifies this concern: “Dynamically learn from connected devices” Which topic should guide the response?
- options: MAC Flooding Attack | What Is a Sniffer? | Types of Sniffing | Switch Basics & the CAM Table
- correct: 0
- why: MAC Flooding Attack is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Eavesdropping the Wire: Sniffing & DoS Attacks.
- CORRECT ANSWER: MAC Flooding Attack

### 30

- q: Which chapter area includes the following principle or practice? “The attacker sends forged ARP messages to manipulate the ARP tables (caches) of other devices. Goal: associate the attacker's MAC address with the IP of a legitimate device (often the default gateway).”
- options: 
  0. What Is a Sniffer?
  1. Types of Sniffing
  2. Switch Basics & the CAM Table
  3. ARP Poisoning / ARP Spoofing
- correct: 3
- why: ARP Poisoning / ARP Spoofing is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Eavesdropping the Wire: Sniffing & DoS Attacks.
- CORRECT ANSWER: ARP Poisoning / ARP Spoofing

### 31

- q: Which concept best matches this statement? “Reconnaissance: Identify the IP addresses of the target victim and the default gateway.”
- options: 
  0. Types of Sniffing
  1. Switch Basics & the CAM Table
  2. ARP Poisoning / ARP Spoofing
  3. What Is a Sniffer?
- correct: 2
- why: ARP Poisoning / ARP Spoofing is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Eavesdropping the Wire: Sniffing & DoS Attacks.
- CORRECT ANSWER: ARP Poisoning / ARP Spoofing

### 32

- q: During a review, the team identifies this concern: “The Poisoning: Send forged ARP replies: tell the victim "I am the gateway"; tell the gateway "I am the victim" — both point to the attacker's MAC, sent continuously.” Which topic should guide the response?
- options: 
  0. Switch Basics & the CAM Table
  1. ARP Poisoning / ARP Spoofing
  2. What Is a Sniffer?
  3. Types of Sniffing
- correct: 1
- why: ARP Poisoning / ARP Spoofing is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Eavesdropping the Wire: Sniffing & DoS Attacks.
- CORRECT ANSWER: ARP Poisoning / ARP Spoofing

### 33

- q: Which chapter area includes the following principle or practice? “The Redirection: Both sides update their ARP caches with false mappings; all traffic between them now flows through the attacker.”
- options: 
  0. ARP Poisoning / ARP Spoofing
  1. What Is a Sniffer?
  2. Types of Sniffing
  3. Switch Basics & the CAM Table
- correct: 0
- why: ARP Poisoning / ARP Spoofing is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Eavesdropping the Wire: Sniffing & DoS Attacks.
- CORRECT ANSWER: ARP Poisoning / ARP Spoofing

### 34

- q: Which concept best matches this statement? “The Attack: Sniff (steal data), Modify (alter packets in transit), or Block (drop traffic → DoS).”
- options: 
  0. What Is a Sniffer?
  1. Types of Sniffing
  2. Switch Basics & the CAM Table
  3. ARP Poisoning / ARP Spoofing
- correct: 3
- why: ARP Poisoning / ARP Spoofing is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Eavesdropping the Wire: Sniffing & DoS Attacks.
- CORRECT ANSWER: ARP Poisoning / ARP Spoofing

### 35

- q: During a review, the team identifies this concern: “ARP Spoofing Prevention” Which topic should guide the response?
- options: 
  0. Types of Sniffing
  1. Switch Basics & the CAM Table
  2. ARP Poisoning / ARP Spoofing
  3. What Is a Sniffer?
- correct: 2
- why: ARP Poisoning / ARP Spoofing is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Eavesdropping the Wire: Sniffing & DoS Attacks.
- CORRECT ANSWER: ARP Poisoning / ARP Spoofing

### 36

- q: Which chapter area includes the following principle or practice? “1. Encryption (mitigation, not prevention): VPN encrypts traffic so intercepted data is unreadable. Doesn't stop the spoofing itself, only its impact.”
- options: 
  0. Switch Basics & the CAM Table
  1. ARP Poisoning / ARP Spoofing
  2. What Is a Sniffer?
  3. Types of Sniffing
- correct: 1
- why: ARP Poisoning / ARP Spoofing is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Eavesdropping the Wire: Sniffing & DoS Attacks.
- CORRECT ANSWER: ARP Poisoning / ARP Spoofing

### 37

- q: Which concept best matches this statement? “2. Static ARP Entries: Manually bind IP↔MAC pairs so devices reject fake replies. Not scalable for large networks.”
- options: 
  0. ARP Poisoning / ARP Spoofing
  1. What Is a Sniffer?
  2. Types of Sniffing
  3. Switch Basics & the CAM Table
- correct: 0
- why: ARP Poisoning / ARP Spoofing is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Eavesdropping the Wire: Sniffing & DoS Attacks.
- CORRECT ANSWER: ARP Poisoning / ARP Spoofing

### 38

- q: During a review, the team identifies this concern: “3. Packet Filtering & Monitoring: IDS/IPS detects conflicting IP–MAC mappings and suspicious ARP traffic, blocking malicious packets.” Which topic should guide the response?
- options: 
  0. What Is a Sniffer?
  1. Types of Sniffing
  2. Switch Basics & the CAM Table
  3. ARP Poisoning / ARP Spoofing
- correct: 3
- why: ARP Poisoning / ARP Spoofing is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Eavesdropping the Wire: Sniffing & DoS Attacks.
- CORRECT ANSWER: ARP Poisoning / ARP Spoofing

### 39

- q: Which chapter area includes the following principle or practice? “Core concepts, distinctions, and defensive implications of Sniffing Tools & Countermeasures.”
- options: 
  0. Types of Sniffing
  1. Switch Basics & the CAM Table
  2. Sniffing Tools & Countermeasures
  3. What Is a Sniffer?
- correct: 2
- why: Sniffing Tools & Countermeasures is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Eavesdropping the Wire: Sniffing & DoS Attacks.
- CORRECT ANSWER: Sniffing Tools & Countermeasures

### 40

- q: Which concept best matches this statement? “Wireshark: Industry-standard packet capture & analysis tool.”
- options: 
  0. Switch Basics & the CAM Table
  1. Sniffing Tools & Countermeasures
  2. What Is a Sniffer?
  3. Types of Sniffing
- correct: 1
- why: Sniffing Tools & Countermeasures is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Eavesdropping the Wire: Sniffing & DoS Attacks.
- CORRECT ANSWER: Sniffing Tools & Countermeasures

### 41

- q: During a review, the team identifies this concern: “Tcpdump / Windump: Command-line packet sniffers (Linux/Windows).” Which topic should guide the response?
- options: 
  0. Sniffing Tools & Countermeasures
  1. What Is a Sniffer?
  2. Types of Sniffing
  3. Switch Basics & the CAM Table
- correct: 0
- why: Sniffing Tools & Countermeasures is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Eavesdropping the Wire: Sniffing & DoS Attacks.
- CORRECT ANSWER: Sniffing Tools & Countermeasures

### 42

- q: Which chapter area includes the following principle or practice? “Omnipeek: Commercial network analysis tool.”
- options: 
  0. What Is a Sniffer?
  1. Types of Sniffing
  2. Switch Basics & the CAM Table
  3. Sniffing Tools & Countermeasures
- correct: 3
- why: Sniffing Tools & Countermeasures is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Eavesdropping the Wire: Sniffing & DoS Attacks.
- CORRECT ANSWER: Sniffing Tools & Countermeasures

### 43

- q: Which concept best matches this statement? “Dsniff: Suite of tools for network auditing/penetration testing including sniffing.”
- options: 
  0. Types of Sniffing
  1. Switch Basics & the CAM Table
  2. Sniffing Tools & Countermeasures
  3. What Is a Sniffer?
- correct: 2
- why: Sniffing Tools & Countermeasures is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Eavesdropping the Wire: Sniffing & DoS Attacks.
- CORRECT ANSWER: Sniffing Tools & Countermeasures

### 44

- q: During a review, the team identifies this concern: “EtherApe: Graphical network monitor.” Which topic should guide the response?
- options: 
  0. Switch Basics & the CAM Table
  1. Sniffing Tools & Countermeasures
  2. What Is a Sniffer?
  3. Types of Sniffing
- correct: 1
- why: Sniffing Tools & Countermeasures is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Eavesdropping the Wire: Sniffing & DoS Attacks.
- CORRECT ANSWER: Sniffing Tools & Countermeasures

### 45

- q: Which chapter area includes the following principle or practice? “MSN Sniffer: Captures MSN messenger traffic.”
- options: 
  0. Sniffing Tools & Countermeasures
  1. What Is a Sniffer?
  2. Types of Sniffing
  3. Switch Basics & the CAM Table
- correct: 0
- why: Sniffing Tools & Countermeasures is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Eavesdropping the Wire: Sniffing & DoS Attacks.
- CORRECT ANSWER: Sniffing Tools & Countermeasures

### 46

- q: Which concept best matches this statement? “NetWitness NextGen: Network forensics/analysis platform.”
- options: 
  0. What Is a Sniffer?
  1. Types of Sniffing
  2. Switch Basics & the CAM Table
  3. Sniffing Tools & Countermeasures
- correct: 3
- why: Sniffing Tools & Countermeasures is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Eavesdropping the Wire: Sniffing & DoS Attacks.
- CORRECT ANSWER: Sniffing Tools & Countermeasures

### 47

- q: During a review, the team identifies this concern: “Throwing Star LAN Tap: Physical passive network tap device.” Which topic should guide the response?
- options: 
  0. Types of Sniffing
  1. Switch Basics & the CAM Table
  2. Sniffing Tools & Countermeasures
  3. What Is a Sniffer?
- correct: 2
- why: Sniffing Tools & Countermeasures is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Eavesdropping the Wire: Sniffing & DoS Attacks.
- CORRECT ANSWER: Sniffing Tools & Countermeasures

### 48

- q: Which chapter area includes the following principle or practice? “Session hijacking is when an attacker takes over an active, valid TCP session between a client and a server.”
- options: Switch Basics & the CAM Table | Session Hijacking | What Is a Sniffer? | Types of Sniffing
- correct: 1
- why: Session Hijacking is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Eavesdropping the Wire: Sniffing & DoS Attacks.
- CORRECT ANSWER: Session Hijacking

### 49

- q: Which concept best matches this statement? “How it works”
- options: Session Hijacking | What Is a Sniffer? | Types of Sniffing | Switch Basics & the CAM Table
- correct: 0
- why: Session Hijacking is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Eavesdropping the Wire: Sniffing & DoS Attacks.
- CORRECT ANSWER: Session Hijacking

### 50

- q: During a review, the team identifies this concern: “Three Ways to Obtain a Session ID” Which topic should guide the response?
- options: What Is a Sniffer? | Types of Sniffing | Switch Basics & the CAM Table | Session Hijacking
- correct: 3
- why: Session Hijacking is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Eavesdropping the Wire: Sniffing & DoS Attacks.
- CORRECT ANSWER: Session Hijacking

### 51

- q: Which chapter area includes the following principle or practice? “Stealing: Physical access to session ID files/memory, or sniffing traffic with tools like Wireshark / SteelCentral Packet Analyzer.”
- options: Types of Sniffing | Switch Basics & the CAM Table | Session Hijacking | What Is a Sniffer?
- correct: 2
- why: Session Hijacking is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Eavesdropping the Wire: Sniffing & DoS Attacks.
- CORRECT ANSWER: Session Hijacking

### 52

- q: Which concept best matches this statement? “Guessing: Observing session variables to guess IDs — only effective when the server uses weak/flawed session-ID generation.”
- options: Switch Basics & the CAM Table | Session Hijacking | What Is a Sniffer? | Types of Sniffing
- correct: 1
- why: Session Hijacking is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Eavesdropping the Wire: Sniffing & DoS Attacks.
- CORRECT ANSWER: Session Hijacking

### 53

- q: During a review, the team identifies this concern: “Brute Forcing: Trying all possible permutations. A DSL attacker can generate up to 1,000 session IDs/second — most useful when the ID algorithm is non-random.” Which topic should guide the response?
- options: Session Hijacking | What Is a Sniffer? | Types of Sniffing | Switch Basics & the CAM Table
- correct: 0
- why: Session Hijacking is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Eavesdropping the Wire: Sniffing & DoS Attacks.
- CORRECT ANSWER: Session Hijacking

### 54

- q: Which chapter area includes the following principle or practice? “Authentication typically happens only once, at the start of a session”
- options: What Is a Sniffer? | Types of Sniffing | Switch Basics & the CAM Table | Session Hijacking
- correct: 3
- why: Session Hijacking is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Eavesdropping the Wire: Sniffing & DoS Attacks.
- CORRECT ANSWER: Session Hijacking

### 55

- q: Which concept best matches this statement? “The server then relies on a session ID / cookie to maintain the connection”
- options: Types of Sniffing | Switch Basics & the CAM Table | Session Hijacking | What Is a Sniffer?
- correct: 2
- why: Session Hijacking is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Eavesdropping the Wire: Sniffing & DoS Attacks.
- CORRECT ANSWER: Session Hijacking

### 56

- q: During a review, the team identifies this concern: “The attacker captures this session ID (via sniffing or MITM)” Which topic should guide the response?
- options: Switch Basics & the CAM Table | Session Hijacking | What Is a Sniffer? | Types of Sniffing
- correct: 1
- why: Session Hijacking is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Eavesdropping the Wire: Sniffing & DoS Attacks.
- CORRECT ANSWER: Session Hijacking

### 57

- q: Which chapter area includes the following principle or practice? “Hijacking builds on sniffing but goes further — the attacker must find and take control of an already-authenticated session. This is hard due to network segmentation, switched networks, and encryption.”
- options: 
  0. Identifying an Active Session
  1. What Is a Sniffer?
  2. Types of Sniffing
  3. Switch Basics & the CAM Table
- correct: 0
- why: Identifying an Active Session is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Eavesdropping the Wire: Sniffing & DoS Attacks.
- CORRECT ANSWER: Identifying an Active Session

### 58

- q: Which concept best matches this statement? “Sequence Number Facts: To hijack a session, the attacker must predict or obtain valid sequence numbers.”
- options: 
  0. What Is a Sniffer?
  1. Types of Sniffing
  2. Switch Basics & the CAM Table
  3. Identifying an Active Session
- correct: 3
- why: Identifying an Active Session is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Eavesdropping the Wire: Sniffing & DoS Attacks.
- CORRECT ANSWER: Identifying an Active Session

### 59

- q: During a review, the team identifies this concern: “3-Way Handshake & ISN Prediction: Each side selects an Initial Sequence Number (ISN). Modern systems use pseudo-random ISNs, but if they're predictable, an attacker can forge packets, spoof an IP, establish a connection, and potentially hijack the session.” Which topic should guide the response?
- options: 
  0. Types of Sniffing
  1. Switch Basics & the CAM Table
  2. Identifying an Active Session
  3. What Is a Sniffer?
- correct: 2
- why: Identifying an Active Session is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Eavesdropping the Wire: Sniffing & DoS Attacks.
- CORRECT ANSWER: Identifying an Active Session

### 60

- q: Which chapter area includes the following principle or practice? “Spoofing vs Hijacking: IP spoofing forges a source address to impersonate a host before a session exists. Session hijacking takes over a session that is already active . Hijacking is the more powerful, harder-to-detect version.”
- options: 
  0. Switch Basics & the CAM Table
  1. Identifying an Active Session
  2. What Is a Sniffer?
  3. Types of Sniffing
- correct: 1
- why: Identifying an Active Session is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Eavesdropping the Wire: Sniffing & DoS Attacks.
- CORRECT ANSWER: Identifying an Active Session

### 61

- q: Which concept best matches this statement? “TCP sequence numbers are 32-bit values → over 4 billion combinations”
- options: 
  0. Identifying an Active Session
  1. What Is a Sniffer?
  2. Types of Sniffing
  3. Switch Basics & the CAM Table
- correct: 0
- why: Identifying an Active Session is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Eavesdropping the Wire: Sniffing & DoS Attacks.
- CORRECT ANSWER: Identifying an Active Session

### 62

- q: During a review, the team identifies this concern: “They ensure packets are ordered correctly and reassembled properly at the destination” Which topic should guide the response?
- options: 
  0. What Is a Sniffer?
  1. Types of Sniffing
  2. Switch Basics & the CAM Table
  3. Identifying an Active Session
- correct: 3
- why: Identifying an Active Session is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Eavesdropping the Wire: Sniffing & DoS Attacks.
- CORRECT ANSWER: Identifying an Active Session

### 63

- q: Which chapter area includes the following principle or practice? “Core concepts, distinctions, and defensive implications of Session Hijacking Tools.”
- options: Types of Sniffing | Switch Basics & the CAM Table | Session Hijacking Tools | What Is a Sniffer?
- correct: 2
- why: Session Hijacking Tools is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Eavesdropping the Wire: Sniffing & DoS Attacks.
- CORRECT ANSWER: Session Hijacking Tools

### 64

- q: Which concept best matches this statement? “Ettercap: Multiplatform tool for MITM attacks, ARP spoofing, and session hijacking.”
- options: Switch Basics & the CAM Table | Session Hijacking Tools | What Is a Sniffer? | Types of Sniffing
- correct: 1
- why: Session Hijacking Tools is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Eavesdropping the Wire: Sniffing & DoS Attacks.
- CORRECT ANSWER: Session Hijacking Tools

### 65

- q: During a review, the team identifies this concern: “Hunt: Works on Ethernet-based networks in passive and active modes.” Which topic should guide the response?
- options: Session Hijacking Tools | What Is a Sniffer? | Types of Sniffing | Switch Basics & the CAM Table
- correct: 0
- why: Session Hijacking Tools is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Eavesdropping the Wire: Sniffing & DoS Attacks.
- CORRECT ANSWER: Session Hijacking Tools

### 66

- q: Which chapter area includes the following principle or practice? “Juggernaut: Linux network sniffer with the ability to hijack TCP sessions.”
- options: What Is a Sniffer? | Types of Sniffing | Switch Basics & the CAM Table | Session Hijacking Tools
- correct: 3
- why: Session Hijacking Tools is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Eavesdropping the Wire: Sniffing & DoS Attacks.
- CORRECT ANSWER: Session Hijacking Tools

### 67

- q: Which concept best matches this statement? “Paros HTTP Hijacker: Java HTTP/HTTPS proxy that intercepts and edits HTTP messages in real time.”
- options: Types of Sniffing | Switch Basics & the CAM Table | Session Hijacking Tools | What Is a Sniffer?
- correct: 2
- why: Session Hijacking Tools is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Eavesdropping the Wire: Sniffing & DoS Attacks.
- CORRECT ANSWER: Session Hijacking Tools

### 68

- q: During a review, the team identifies this concern: “IP-Watcher: Commercial-grade tool for session hijacking and connection monitoring.” Which topic should guide the response?
- options: Switch Basics & the CAM Table | Session Hijacking Tools | What Is a Sniffer? | Types of Sniffing
- correct: 1
- why: Session Hijacking Tools is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Eavesdropping the Wire: Sniffing & DoS Attacks.
- CORRECT ANSWER: Session Hijacking Tools

### 69

- q: Which chapter area includes the following principle or practice? “T-sight: Commercial tool that can hijack TCP sessions on a network.”
- options: Session Hijacking Tools | What Is a Sniffer? | Types of Sniffing | Switch Basics & the CAM Table
- correct: 0
- why: Session Hijacking Tools is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Eavesdropping the Wire: Sniffing & DoS Attacks.
- CORRECT ANSWER: Session Hijacking Tools

### 70

- q: Which concept best matches this statement? “Thwarting Session Hijacking: Be proactive with encryption; configure routers to block spoofed traffic from outside the protected network; use an intrusion detection system (IDS).”
- options: What Is a Sniffer? | Types of Sniffing | Switch Basics & the CAM Table | Session Hijacking Tools
- correct: 3
- why: Session Hijacking Tools is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Eavesdropping the Wire: Sniffing & DoS Attacks.
- CORRECT ANSWER: Session Hijacking Tools

### 71

- q: During a review, the team identifies this concern: “A DoS attack prevents authorized users from accessing a computer or network by targeting network bandwidth or connectivity .” Which topic should guide the response?
- options: 
  0. Types of Sniffing
  1. Switch Basics & the CAM Table
  2. Denial of Service (DoS) Attacks
  3. What Is a Sniffer?
- correct: 2
- why: Denial of Service (DoS) Attacks is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Eavesdropping the Wire: Sniffing & DoS Attacks.
- CORRECT ANSWER: Denial of Service (DoS) Attacks

### 72

- q: Which chapter area includes the following principle or practice? “DoS Attack Techniques (7 kinds)”
- options: 
  0. Switch Basics & the CAM Table
  1. Denial of Service (DoS) Attacks
  2. What Is a Sniffer?
  3. Types of Sniffing
- correct: 1
- why: Denial of Service (DoS) Attacks is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Eavesdropping the Wire: Sniffing & DoS Attacks.
- CORRECT ANSWER: Denial of Service (DoS) Attacks

### 73

- q: Which concept best matches this statement? “Bandwidth Attacks: Flood the network pipe with volume until it's saturated.”
- options: 
  0. Denial of Service (DoS) Attacks
  1. What Is a Sniffer?
  2. Types of Sniffing
  3. Switch Basics & the CAM Table
- correct: 0
- why: Denial of Service (DoS) Attacks is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Eavesdropping the Wire: Sniffing & DoS Attacks.
- CORRECT ANSWER: Denial of Service (DoS) Attacks

### 74

- q: During a review, the team identifies this concern: “Service Request Floods: Flood a service with repeated legitimate-looking requests to exhaust it.” Which topic should guide the response?
- options: 
  0. What Is a Sniffer?
  1. Types of Sniffing
  2. Switch Basics & the CAM Table
  3. Denial of Service (DoS) Attacks
- correct: 3
- why: Denial of Service (DoS) Attacks is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Eavesdropping the Wire: Sniffing & DoS Attacks.
- CORRECT ANSWER: Denial of Service (DoS) Attacks

### 75

- q: Which chapter area includes the following principle or practice? “ICMP Flood Attack: Two variants — Smurf attack and ping flood (details below).”
- options: 
  0. Types of Sniffing
  1. Switch Basics & the CAM Table
  2. Denial of Service (DoS) Attacks
  3. What Is a Sniffer?
- correct: 2
- why: Denial of Service (DoS) Attacks is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Eavesdropping the Wire: Sniffing & DoS Attacks.
- CORRECT ANSWER: Denial of Service (DoS) Attacks

### 76

- q: Which concept best matches this statement? “SYN Flooding: Sends a flood of TCP SYN packets, never completing the handshake, exhausting connection tables.”
- options: 
  0. Switch Basics & the CAM Table
  1. Denial of Service (DoS) Attacks
  2. What Is a Sniffer?
  3. Types of Sniffing
- correct: 1
- why: Denial of Service (DoS) Attacks is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Eavesdropping the Wire: Sniffing & DoS Attacks.
- CORRECT ANSWER: Denial of Service (DoS) Attacks

### 77

- q: During a review, the team identifies this concern: “Peer-to-Peer Attacks: Exploits P2P clients/servers to redirect huge numbers of clients toward a victim.” Which topic should guide the response?
- options: 
  0. Denial of Service (DoS) Attacks
  1. What Is a Sniffer?
  2. Types of Sniffing
  3. Switch Basics & the CAM Table
- correct: 0
- why: Denial of Service (DoS) Attacks is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Eavesdropping the Wire: Sniffing & DoS Attacks.
- CORRECT ANSWER: Denial of Service (DoS) Attacks

### 78

- q: Which chapter area includes the following principle or practice? “Application-Level Flood Attacks: Targets application layer resources/logic rather than raw bandwidth.”
- options: 
  0. What Is a Sniffer?
  1. Types of Sniffing
  2. Switch Basics & the CAM Table
  3. Denial of Service (DoS) Attacks
- correct: 3
- why: Denial of Service (DoS) Attacks is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Eavesdropping the Wire: Sniffing & DoS Attacks.
- CORRECT ANSWER: Denial of Service (DoS) Attacks

### 79

- q: Which concept best matches this statement? “ICMP Flood — Two Variants: Attacker sends traffic to a network's broadcast address with the victim's IP spoofed as the source. Every host on that network replies — flooding the victim, not the attacker.”
- options: 
  0. Types of Sniffing
  1. Switch Basics & the CAM Table
  2. Denial of Service (DoS) Attacks
  3. What Is a Sniffer?
- correct: 2
- why: Denial of Service (DoS) Attacks is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Eavesdropping the Wire: Sniffing & DoS Attacks.
- CORRECT ANSWER: Denial of Service (DoS) Attacks

### 80

- q: During a review, the team identifies this concern: “A Distributed Denial-of-Service (DDoS) attack uses a multitude of compromised systems to attack a single target at once, causing denial of service for that system's legitimate users.” Which topic should guide the response?
- options: Switch Basics & the CAM Table | DDoS Attacks & Botnets | What Is a Sniffer? | Types of Sniffing
- correct: 1
- why: DDoS Attacks & Botnets is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Eavesdropping the Wire: Sniffing & DoS Attacks.
- CORRECT ANSWER: DDoS Attacks & Botnets

### 81

- q: Which chapter area includes the following principle or practice? “Botnet: Bots are software applications that run automated tasks over the internet — normally benign things like web spidering or search indexing. A botnet is a huge network of compromised systems an attacker hijacks to launch DoS/DDoS attacks at scale.”
- options: DDoS Attacks & Botnets | What Is a Sniffer? | Types of Sniffing | Switch Basics & the CAM Table
- correct: 0
- why: DDoS Attacks & Botnets is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Eavesdropping the Wire: Sniffing & DoS Attacks.
- CORRECT ANSWER: DDoS Attacks & Botnets

### 82

- q: In 1–2 sentences, explain What Is a Sniffer? and include one important detail.
- keywords: what is a sniffer? | sniffer | application | device
- answer: A sniffer is an application or device that captures ("sniffs") network traffic as it moves across the wire or through the air. It's a technology used to steal or observe information — email passwords, web passwords, FTP credentials, email contents, and transferred files can all be exposed.

### 83

- q: In 1–2 sentences, explain Types of Sniffing and include one important detail.
- keywords: types of sniffing | concepts | distinctions | defensive
- answer: Core concepts, distinctions, and defensive implications of Types of Sniffing.

### 84

- q: In 1–2 sentences, explain Switch Basics & the CAM Table and include one important detail.
- keywords: switch basics & the cam table | switch | keeps | content
- answer: Every switch keeps a Content Addressable Memory (CAM) table — a fixed-size table mapping MAC addresses to switch ports (plus VLAN info). When a frame arrives, the switch learns the source MAC and updates the table. If a destination MAC isn't found, the switch floods the frame to all ports in that VLAN.

### 85

- q: In 1–2 sentences, explain ARP Protocol Basics and include one important detail.
- keywords: arp protocol basics | address | resolution | protocol
- answer: ARP (Address Resolution Protocol) resolves IP addresses to MAC addresses, bridging the Network Layer (IP) and Data Link Layer (MAC), within a LAN.

### 86

- q: In 1–2 sentences, explain MAC Flooding Attack and include one important detail.
- keywords: mac flooding attack | layer | attack | targeting
- answer: A Layer 2 attack targeting a switch's CAM table. The attacker floods the switch with frames using random, spoofed source MAC addresses , filling the table until legitimate entries get evicted.

### 87

- q: In 1–2 sentences, explain ARP Poisoning / ARP Spoofing and include one important detail.
- keywords: arp poisoning / arp spoofing | attacker | sends | forged
- answer: The attacker sends forged ARP messages to manipulate the ARP tables (caches) of other devices. Goal: associate the attacker's MAC address with the IP of a legitimate device (often the default gateway).

### 88

- q: In 1–2 sentences, explain Sniffing Tools & Countermeasures and include one important detail.
- keywords: sniffing tools & countermeasures | concepts | distinctions | defensive
- answer: Core concepts, distinctions, and defensive implications of Sniffing Tools & Countermeasures.

### 89

- q: In 1–2 sentences, explain Session Hijacking and include one important detail.
- keywords: session hijacking | session | hijacking | attacker
- answer: Session hijacking is when an attacker takes over an active, valid TCP session between a client and a server.

### 90

- q: In 1–2 sentences, explain Identifying an Active Session and include one important detail.
- keywords: identifying an active session | hijacking | builds | sniffing
- answer: Hijacking builds on sniffing but goes further — the attacker must find and take control of an already-authenticated session. This is hard due to network segmentation, switched networks, and encryption.

### 91

- q: In 1–2 sentences, explain Session Hijacking Tools and include one important detail.
- keywords: session hijacking tools | concepts | distinctions | defensive
- answer: Core concepts, distinctions, and defensive implications of Session Hijacking Tools.

### 92

- q: In 1–2 sentences, explain Denial of Service (DoS) Attacks and include one important detail.
- keywords: denial of service (dos) attacks | attack | prevents | authorized
- answer: A DoS attack prevents authorized users from accessing a computer or network by targeting network bandwidth or connectivity .

### 93

- q: In 1–2 sentences, explain DDoS Attacks & Botnets and include one important detail.
- keywords: ddos attacks & botnets | distributed | denial | service
- answer: A Distributed Denial-of-Service (DDoS) attack uses a multitude of compromised systems to attack a single target at once, causing denial of service for that system's legitimate users.
