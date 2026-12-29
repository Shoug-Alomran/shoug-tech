# CYS405 · Quiz 2 · Version 2 — Past Paper

Course: CYS405  
Source: docs/academics/cybersecurity/cys405/exams/12-past-quiz-2-version-2/past-quiz-2-version-2.html

## Paper

REAL PAST PAPER · AS PRINTED

### Quiz 2 · Version 2

 Chapter 4 Enumeration and Chapter 5 Vulnerability Analysis (plus banner grabbing from Chapter 3). The options are in the printed order and the answers are the ones marked on the paper. Submit for instant grading; every question has an explanation.

 20 questions20 MCQ20 points30 minutes

### Multiple Choice

Q1
Which of the following is a correctly formed LDAP Distinguished Name (DN)?

( )  A. dc=com, dc=example, ou=People, uid=jsmith

( )  B. uid=jsmith, ou=People, dc=example, dc=com

( )  C. uid=jsmith; ou=People; dc=example; dc=com

( )  D. uid=jsmith, ou=People, o=example.com

Q2
What does TFTP stand for, and on which transport/port does it run?

( )  A. Transfer File Transport Protocol, TCP 21

( )  B. Trivial File Transfer Protocol, UDP 69

( )  C. Text File Transfer Protocol, TCP 69

( )  D. Trusted File Transfer Protocol, UDP 21

Q3
What does the Unix/Linux 'finger' command enumerate?

( )  A. Open TCP ports only

( )  B. Users and hosts, including home directory, login and idle times, and office location

( )  C. SMB shares on Windows hosts

( )  D. DNS subdomains

Q4
How does a vulnerability scanner fundamentally determine what is running and what is weak on a target?

( )  A. It reads the target's source code directly

( )  B. It sends data to the target and analyses the response ('fingerprint')

( )  C. It relies only on the target's DNS records

( )  D. It physically inspects the hardware

Q5
Among the four vulnerability scan-result outcomes, which is considered the most dangerous?

( )  A. True positive

( )  B. False positive

( )  C. False negative

( )  D. True negative

Q6
A finding has the CVSS v3.1 vector AV:N/AC:L/PR:N/UI:N/S:U/C:H/I:H/A:H (Base 9.8). Which reading of that vector is correct?

( )  A. It needs local access and admin privileges, but fully compromises confidentiality, integrity and availability

( )  B. It is remotely exploitable with low complexity, needs no privileges and no user interaction, with high impact to confidentiality, integrity and availability

( )  C. It is only exploitable physically, which is why the score is so high

( )  D. It requires user interaction and high attack complexity, so the score reflects difficulty

Q7
In CVSS, an Attack Vector (AV) of 'Network' indicates what, and why does it raise the score?

( )  A. The attacker must physically touch the device; it lowers the score

( )  B. The flaw is remotely exploitable, potentially across the Internet; greater reach raises the score

( )  C. The attack works only on the local LAN segment; it has no effect on score

( )  D. The attacker needs admin privileges first; it lowers the score

Q8
A network administrator deploys new switches but never changes the vendor's built-in admin password. Which vulnerability category is this?

( )  A. Buffer overflow

( )  B. Design flaw

( )  C. Default installation / default password

( )  D. Process-based vulnerability

Q9
What does CVSS stand for, and what is its score range?

( )  A. Common Vulnerability Scoring System, 0 to 10

( )  B. Critical Vulnerability Severity Scale, 1 to 100

( )  C. Cyber Vulnerability Security Standard, 0 to 5

( )  D. Common Vulnerability Scoring System, 0 to 9

Q10
Two scans are run against the same server: one active and uncredentialed from the network, one active and credentialed on the host. The credentialed scan reports several missing OS patches that the uncredentialed scan did not. What best explains this?

( )  A. The uncredentialed scan was passive, so it saw nothing

( )  B. Missing-patch and local-config details are visible only from inside the host, which the credentialed scan can read

( )  C. The credentialed scan produced false positives that the uncredentialed scan correctly avoided

( )  D. The network scan was blocked by a firewall, so it returned no results at all

Q11
Which port does SMTP use for mail server to mail server delivery?

( )  A. TCP 21

( )  B. TCP 25

( )  C. UDP 69

( )  D. TCP 389

Q12
What does the Domain Name System (DNS) primarily do?

( )  A. Encrypts network traffic

( )  B. Translates domain names to IP addresses

( )  C. Synchronizes system clocks

( )  D. Translates domain names to MAC addresses

Q13
What does LDAP primarily provide access to in a Windows environment?

( )  A. Email mailboxes

( )  B. Directory services such as Active Directory

( )  C. Printer spools

( )  D. Network time sources

Q14
What is a 'null user' in the context of a null session attack?

( )  A. A disabled administrator account

( )  B. A pseudo-account with no username and no password

( )  C. A guest account with a default password

( )  D. A service account used by the OS kernel

Q15
What does SNMP stand for?

( )  A. Secure Network Messaging Protocol

( )  B. Simple Network Management Protocol

( )  C. System Network Monitoring Program

( )  D. Standard Node Management Protocol

Q16
Which nbtstat command retrieves the NetBIOS name table of a remote computer (the primary enumeration command)?

( )  A. nbtstat -c

( )  B. nbtstat -n

( )  C. nbtstat -a <IP>

( )  D. nbtstat -r

Q17
Which SMTP command expands a mailing list to reveal its members' addresses?

( )  A. VRFY

( )  B. EXPN

( )  C. RCPT TO

( )  D. HELO

Q18
What does banner grabbing with a tool such as netcat primarily reveal?

( )  A. User password hashes

( )  B. Server software type and version

( )  C. The DNS zone file

( )  D. SNMP community strings

Q19
Which protocol is used to synchronize the system clocks of networked computers?

( )  A. SNMP

( )  B. NTP

( )  C. SMTP

( )  D. NFS

Q20
What information does the 16th character of a NetBIOS name reveal?

( )  A. The length of the hostname

( )  B. The service or name record type running on the host

( )  C. The MAC address of the adapter

( )  D. The IP subnet mask

## Questions with answers (20)

Answer numbers count from 0, matching the numbered options.

### 1

- ch: Ch 4
- q: Which of the following is a correctly formed LDAP Distinguished Name (DN)?
- options: 
  0. dc=com, dc=example, ou=People, uid=jsmith
  1. uid=jsmith, ou=People, dc=example, dc=com
  2. uid=jsmith; ou=People; dc=example; dc=com
  3. uid=jsmith, ou=People, o=example.com
- correct: 1
- why: A DN is read from the most specific part to the most general: the entry itself (uid=jsmith), then its container (ou=People), then the domain split into dc= parts (dc=example, dc=com), separated by commas. A is in reverse order, C uses semicolons instead of commas, and D puts the whole domain into a single o= value instead of the dc= components that directory services such as Active Directory use.
- CORRECT ANSWER: uid=jsmith, ou=People, dc=example, dc=com

### 2

- ch: Ch 4
- q: What does TFTP stand for, and on which transport/port does it run?
- options: 
  0. Transfer File Transport Protocol, TCP 21
  1. Trivial File Transfer Protocol, UDP 69
  2. Text File Transfer Protocol, TCP 69
  3. Trusted File Transfer Protocol, UDP 21
- correct: 1
- why: TFTP is the Trivial File Transfer Protocol on UDP 69. It has no login at all, which is why it matters for enumeration: an open TFTP server can hand out files such as router configs to anyone. TCP 21 is FTP, a different protocol.
- CORRECT ANSWER: Trivial File Transfer Protocol, UDP 69

### 3

- ch: Ch 4
- q: What does the Unix/Linux 'finger' command enumerate?
- options: 
  0. Open TCP ports only
  1. Users and hosts, including home directory, login and idle times, and office location
  2. SMB shares on Windows hosts
  3. DNS subdomains
- correct: 1
- why: finger enumerates the user and the host: the user's home directory, login time, idle times, office location and when they last received or read mail (slide 26, e.g. finger -l user@target). Ports come from a port scanner, SMB shares from NetBIOS/SMB tools, and subdomains from DNS enumeration.
- CORRECT ANSWER: Users and hosts, including home directory, login and idle times, and office location

### 4

- ch: Ch 5
- q: How does a vulnerability scanner fundamentally determine what is running and what is weak on a target?
- options: 
  0. It reads the target's source code directly
  1. It sends data to the target and analyses the response ('fingerprint')
  2. It relies only on the target's DNS records
  3. It physically inspects the hardware
- correct: 1
- why: A scanner probes the target and compares the replies with the signatures of known software versions (fingerprinting), then looks those versions up in its database of known vulnerabilities. It never sees source code.
- CORRECT ANSWER: It sends data to the target and analyses the response ('fingerprint')

### 5

- ch: Ch 5
- q: Among the four vulnerability scan-result outcomes, which is considered the most dangerous?
- options: True positive | False positive | False negative | True negative
- correct: 2
- why: A false negative means a real vulnerability exists but the scanner reported nothing, so nobody fixes it and the organization feels safe. A false positive only wastes time checking a problem that is not there.
- CORRECT ANSWER: False negative

### 6

- ch: Ch 5
- q: A finding has the CVSS v3.1 vector AV:N/AC:L/PR:N/UI:N/S:U/C:H/I:H/A:H (Base 9.8). Which reading of that vector is correct?
- options: 
  0. It needs local access and admin privileges, but fully compromises confidentiality, integrity and availability
  1. It is remotely exploitable with low complexity, needs no privileges and no user interaction, with high impact to confidentiality, integrity and availability
  2. It is only exploitable physically, which is why the score is so high
  3. It requires user interaction and high attack complexity, so the score reflects difficulty
- correct: 1
- why: Read each pair: AV:N = Network (remote), AC:L = Low complexity, PR:N = No privileges, UI:N = No user interaction, S:U = Scope unchanged, and C:H/I:H/A:H = High impact on all three. Easy to reach, easy to do and fully damaging is exactly why the score is near the maximum.
- CORRECT ANSWER: It is remotely exploitable with low complexity, needs no privileges and no user interaction, with high impact to confidentiality, integrity and availability

### 7

- ch: Ch 5
- q: In CVSS, an Attack Vector (AV) of 'Network' indicates what, and why does it raise the score?
- options: 
  0. The attacker must physically touch the device; it lowers the score
  1. The flaw is remotely exploitable, potentially across the Internet; greater reach raises the score
  2. The attack works only on the local LAN segment; it has no effect on score
  3. The attacker needs admin privileges first; it lowers the score
- correct: 1
- why: The AV values from widest to narrowest are Network, Adjacent, Local and Physical. Network means anyone who can reach the system over the Internet could attack it, so it gives the highest score. Local LAN only is Adjacent; touching the device is Physical; needing admin rights is the separate Privileges Required metric.
- CORRECT ANSWER: The flaw is remotely exploitable, potentially across the Internet; greater reach raises the score

### 8

- ch: Ch 5
- q: A network administrator deploys new switches but never changes the vendor's built-in admin password. Which vulnerability category is this?
- options: 
  0. Buffer overflow
  1. Design flaw
  2. Default installation / default password
  3. Process-based vulnerability
- correct: 2
- why: Vendors ship devices with known factory passwords that are published in manuals and online lists. Leaving them unchanged is the default installation / default password category: no bug in the code is needed.
- CORRECT ANSWER: Default installation / default password

### 9

- ch: Ch 5
- q: What does CVSS stand for, and what is its score range?
- options: 
  0. Common Vulnerability Scoring System, 0 to 10
  1. Critical Vulnerability Severity Scale, 1 to 100
  2. Cyber Vulnerability Security Standard, 0 to 5
  3. Common Vulnerability Scoring System, 0 to 9
- correct: 0
- why: CVSS is the Common Vulnerability Scoring System, and scores run from 0.0 to 10.0 (9.0 and above is Critical). D has the right name but the wrong range.
- CORRECT ANSWER: Common Vulnerability Scoring System, 0 to 10

### 10

- ch: Ch 5
- q: Two scans are run against the same server: one active and uncredentialed from the network, one active and credentialed on the host. The credentialed scan reports several missing OS patches that the uncredentialed scan did not. What best explains this?
- options: 
  0. The uncredentialed scan was passive, so it saw nothing
  1. Missing-patch and local-config details are visible only from inside the host, which the credentialed scan can read
  2. The credentialed scan produced false positives that the uncredentialed scan correctly avoided
  3. The network scan was blocked by a firewall, so it returned no results at all
- correct: 1
- why: A credentialed scan logs in and reads the installed packages, registry and settings directly, so it can list missing patches. From the network, a scanner only sees what services reveal. Both scans were active, and the uncredentialed one did return results, so A and D do not fit.
- CORRECT ANSWER: Missing-patch and local-config details are visible only from inside the host, which the credentialed scan can read

### 11

- ch: Ch 4
- q: Which port does SMTP use for mail server to mail server delivery?
- options: TCP 21 | TCP 25 | UDP 69 | TCP 389
- correct: 1
- why: SMTP uses TCP 25 between mail servers (slides 21–22). TCP 21 is FTP, UDP 69 is TFTP and TCP 389 is LDAP.
- CORRECT ANSWER: TCP 25

### 12

- ch: Ch 4
- q: What does the Domain Name System (DNS) primarily do?
- options: 
  0. Encrypts network traffic
  1. Translates domain names to IP addresses
  2. Synchronizes system clocks
  3. Translates domain names to MAC addresses
- correct: 1
- why: DNS turns names such as example.com into IP addresses (queries on UDP 53, zone transfers on TCP 53). Clock sync is NTP, and IP-to-MAC mapping is ARP, not DNS.
- CORRECT ANSWER: Translates domain names to IP addresses

### 13

- ch: Ch 4
- q: What does LDAP primarily provide access to in a Windows environment?
- options: 
  0. Email mailboxes
  1. Directory services such as Active Directory
  2. Printer spools
  3. Network time sources
- correct: 1
- why: LDAP lets applications read directory listings from directory services such as Active Directory, on TCP/UDP 389. Querying it anonymously can reveal usernames, groups and other AD objects.
- CORRECT ANSWER: Directory services such as Active Directory

### 14

- ch: Ch 4
- q: What is a 'null user' in the context of a null session attack?
- options: 
  0. A disabled administrator account
  1. A pseudo-account with no username and no password
  2. A guest account with a default password
  3. A service account used by the OS kernel
- correct: 1
- why: A null session is an anonymous connection to the Windows IPC$ share with an empty username and empty password. Through it an attacker can list users, groups, shares and SIDs (slide 23).
- CORRECT ANSWER: A pseudo-account with no username and no password

### 15

- ch: Ch 4
- q: What does SNMP stand for?
- options: 
  0. Secure Network Messaging Protocol
  1. Simple Network Management Protocol
  2. System Network Monitoring Program
  3. Standard Node Management Protocol
- correct: 1
- why: SNMP is the Simple Network Management Protocol (UDP 161, traps on 162). Its community strings act as passwords, and the default 'public' often lets attackers read device details.
- CORRECT ANSWER: Simple Network Management Protocol

### 16

- ch: Ch 4
- q: Which nbtstat command retrieves the NetBIOS name table of a remote computer (the primary enumeration command)?
- options: nbtstat -c | nbtstat -n | nbtstat -a <IP> | nbtstat -r
- correct: 2
- why: nbtstat -a gets the name table of a remote machine (slide 12). -c shows the local name cache, -n the local names and -r name-resolution statistics. In Windows itself, -a takes a computer name and capital -A takes an IP address; the slide and the quiz write it as -a <IP>.
- CORRECT ANSWER: nbtstat -a <IP>

### 17

- ch: Ch 4
- q: Which SMTP command expands a mailing list to reveal its members' addresses?
- options: VRFY | EXPN | RCPT TO | HELO
- correct: 1
- why: EXPN (expand) returns the members of a mailing list. VRFY checks whether one user exists, RCPT TO names a recipient (and can also be used to test addresses), and HELO only greets the server.
- CORRECT ANSWER: EXPN

### 18

- ch: Ch 3
- q: What does banner grabbing with a tool such as netcat primarily reveal?
- options: 
  0. User password hashes
  1. Server software type and version
  2. The DNS zone file
  3. SNMP community strings
- correct: 1
- why: Connecting to an open port (e.g. nc target 80) makes many services announce themselves in a greeting banner, which gives the software name and version. The attacker then looks up vulnerabilities for that exact version.
- CORRECT ANSWER: Server software type and version

### 19

- ch: Ch 4
- q: Which protocol is used to synchronize the system clocks of networked computers?
- options: SNMP | NTP | SMTP | NFS
- correct: 1
- why: NTP, the Network Time Protocol (UDP 123), keeps clocks in sync. Enumerating an NTP server can reveal the hosts connected to it and their IP addresses (slide 18).
- CORRECT ANSWER: NTP

### 20

- ch: Ch 4
- q: What information does the 16th character of a NetBIOS name reveal?
- options: 
  0. The length of the hostname
  1. The service or name record type running on the host
  2. The MAC address of the adapter
  3. The IP subnet mask
- correct: 1
- why: A NetBIOS name is 16 characters: 15 for the device name and the 16th reserved for the service or name record type, e.g. <00> for the workstation service and <20> for the file server service (slides 9 and 11).
- CORRECT ANSWER: The service or name record type running on the host
