# CYS406 · Chapter 11 Quiz — Draw the Lines Network Segmentation & Firewalls

Course: CYS406  
Source: docs/academics/cybersecurity/cys406/exams/11-network-segmentation-and-firewalls-quiz/network-segmentation-and-firewalls-quiz.html

## Paper

SELF-GRADED · COMPREHENSIVE PRACTICE

### Draw the Lines Network Segmentation & Firewalls

 Apply the chapter’s definitions, distinctions, techniques, and quality implications. Submit for instant grading; every item includes an explanation or model answer.

 62 questions55 MCQ + 7 short answer69 points90 minutes

### Multiple Choice — Concept Application

Q1
Which concept best matches this statement? “Network segmentation is the practice of splitting a network into smaller segments, separating groups of systems/applications from each other so unrelated things don't sit in the same broadcast/trust zone. In a segmented network, systems with no need to interact are placed in different segments — e.g. proxy/email/web servers might live in one DMZ zone, application/database servers in another, all separated from the internal user-workstation zone by a firewall.”

( )  A. What Is Network Segmentation?

( )  B. Bastion Hosts

( )  C. Demilitarized Zone (DMZ)

( )  D. What Is a Firewall?

Q2
During a review, the team identifies this concern: “Three Types of Network Segmentation” Which topic should guide the response?

( )  A. Bastion Hosts

( )  B. Demilitarized Zone (DMZ)

( )  C. What Is a Firewall?

( )  D. What Is Network Segmentation?

Q3
Which chapter area includes the following principle or practice? “Physical Segmentation: Splits a larger network into smaller physical components — segments communicate via intermediary devices (switches, hubs, routers). Easy conceptually, but expensive — takes more hardware/space.”

( )  A. Demilitarized Zone (DMZ)

( )  B. What Is a Firewall?

( )  C. What Is Network Segmentation?

( )  D. Bastion Hosts

Q4
Which concept best matches this statement? “Logical Segmentation (VLANs): Uses VLANs — isolated logically regardless of physical device location. Each VLAN acts as its own independent logical unit. Firewalls are shared while switches handle the VLAN infrastructure. Easier to implement and more flexible than physical segmentation.”

( )  A. What Is a Firewall?

( )  B. What Is Network Segmentation?

( )  C. Bastion Hosts

( )  D. Demilitarized Zone (DMZ)

Q5
During a review, the team identifies this concern: “Network Virtualization: Combines all available network resources so security professionals can share them across network users via a single administrative unit — a virtualization layer sits above the physical layer, letting each user access files, folders, printers, drives, etc. from their own system.” Which topic should guide the response?

( )  A. What Is Network Segmentation?

( )  B. Bastion Hosts

( )  C. Demilitarized Zone (DMZ)

( )  D. What Is a Firewall?

Q6
Which chapter area includes the following principle or practice? “Improved Security: A breach in one segment doesn't automatically expose everything else.”

( )  A. Bastion Hosts

( )  B. Demilitarized Zone (DMZ)

( )  C. What Is a Firewall?

( )  D. What Is Network Segmentation?

Q7
Which concept best matches this statement? “Better Access Control: Rules can be tailored per-segment instead of one blanket policy.”

( )  A. Demilitarized Zone (DMZ)

( )  B. What Is a Firewall?

( )  C. What Is Network Segmentation?

( )  D. Bastion Hosts

Q8
During a review, the team identifies this concern: “Improved Monitoring: Smaller, well-defined segments are easier to watch closely.” Which topic should guide the response?

( )  A. What Is a Firewall?

( )  B. What Is Network Segmentation?

( )  C. Bastion Hosts

( )  D. Demilitarized Zone (DMZ)

Q9
Which chapter area includes the following principle or practice? “Improved Performance: Less broadcast traffic congestion per segment.”

( )  A. What Is Network Segmentation?

( )  B. Bastion Hosts

( )  C. Demilitarized Zone (DMZ)

( )  D. What Is a Firewall?

Q10
Which concept best matches this statement? “A bastion host is a computer system designed and configured specifically to protect network resources from attack. It's the only host directly addressable from the public internet, and it deliberately offers a very limited set of services (e.g. website hosting, mail) to minimize its attack surface.”

( )  A. What Is Network Segmentation?

( )  B. Demilitarized Zone (DMZ)

( )  C. What Is a Firewall?

( )  D. Bastion Hosts

Q11
During a review, the team identifies this concern: “Why You Need a Bastion Host” Which topic should guide the response?

( )  A. Demilitarized Zone (DMZ)

( )  B. What Is a Firewall?

( )  C. Bastion Hosts

( )  D. What Is Network Segmentation?

Q12
Which chapter area includes the following principle or practice? “Positioning the Bastion Host: Typical topology: Internet → Exterior Firewall → DMZ/Perimeter Network (with Bastion Hosts) → Interior Firewall → Intranet.”

( )  A. What Is a Firewall?

( )  B. Bastion Hosts

( )  C. What Is Network Segmentation?

( )  D. Demilitarized Zone (DMZ)

Q13
Which concept best matches this statement? “Types of Bastion Hosts”

( )  A. Bastion Hosts

( )  B. What Is Network Segmentation?

( )  C. Demilitarized Zone (DMZ)

( )  D. What Is a Firewall?

Q14
During a review, the team identifies this concern: “Single-homed: Has only one network interface. All incoming/outgoing traffic routes through it; tests data against security guidelines and acts accordingly.” Which topic should guide the response?

( )  A. What Is Network Segmentation?

( )  B. Demilitarized Zone (DMZ)

( )  C. What Is a Firewall?

( )  D. Bastion Hosts

Q15
Which chapter area includes the following principle or practice? “Multi-homed: Has at least two network interfaces, letting it separate internal and external networks and improve security further.”

( )  A. Demilitarized Zone (DMZ)

( )  B. What Is a Firewall?

( )  C. Bastion Hosts

( )  D. What Is Network Segmentation?

Q16
Which concept best matches this statement? “Internal Bastion Host: Resides inside the internal network; can be single- or multi-homed; internal devices communicate with it directly.”

( )  A. What Is a Firewall?

( )  B. Bastion Hosts

( )  C. What Is Network Segmentation?

( )  D. Demilitarized Zone (DMZ)

Q17
During a review, the team identifies this concern: “Non-routing Dual-homed Host: Has multiple network connections, but those connections don't interact with each other — effectively keeping networks isolated even while touching both.” Which topic should guide the response?

( )  A. Bastion Hosts

( )  B. What Is Network Segmentation?

( )  C. Demilitarized Zone (DMZ)

( )  D. What Is a Firewall?

Q18
Which chapter area includes the following principle or practice? “External Services Host: Visible to everyone (hence vulnerable), but requires only minimum access privileges to the internal network — offers just a few services.”

( )  A. What Is Network Segmentation?

( )  B. Demilitarized Zone (DMZ)

( )  C. What Is a Firewall?

( )  D. Bastion Hosts

Q19
Which concept best matches this statement? “A DMZ is a subnetwork placed between an organization's private network (LAN) and an outside public network (Internet), acting as an additional security buffer layer. It contains servers that need to be reachable from outside — web servers, email servers, DNS servers.”

( )  A. Bastion Hosts

( )  B. What Is a Firewall?

( )  C. Demilitarized Zone (DMZ)

( )  D. What Is Network Segmentation?

Q20
During a review, the team identifies this concern: “DMZ Traffic Rules” Which topic should guide the response?

( )  A. What Is a Firewall?

( )  B. Demilitarized Zone (DMZ)

( )  C. What Is Network Segmentation?

( )  D. Bastion Hosts

Q21
Which chapter area includes the following principle or practice? “Two Ways to Build a DMZ: One firewall device with three network interfaces: Interface 1 connects to the ISP/external network, Interface 2 forms the internal network, Interface 3 forms the DMZ. Cheaper — but that single firewall is now a single point of failure for all three zones.”

( )  A. Demilitarized Zone (DMZ)

( )  B. What Is Network Segmentation?

( )  C. Bastion Hosts

( )  D. What Is a Firewall?

Q22
Which concept best matches this statement? “Both internal and external networks can connect to the DMZ.”

( )  A. What Is Network Segmentation?

( )  B. Bastion Hosts

( )  C. What Is a Firewall?

( )  D. Demilitarized Zone (DMZ)

Q23
During a review, the team identifies this concern: “Hosts in the DMZ can connect out to external networks.” Which topic should guide the response?

( )  A. Bastion Hosts

( )  B. What Is a Firewall?

( )  C. Demilitarized Zone (DMZ)

( )  D. What Is Network Segmentation?

Q24
Which chapter area includes the following principle or practice? “Hosts in the DMZ cannot connect to internal networks — this is the whole point of the buffer.”

( )  A. What Is a Firewall?

( )  B. Demilitarized Zone (DMZ)

( )  C. What Is Network Segmentation?

( )  D. Bastion Hosts

Q25
Which concept best matches this statement? “A firewall is software, hardware, or a combination of both, generally used to separate a protected private network from an unprotected public network. It monitors and filters incoming/outgoing traffic and prevents unauthorized access — only traffic meeting specific criteria is allowed through; everything else is stopped.”

( )  A. What Is a Firewall?

( )  B. What Is Network Segmentation?

( )  C. Bastion Hosts

( )  D. Demilitarized Zone (DMZ)

Q26
During a review, the team identifies this concern: “Hardware vs. Software Firewalls: A dedicated stand-alone device, or built into a router. Filters traffic using packet filtering, and is typically used for large business networks .” Which topic should guide the response?

( )  A. What Is Network Segmentation?

( )  B. Bastion Hosts

( )  C. Demilitarized Zone (DMZ)

( )  D. What Is a Firewall?

Q27
Which chapter area includes the following principle or practice? “Best practice: It's recommended to configure both a hardware and a software firewall for best protection.”

( )  A. Bastion Hosts

( )  B. Demilitarized Zone (DMZ)

( )  C. What Is a Firewall?

( )  D. What Is Network Segmentation?

Q28
Which concept best matches this statement? “Host-based vs. Network-based Firewalls: Filters inbound/outbound traffic of an individual computer . Software-based, usually part of the OS. Examples: Windows Firewall, Iptables, UFW.”

( )  A. Demilitarized Zone (DMZ)

( )  B. What Is a Firewall?

( )  C. What Is Network Segmentation?

( )  D. Bastion Hosts

Q29
During a review, the team identifies this concern: “Firewalls come in several generations of "technology" (services), each operating at different layers and inspecting traffic with different levels of sophistication.” Which topic should guide the response?

( )  A. Firewall Technologies by OSI Layer

( )  B. What Is Network Segmentation?

( )  C. Bastion Hosts

( )  D. Demilitarized Zone (DMZ)

Q30
Which chapter area includes the following principle or practice? “The Core Firewall Technologies”

( )  A. What Is Network Segmentation?

( )  B. Bastion Hosts

( )  C. Demilitarized Zone (DMZ)

( )  D. Firewall Technologies by OSI Layer

Q31
Which concept best matches this statement? “Packet Filtering: Works at the network level (IP layer). Filters based on source/destination IP, packet type, and port number. Each packet is checked against a criteria list before forwarding. Unknown traffic is only allowed up to level 2 of the stack. Usually built into routers.”

( )  A. Bastion Hosts

( )  B. Demilitarized Zone (DMZ)

( )  C. Firewall Technologies by OSI Layer

( )  D. What Is Network Segmentation?

Q32
During a review, the team identifies this concern: “Circuit-Level Gateway: Works at the session layer (TCP). Filters based on session rules — e.g. whether a session was initiated by a recognized computer. Monitors the TCP handshake to judge legitimacy. Traffic passed through appears to originate from the gateway itself. Unknown traffic allowed up to level 3.” Which topic should guide the response?

( )  A. Demilitarized Zone (DMZ)

( )  B. Firewall Technologies by OSI Layer

( )  C. What Is Network Segmentation?

( )  D. Bastion Hosts

Q33
Which chapter area includes the following principle or practice? “Application-Level Gateway: Filters at the application layer — can inspect application-specific commands (e.g. HTTP POST/GET). Can be configured as a web proxy that blocks FTP, gopher, Telnet, etc. Unknown traffic allowed all the way up to the top of the stack.”

( )  A. Firewall Technologies by OSI Layer

( )  B. What Is Network Segmentation?

( )  C. Bastion Hosts

( )  D. Demilitarized Zone (DMZ)

Q34
Which concept best matches this statement? “Stateful Multilayer Inspection: Combines all three: filters at network layer, checks session legitimacy, AND evaluates application-layer content. Unknown traffic allowed only up to level 2. More thorough but expensive and requires skilled administrators.”

( )  A. What Is Network Segmentation?

( )  B. Bastion Hosts

( )  C. Demilitarized Zone (DMZ)

( )  D. Firewall Technologies by OSI Layer

Q35
During a review, the team identifies this concern: “Application Proxy: An application-level proxy filters connections for specific services and protocols. Example: an FTP proxy only lets FTP traffic through, blocking every other service/protocol. Common proxied services include DNS, SMTP, FTP, HTTPS, NNTP.” Which topic should guide the response?

( )  A. Bastion Hosts

( )  B. Demilitarized Zone (DMZ)

( )  C. Firewall Technologies by OSI Layer

( )  D. What Is Network Segmentation?

Q36
Which chapter area includes the following principle or practice? “Network Address Translation (NAT): NAT separates IP addresses into two sets so a LAN can use one set internally and another externally. Works alongside a router (like packet filtering does) and modifies packets as they pass through, making them appear to originate from a valid public address. This limits the number of public IPs an organization needs to purchase.”

( )  A. Demilitarized Zone (DMZ)

( )  B. Firewall Technologies by OSI Layer

( )  C. What Is Network Segmentation?

( )  D. Bastion Hosts

Q37
Which concept best matches this statement? “Virtual Private Network (VPN): A VPN is a private network built using public infrastructure (like the Internet), used for secure transmission of sensitive data over an untrusted network via encapsulation and encryption. It establishes a virtual point-to-point connection through dedicated tunnels — the device running the VPN client can only access the VPN, not arbitrary other traffic.”

( )  A. Firewall Technologies by OSI Layer

( )  B. What Is Network Segmentation?

( )  C. Bastion Hosts

( )  D. Demilitarized Zone (DMZ)

Q38
During a review, the team identifies this concern: “Core concepts, distinctions, and defensive implications of Firewall Capabilities & Limitations.” Which topic should guide the response?

( )  A. What Is Network Segmentation?

( )  B. Bastion Hosts

( )  C. Demilitarized Zone (DMZ)

( )  D. Firewall Capabilities & Limitations

Q39
Which chapter area includes the following principle or practice? “Firewall Implementation & Deployment Process”

( )  A. Bastion Hosts

( )  B. Demilitarized Zone (DMZ)

( )  C. Firewall Capabilities & Limitations

( )  D. What Is Network Segmentation?

Q40
Which concept best matches this statement? “Planning: Plan firewall positioning in advance before deploying anything.”

( )  A. Demilitarized Zone (DMZ)

( )  B. Firewall Capabilities & Limitations

( )  C. What Is Network Segmentation?

( )  D. Bastion Hosts

Q41
During a review, the team identifies this concern: “Configuring: Configure hardware, software, policy, logging, and alerting mechanisms.” Which topic should guide the response?

( )  A. Firewall Capabilities & Limitations

( )  B. What Is Network Segmentation?

( )  C. Bastion Hosts

( )  D. Demilitarized Zone (DMZ)

Q42
Which chapter area includes the following principle or practice? “Testing: Verify firewall rules are set according to the intended actions.”

( )  A. What Is Network Segmentation?

( )  B. Bastion Hosts

( )  C. Demilitarized Zone (DMZ)

( )  D. Firewall Capabilities & Limitations

Q43
Which concept best matches this statement? “Deploying: Use a phased approach across multiple firewalls to catch conflicting policies early.”

( )  A. Bastion Hosts

( )  B. Demilitarized Zone (DMZ)

( )  C. Firewall Capabilities & Limitations

( )  D. What Is Network Segmentation?

Q44
During a review, the team identifies this concern: “Managing & Maintaining: Maintain the firewall architecture, policies, software, and other deployed components over time.” Which topic should guide the response?

( )  A. Demilitarized Zone (DMZ)

( )  B. Firewall Capabilities & Limitations

( )  C. What Is Network Segmentation?

( )  D. Bastion Hosts

Q45
Which chapter area includes the following principle or practice? “Host-based Firewall Protection with Iptables: Iptables is Linux's built-in firewall utility — pre-installed on most distros (or installable via sudo apt-get install iptables ).”

( )  A. Firewall Capabilities & Limitations

( )  B. What Is Network Segmentation?

( )  C. Bastion Hosts

( )  D. Demilitarized Zone (DMZ)

Q46
Which concept best matches this statement? “Prevent network scanning”

( )  A. What Is Network Segmentation?

( )  B. Bastion Hosts

( )  C. Demilitarized Zone (DMZ)

( )  D. Firewall Capabilities & Limitations

Q47
During a review, the team identifies this concern: “Core concepts, distinctions, and defensive implications of Secure Firewall Implementation: Best Practices & Recommendations.” Which topic should guide the response?

( )  A. Bastion Hosts

( )  B. Demilitarized Zone (DMZ)

( )  C. Secure Firewall Implementation: Best Practices & Recommendations

( )  D. What Is Network Segmentation?

Q48
Which chapter area includes the following principle or practice? “Best Practices”

( )  A. Demilitarized Zone (DMZ)

( )  B. Secure Firewall Implementation: Best Practices & Recommendations

( )  C. What Is Network Segmentation?

( )  D. Bastion Hosts

Q49
Which concept best matches this statement? “Recommendations”

( )  A. Secure Firewall Implementation: Best Practices & Recommendations

( )  B. What Is Network Segmentation?

( )  C. Bastion Hosts

( )  D. Demilitarized Zone (DMZ)

Q50
During a review, the team identifies this concern: “Do's and Don'ts” Which topic should guide the response?

( )  A. What Is Network Segmentation?

( )  B. Bastion Hosts

( )  C. Demilitarized Zone (DMZ)

( )  D. Secure Firewall Implementation: Best Practices & Recommendations

Q51
Which chapter area includes the following principle or practice? “Filter unused and commonly-vulnerable ports”

( )  A. Bastion Hosts

( )  B. Demilitarized Zone (DMZ)

( )  C. Secure Firewall Implementation: Best Practices & Recommendations

( )  D. What Is Network Segmentation?

Q52
Which concept best matches this statement? “Limit applications running on the firewall to boost performance”

( )  A. Demilitarized Zone (DMZ)

( )  B. Secure Firewall Implementation: Best Practices & Recommendations

( )  C. What Is Network Segmentation?

( )  D. Bastion Hosts

Q53
During a review, the team identifies this concern: “Run firewall services under a unique user ID, never root/admin” Which topic should guide the response?

( )  A. Secure Firewall Implementation: Best Practices & Recommendations

( )  B. What Is Network Segmentation?

( )  C. Bastion Hosts

( )  D. Demilitarized Zone (DMZ)

Q54
Which chapter area includes the following principle or practice? “Configure a remote syslog server, protected from malicious users”

( )  A. What Is Network Segmentation?

( )  B. Bastion Hosts

( )  C. Demilitarized Zone (DMZ)

( )  D. Secure Firewall Implementation: Best Practices & Recommendations

Q55
Which concept best matches this statement? “Set the ruleset to deny all traffic by default, enable only what's required”

( )  A. Bastion Hosts

( )  B. Demilitarized Zone (DMZ)

( )  C. Secure Firewall Implementation: Best Practices & Recommendations

( )  D. What Is Network Segmentation?

### Short Answer — Explain and Connect

Q56
In 1–2 sentences, explain What Is Network Segmentation? and include one important detail.

____

Q57
In 1–2 sentences, explain Bastion Hosts and include one important detail.

____

Q58
In 1–2 sentences, explain Demilitarized Zone (DMZ) and include one important detail.

____

Q59
In 1–2 sentences, explain What Is a Firewall? and include one important detail.

____

Q60
In 1–2 sentences, explain Firewall Technologies by OSI Layer and include one important detail.

____

Q61
In 1–2 sentences, explain Firewall Capabilities & Limitations and include one important detail.

____

Q62
In 1–2 sentences, explain Secure Firewall Implementation: Best Practices & Recommendations and include one important detail.

____

## Questions with answers (62)

Answer numbers count from 0, matching the numbered options.

### 1

- q: Which concept best matches this statement? “Network segmentation is the practice of splitting a network into smaller segments, separating groups of systems/applications from each other so unrelated things don't sit in the same broadcast/trust zone. In a segmented network, systems with no need to interact are placed in different segments — e.g. proxy/email/web servers might live in one DMZ zone, application/database servers in another, all separated from the internal user-workstation zone by a firewall.”
- options: What Is Network Segmentation? | Bastion Hosts | Demilitarized Zone (DMZ) | What Is a Firewall?
- correct: 0
- why: What Is Network Segmentation? is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Draw the Lines Network Segmentation & Firewalls.
- CORRECT ANSWER: What Is Network Segmentation?

### 2

- q: During a review, the team identifies this concern: “Three Types of Network Segmentation” Which topic should guide the response?
- options: Bastion Hosts | Demilitarized Zone (DMZ) | What Is a Firewall? | What Is Network Segmentation?
- correct: 3
- why: What Is Network Segmentation? is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Draw the Lines Network Segmentation & Firewalls.
- CORRECT ANSWER: What Is Network Segmentation?

### 3

- q: Which chapter area includes the following principle or practice? “Physical Segmentation: Splits a larger network into smaller physical components — segments communicate via intermediary devices (switches, hubs, routers). Easy conceptually, but expensive — takes more hardware/space.”
- options: Demilitarized Zone (DMZ) | What Is a Firewall? | What Is Network Segmentation? | Bastion Hosts
- correct: 2
- why: What Is Network Segmentation? is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Draw the Lines Network Segmentation & Firewalls.
- CORRECT ANSWER: What Is Network Segmentation?

### 4

- q: Which concept best matches this statement? “Logical Segmentation (VLANs): Uses VLANs — isolated logically regardless of physical device location. Each VLAN acts as its own independent logical unit. Firewalls are shared while switches handle the VLAN infrastructure. Easier to implement and more flexible than physical segmentation.”
- options: What Is a Firewall? | What Is Network Segmentation? | Bastion Hosts | Demilitarized Zone (DMZ)
- correct: 1
- why: What Is Network Segmentation? is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Draw the Lines Network Segmentation & Firewalls.
- CORRECT ANSWER: What Is Network Segmentation?

### 5

- q: During a review, the team identifies this concern: “Network Virtualization: Combines all available network resources so security professionals can share them across network users via a single administrative unit — a virtualization layer sits above the physical layer, letting each user access files, folders, printers, drives, etc. from their own system.” Which topic should guide the response?
- options: What Is Network Segmentation? | Bastion Hosts | Demilitarized Zone (DMZ) | What Is a Firewall?
- correct: 0
- why: What Is Network Segmentation? is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Draw the Lines Network Segmentation & Firewalls.
- CORRECT ANSWER: What Is Network Segmentation?

### 6

- q: Which chapter area includes the following principle or practice? “Improved Security: A breach in one segment doesn't automatically expose everything else.”
- options: Bastion Hosts | Demilitarized Zone (DMZ) | What Is a Firewall? | What Is Network Segmentation?
- correct: 3
- why: What Is Network Segmentation? is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Draw the Lines Network Segmentation & Firewalls.
- CORRECT ANSWER: What Is Network Segmentation?

### 7

- q: Which concept best matches this statement? “Better Access Control: Rules can be tailored per-segment instead of one blanket policy.”
- options: Demilitarized Zone (DMZ) | What Is a Firewall? | What Is Network Segmentation? | Bastion Hosts
- correct: 2
- why: What Is Network Segmentation? is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Draw the Lines Network Segmentation & Firewalls.
- CORRECT ANSWER: What Is Network Segmentation?

### 8

- q: During a review, the team identifies this concern: “Improved Monitoring: Smaller, well-defined segments are easier to watch closely.” Which topic should guide the response?
- options: What Is a Firewall? | What Is Network Segmentation? | Bastion Hosts | Demilitarized Zone (DMZ)
- correct: 1
- why: What Is Network Segmentation? is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Draw the Lines Network Segmentation & Firewalls.
- CORRECT ANSWER: What Is Network Segmentation?

### 9

- q: Which chapter area includes the following principle or practice? “Improved Performance: Less broadcast traffic congestion per segment.”
- options: What Is Network Segmentation? | Bastion Hosts | Demilitarized Zone (DMZ) | What Is a Firewall?
- correct: 0
- why: What Is Network Segmentation? is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Draw the Lines Network Segmentation & Firewalls.
- CORRECT ANSWER: What Is Network Segmentation?

### 10

- q: Which concept best matches this statement? “A bastion host is a computer system designed and configured specifically to protect network resources from attack. It's the only host directly addressable from the public internet, and it deliberately offers a very limited set of services (e.g. website hosting, mail) to minimize its attack surface.”
- options: What Is Network Segmentation? | Demilitarized Zone (DMZ) | What Is a Firewall? | Bastion Hosts
- correct: 3
- why: Bastion Hosts is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Draw the Lines Network Segmentation & Firewalls.
- CORRECT ANSWER: Bastion Hosts

### 11

- q: During a review, the team identifies this concern: “Why You Need a Bastion Host” Which topic should guide the response?
- options: Demilitarized Zone (DMZ) | What Is a Firewall? | Bastion Hosts | What Is Network Segmentation?
- correct: 2
- why: Bastion Hosts is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Draw the Lines Network Segmentation & Firewalls.
- CORRECT ANSWER: Bastion Hosts

### 12

- q: Which chapter area includes the following principle or practice? “Positioning the Bastion Host: Typical topology: Internet → Exterior Firewall → DMZ/Perimeter Network (with Bastion Hosts) → Interior Firewall → Intranet.”
- options: What Is a Firewall? | Bastion Hosts | What Is Network Segmentation? | Demilitarized Zone (DMZ)
- correct: 1
- why: Bastion Hosts is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Draw the Lines Network Segmentation & Firewalls.
- CORRECT ANSWER: Bastion Hosts

### 13

- q: Which concept best matches this statement? “Types of Bastion Hosts”
- options: Bastion Hosts | What Is Network Segmentation? | Demilitarized Zone (DMZ) | What Is a Firewall?
- correct: 0
- why: Bastion Hosts is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Draw the Lines Network Segmentation & Firewalls.
- CORRECT ANSWER: Bastion Hosts

### 14

- q: During a review, the team identifies this concern: “Single-homed: Has only one network interface. All incoming/outgoing traffic routes through it; tests data against security guidelines and acts accordingly.” Which topic should guide the response?
- options: What Is Network Segmentation? | Demilitarized Zone (DMZ) | What Is a Firewall? | Bastion Hosts
- correct: 3
- why: Bastion Hosts is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Draw the Lines Network Segmentation & Firewalls.
- CORRECT ANSWER: Bastion Hosts

### 15

- q: Which chapter area includes the following principle or practice? “Multi-homed: Has at least two network interfaces, letting it separate internal and external networks and improve security further.”
- options: Demilitarized Zone (DMZ) | What Is a Firewall? | Bastion Hosts | What Is Network Segmentation?
- correct: 2
- why: Bastion Hosts is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Draw the Lines Network Segmentation & Firewalls.
- CORRECT ANSWER: Bastion Hosts

### 16

- q: Which concept best matches this statement? “Internal Bastion Host: Resides inside the internal network; can be single- or multi-homed; internal devices communicate with it directly.”
- options: What Is a Firewall? | Bastion Hosts | What Is Network Segmentation? | Demilitarized Zone (DMZ)
- correct: 1
- why: Bastion Hosts is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Draw the Lines Network Segmentation & Firewalls.
- CORRECT ANSWER: Bastion Hosts

### 17

- q: During a review, the team identifies this concern: “Non-routing Dual-homed Host: Has multiple network connections, but those connections don't interact with each other — effectively keeping networks isolated even while touching both.” Which topic should guide the response?
- options: Bastion Hosts | What Is Network Segmentation? | Demilitarized Zone (DMZ) | What Is a Firewall?
- correct: 0
- why: Bastion Hosts is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Draw the Lines Network Segmentation & Firewalls.
- CORRECT ANSWER: Bastion Hosts

### 18

- q: Which chapter area includes the following principle or practice? “External Services Host: Visible to everyone (hence vulnerable), but requires only minimum access privileges to the internal network — offers just a few services.”
- options: What Is Network Segmentation? | Demilitarized Zone (DMZ) | What Is a Firewall? | Bastion Hosts
- correct: 3
- why: Bastion Hosts is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Draw the Lines Network Segmentation & Firewalls.
- CORRECT ANSWER: Bastion Hosts

### 19

- q: Which concept best matches this statement? “A DMZ is a subnetwork placed between an organization's private network (LAN) and an outside public network (Internet), acting as an additional security buffer layer. It contains servers that need to be reachable from outside — web servers, email servers, DNS servers.”
- options: Bastion Hosts | What Is a Firewall? | Demilitarized Zone (DMZ) | What Is Network Segmentation?
- correct: 2
- why: Demilitarized Zone (DMZ) is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Draw the Lines Network Segmentation & Firewalls.
- CORRECT ANSWER: Demilitarized Zone (DMZ)

### 20

- q: During a review, the team identifies this concern: “DMZ Traffic Rules” Which topic should guide the response?
- options: What Is a Firewall? | Demilitarized Zone (DMZ) | What Is Network Segmentation? | Bastion Hosts
- correct: 1
- why: Demilitarized Zone (DMZ) is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Draw the Lines Network Segmentation & Firewalls.
- CORRECT ANSWER: Demilitarized Zone (DMZ)

### 21

- q: Which chapter area includes the following principle or practice? “Two Ways to Build a DMZ: One firewall device with three network interfaces: Interface 1 connects to the ISP/external network, Interface 2 forms the internal network, Interface 3 forms the DMZ. Cheaper — but that single firewall is now a single point of failure for all three zones.”
- options: Demilitarized Zone (DMZ) | What Is Network Segmentation? | Bastion Hosts | What Is a Firewall?
- correct: 0
- why: Demilitarized Zone (DMZ) is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Draw the Lines Network Segmentation & Firewalls.
- CORRECT ANSWER: Demilitarized Zone (DMZ)

### 22

- q: Which concept best matches this statement? “Both internal and external networks can connect to the DMZ.”
- options: What Is Network Segmentation? | Bastion Hosts | What Is a Firewall? | Demilitarized Zone (DMZ)
- correct: 3
- why: Demilitarized Zone (DMZ) is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Draw the Lines Network Segmentation & Firewalls.
- CORRECT ANSWER: Demilitarized Zone (DMZ)

### 23

- q: During a review, the team identifies this concern: “Hosts in the DMZ can connect out to external networks.” Which topic should guide the response?
- options: Bastion Hosts | What Is a Firewall? | Demilitarized Zone (DMZ) | What Is Network Segmentation?
- correct: 2
- why: Demilitarized Zone (DMZ) is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Draw the Lines Network Segmentation & Firewalls.
- CORRECT ANSWER: Demilitarized Zone (DMZ)

### 24

- q: Which chapter area includes the following principle or practice? “Hosts in the DMZ cannot connect to internal networks — this is the whole point of the buffer.”
- options: What Is a Firewall? | Demilitarized Zone (DMZ) | What Is Network Segmentation? | Bastion Hosts
- correct: 1
- why: Demilitarized Zone (DMZ) is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Draw the Lines Network Segmentation & Firewalls.
- CORRECT ANSWER: Demilitarized Zone (DMZ)

### 25

- q: Which concept best matches this statement? “A firewall is software, hardware, or a combination of both, generally used to separate a protected private network from an unprotected public network. It monitors and filters incoming/outgoing traffic and prevents unauthorized access — only traffic meeting specific criteria is allowed through; everything else is stopped.”
- options: What Is a Firewall? | What Is Network Segmentation? | Bastion Hosts | Demilitarized Zone (DMZ)
- correct: 0
- why: What Is a Firewall? is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Draw the Lines Network Segmentation & Firewalls.
- CORRECT ANSWER: What Is a Firewall?

### 26

- q: During a review, the team identifies this concern: “Hardware vs. Software Firewalls: A dedicated stand-alone device, or built into a router. Filters traffic using packet filtering, and is typically used for large business networks .” Which topic should guide the response?
- options: What Is Network Segmentation? | Bastion Hosts | Demilitarized Zone (DMZ) | What Is a Firewall?
- correct: 3
- why: What Is a Firewall? is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Draw the Lines Network Segmentation & Firewalls.
- CORRECT ANSWER: What Is a Firewall?

### 27

- q: Which chapter area includes the following principle or practice? “Best practice: It's recommended to configure both a hardware and a software firewall for best protection.”
- options: Bastion Hosts | Demilitarized Zone (DMZ) | What Is a Firewall? | What Is Network Segmentation?
- correct: 2
- why: What Is a Firewall? is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Draw the Lines Network Segmentation & Firewalls.
- CORRECT ANSWER: What Is a Firewall?

### 28

- q: Which concept best matches this statement? “Host-based vs. Network-based Firewalls: Filters inbound/outbound traffic of an individual computer . Software-based, usually part of the OS. Examples: Windows Firewall, Iptables, UFW.”
- options: Demilitarized Zone (DMZ) | What Is a Firewall? | What Is Network Segmentation? | Bastion Hosts
- correct: 1
- why: What Is a Firewall? is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Draw the Lines Network Segmentation & Firewalls.
- CORRECT ANSWER: What Is a Firewall?

### 29

- q: During a review, the team identifies this concern: “Firewalls come in several generations of "technology" (services), each operating at different layers and inspecting traffic with different levels of sophistication.” Which topic should guide the response?
- options: 
  0. Firewall Technologies by OSI Layer
  1. What Is Network Segmentation?
  2. Bastion Hosts
  3. Demilitarized Zone (DMZ)
- correct: 0
- why: Firewall Technologies by OSI Layer is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Draw the Lines Network Segmentation & Firewalls.
- CORRECT ANSWER: Firewall Technologies by OSI Layer

### 30

- q: Which chapter area includes the following principle or practice? “The Core Firewall Technologies”
- options: 
  0. What Is Network Segmentation?
  1. Bastion Hosts
  2. Demilitarized Zone (DMZ)
  3. Firewall Technologies by OSI Layer
- correct: 3
- why: Firewall Technologies by OSI Layer is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Draw the Lines Network Segmentation & Firewalls.
- CORRECT ANSWER: Firewall Technologies by OSI Layer

### 31

- q: Which concept best matches this statement? “Packet Filtering: Works at the network level (IP layer). Filters based on source/destination IP, packet type, and port number. Each packet is checked against a criteria list before forwarding. Unknown traffic is only allowed up to level 2 of the stack. Usually built into routers.”
- options: 
  0. Bastion Hosts
  1. Demilitarized Zone (DMZ)
  2. Firewall Technologies by OSI Layer
  3. What Is Network Segmentation?
- correct: 2
- why: Firewall Technologies by OSI Layer is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Draw the Lines Network Segmentation & Firewalls.
- CORRECT ANSWER: Firewall Technologies by OSI Layer

### 32

- q: During a review, the team identifies this concern: “Circuit-Level Gateway: Works at the session layer (TCP). Filters based on session rules — e.g. whether a session was initiated by a recognized computer. Monitors the TCP handshake to judge legitimacy. Traffic passed through appears to originate from the gateway itself. Unknown traffic allowed up to level 3.” Which topic should guide the response?
- options: 
  0. Demilitarized Zone (DMZ)
  1. Firewall Technologies by OSI Layer
  2. What Is Network Segmentation?
  3. Bastion Hosts
- correct: 1
- why: Firewall Technologies by OSI Layer is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Draw the Lines Network Segmentation & Firewalls.
- CORRECT ANSWER: Firewall Technologies by OSI Layer

### 33

- q: Which chapter area includes the following principle or practice? “Application-Level Gateway: Filters at the application layer — can inspect application-specific commands (e.g. HTTP POST/GET). Can be configured as a web proxy that blocks FTP, gopher, Telnet, etc. Unknown traffic allowed all the way up to the top of the stack.”
- options: 
  0. Firewall Technologies by OSI Layer
  1. What Is Network Segmentation?
  2. Bastion Hosts
  3. Demilitarized Zone (DMZ)
- correct: 0
- why: Firewall Technologies by OSI Layer is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Draw the Lines Network Segmentation & Firewalls.
- CORRECT ANSWER: Firewall Technologies by OSI Layer

### 34

- q: Which concept best matches this statement? “Stateful Multilayer Inspection: Combines all three: filters at network layer, checks session legitimacy, AND evaluates application-layer content. Unknown traffic allowed only up to level 2. More thorough but expensive and requires skilled administrators.”
- options: 
  0. What Is Network Segmentation?
  1. Bastion Hosts
  2. Demilitarized Zone (DMZ)
  3. Firewall Technologies by OSI Layer
- correct: 3
- why: Firewall Technologies by OSI Layer is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Draw the Lines Network Segmentation & Firewalls.
- CORRECT ANSWER: Firewall Technologies by OSI Layer

### 35

- q: During a review, the team identifies this concern: “Application Proxy: An application-level proxy filters connections for specific services and protocols. Example: an FTP proxy only lets FTP traffic through, blocking every other service/protocol. Common proxied services include DNS, SMTP, FTP, HTTPS, NNTP.” Which topic should guide the response?
- options: 
  0. Bastion Hosts
  1. Demilitarized Zone (DMZ)
  2. Firewall Technologies by OSI Layer
  3. What Is Network Segmentation?
- correct: 2
- why: Firewall Technologies by OSI Layer is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Draw the Lines Network Segmentation & Firewalls.
- CORRECT ANSWER: Firewall Technologies by OSI Layer

### 36

- q: Which chapter area includes the following principle or practice? “Network Address Translation (NAT): NAT separates IP addresses into two sets so a LAN can use one set internally and another externally. Works alongside a router (like packet filtering does) and modifies packets as they pass through, making them appear to originate from a valid public address. This limits the number of public IPs an organization needs to purchase.”
- options: 
  0. Demilitarized Zone (DMZ)
  1. Firewall Technologies by OSI Layer
  2. What Is Network Segmentation?
  3. Bastion Hosts
- correct: 1
- why: Firewall Technologies by OSI Layer is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Draw the Lines Network Segmentation & Firewalls.
- CORRECT ANSWER: Firewall Technologies by OSI Layer

### 37

- q: Which concept best matches this statement? “Virtual Private Network (VPN): A VPN is a private network built using public infrastructure (like the Internet), used for secure transmission of sensitive data over an untrusted network via encapsulation and encryption. It establishes a virtual point-to-point connection through dedicated tunnels — the device running the VPN client can only access the VPN, not arbitrary other traffic.”
- options: 
  0. Firewall Technologies by OSI Layer
  1. What Is Network Segmentation?
  2. Bastion Hosts
  3. Demilitarized Zone (DMZ)
- correct: 0
- why: Firewall Technologies by OSI Layer is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Draw the Lines Network Segmentation & Firewalls.
- CORRECT ANSWER: Firewall Technologies by OSI Layer

### 38

- q: During a review, the team identifies this concern: “Core concepts, distinctions, and defensive implications of Firewall Capabilities & Limitations.” Which topic should guide the response?
- options: 
  0. What Is Network Segmentation?
  1. Bastion Hosts
  2. Demilitarized Zone (DMZ)
  3. Firewall Capabilities & Limitations
- correct: 3
- why: Firewall Capabilities & Limitations is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Draw the Lines Network Segmentation & Firewalls.
- CORRECT ANSWER: Firewall Capabilities & Limitations

### 39

- q: Which chapter area includes the following principle or practice? “Firewall Implementation & Deployment Process”
- options: 
  0. Bastion Hosts
  1. Demilitarized Zone (DMZ)
  2. Firewall Capabilities & Limitations
  3. What Is Network Segmentation?
- correct: 2
- why: Firewall Capabilities & Limitations is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Draw the Lines Network Segmentation & Firewalls.
- CORRECT ANSWER: Firewall Capabilities & Limitations

### 40

- q: Which concept best matches this statement? “Planning: Plan firewall positioning in advance before deploying anything.”
- options: 
  0. Demilitarized Zone (DMZ)
  1. Firewall Capabilities & Limitations
  2. What Is Network Segmentation?
  3. Bastion Hosts
- correct: 1
- why: Firewall Capabilities & Limitations is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Draw the Lines Network Segmentation & Firewalls.
- CORRECT ANSWER: Firewall Capabilities & Limitations

### 41

- q: During a review, the team identifies this concern: “Configuring: Configure hardware, software, policy, logging, and alerting mechanisms.” Which topic should guide the response?
- options: 
  0. Firewall Capabilities & Limitations
  1. What Is Network Segmentation?
  2. Bastion Hosts
  3. Demilitarized Zone (DMZ)
- correct: 0
- why: Firewall Capabilities & Limitations is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Draw the Lines Network Segmentation & Firewalls.
- CORRECT ANSWER: Firewall Capabilities & Limitations

### 42

- q: Which chapter area includes the following principle or practice? “Testing: Verify firewall rules are set according to the intended actions.”
- options: 
  0. What Is Network Segmentation?
  1. Bastion Hosts
  2. Demilitarized Zone (DMZ)
  3. Firewall Capabilities & Limitations
- correct: 3
- why: Firewall Capabilities & Limitations is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Draw the Lines Network Segmentation & Firewalls.
- CORRECT ANSWER: Firewall Capabilities & Limitations

### 43

- q: Which concept best matches this statement? “Deploying: Use a phased approach across multiple firewalls to catch conflicting policies early.”
- options: 
  0. Bastion Hosts
  1. Demilitarized Zone (DMZ)
  2. Firewall Capabilities & Limitations
  3. What Is Network Segmentation?
- correct: 2
- why: Firewall Capabilities & Limitations is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Draw the Lines Network Segmentation & Firewalls.
- CORRECT ANSWER: Firewall Capabilities & Limitations

### 44

- q: During a review, the team identifies this concern: “Managing & Maintaining: Maintain the firewall architecture, policies, software, and other deployed components over time.” Which topic should guide the response?
- options: 
  0. Demilitarized Zone (DMZ)
  1. Firewall Capabilities & Limitations
  2. What Is Network Segmentation?
  3. Bastion Hosts
- correct: 1
- why: Firewall Capabilities & Limitations is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Draw the Lines Network Segmentation & Firewalls.
- CORRECT ANSWER: Firewall Capabilities & Limitations

### 45

- q: Which chapter area includes the following principle or practice? “Host-based Firewall Protection with Iptables: Iptables is Linux's built-in firewall utility — pre-installed on most distros (or installable via sudo apt-get install iptables ).”
- options: 
  0. Firewall Capabilities & Limitations
  1. What Is Network Segmentation?
  2. Bastion Hosts
  3. Demilitarized Zone (DMZ)
- correct: 0
- why: Firewall Capabilities & Limitations is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Draw the Lines Network Segmentation & Firewalls.
- CORRECT ANSWER: Firewall Capabilities & Limitations

### 46

- q: Which concept best matches this statement? “Prevent network scanning”
- options: 
  0. What Is Network Segmentation?
  1. Bastion Hosts
  2. Demilitarized Zone (DMZ)
  3. Firewall Capabilities & Limitations
- correct: 3
- why: Firewall Capabilities & Limitations is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Draw the Lines Network Segmentation & Firewalls.
- CORRECT ANSWER: Firewall Capabilities & Limitations

### 47

- q: During a review, the team identifies this concern: “Core concepts, distinctions, and defensive implications of Secure Firewall Implementation: Best Practices & Recommendations.” Which topic should guide the response?
- options: 
  0. Bastion Hosts
  1. Demilitarized Zone (DMZ)
  2. Secure Firewall Implementation: Best Practices & Recommendations
  3. What Is Network Segmentation?
- correct: 2
- why: Secure Firewall Implementation: Best Practices & Recommendations is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Draw the Lines Network Segmentation & Firewalls.
- CORRECT ANSWER: Secure Firewall Implementation: Best Practices & Recommendations

### 48

- q: Which chapter area includes the following principle or practice? “Best Practices”
- options: 
  0. Demilitarized Zone (DMZ)
  1. Secure Firewall Implementation: Best Practices & Recommendations
  2. What Is Network Segmentation?
  3. Bastion Hosts
- correct: 1
- why: Secure Firewall Implementation: Best Practices & Recommendations is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Draw the Lines Network Segmentation & Firewalls.
- CORRECT ANSWER: Secure Firewall Implementation: Best Practices & Recommendations

### 49

- q: Which concept best matches this statement? “Recommendations”
- options: 
  0. Secure Firewall Implementation: Best Practices & Recommendations
  1. What Is Network Segmentation?
  2. Bastion Hosts
  3. Demilitarized Zone (DMZ)
- correct: 0
- why: Secure Firewall Implementation: Best Practices & Recommendations is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Draw the Lines Network Segmentation & Firewalls.
- CORRECT ANSWER: Secure Firewall Implementation: Best Practices & Recommendations

### 50

- q: During a review, the team identifies this concern: “Do's and Don'ts” Which topic should guide the response?
- options: 
  0. What Is Network Segmentation?
  1. Bastion Hosts
  2. Demilitarized Zone (DMZ)
  3. Secure Firewall Implementation: Best Practices & Recommendations
- correct: 3
- why: Secure Firewall Implementation: Best Practices & Recommendations is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Draw the Lines Network Segmentation & Firewalls.
- CORRECT ANSWER: Secure Firewall Implementation: Best Practices & Recommendations

### 51

- q: Which chapter area includes the following principle or practice? “Filter unused and commonly-vulnerable ports”
- options: 
  0. Bastion Hosts
  1. Demilitarized Zone (DMZ)
  2. Secure Firewall Implementation: Best Practices & Recommendations
  3. What Is Network Segmentation?
- correct: 2
- why: Secure Firewall Implementation: Best Practices & Recommendations is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Draw the Lines Network Segmentation & Firewalls.
- CORRECT ANSWER: Secure Firewall Implementation: Best Practices & Recommendations

### 52

- q: Which concept best matches this statement? “Limit applications running on the firewall to boost performance”
- options: 
  0. Demilitarized Zone (DMZ)
  1. Secure Firewall Implementation: Best Practices & Recommendations
  2. What Is Network Segmentation?
  3. Bastion Hosts
- correct: 1
- why: Secure Firewall Implementation: Best Practices & Recommendations is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Draw the Lines Network Segmentation & Firewalls.
- CORRECT ANSWER: Secure Firewall Implementation: Best Practices & Recommendations

### 53

- q: During a review, the team identifies this concern: “Run firewall services under a unique user ID, never root/admin” Which topic should guide the response?
- options: 
  0. Secure Firewall Implementation: Best Practices & Recommendations
  1. What Is Network Segmentation?
  2. Bastion Hosts
  3. Demilitarized Zone (DMZ)
- correct: 0
- why: Secure Firewall Implementation: Best Practices & Recommendations is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Draw the Lines Network Segmentation & Firewalls.
- CORRECT ANSWER: Secure Firewall Implementation: Best Practices & Recommendations

### 54

- q: Which chapter area includes the following principle or practice? “Configure a remote syslog server, protected from malicious users”
- options: 
  0. What Is Network Segmentation?
  1. Bastion Hosts
  2. Demilitarized Zone (DMZ)
  3. Secure Firewall Implementation: Best Practices & Recommendations
- correct: 3
- why: Secure Firewall Implementation: Best Practices & Recommendations is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Draw the Lines Network Segmentation & Firewalls.
- CORRECT ANSWER: Secure Firewall Implementation: Best Practices & Recommendations

### 55

- q: Which concept best matches this statement? “Set the ruleset to deny all traffic by default, enable only what's required”
- options: 
  0. Bastion Hosts
  1. Demilitarized Zone (DMZ)
  2. Secure Firewall Implementation: Best Practices & Recommendations
  3. What Is Network Segmentation?
- correct: 2
- why: Secure Firewall Implementation: Best Practices & Recommendations is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Draw the Lines Network Segmentation & Firewalls.
- CORRECT ANSWER: Secure Firewall Implementation: Best Practices & Recommendations

### 56

- q: In 1–2 sentences, explain What Is Network Segmentation? and include one important detail.
- keywords: what is network segmentation? | network | segmentation | practice
- answer: Network segmentation is the practice of splitting a network into smaller segments, separating groups of systems/applications from each other so unrelated things don't sit in the same broadcast/trust zone. In a segmented network, systems with no need to interact are placed in different segments — e.g. proxy/email/web servers might live in one DMZ zone, application/database servers in another, all separated from the internal user-workstation zone by a firewall.

### 57

- q: In 1–2 sentences, explain Bastion Hosts and include one important detail.
- keywords: bastion hosts | bastion | computer | system
- answer: A bastion host is a computer system designed and configured specifically to protect network resources from attack. It's the only host directly addressable from the public internet, and it deliberately offers a very limited set of services (e.g. website hosting, mail) to minimize its attack surface.

### 58

- q: In 1–2 sentences, explain Demilitarized Zone (DMZ) and include one important detail.
- keywords: demilitarized zone (dmz) | subnetwork | placed | between
- answer: A DMZ is a subnetwork placed between an organization's private network (LAN) and an outside public network (Internet), acting as an additional security buffer layer. It contains servers that need to be reachable from outside — web servers, email servers, DNS servers.

### 59

- q: In 1–2 sentences, explain What Is a Firewall? and include one important detail.
- keywords: what is a firewall? | firewall | software | hardware
- answer: A firewall is software, hardware, or a combination of both, generally used to separate a protected private network from an unprotected public network. It monitors and filters incoming/outgoing traffic and prevents unauthorized access — only traffic meeting specific criteria is allowed through; everything else is stopped.

### 60

- q: In 1–2 sentences, explain Firewall Technologies by OSI Layer and include one important detail.
- keywords: firewall technologies by osi layer | firewalls | several | generations
- answer: Firewalls come in several generations of "technology" (services), each operating at different layers and inspecting traffic with different levels of sophistication.

### 61

- q: In 1–2 sentences, explain Firewall Capabilities & Limitations and include one important detail.
- keywords: firewall capabilities & limitations | concepts | distinctions | defensive
- answer: Core concepts, distinctions, and defensive implications of Firewall Capabilities & Limitations.

### 62

- q: In 1–2 sentences, explain Secure Firewall Implementation: Best Practices & Recommendations and include one important detail.
- keywords: 
  0. secure firewall implementation: best practices & recommendations
  1. concepts
  2. distinctions
  3. defensive
- answer: Core concepts, distinctions, and defensive implications of Secure Firewall Implementation: Best Practices & Recommendations.
