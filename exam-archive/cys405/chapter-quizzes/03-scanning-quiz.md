# CYS405 · Chapter 3 Quiz — Knocking on Every Door: The Art of Scanning

Course: CYS405  
Source: docs/academics/cybersecurity/cys405/exams/03-scanning-quiz/scanning-quiz.html

## Paper

SELF-GRADED · COMPREHENSIVE PRACTICE

### Knocking on Every Door: The Art of Scanning

 Apply the chapter’s definitions, distinctions, techniques, and quality implications. Submit for instant grading; every item includes an explanation or model answer.

 55 questions45 MCQ + 10 short answer65 points80 minutes

### Multiple Choice — Concept Application

Q1
Which concept best matches this statement? “Scanning is the process of gathering additional, detailed information about a target by using highly complex and aggressive reconnaissance techniques — it is the natural next step after footprinting. Where footprinting answers "what does this organization look like from the outside," scanning answers "what is actually alive and listening on the network right now."”

( )  A. Overview of Network Scanning

( )  B. Types and Objectives of Scanning

( )  C. TCP Communication Flags

( )  D. Scanning Techniques

Q2
During a review, the team identifies this concern: “Why this phase matters: The more information an attacker has about a target, the greater the chance of finding a security loophole and gaining unauthorized access. Scanning is where footprinting's "big picture" turns into concrete, attackable details: specific IPs, specific ports, specific services.” Which topic should guide the response?

( )  A. Types and Objectives of Scanning

( )  B. TCP Communication Flags

( )  C. Scanning Techniques

( )  D. Overview of Network Scanning

Q3
Which chapter area includes the following principle or practice? “Discover exploitable communication channels on the target”

( )  A. TCP Communication Flags

( )  B. Scanning Techniques

( )  C. Overview of Network Scanning

( )  D. Types and Objectives of Scanning

Q4
Which concept best matches this statement? “Probe as many "listeners" (open ports/services) as possible”

( )  A. Scanning Techniques

( )  B. Overview of Network Scanning

( )  C. Types and Objectives of Scanning

( )  D. TCP Communication Flags

Q5
During a review, the team identifies this concern: “Keep track of which ones are responsive or useful to the attacker's specific goals” Which topic should guide the response?

( )  A. Overview of Network Scanning

( )  B. Types and Objectives of Scanning

( )  C. TCP Communication Flags

( )  D. Scanning Techniques

Q6
Which chapter area includes the following principle or practice? “There are three broad categories of scanning, each answering a different question about the target.”

( )  A. Overview of Network Scanning

( )  B. TCP Communication Flags

( )  C. Scanning Techniques

( )  D. Types and Objectives of Scanning

Q7
Which concept best matches this statement? “On OS fingerprinting: Port scanning doesn't just show "open" vs "closed" — the pattern of open ports and how the stack responds to crafted packets lets an attacker fingerprint the operating system itself, which then narrows down which known OS vulnerabilities to try.”

( )  A. TCP Communication Flags

( )  B. Scanning Techniques

( )  C. Types and Objectives of Scanning

( )  D. Overview of Network Scanning

Q8
During a review, the team identifies this concern: “Port Scanning: Lists the open ports and services on a target by connecting to / probing TCP and UDP ports to see if a service is running or listening. Reveals the OS/architecture (OS fingerprinting), the running/listening services, and the specific application or version of a service.” Which topic should guide the response?

( )  A. Scanning Techniques

( )  B. Types and Objectives of Scanning

( )  C. Overview of Network Scanning

( )  D. TCP Communication Flags

Q9
Which chapter area includes the following principle or practice? “Network Scanning: Lists the live hosts, IP addresses, and open ports on a network. Discovers which machines are actually "up," so the attacker knows the best means of entry into the system.”

( )  A. Types and Objectives of Scanning

( )  B. Overview of Network Scanning

( )  C. TCP Communication Flags

( )  D. Scanning Techniques

Q10
Which concept best matches this statement? “Vulnerability Scanning: Shows the presence of known weaknesses. A vulnerability scanner = a scanning engine + a catalog of known-vulnerable files/exploits for a range of servers (e.g. looking for exposed backup files or directory-traversal exploits).”

( )  A. Overview of Network Scanning

( )  B. TCP Communication Flags

( )  C. Scanning Techniques

( )  D. Types and Objectives of Scanning

Q11
During a review, the team identifies this concern: “The TCP header contains control flags that manage transmission of data across a TCP connection. There are six TCP flags total, and each one is exactly 1 bit — so the whole "Flags" section of the TCP header is 6 bits wide. When a flag's bit is set to "1," that flag is considered "on"/active.” Which topic should guide the response?

( )  A. Types and Objectives of Scanning

( )  B. Scanning Techniques

( )  C. TCP Communication Flags

( )  D. Overview of Network Scanning

Q12
Which chapter area includes the following principle or practice? “The TCP 3-way handshake: Normal TCP connection establishment (implied by "TCP/IP Communication" and used constantly by scanners like Nmap) uses SYN and ACK together:”

( )  A. Scanning Techniques

( )  B. TCP Communication Flags

( )  C. Overview of Network Scanning

( )  D. Types and Objectives of Scanning

Q13
Which concept best matches this statement? “Scanning is the process of gathering information about systems that are "alive" and responding on the network. Port scanning techniques help an attacker identify open ports on a target host; administrators use the same techniques defensively to verify their own security policies. The first step is always to check for live systems — only once live hosts are found does it make sense to hunt for open ports on them (since unnecessary open ports are exactly what attackers exploit to get in).”

( )  A. Scanning Techniques

( )  B. Overview of Network Scanning

( )  C. Types and Objectives of Scanning

( )  D. TCP Communication Flags

Q14
During a review, the team identifies this concern: “Core concepts, distinctions, and defensive implications of Countermeasures, Banner Grabbing & Network Diagrams.” Which topic should guide the response?

( )  A. Overview of Network Scanning

( )  B. Types and Objectives of Scanning

( )  C. TCP Communication Flags

( )  D. Countermeasures, Banner Grabbing & Network Diagrams

Q15
Which chapter area includes the following principle or practice? “Port Scanning Countermeasures: Defenders reduce their exposure to scanning by:”

( )  A. Types and Objectives of Scanning

( )  B. TCP Communication Flags

( )  C. Countermeasures, Banner Grabbing & Network Diagrams

( )  D. Overview of Network Scanning

Q16
Which concept best matches this statement? “Banner Grabbing & OS Fingerprinting: Banner grabbing is the technique of connecting to an open service (e.g. via telnet or netcat to an FTP/HTTP/SMTP port) and reading the greeting text the service sends back — this banner often reveals the exact software name and version running.”

( )  A. TCP Communication Flags

( )  B. Countermeasures, Banner Grabbing & Network Diagrams

( )  C. Overview of Network Scanning

( )  D. Types and Objectives of Scanning

Q17
During a review, the team identifies this concern: “Drawing Network Diagrams: Once live hosts, open ports, and services are known, the results are assembled into a network diagram — a visual map of the target infrastructure. This turns a pile of scan output into an at-a-glance picture of the attack surface: which hosts talk to which, where the perimeter is, and which devices look most vulnerable or valuable.” Which topic should guide the response?

( )  A. Countermeasures, Banner Grabbing & Network Diagrams

( )  B. Overview of Network Scanning

( )  C. Types and Objectives of Scanning

( )  D. TCP Communication Flags

Q18
Which chapter area includes the following principle or practice? “Deploying properly configured firewalls to filter/drop unsolicited probe traffic”

( )  A. Overview of Network Scanning

( )  B. Types and Objectives of Scanning

( )  C. TCP Communication Flags

( )  D. Countermeasures, Banner Grabbing & Network Diagrams

Q19
Which concept best matches this statement? “Running IDS/IPS to detect and block scan signatures (e.g. Xmas or NULL scans)”

( )  A. Types and Objectives of Scanning

( )  B. TCP Communication Flags

( )  C. Countermeasures, Banner Grabbing & Network Diagrams

( )  D. Overview of Network Scanning

Q20
During a review, the team identifies this concern: “Disabling or removing unnecessary services and ports so there's nothing to find” Which topic should guide the response?

( )  A. TCP Communication Flags

( )  B. Countermeasures, Banner Grabbing & Network Diagrams

( )  C. Overview of Network Scanning

( )  D. Types and Objectives of Scanning

Q21
Which chapter area includes the following principle or practice? “Actively monitoring network traffic and logs for scanning patterns”

( )  A. Countermeasures, Banner Grabbing & Network Diagrams

( )  B. Overview of Network Scanning

( )  C. Types and Objectives of Scanning

( )  D. TCP Communication Flags

Q22
Which concept best matches this statement? “Configuring hosts to return misleading or generic banners so OS/service fingerprinting fails”

( )  A. Overview of Network Scanning

( )  B. Types and Objectives of Scanning

( )  C. TCP Communication Flags

( )  D. Countermeasures, Banner Grabbing & Network Diagrams

Q23
During a review, the team identifies this concern: “Scanning pen testing applies the standard penetration-testing methodology specifically to the scanning phase: it isn't just "run a tool," it's a structured process of checking live systems, enumerating ports/services, fingerprinting the OS, identifying vulnerabilities, and documenting everything found — always within the authorized scope of the engagement.” Which topic should guide the response?

( )  A. Types and Objectives of Scanning

( )  B. TCP Communication Flags

( )  C. Scanning Pen Testing

( )  D. Overview of Network Scanning

Q24
Which chapter area includes the following principle or practice? “Check for live systems: Confirm which hosts in the target range actually respond (ICMP/ping sweep or TCP-based host discovery).”

( )  A. TCP Communication Flags

( )  B. Scanning Pen Testing

( )  C. Overview of Network Scanning

( )  D. Types and Objectives of Scanning

Q25
Which concept best matches this statement? “Check for open ports: Run port scans against each live host to enumerate open, closed, and filtered ports.”

( )  A. Scanning Pen Testing

( )  B. Overview of Network Scanning

( )  C. Types and Objectives of Scanning

( )  D. TCP Communication Flags

Q26
During a review, the team identifies this concern: “Fingerprint services and OS: Grab banners and analyze stack responses to identify exact service versions and the operating system.” Which topic should guide the response?

( )  A. Overview of Network Scanning

( )  B. Types and Objectives of Scanning

( )  C. TCP Communication Flags

( )  D. Scanning Pen Testing

Q27
Which chapter area includes the following principle or practice? “Scan for vulnerabilities: Match discovered services/versions against known vulnerability catalogs.”

( )  A. Types and Objectives of Scanning

( )  B. TCP Communication Flags

( )  C. Scanning Pen Testing

( )  D. Overview of Network Scanning

Q28
Which concept best matches this statement? “Draw the network diagram & document: Compile findings into a network map and a report to hand off to the exploitation phase (or the client, in a legitimate pentest).”

( )  A. TCP Communication Flags

( )  B. Scanning Pen Testing

( )  C. Overview of Network Scanning

( )  D. Types and Objectives of Scanning

Q29
During a review, the team identifies this concern: “Nmap is one of the most widely used security tools in existence. It's a port scanner capable of performing many different scan types (TCP connect, SYN stealth, UDP, Xmas, ACK, and more — all the techniques covered above can be invoked as Nmap flags). It runs on Windows, Linux, macOS, and other platforms, and is available both as a command-line application and through its graphical front-end, Zenmap .” Which topic should guide the response?

( )  A. Nmap — Network Mapper

( )  B. Overview of Network Scanning

( )  C. Types and Objectives of Scanning

( )  D. TCP Communication Flags

Q30
Which chapter area includes the following principle or practice? “Using Nmap: the three port states: Every port Nmap probes is reported in exactly one of three states:”

( )  A. Overview of Network Scanning

( )  B. Types and Objectives of Scanning

( )  C. TCP Communication Flags

( )  D. Nmap — Network Mapper

Q31
Which concept best matches this statement? “Open: The target device is actively accepting connections on this port — a service is listening.”

( )  A. Types and Objectives of Scanning

( )  B. TCP Communication Flags

( )  C. Nmap — Network Mapper

( )  D. Overview of Network Scanning

Q32
During a review, the team identifies this concern: “Closed: The port is reachable but is not listening or accepting connections — no service is bound to it.” Which topic should guide the response?

( )  A. TCP Communication Flags

( )  B. Nmap — Network Mapper

( )  C. Overview of Network Scanning

( )  D. Types and Objectives of Scanning

Q33
Which chapter area includes the following principle or practice? “Filtered: A firewall, filter, or other network device is monitoring the port and preventing Nmap from fully determining its true status.”

( )  A. Nmap — Network Mapper

( )  B. Overview of Network Scanning

( )  C. Types and Objectives of Scanning

( )  D. TCP Communication Flags

Q34
Which concept best matches this statement? “Core concepts, distinctions, and defensive implications of Other Scanning Tools.”

( )  A. Overview of Network Scanning

( )  B. Types and Objectives of Scanning

( )  C. TCP Communication Flags

( )  D. Other Scanning Tools

Q35
During a review, the team identifies this concern: “SuperScan: A Windows-based port scanner designed to scan TCP and UDP ports, perform ping scans, run Whois queries, and use Traceroute — an all-in-one GUI recon tool.” Which topic should guide the response?

( )  A. Types and Objectives of Scanning

( )  B. TCP Communication Flags

( )  C. Other Scanning Tools

( )  D. Overview of Network Scanning

Q36
Which chapter area includes the following principle or practice? “Scanrand: Scans a single host or very large networks. Uses stateless scanning to scan ports in parallel, making it extremely fast when huge numbers of IP addresses need to be scanned quickly.”

( )  A. TCP Communication Flags

( )  B. Other Scanning Tools

( )  C. Overview of Network Scanning

( )  D. Types and Objectives of Scanning

Q37
Which concept best matches this statement? “THC-Amap: "The Hacker's Choice — Another Mapper." Stores a library of normal protocol responses to elicit replies from encrypted/obfuscated services, letting it find services that have been moved off their standard ports.”

( )  A. Other Scanning Tools

( )  B. Overview of Network Scanning

( )  C. Types and Objectives of Scanning

( )  D. TCP Communication Flags

Q38
During a review, the team identifies this concern: “The end goal of scanning is a network diagram that shows vulnerable or potentially vulnerable devices on the target network. This can be done with automated tools or the old-fashioned way.” Which topic should guide the response?

( )  A. Overview of Network Scanning

( )  B. Types and Objectives of Scanning

( )  C. TCP Communication Flags

( )  D. Mapping the Network

Q39
Which chapter area includes the following principle or practice? “The end goal of scanning is a network diagram that shows vulnerable or potentially vulnerable devices on the target network. This can be done with automated tools or the old-fashioned way.”

( )  A. Types and Objectives of Scanning

( )  B. TCP Communication Flags

( )  C. Mapping the Network

( )  D. Overview of Network Scanning

Q40
Which concept best matches this statement? “SolarWinds, Auvik, Open-AudIT, The Dude, Angry IP Scanner, Spiceworks Map IT, and Network Notepad — these auto-discover devices and render a visual topology.”

( )  A. TCP Communication Flags

( )  B. Mapping the Network

( )  C. Overview of Network Scanning

( )  D. Types and Objectives of Scanning

Q41
During a review, the team identifies this concern: “Recording discovered info by hand in a notebook or spreadsheet — slower, but useful when tooling isn't available or a lightweight record is enough.” Which topic should guide the response?

( )  A. Mapping the Network

( )  B. Overview of Network Scanning

( )  C. Types and Objectives of Scanning

( )  D. TCP Communication Flags

Q42
Which chapter area includes the following principle or practice? “Raw scan output is only useful once it's interpreted. The slides describe a simple 3-step analysis process:”

( )  A. Overview of Network Scanning

( )  B. Types and Objectives of Scanning

( )  C. TCP Communication Flags

( )  D. Analyzing the Results

Q43
Which concept best matches this statement? “Analyze the revealed services: Look at exactly which services were found running on each live host.”

( )  A. Types and Objectives of Scanning

( )  B. TCP Communication Flags

( )  C. Analyzing the Results

( )  D. Overview of Network Scanning

Q44
During a review, the team identifies this concern: “Explore vulnerabilities per service/system: For each service and system version identified, check for known weaknesses.” Which topic should guide the response?

( )  A. TCP Communication Flags

( )  B. Analyzing the Results

( )  C. Overview of Network Scanning

( )  D. Types and Objectives of Scanning

Q45
Which chapter area includes the following principle or practice? “Research and locate potential exploits: Often done via a search engine — searching the OS and service/version to find public exploits that could be used against the system.”

( )  A. Analyzing the Results

( )  B. Overview of Network Scanning

( )  C. Types and Objectives of Scanning

( )  D. TCP Communication Flags

### Short Answer — Explain and Connect

Q46
In 1–2 sentences, explain Overview of Network Scanning and include one important detail.

____

Q47
In 1–2 sentences, explain Types and Objectives of Scanning and include one important detail.

____

Q48
In 1–2 sentences, explain TCP Communication Flags and include one important detail.

____

Q49
In 1–2 sentences, explain Scanning Techniques and include one important detail.

____

Q50
In 1–2 sentences, explain Countermeasures, Banner Grabbing & Network Diagrams and include one important detail.

____

Q51
In 1–2 sentences, explain Scanning Pen Testing and include one important detail.

____

Q52
In 1–2 sentences, explain Nmap — Network Mapper and include one important detail.

____

Q53
In 1–2 sentences, explain Other Scanning Tools and include one important detail.

____

Q54
In 1–2 sentences, explain Mapping the Network and include one important detail.

____

Q55
In 1–2 sentences, explain Analyzing the Results and include one important detail.

____

## Questions with answers (55)

Answer numbers count from 0, matching the numbered options.

### 1

- q: Which concept best matches this statement? “Scanning is the process of gathering additional, detailed information about a target by using highly complex and aggressive reconnaissance techniques — it is the natural next step after footprinting. Where footprinting answers "what does this organization look like from the outside," scanning answers "what is actually alive and listening on the network right now."”
- options: 
  0. Overview of Network Scanning
  1. Types and Objectives of Scanning
  2. TCP Communication Flags
  3. Scanning Techniques
- correct: 0
- why: Overview of Network Scanning is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Knocking on Every Door: The Art of Scanning.
- CORRECT ANSWER: Overview of Network Scanning

### 2

- q: During a review, the team identifies this concern: “Why this phase matters: The more information an attacker has about a target, the greater the chance of finding a security loophole and gaining unauthorized access. Scanning is where footprinting's "big picture" turns into concrete, attackable details: specific IPs, specific ports, specific services.” Which topic should guide the response?
- options: 
  0. Types and Objectives of Scanning
  1. TCP Communication Flags
  2. Scanning Techniques
  3. Overview of Network Scanning
- correct: 3
- why: Overview of Network Scanning is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Knocking on Every Door: The Art of Scanning.
- CORRECT ANSWER: Overview of Network Scanning

### 3

- q: Which chapter area includes the following principle or practice? “Discover exploitable communication channels on the target”
- options: 
  0. TCP Communication Flags
  1. Scanning Techniques
  2. Overview of Network Scanning
  3. Types and Objectives of Scanning
- correct: 2
- why: Overview of Network Scanning is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Knocking on Every Door: The Art of Scanning.
- CORRECT ANSWER: Overview of Network Scanning

### 4

- q: Which concept best matches this statement? “Probe as many "listeners" (open ports/services) as possible”
- options: 
  0. Scanning Techniques
  1. Overview of Network Scanning
  2. Types and Objectives of Scanning
  3. TCP Communication Flags
- correct: 1
- why: Overview of Network Scanning is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Knocking on Every Door: The Art of Scanning.
- CORRECT ANSWER: Overview of Network Scanning

### 5

- q: During a review, the team identifies this concern: “Keep track of which ones are responsive or useful to the attacker's specific goals” Which topic should guide the response?
- options: 
  0. Overview of Network Scanning
  1. Types and Objectives of Scanning
  2. TCP Communication Flags
  3. Scanning Techniques
- correct: 0
- why: Overview of Network Scanning is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Knocking on Every Door: The Art of Scanning.
- CORRECT ANSWER: Overview of Network Scanning

### 6

- q: Which chapter area includes the following principle or practice? “There are three broad categories of scanning, each answering a different question about the target.”
- options: 
  0. Overview of Network Scanning
  1. TCP Communication Flags
  2. Scanning Techniques
  3. Types and Objectives of Scanning
- correct: 3
- why: Types and Objectives of Scanning is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Knocking on Every Door: The Art of Scanning.
- CORRECT ANSWER: Types and Objectives of Scanning

### 7

- q: Which concept best matches this statement? “On OS fingerprinting: Port scanning doesn't just show "open" vs "closed" — the pattern of open ports and how the stack responds to crafted packets lets an attacker fingerprint the operating system itself, which then narrows down which known OS vulnerabilities to try.”
- options: 
  0. TCP Communication Flags
  1. Scanning Techniques
  2. Types and Objectives of Scanning
  3. Overview of Network Scanning
- correct: 2
- why: Types and Objectives of Scanning is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Knocking on Every Door: The Art of Scanning.
- CORRECT ANSWER: Types and Objectives of Scanning

### 8

- q: During a review, the team identifies this concern: “Port Scanning: Lists the open ports and services on a target by connecting to / probing TCP and UDP ports to see if a service is running or listening. Reveals the OS/architecture (OS fingerprinting), the running/listening services, and the specific application or version of a service.” Which topic should guide the response?
- options: 
  0. Scanning Techniques
  1. Types and Objectives of Scanning
  2. Overview of Network Scanning
  3. TCP Communication Flags
- correct: 1
- why: Types and Objectives of Scanning is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Knocking on Every Door: The Art of Scanning.
- CORRECT ANSWER: Types and Objectives of Scanning

### 9

- q: Which chapter area includes the following principle or practice? “Network Scanning: Lists the live hosts, IP addresses, and open ports on a network. Discovers which machines are actually "up," so the attacker knows the best means of entry into the system.”
- options: 
  0. Types and Objectives of Scanning
  1. Overview of Network Scanning
  2. TCP Communication Flags
  3. Scanning Techniques
- correct: 0
- why: Types and Objectives of Scanning is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Knocking on Every Door: The Art of Scanning.
- CORRECT ANSWER: Types and Objectives of Scanning

### 10

- q: Which concept best matches this statement? “Vulnerability Scanning: Shows the presence of known weaknesses. A vulnerability scanner = a scanning engine + a catalog of known-vulnerable files/exploits for a range of servers (e.g. looking for exposed backup files or directory-traversal exploits).”
- options: 
  0. Overview of Network Scanning
  1. TCP Communication Flags
  2. Scanning Techniques
  3. Types and Objectives of Scanning
- correct: 3
- why: Types and Objectives of Scanning is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Knocking on Every Door: The Art of Scanning.
- CORRECT ANSWER: Types and Objectives of Scanning

### 11

- q: During a review, the team identifies this concern: “The TCP header contains control flags that manage transmission of data across a TCP connection. There are six TCP flags total, and each one is exactly 1 bit — so the whole "Flags" section of the TCP header is 6 bits wide. When a flag's bit is set to "1," that flag is considered "on"/active.” Which topic should guide the response?
- options: 
  0. Types and Objectives of Scanning
  1. Scanning Techniques
  2. TCP Communication Flags
  3. Overview of Network Scanning
- correct: 2
- why: TCP Communication Flags is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Knocking on Every Door: The Art of Scanning.
- CORRECT ANSWER: TCP Communication Flags

### 12

- q: Which chapter area includes the following principle or practice? “The TCP 3-way handshake: Normal TCP connection establishment (implied by "TCP/IP Communication" and used constantly by scanners like Nmap) uses SYN and ACK together:”
- options: 
  0. Scanning Techniques
  1. TCP Communication Flags
  2. Overview of Network Scanning
  3. Types and Objectives of Scanning
- correct: 1
- why: TCP Communication Flags is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Knocking on Every Door: The Art of Scanning.
- CORRECT ANSWER: TCP Communication Flags

### 13

- q: Which concept best matches this statement? “Scanning is the process of gathering information about systems that are "alive" and responding on the network. Port scanning techniques help an attacker identify open ports on a target host; administrators use the same techniques defensively to verify their own security policies. The first step is always to check for live systems — only once live hosts are found does it make sense to hunt for open ports on them (since unnecessary open ports are exactly what attackers exploit to get in).”
- options: 
  0. Scanning Techniques
  1. Overview of Network Scanning
  2. Types and Objectives of Scanning
  3. TCP Communication Flags
- correct: 0
- why: Scanning Techniques is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Knocking on Every Door: The Art of Scanning.
- CORRECT ANSWER: Scanning Techniques

### 14

- q: During a review, the team identifies this concern: “Core concepts, distinctions, and defensive implications of Countermeasures, Banner Grabbing & Network Diagrams.” Which topic should guide the response?
- options: 
  0. Overview of Network Scanning
  1. Types and Objectives of Scanning
  2. TCP Communication Flags
  3. Countermeasures, Banner Grabbing & Network Diagrams
- correct: 3
- why: Countermeasures, Banner Grabbing & Network Diagrams is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Knocking on Every Door: The Art of Scanning.
- CORRECT ANSWER: Countermeasures, Banner Grabbing & Network Diagrams

### 15

- q: Which chapter area includes the following principle or practice? “Port Scanning Countermeasures: Defenders reduce their exposure to scanning by:”
- options: 
  0. Types and Objectives of Scanning
  1. TCP Communication Flags
  2. Countermeasures, Banner Grabbing & Network Diagrams
  3. Overview of Network Scanning
- correct: 2
- why: Countermeasures, Banner Grabbing & Network Diagrams is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Knocking on Every Door: The Art of Scanning.
- CORRECT ANSWER: Countermeasures, Banner Grabbing & Network Diagrams

### 16

- q: Which concept best matches this statement? “Banner Grabbing & OS Fingerprinting: Banner grabbing is the technique of connecting to an open service (e.g. via telnet or netcat to an FTP/HTTP/SMTP port) and reading the greeting text the service sends back — this banner often reveals the exact software name and version running.”
- options: 
  0. TCP Communication Flags
  1. Countermeasures, Banner Grabbing & Network Diagrams
  2. Overview of Network Scanning
  3. Types and Objectives of Scanning
- correct: 1
- why: Countermeasures, Banner Grabbing & Network Diagrams is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Knocking on Every Door: The Art of Scanning.
- CORRECT ANSWER: Countermeasures, Banner Grabbing & Network Diagrams

### 17

- q: During a review, the team identifies this concern: “Drawing Network Diagrams: Once live hosts, open ports, and services are known, the results are assembled into a network diagram — a visual map of the target infrastructure. This turns a pile of scan output into an at-a-glance picture of the attack surface: which hosts talk to which, where the perimeter is, and which devices look most vulnerable or valuable.” Which topic should guide the response?
- options: 
  0. Countermeasures, Banner Grabbing & Network Diagrams
  1. Overview of Network Scanning
  2. Types and Objectives of Scanning
  3. TCP Communication Flags
- correct: 0
- why: Countermeasures, Banner Grabbing & Network Diagrams is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Knocking on Every Door: The Art of Scanning.
- CORRECT ANSWER: Countermeasures, Banner Grabbing & Network Diagrams

### 18

- q: Which chapter area includes the following principle or practice? “Deploying properly configured firewalls to filter/drop unsolicited probe traffic”
- options: 
  0. Overview of Network Scanning
  1. Types and Objectives of Scanning
  2. TCP Communication Flags
  3. Countermeasures, Banner Grabbing & Network Diagrams
- correct: 3
- why: Countermeasures, Banner Grabbing & Network Diagrams is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Knocking on Every Door: The Art of Scanning.
- CORRECT ANSWER: Countermeasures, Banner Grabbing & Network Diagrams

### 19

- q: Which concept best matches this statement? “Running IDS/IPS to detect and block scan signatures (e.g. Xmas or NULL scans)”
- options: 
  0. Types and Objectives of Scanning
  1. TCP Communication Flags
  2. Countermeasures, Banner Grabbing & Network Diagrams
  3. Overview of Network Scanning
- correct: 2
- why: Countermeasures, Banner Grabbing & Network Diagrams is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Knocking on Every Door: The Art of Scanning.
- CORRECT ANSWER: Countermeasures, Banner Grabbing & Network Diagrams

### 20

- q: During a review, the team identifies this concern: “Disabling or removing unnecessary services and ports so there's nothing to find” Which topic should guide the response?
- options: 
  0. TCP Communication Flags
  1. Countermeasures, Banner Grabbing & Network Diagrams
  2. Overview of Network Scanning
  3. Types and Objectives of Scanning
- correct: 1
- why: Countermeasures, Banner Grabbing & Network Diagrams is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Knocking on Every Door: The Art of Scanning.
- CORRECT ANSWER: Countermeasures, Banner Grabbing & Network Diagrams

### 21

- q: Which chapter area includes the following principle or practice? “Actively monitoring network traffic and logs for scanning patterns”
- options: 
  0. Countermeasures, Banner Grabbing & Network Diagrams
  1. Overview of Network Scanning
  2. Types and Objectives of Scanning
  3. TCP Communication Flags
- correct: 0
- why: Countermeasures, Banner Grabbing & Network Diagrams is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Knocking on Every Door: The Art of Scanning.
- CORRECT ANSWER: Countermeasures, Banner Grabbing & Network Diagrams

### 22

- q: Which concept best matches this statement? “Configuring hosts to return misleading or generic banners so OS/service fingerprinting fails”
- options: 
  0. Overview of Network Scanning
  1. Types and Objectives of Scanning
  2. TCP Communication Flags
  3. Countermeasures, Banner Grabbing & Network Diagrams
- correct: 3
- why: Countermeasures, Banner Grabbing & Network Diagrams is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Knocking on Every Door: The Art of Scanning.
- CORRECT ANSWER: Countermeasures, Banner Grabbing & Network Diagrams

### 23

- q: During a review, the team identifies this concern: “Scanning pen testing applies the standard penetration-testing methodology specifically to the scanning phase: it isn't just "run a tool," it's a structured process of checking live systems, enumerating ports/services, fingerprinting the OS, identifying vulnerabilities, and documenting everything found — always within the authorized scope of the engagement.” Which topic should guide the response?
- options: 
  0. Types and Objectives of Scanning
  1. TCP Communication Flags
  2. Scanning Pen Testing
  3. Overview of Network Scanning
- correct: 2
- why: Scanning Pen Testing is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Knocking on Every Door: The Art of Scanning.
- CORRECT ANSWER: Scanning Pen Testing

### 24

- q: Which chapter area includes the following principle or practice? “Check for live systems: Confirm which hosts in the target range actually respond (ICMP/ping sweep or TCP-based host discovery).”
- options: 
  0. TCP Communication Flags
  1. Scanning Pen Testing
  2. Overview of Network Scanning
  3. Types and Objectives of Scanning
- correct: 1
- why: Scanning Pen Testing is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Knocking on Every Door: The Art of Scanning.
- CORRECT ANSWER: Scanning Pen Testing

### 25

- q: Which concept best matches this statement? “Check for open ports: Run port scans against each live host to enumerate open, closed, and filtered ports.”
- options: 
  0. Scanning Pen Testing
  1. Overview of Network Scanning
  2. Types and Objectives of Scanning
  3. TCP Communication Flags
- correct: 0
- why: Scanning Pen Testing is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Knocking on Every Door: The Art of Scanning.
- CORRECT ANSWER: Scanning Pen Testing

### 26

- q: During a review, the team identifies this concern: “Fingerprint services and OS: Grab banners and analyze stack responses to identify exact service versions and the operating system.” Which topic should guide the response?
- options: 
  0. Overview of Network Scanning
  1. Types and Objectives of Scanning
  2. TCP Communication Flags
  3. Scanning Pen Testing
- correct: 3
- why: Scanning Pen Testing is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Knocking on Every Door: The Art of Scanning.
- CORRECT ANSWER: Scanning Pen Testing

### 27

- q: Which chapter area includes the following principle or practice? “Scan for vulnerabilities: Match discovered services/versions against known vulnerability catalogs.”
- options: 
  0. Types and Objectives of Scanning
  1. TCP Communication Flags
  2. Scanning Pen Testing
  3. Overview of Network Scanning
- correct: 2
- why: Scanning Pen Testing is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Knocking on Every Door: The Art of Scanning.
- CORRECT ANSWER: Scanning Pen Testing

### 28

- q: Which concept best matches this statement? “Draw the network diagram & document: Compile findings into a network map and a report to hand off to the exploitation phase (or the client, in a legitimate pentest).”
- options: 
  0. TCP Communication Flags
  1. Scanning Pen Testing
  2. Overview of Network Scanning
  3. Types and Objectives of Scanning
- correct: 1
- why: Scanning Pen Testing is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Knocking on Every Door: The Art of Scanning.
- CORRECT ANSWER: Scanning Pen Testing

### 29

- q: During a review, the team identifies this concern: “Nmap is one of the most widely used security tools in existence. It's a port scanner capable of performing many different scan types (TCP connect, SYN stealth, UDP, Xmas, ACK, and more — all the techniques covered above can be invoked as Nmap flags). It runs on Windows, Linux, macOS, and other platforms, and is available both as a command-line application and through its graphical front-end, Zenmap .” Which topic should guide the response?
- options: 
  0. Nmap — Network Mapper
  1. Overview of Network Scanning
  2. Types and Objectives of Scanning
  3. TCP Communication Flags
- correct: 0
- why: Nmap — Network Mapper is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Knocking on Every Door: The Art of Scanning.
- CORRECT ANSWER: Nmap — Network Mapper

### 30

- q: Which chapter area includes the following principle or practice? “Using Nmap: the three port states: Every port Nmap probes is reported in exactly one of three states:”
- options: 
  0. Overview of Network Scanning
  1. Types and Objectives of Scanning
  2. TCP Communication Flags
  3. Nmap — Network Mapper
- correct: 3
- why: Nmap — Network Mapper is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Knocking on Every Door: The Art of Scanning.
- CORRECT ANSWER: Nmap — Network Mapper

### 31

- q: Which concept best matches this statement? “Open: The target device is actively accepting connections on this port — a service is listening.”
- options: 
  0. Types and Objectives of Scanning
  1. TCP Communication Flags
  2. Nmap — Network Mapper
  3. Overview of Network Scanning
- correct: 2
- why: Nmap — Network Mapper is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Knocking on Every Door: The Art of Scanning.
- CORRECT ANSWER: Nmap — Network Mapper

### 32

- q: During a review, the team identifies this concern: “Closed: The port is reachable but is not listening or accepting connections — no service is bound to it.” Which topic should guide the response?
- options: 
  0. TCP Communication Flags
  1. Nmap — Network Mapper
  2. Overview of Network Scanning
  3. Types and Objectives of Scanning
- correct: 1
- why: Nmap — Network Mapper is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Knocking on Every Door: The Art of Scanning.
- CORRECT ANSWER: Nmap — Network Mapper

### 33

- q: Which chapter area includes the following principle or practice? “Filtered: A firewall, filter, or other network device is monitoring the port and preventing Nmap from fully determining its true status.”
- options: 
  0. Nmap — Network Mapper
  1. Overview of Network Scanning
  2. Types and Objectives of Scanning
  3. TCP Communication Flags
- correct: 0
- why: Nmap — Network Mapper is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Knocking on Every Door: The Art of Scanning.
- CORRECT ANSWER: Nmap — Network Mapper

### 34

- q: Which concept best matches this statement? “Core concepts, distinctions, and defensive implications of Other Scanning Tools.”
- options: 
  0. Overview of Network Scanning
  1. Types and Objectives of Scanning
  2. TCP Communication Flags
  3. Other Scanning Tools
- correct: 3
- why: Other Scanning Tools is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Knocking on Every Door: The Art of Scanning.
- CORRECT ANSWER: Other Scanning Tools

### 35

- q: During a review, the team identifies this concern: “SuperScan: A Windows-based port scanner designed to scan TCP and UDP ports, perform ping scans, run Whois queries, and use Traceroute — an all-in-one GUI recon tool.” Which topic should guide the response?
- options: 
  0. Types and Objectives of Scanning
  1. TCP Communication Flags
  2. Other Scanning Tools
  3. Overview of Network Scanning
- correct: 2
- why: Other Scanning Tools is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Knocking on Every Door: The Art of Scanning.
- CORRECT ANSWER: Other Scanning Tools

### 36

- q: Which chapter area includes the following principle or practice? “Scanrand: Scans a single host or very large networks. Uses stateless scanning to scan ports in parallel, making it extremely fast when huge numbers of IP addresses need to be scanned quickly.”
- options: 
  0. TCP Communication Flags
  1. Other Scanning Tools
  2. Overview of Network Scanning
  3. Types and Objectives of Scanning
- correct: 1
- why: Other Scanning Tools is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Knocking on Every Door: The Art of Scanning.
- CORRECT ANSWER: Other Scanning Tools

### 37

- q: Which concept best matches this statement? “THC-Amap: "The Hacker's Choice — Another Mapper." Stores a library of normal protocol responses to elicit replies from encrypted/obfuscated services, letting it find services that have been moved off their standard ports.”
- options: 
  0. Other Scanning Tools
  1. Overview of Network Scanning
  2. Types and Objectives of Scanning
  3. TCP Communication Flags
- correct: 0
- why: Other Scanning Tools is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Knocking on Every Door: The Art of Scanning.
- CORRECT ANSWER: Other Scanning Tools

### 38

- q: During a review, the team identifies this concern: “The end goal of scanning is a network diagram that shows vulnerable or potentially vulnerable devices on the target network. This can be done with automated tools or the old-fashioned way.” Which topic should guide the response?
- options: 
  0. Overview of Network Scanning
  1. Types and Objectives of Scanning
  2. TCP Communication Flags
  3. Mapping the Network
- correct: 3
- why: Mapping the Network is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Knocking on Every Door: The Art of Scanning.
- CORRECT ANSWER: Mapping the Network

### 39

- q: Which chapter area includes the following principle or practice? “The end goal of scanning is a network diagram that shows vulnerable or potentially vulnerable devices on the target network. This can be done with automated tools or the old-fashioned way.”
- options: 
  0. Types and Objectives of Scanning
  1. TCP Communication Flags
  2. Mapping the Network
  3. Overview of Network Scanning
- correct: 2
- why: Mapping the Network is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Knocking on Every Door: The Art of Scanning.
- CORRECT ANSWER: Mapping the Network

### 40

- q: Which concept best matches this statement? “SolarWinds, Auvik, Open-AudIT, The Dude, Angry IP Scanner, Spiceworks Map IT, and Network Notepad — these auto-discover devices and render a visual topology.”
- options: 
  0. TCP Communication Flags
  1. Mapping the Network
  2. Overview of Network Scanning
  3. Types and Objectives of Scanning
- correct: 1
- why: Mapping the Network is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Knocking on Every Door: The Art of Scanning.
- CORRECT ANSWER: Mapping the Network

### 41

- q: During a review, the team identifies this concern: “Recording discovered info by hand in a notebook or spreadsheet — slower, but useful when tooling isn't available or a lightweight record is enough.” Which topic should guide the response?
- options: 
  0. Mapping the Network
  1. Overview of Network Scanning
  2. Types and Objectives of Scanning
  3. TCP Communication Flags
- correct: 0
- why: Mapping the Network is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Knocking on Every Door: The Art of Scanning.
- CORRECT ANSWER: Mapping the Network

### 42

- q: Which chapter area includes the following principle or practice? “Raw scan output is only useful once it's interpreted. The slides describe a simple 3-step analysis process:”
- options: 
  0. Overview of Network Scanning
  1. Types and Objectives of Scanning
  2. TCP Communication Flags
  3. Analyzing the Results
- correct: 3
- why: Analyzing the Results is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Knocking on Every Door: The Art of Scanning.
- CORRECT ANSWER: Analyzing the Results

### 43

- q: Which concept best matches this statement? “Analyze the revealed services: Look at exactly which services were found running on each live host.”
- options: 
  0. Types and Objectives of Scanning
  1. TCP Communication Flags
  2. Analyzing the Results
  3. Overview of Network Scanning
- correct: 2
- why: Analyzing the Results is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Knocking on Every Door: The Art of Scanning.
- CORRECT ANSWER: Analyzing the Results

### 44

- q: During a review, the team identifies this concern: “Explore vulnerabilities per service/system: For each service and system version identified, check for known weaknesses.” Which topic should guide the response?
- options: 
  0. TCP Communication Flags
  1. Analyzing the Results
  2. Overview of Network Scanning
  3. Types and Objectives of Scanning
- correct: 1
- why: Analyzing the Results is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Knocking on Every Door: The Art of Scanning.
- CORRECT ANSWER: Analyzing the Results

### 45

- q: Which chapter area includes the following principle or practice? “Research and locate potential exploits: Often done via a search engine — searching the OS and service/version to find public exploits that could be used against the system.”
- options: 
  0. Analyzing the Results
  1. Overview of Network Scanning
  2. Types and Objectives of Scanning
  3. TCP Communication Flags
- correct: 0
- why: Analyzing the Results is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within Knocking on Every Door: The Art of Scanning.
- CORRECT ANSWER: Analyzing the Results

### 46

- q: In 1–2 sentences, explain Overview of Network Scanning and include one important detail.
- keywords: overview of network scanning | scanning | process | gathering
- answer: Scanning is the process of gathering additional, detailed information about a target by using highly complex and aggressive reconnaissance techniques — it is the natural next step after footprinting. Where footprinting answers "what does this organization look like from the outside," scanning answers "what is actually alive and listening on the network right now."

### 47

- q: In 1–2 sentences, explain Types and Objectives of Scanning and include one important detail.
- keywords: types and objectives of scanning | there | three | broad
- answer: There are three broad categories of scanning, each answering a different question about the target.

### 48

- q: In 1–2 sentences, explain TCP Communication Flags and include one important detail.
- keywords: tcp communication flags | header | contains | control
- answer: The TCP header contains control flags that manage transmission of data across a TCP connection. There are six TCP flags total, and each one is exactly 1 bit — so the whole "Flags" section of the TCP header is 6 bits wide. When a flag's bit is set to "1," that flag is considered "on"/active.

### 49

- q: In 1–2 sentences, explain Scanning Techniques and include one important detail.
- keywords: scanning techniques | scanning | process | gathering
- answer: Scanning is the process of gathering information about systems that are "alive" and responding on the network. Port scanning techniques help an attacker identify open ports on a target host; administrators use the same techniques defensively to verify their own security policies. The first step is always to check for live systems — only once live hosts are found does it make sense to hunt for open ports on them (since unnecessary open ports are exactly what attackers exploit to get in).

### 50

- q: In 1–2 sentences, explain Countermeasures, Banner Grabbing & Network Diagrams and include one important detail.
- keywords: countermeasures, banner grabbing & network diagrams | concepts | distinctions | defensive
- answer: Core concepts, distinctions, and defensive implications of Countermeasures, Banner Grabbing & Network Diagrams.

### 51

- q: In 1–2 sentences, explain Scanning Pen Testing and include one important detail.
- keywords: scanning pen testing | scanning | testing | applies
- answer: Scanning pen testing applies the standard penetration-testing methodology specifically to the scanning phase: it isn't just "run a tool," it's a structured process of checking live systems, enumerating ports/services, fingerprinting the OS, identifying vulnerabilities, and documenting everything found — always within the authorized scope of the engagement.

### 52

- q: In 1–2 sentences, explain Nmap — Network Mapper and include one important detail.
- keywords: nmap — network mapper | widely | security | tools
- answer: Nmap is one of the most widely used security tools in existence. It's a port scanner capable of performing many different scan types (TCP connect, SYN stealth, UDP, Xmas, ACK, and more — all the techniques covered above can be invoked as Nmap flags). It runs on Windows, Linux, macOS, and other platforms, and is available both as a command-line application and through its graphical front-end, Zenmap .

### 53

- q: In 1–2 sentences, explain Other Scanning Tools and include one important detail.
- keywords: other scanning tools | concepts | distinctions | defensive
- answer: Core concepts, distinctions, and defensive implications of Other Scanning Tools.

### 54

- q: In 1–2 sentences, explain Mapping the Network and include one important detail.
- keywords: mapping the network | scanning | network | diagram
- answer: The end goal of scanning is a network diagram that shows vulnerable or potentially vulnerable devices on the target network. This can be done with automated tools or the old-fashioned way.

### 55

- q: In 1–2 sentences, explain Analyzing the Results and include one important detail.
- keywords: analyzing the results | output | useful | interpreted
- answer: Raw scan output is only useful once it's interpreted. The slides describe a simple 3-step analysis process:
