"""CYS405 Quiz 2 (Version 2): a real past paper, transcribed from photos on 2026-12-26.

Options are kept in the printed A–D order, and the answers are the ones marked on the paper. Each question names
the old annotated deck and slide it belongs to (PLACES), so add_cys405_past_papers.py can put it on that slide.
"""

PAPER = {
    'folder': '12-past-quiz-2-version-2',
    'file': 'past-quiz-2-version-2',
    'label': 'Quiz 2 (Version 2)',
    'title': 'Quiz 2 · Version 2',
    'scope': 'Chapter 4 Enumeration and Chapter 5 Vulnerability Analysis (plus banner grabbing from Chapter 3)',
    'minutes': 30,
}

# (question, [A, B, C, D], correct index, explanation, (deck key, slide))
QUESTIONS = [
    ("Which of the following is a correctly formed LDAP Distinguished Name (DN)?",
     ["dc=com, dc=example, ou=People, uid=jsmith", "uid=jsmith, ou=People, dc=example, dc=com",
      "uid=jsmith; ou=People; dc=example; dc=com", "uid=jsmith, ou=People, o=example.com"], 1,
     "A DN is read from the most specific part to the most general: the entry itself (uid=jsmith), then its "
     "container (ou=People), then the domain split into dc= parts (dc=example, dc=com), separated by commas. "
     "A is in reverse order, C uses semicolons instead of commas, and D puts the whole domain into a single o= value "
     "instead of the dc= components that directory services such as Active Directory use.", ('d04', 17)),
    ("What does TFTP stand for, and on which transport/port does it run?",
     ["Transfer File Transport Protocol, TCP 21", "Trivial File Transfer Protocol, UDP 69",
      "Text File Transfer Protocol, TCP 69", "Trusted File Transfer Protocol, UDP 21"], 1,
     "TFTP is the Trivial File Transfer Protocol on UDP 69. It has no login at all, which is why it matters for "
     "enumeration: an open TFTP server can hand out files such as router configs to anyone. TCP 21 is FTP, a different protocol.",
     ('d04', 22)),
    ("What does the Unix/Linux 'finger' command enumerate?",
     ["Open TCP ports only", "Users and hosts, including home directory, login and idle times, and office location",
      "SMB shares on Windows hosts", "DNS subdomains"], 1,
     "finger enumerates the user and the host: the user's home directory, login time, idle times, office location and "
     "when they last received or read mail (slide 26, e.g. finger -l user@target). Ports come from a port scanner, "
     "SMB shares from NetBIOS/SMB tools, and subdomains from DNS enumeration.", ('d04', 26)),
    ("How does a vulnerability scanner fundamentally determine what is running and what is weak on a target?",
     ["It reads the target's source code directly", "It sends data to the target and analyses the response ('fingerprint')",
      "It relies only on the target's DNS records", "It physically inspects the hardware"], 1,
     "A scanner probes the target and compares the replies with the signatures of known software versions "
     "(fingerprinting), then looks those versions up in its database of known vulnerabilities. It never sees source code.",
     ('d05', 31)),
    ("Among the four vulnerability scan-result outcomes, which is considered the most dangerous?",
     ["True positive", "False positive", "False negative", "True negative"], 2,
     "A false negative means a real vulnerability exists but the scanner reported nothing, so nobody fixes it and the "
     "organization feels safe. A false positive only wastes time checking a problem that is not there.", ('d05', 32)),
    ("A finding has the CVSS v3.1 vector AV:N/AC:L/PR:N/UI:N/S:U/C:H/I:H/A:H (Base 9.8). Which reading of that vector is correct?",
     ["It needs local access and admin privileges, but fully compromises confidentiality, integrity and availability",
      "It is remotely exploitable with low complexity, needs no privileges and no user interaction, with high impact to confidentiality, integrity and availability",
      "It is only exploitable physically, which is why the score is so high",
      "It requires user interaction and high attack complexity, so the score reflects difficulty"], 1,
     "Read each pair: AV:N = Network (remote), AC:L = Low complexity, PR:N = No privileges, UI:N = No user interaction, "
     "S:U = Scope unchanged, and C:H/I:H/A:H = High impact on all three. Easy to reach, easy to do and fully damaging is "
     "exactly why the score is near the maximum.", ('d05', 40)),
    ("In CVSS, an Attack Vector (AV) of 'Network' indicates what, and why does it raise the score?",
     ["The attacker must physically touch the device; it lowers the score",
      "The flaw is remotely exploitable, potentially across the Internet; greater reach raises the score",
      "The attack works only on the local LAN segment; it has no effect on score",
      "The attacker needs admin privileges first; it lowers the score"], 1,
     "The AV values from widest to narrowest are Network, Adjacent, Local and Physical. Network means anyone who can "
     "reach the system over the Internet could attack it, so it gives the highest score. Local LAN only is Adjacent; "
     "touching the device is Physical; needing admin rights is the separate Privileges Required metric.", ('d05', 40)),
    ("A network administrator deploys new switches but never changes the vendor's built-in admin password. Which vulnerability category is this?",
     ["Buffer overflow", "Design flaw", "Default installation / default password", "Process-based vulnerability"], 2,
     "Vendors ship devices with known factory passwords that are published in manuals and online lists. Leaving them "
     "unchanged is the default installation / default password category: no bug in the code is needed.", ('d05', 16)),
    ("What does CVSS stand for, and what is its score range?",
     ["Common Vulnerability Scoring System, 0 to 10", "Critical Vulnerability Severity Scale, 1 to 100",
      "Cyber Vulnerability Security Standard, 0 to 5", "Common Vulnerability Scoring System, 0 to 9"], 0,
     "CVSS is the Common Vulnerability Scoring System, and scores run from 0.0 to 10.0 (9.0 and above is Critical). "
     "D has the right name but the wrong range.", ('d05', 39)),
    ("Two scans are run against the same server: one active and uncredentialed from the network, one active and credentialed on the host. The credentialed scan reports several missing OS patches that the uncredentialed scan did not. What best explains this?",
     ["The uncredentialed scan was passive, so it saw nothing",
      "Missing-patch and local-config details are visible only from inside the host, which the credentialed scan can read",
      "The credentialed scan produced false positives that the uncredentialed scan correctly avoided",
      "The network scan was blocked by a firewall, so it returned no results at all"], 1,
     "A credentialed scan logs in and reads the installed packages, registry and settings directly, so it can list "
     "missing patches. From the network, a scanner only sees what services reveal. Both scans were active, and the "
     "uncredentialed one did return results, so A and D do not fit.", ('d05', 26)),
    ("Which port does SMTP use for mail server to mail server delivery?",
     ["TCP 21", "TCP 25", "UDP 69", "TCP 389"], 1,
     "SMTP uses TCP 25 between mail servers (slides 21–22). TCP 21 is FTP, UDP 69 is TFTP and TCP 389 is LDAP.",
     ('d04', 21)),
    ("What does the Domain Name System (DNS) primarily do?",
     ["Encrypts network traffic", "Translates domain names to IP addresses", "Synchronizes system clocks",
      "Translates domain names to MAC addresses"], 1,
     "DNS turns names such as example.com into IP addresses (queries on UDP 53, zone transfers on TCP 53). Clock sync "
     "is NTP, and IP-to-MAC mapping is ARP, not DNS.", ('d04', 19)),
    ("What does LDAP primarily provide access to in a Windows environment?",
     ["Email mailboxes", "Directory services such as Active Directory", "Printer spools", "Network time sources"], 1,
     "LDAP lets applications read directory listings from directory services such as Active Directory, on TCP/UDP 389. "
     "Querying it anonymously can reveal usernames, groups and other AD objects.", ('d04', 17)),
    ("What is a 'null user' in the context of a null session attack?",
     ["A disabled administrator account", "A pseudo-account with no username and no password",
      "A guest account with a default password", "A service account used by the OS kernel"], 1,
     "A null session is an anonymous connection to the Windows IPC$ share with an empty username and empty password. "
     "Through it an attacker can list users, groups, shares and SIDs (slide 23).", ('d04', 23)),
    ("What does SNMP stand for?",
     ["Secure Network Messaging Protocol", "Simple Network Management Protocol", "System Network Monitoring Program",
      "Standard Node Management Protocol"], 1,
     "SNMP is the Simple Network Management Protocol (UDP 161, traps on 162). Its community strings act as "
     "passwords, and the default 'public' often lets attackers read device details.", ('d04', 13)),
    ("Which nbtstat command retrieves the NetBIOS name table of a remote computer (the primary enumeration command)?",
     ["nbtstat -c", "nbtstat -n", "nbtstat -a <IP>", "nbtstat -r"], 2,
     "nbtstat -a gets the name table of a remote machine (slide 12). -c shows the local name cache, -n the local names "
     "and -r name-resolution statistics. In Windows itself, -a takes a computer name and capital -A takes an IP address; "
     "the slide and the quiz write it as -a <IP>.", ('d04', 12)),
    ("Which SMTP command expands a mailing list to reveal its members' addresses?",
     ["VRFY", "EXPN", "RCPT TO", "HELO"], 1,
     "EXPN (expand) returns the members of a mailing list. VRFY checks whether one user exists, RCPT TO names a "
     "recipient (and can also be used to test addresses), and HELO only greets the server.", ('d04', 22)),
    ("What does banner grabbing with a tool such as netcat primarily reveal?",
     ["User password hashes", "Server software type and version", "The DNS zone file", "SNMP community strings"], 1,
     "Connecting to an open port (e.g. nc target 80) makes many services announce themselves in a greeting banner, "
     "which gives the software name and version. The attacker then looks up vulnerabilities for that exact version.",
     ('d03', 29)),
    ("Which protocol is used to synchronize the system clocks of networked computers?",
     ["SNMP", "NTP", "SMTP", "NFS"], 1,
     "NTP, the Network Time Protocol (UDP 123), keeps clocks in sync. Enumerating an NTP server can reveal the hosts "
     "connected to it and their IP addresses (slide 18).", ('d04', 18)),
    ("What information does the 16th character of a NetBIOS name reveal?",
     ["The length of the hostname", "The service or name record type running on the host",
      "The MAC address of the adapter", "The IP subnet mask"], 1,
     "A NetBIOS name is 16 characters: 15 for the device name and the 16th reserved for the service or name record "
     "type, e.g. <00> for the workstation service and <20> for the file server service (slides 9 and 11).", ('d04', 9)),
]

# The old annotated decks each question is added to: deck key -> slug and file in annotated-slides/.
DECKS = {
    'd03': ('03-scanning', 'scanning'),
    'd04': ('04-enumeration', 'enumeration'),
    'd05': ('05-vulnerability-analysis', 'vulnerability-analysis'),
}
