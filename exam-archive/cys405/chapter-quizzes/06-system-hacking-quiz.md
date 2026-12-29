# CYS405 · Chapter 6 Quiz — From Password Cracks to Covering Tracks

Course: CYS405  
Source: docs/academics/cybersecurity/cys405/exams/06-system-hacking-quiz/system-hacking-quiz.html

## Paper

SELF-GRADED · COMPREHENSIVE PRACTICE

### From Password Cracks to Covering Tracks

 Apply the chapter’s definitions, distinctions, techniques, and quality implications. Submit for instant grading; every item includes an explanation or model answer.

 43 questions37 MCQ + 6 short answer49 points65 minutes

### Multiple Choice — Concept Application

Q1
Which concept best matches this statement? “Before hacking a system, an attacker uses footprinting, scanning, and enumeration to detect the target area and the vulnerabilities that act as doorways in. Once the attacker has the information needed, the actual "system hacking" begins - and it follows a consistent methodology, whether it's a criminal or an ethical hacker running the same playbook to test defenses.”

( )  A. The Four Stages of System Hacking

( )  B. Before You Can Crack It, Know How It's Stored

( )  C. Password Cracking Techniques

( )  D. From "In" to "In Charge"

Q2
During a review, the team identifies this concern: “Grandma Escalates Maintenance Coverage = G ain access → E scalate privileges → M aintain access → C over tracks. Once you're "in," you always want more power, then you want to stay, then you want to disappear.” Which topic should guide the response?

( )  A. Before You Can Crack It, Know How It's Stored

( )  B. Password Cracking Techniques

( )  C. From "In" to "In Charge"

( )  D. The Four Stages of System Hacking

Q3
Which chapter area includes the following principle or practice? “System hacking on Windows starts with understanding how the OS stores and verifies credentials. Three mechanisms matter here.”

( )  A. Password Cracking Techniques

( )  B. From "In" to "In Charge"

( )  C. Before You Can Crack It, Know How It's Stored

( )  D. The Four Stages of System Hacking

Q4
Which concept best matches this statement? “SAM Database: Windows uses the Security Accounts Manager (SAM) database (or Active Directory) to manage accounts and passwords, storing them as one-way hashes - never in plaintext. It's implemented as a registry file, and the Windows kernel keeps an exclusive filesystem lock on it while running.”

( )  A. From "In" to "In Charge"

( )  B. Before You Can Crack It, Know How It's Stored

( )  C. The Four Stages of System Hacking

( )  D. Password Cracking Techniques

Q5
During a review, the team identifies this concern: “NTLM Authentication: The default challenge/response authentication scheme. Consists of two protocols - the NTLM authentication protocol and the older LAN Manager (LM) protocol - which use different hashing methods to store passwords in the SAM database.” Which topic should guide the response?

( )  A. Before You Can Crack It, Know How It's Stored

( )  B. The Four Stages of System Hacking

( )  C. Password Cracking Techniques

( )  D. From "In" to "In Charge"

Q6
Which chapter area includes the following principle or practice? “Kerberos Authentication: A network authentication protocol offering strong, mutual authentication via secret-key cryptography - both client and server verify each other. Protects against replay attacks and eavesdropping. Microsoft moved to Kerberos as its default because it's stronger than NTLM.”

( )  A. The Four Stages of System Hacking

( )  B. Password Cracking Techniques

( )  C. From "In" to "In Charge"

( )  D. Before You Can Crack It, Know How It's Stored

Q7
Which concept best matches this statement? “Why Hashing Matters Here: Storing a one-way hash means the system never needs to store the actual password - it just compares hash-to-hash at login. But once an attacker gets the hash file offline, they can brute-force or rainbow-table attack it without Windows' lock getting in the way.”

( )  A. Password Cracking Techniques

( )  B. From "In" to "In Charge"

( )  C. Before You Can Crack It, Know How It's Stored

( )  D. The Four Stages of System Hacking

Q8
During a review, the team identifies this concern: “Password cracking is the classic way to gain privileges on a system - continually trying guesses until one works. The slides give five categories of password cracking technique.” Which topic should guide the response?

( )  A. From "In" to "In Charge"

( )  B. Password Cracking Techniques

( )  C. The Four Stages of System Hacking

( )  D. Before You Can Crack It, Know How It's Stored

Q9
Which chapter area includes the following principle or practice? “1. Non-Electronic Attacks: Also called non-technical attacks - no technical skill required. Three types: shoulder surfing , social engineering , and dumpster diving .”

( )  A. Password Cracking Techniques

( )  B. The Four Stages of System Hacking

( )  C. Before You Can Crack It, Know How It's Stored

( )  D. From "In" to "In Charge"

Q10
Which concept best matches this statement? “2. Active Online Attacks: Attacker directly communicates with the victim machine while cracking. Includes: 2.1 Dictionary & Brute-Force, 2.2 Trojan/Spyware/Keyloggers, 2.3 Hash Injection and Phishing.”

( )  A. The Four Stages of System Hacking

( )  B. Before You Can Crack It, Know How It's Stored

( )  C. From "In" to "In Charge"

( )  D. Password Cracking Techniques

Q11
During a review, the team identifies this concern: “3. Passive Online Attacks: Attacker cracks passwords without directly communicating with the authorizing party. Includes: Wire Sniffing , Man-in-the-Middle , and Replay attacks.” Which topic should guide the response?

( )  A. Before You Can Crack It, Know How It's Stored

( )  B. From "In" to "In Charge"

( )  C. Password Cracking Techniques

( )  D. The Four Stages of System Hacking

Q12
Which chapter area includes the following principle or practice? “4. Offline Attacks (Rainbow Attacks): The attacker already has the stored password data (e.g. a hash dump) and checks it offline. Time-consuming but a high success rate since hashes can be reversed thanks to their small keyspace/short length.”

( )  A. From "In" to "In Charge"

( )  B. Password Cracking Techniques

( )  C. The Four Stages of System Hacking

( )  D. Before You Can Crack It, Know How It's Stored

Q13
Which concept best matches this statement? “5. Default Password Attacks: Manufacturers ship devices (switches, hubs, routers) with default passwords meant to be changed at setup. Admins often forget to change them. Attackers find the default password from manufacturer sites or online lookup tools, then fold it into their dictionary/guessing attacks. Example sites named in the slides: open-sez.me, fortypoundhead.com, cirt.net, defaultpassword.us, routerpasswords.com, default-password.info, 192-168-1-1ip.mobi .”

( )  A. Password Cracking Techniques

( )  B. The Four Stages of System Hacking

( )  C. Before You Can Crack It, Know How It's Stored

( )  D. From "In" to "In Charge"

Q14
During a review, the team identifies this concern: “2.1 Dictionary and Brute-Force Attack (Deep Dive): A dictionary file is loaded into a cracking application and run against user accounts - the program tries every word in the dictionary. Attacker dictionaries also mix in numbers/symbols (e.g. "3December!962") and common keyboard patterns (e.g. "qwer0987"). Dictionary attacks are more efficient than raw brute-force, but don't work against long passphrases.” Which topic should guide the response?

( )  A. The Four Stages of System Hacking

( )  B. Before You Can Crack It, Know How It's Stored

( )  C. From "In" to "In Charge"

( )  D. Password Cracking Techniques

Q15
Which chapter area includes the following principle or practice? “Password Cracking Targets”

( )  A. Before You Can Crack It, Know How It's Stored

( )  B. From "In" to "In Charge"

( )  C. Password Cracking Techniques

( )  D. The Four Stages of System Hacking

Q16
Which concept best matches this statement? “Administrator Account: Highest value target - full system control.”

( )  A. From "In" to "In Charge"

( )  B. Password Cracking Techniques

( )  C. The Four Stages of System Hacking

( )  D. Before You Can Crack It, Know How It's Stored

Q17
During a review, the team identifies this concern: “Escalating privileges is the second stage of system hacking. The attacker uses the password obtained in stage 1 to get into the target system, then tries to attain higher-level privileges . Privilege escalation attacks take advantage of design flaws, programming errors, bugs, and configuration oversights in the OS/applications. These elevated privileges let attackers view sensitive info, delete files, or install malware (viruses, Trojans, worms).” Which topic should guide the response?

( )  A. From "In" to "In Charge"

( )  B. The Four Stages of System Hacking

( )  C. Before You Can Crack It, Know How It's Stored

( )  D. Password Cracking Techniques

Q18
Which chapter area includes the following principle or practice? “Privilege Escalation Tools”

( )  A. The Four Stages of System Hacking

( )  B. Before You Can Crack It, Know How It's Stored

( )  C. Password Cracking Techniques

( )  D. From "In" to "In Charge"

Q19
Which concept best matches this statement? “Active@ Password Changer: Resets/changes local passwords to gain elevated access.”

( )  A. Before You Can Crack It, Know How It's Stored

( )  B. Password Cracking Techniques

( )  C. From "In" to "In Charge"

( )  D. The Four Stages of System Hacking

Q20
During a review, the team identifies this concern: “Trinity Rescue Kit: Bootable Linux toolkit used for recovery/password reset tasks.” Which topic should guide the response?

( )  A. Password Cracking Techniques

( )  B. From "In" to "In Charge"

( )  C. The Four Stages of System Hacking

( )  D. Before You Can Crack It, Know How It's Stored

Q21
Which chapter area includes the following principle or practice? “ERD Commander: Windows recovery/repair environment abused for offline account manipulation.”

( )  A. From "In" to "In Charge"

( )  B. The Four Stages of System Hacking

( )  C. Before You Can Crack It, Know How It's Stored

( )  D. Password Cracking Techniques

Q22
Which concept best matches this statement? “Recovery Console: Windows built-in recovery environment, similarly abusable for account access.”

( )  A. The Four Stages of System Hacking

( )  B. Before You Can Crack It, Know How It's Stored

( )  C. Password Cracking Techniques

( )  D. From "In" to "In Charge"

Q23
During a review, the team identifies this concern: “After gaining access and escalating privileges, attackers work to maintain that access for further exploitation - or to turn the compromised system into a launchpad for attacking other systems on the network. They remotely execute malicious applications such as keyloggers and spyware to hold onto access and steal usernames/passwords, hiding their tools using rootkits, steganography, and NTFS data streams .” Which topic should guide the response?

( )  A. Before You Can Crack It, Know How It's Stored

( )  B. Password Cracking Techniques

( )  C. Staying In the House

( )  D. The Four Stages of System Hacking

Q24
Which chapter area includes the following principle or practice? “Executing Applications ("Owning" the System): Once attackers have higher privileges, they may execute a malicious application by exploiting a vulnerability to run arbitrary code. This lets them steal information, gain unauthorized resource access, crack passwords, capture screenshots, and install a backdoor. This whole act of executing malicious applications on an owned system is called "owning" the system .”

( )  A. Password Cracking Techniques

( )  B. Staying In the House

( )  C. The Four Stages of System Hacking

( )  D. Before You Can Crack It, Know How It's Stored

Q25
Which concept best matches this statement? “Backdoors: Programs designed to deny/disrupt operations, gather information leading to exploitation/privacy loss, or grant unauthorized access to system resources.”

( )  A. Staying In the House

( )  B. The Four Stages of System Hacking

( )  C. Before You Can Crack It, Know How It's Stored

( )  D. Password Cracking Techniques

Q26
During a review, the team identifies this concern: “Crackers: Software components designed specifically for cracking codes or passwords.” Which topic should guide the response?

( )  A. The Four Stages of System Hacking

( )  B. Before You Can Crack It, Know How It's Stored

( )  C. Password Cracking Techniques

( )  D. Staying In the House

Q27
Which chapter area includes the following principle or practice? “Keyloggers: Hardware or software that records every keystroke made on the keyboard.”

( )  A. Before You Can Crack It, Know How It's Stored

( )  B. Password Cracking Techniques

( )  C. Staying In the House

( )  D. The Four Stages of System Hacking

Q28
Which concept best matches this statement? “Spyware: Captures screenshots and sends them to a location the attacker defines; often used alongside backdoors for future easy access.”

( )  A. Password Cracking Techniques

( )  B. Staying In the House

( )  C. The Four Stages of System Hacking

( )  D. Before You Can Crack It, Know How It's Stored

Q29
During a review, the team identifies this concern: “Covering tracks is the attacker's attempt to hide and avoid being detected or "traced out" by removing all logs/traces generated while accessing the target system. Erasing evidence starts with wiping contaminated logs and error messages, and can involve tricking the admin into believing no intrusion has occurred by manipulating event logs.” Which topic should guide the response?

( )  A. Erasing the Footprints

( )  B. The Four Stages of System Hacking

( )  C. Before You Can Crack It, Know How It's Stored

( )  D. Password Cracking Techniques

Q30
Which chapter area includes the following principle or practice? “Techniques Used for Covering Tracks”

( )  A. The Four Stages of System Hacking

( )  B. Before You Can Crack It, Know How It's Stored

( )  C. Password Cracking Techniques

( )  D. Erasing the Footprints

Q31
Which concept best matches this statement? “Defending Against Covering Tracks”

( )  A. Before You Can Crack It, Know How It's Stored

( )  B. Password Cracking Techniques

( )  C. Erasing the Footprints

( )  D. The Four Stages of System Hacking

Q32
During a review, the team identifies this concern: “Activate Logging Everywhere: Turn on logging functionality on all critical systems, and audit periodically to confirm logging matches the security policy.” Which topic should guide the response?

( )  A. Password Cracking Techniques

( )  B. Erasing the Footprints

( )  C. The Four Stages of System Hacking

( )  D. Before You Can Crack It, Know How It's Stored

Q33
Which chapter area includes the following principle or practice? “Protect Log Storage: Ensure new events don't overwrite old entries when storage limits are hit; configure minimal necessary permissions to read/write log files.”

( )  A. Erasing the Footprints

( )  B. The Four Stages of System Hacking

( )  C. Before You Can Crack It, Know How It's Stored

( )  D. Password Cracking Techniques

Q34
Which concept best matches this statement? “Centralize Logs: Maintain a separate logging server in the DMZ so critical servers (DNS, mail, web) forward and store logs there, away from the attacker's reach.”

( )  A. The Four Stages of System Hacking

( )  B. Before You Can Crack It, Know How It's Stored

( )  C. Password Cracking Techniques

( )  D. Erasing the Footprints

Q35
During a review, the team identifies this concern: “Patch and Harden: Regularly update/patch OSes, applications, and firmware; close all unused open ports and services.” Which topic should guide the response?

( )  A. Before You Can Crack It, Know How It's Stored

( )  B. Password Cracking Techniques

( )  C. Erasing the Footprints

( )  D. The Four Stages of System Hacking

Q36
Which chapter area includes the following principle or practice? “Protect the Logs Themselves: Encrypt log files so they can't be altered without the decryption key; set logs to "append only" mode; periodically back up logs to unalterable media; use restricted ACLs to secure log files.”

( )  A. Password Cracking Techniques

( )  B. Erasing the Footprints

( )  C. The Four Stages of System Hacking

( )  D. Before You Can Crack It, Know How It's Stored

Q37
Which concept best matches this statement? “Disabling Auditing: Deprives the system owner of the ability to detect any activity that occurred.”

( )  A. Erasing the Footprints

( )  B. The Four Stages of System Hacking

( )  C. Before You Can Crack It, Know How It's Stored

( )  D. Password Cracking Techniques

### Short Answer — Explain and Connect

Q38
In 1–2 sentences, explain The Four Stages of System Hacking and include one important detail.

____

Q39
In 1–2 sentences, explain Before You Can Crack It, Know How It's Stored and include one important detail.

____

Q40
In 1–2 sentences, explain Password Cracking Techniques and include one important detail.

____

Q41
In 1–2 sentences, explain From "In" to "In Charge" and include one important detail.

____

Q42
In 1–2 sentences, explain Staying In the House and include one important detail.

____

Q43
In 1–2 sentences, explain Erasing the Footprints and include one important detail.

____

## Questions with answers (43)

Answer numbers count from 0, matching the numbered options.

### 1

- q: Which concept best matches this statement? “Before hacking a system, an attacker uses footprinting, scanning, and enumeration to detect the target area and the vulnerabilities that act as doorways in. Once the attacker has the information needed, the actual "system hacking" begins - and it follows a consistent methodology, whether it's a criminal or an ethical hacker running the same playbook to test defenses.”
- options: 
  0. The Four Stages of System Hacking
  1. Before You Can Crack It, Know How It's Stored
  2. Password Cracking Techniques
  3. From "In" to "In Charge"
- correct: 0
- why: The Four Stages of System Hacking is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within From Password Cracks to Covering Tracks.
- CORRECT ANSWER: The Four Stages of System Hacking

### 2

- q: During a review, the team identifies this concern: “Grandma Escalates Maintenance Coverage = G ain access → E scalate privileges → M aintain access → C over tracks. Once you're "in," you always want more power, then you want to stay, then you want to disappear.” Which topic should guide the response?
- options: 
  0. Before You Can Crack It, Know How It's Stored
  1. Password Cracking Techniques
  2. From "In" to "In Charge"
  3. The Four Stages of System Hacking
- correct: 3
- why: The Four Stages of System Hacking is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within From Password Cracks to Covering Tracks.
- CORRECT ANSWER: The Four Stages of System Hacking

### 3

- q: Which chapter area includes the following principle or practice? “System hacking on Windows starts with understanding how the OS stores and verifies credentials. Three mechanisms matter here.”
- options: 
  0. Password Cracking Techniques
  1. From "In" to "In Charge"
  2. Before You Can Crack It, Know How It's Stored
  3. The Four Stages of System Hacking
- correct: 2
- why: Before You Can Crack It, Know How It's Stored is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within From Password Cracks to Covering Tracks.
- CORRECT ANSWER: Before You Can Crack It, Know How It's Stored

### 4

- q: Which concept best matches this statement? “SAM Database: Windows uses the Security Accounts Manager (SAM) database (or Active Directory) to manage accounts and passwords, storing them as one-way hashes - never in plaintext. It's implemented as a registry file, and the Windows kernel keeps an exclusive filesystem lock on it while running.”
- options: 
  0. From "In" to "In Charge"
  1. Before You Can Crack It, Know How It's Stored
  2. The Four Stages of System Hacking
  3. Password Cracking Techniques
- correct: 1
- why: Before You Can Crack It, Know How It's Stored is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within From Password Cracks to Covering Tracks.
- CORRECT ANSWER: Before You Can Crack It, Know How It's Stored

### 5

- q: During a review, the team identifies this concern: “NTLM Authentication: The default challenge/response authentication scheme. Consists of two protocols - the NTLM authentication protocol and the older LAN Manager (LM) protocol - which use different hashing methods to store passwords in the SAM database.” Which topic should guide the response?
- options: 
  0. Before You Can Crack It, Know How It's Stored
  1. The Four Stages of System Hacking
  2. Password Cracking Techniques
  3. From "In" to "In Charge"
- correct: 0
- why: Before You Can Crack It, Know How It's Stored is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within From Password Cracks to Covering Tracks.
- CORRECT ANSWER: Before You Can Crack It, Know How It's Stored

### 6

- q: Which chapter area includes the following principle or practice? “Kerberos Authentication: A network authentication protocol offering strong, mutual authentication via secret-key cryptography - both client and server verify each other. Protects against replay attacks and eavesdropping. Microsoft moved to Kerberos as its default because it's stronger than NTLM.”
- options: 
  0. The Four Stages of System Hacking
  1. Password Cracking Techniques
  2. From "In" to "In Charge"
  3. Before You Can Crack It, Know How It's Stored
- correct: 3
- why: Before You Can Crack It, Know How It's Stored is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within From Password Cracks to Covering Tracks.
- CORRECT ANSWER: Before You Can Crack It, Know How It's Stored

### 7

- q: Which concept best matches this statement? “Why Hashing Matters Here: Storing a one-way hash means the system never needs to store the actual password - it just compares hash-to-hash at login. But once an attacker gets the hash file offline, they can brute-force or rainbow-table attack it without Windows' lock getting in the way.”
- options: 
  0. Password Cracking Techniques
  1. From "In" to "In Charge"
  2. Before You Can Crack It, Know How It's Stored
  3. The Four Stages of System Hacking
- correct: 2
- why: Before You Can Crack It, Know How It's Stored is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within From Password Cracks to Covering Tracks.
- CORRECT ANSWER: Before You Can Crack It, Know How It's Stored

### 8

- q: During a review, the team identifies this concern: “Password cracking is the classic way to gain privileges on a system - continually trying guesses until one works. The slides give five categories of password cracking technique.” Which topic should guide the response?
- options: 
  0. From "In" to "In Charge"
  1. Password Cracking Techniques
  2. The Four Stages of System Hacking
  3. Before You Can Crack It, Know How It's Stored
- correct: 1
- why: Password Cracking Techniques is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within From Password Cracks to Covering Tracks.
- CORRECT ANSWER: Password Cracking Techniques

### 9

- q: Which chapter area includes the following principle or practice? “1. Non-Electronic Attacks: Also called non-technical attacks - no technical skill required. Three types: shoulder surfing , social engineering , and dumpster diving .”
- options: 
  0. Password Cracking Techniques
  1. The Four Stages of System Hacking
  2. Before You Can Crack It, Know How It's Stored
  3. From "In" to "In Charge"
- correct: 0
- why: Password Cracking Techniques is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within From Password Cracks to Covering Tracks.
- CORRECT ANSWER: Password Cracking Techniques

### 10

- q: Which concept best matches this statement? “2. Active Online Attacks: Attacker directly communicates with the victim machine while cracking. Includes: 2.1 Dictionary & Brute-Force, 2.2 Trojan/Spyware/Keyloggers, 2.3 Hash Injection and Phishing.”
- options: 
  0. The Four Stages of System Hacking
  1. Before You Can Crack It, Know How It's Stored
  2. From "In" to "In Charge"
  3. Password Cracking Techniques
- correct: 3
- why: Password Cracking Techniques is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within From Password Cracks to Covering Tracks.
- CORRECT ANSWER: Password Cracking Techniques

### 11

- q: During a review, the team identifies this concern: “3. Passive Online Attacks: Attacker cracks passwords without directly communicating with the authorizing party. Includes: Wire Sniffing , Man-in-the-Middle , and Replay attacks.” Which topic should guide the response?
- options: 
  0. Before You Can Crack It, Know How It's Stored
  1. From "In" to "In Charge"
  2. Password Cracking Techniques
  3. The Four Stages of System Hacking
- correct: 2
- why: Password Cracking Techniques is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within From Password Cracks to Covering Tracks.
- CORRECT ANSWER: Password Cracking Techniques

### 12

- q: Which chapter area includes the following principle or practice? “4. Offline Attacks (Rainbow Attacks): The attacker already has the stored password data (e.g. a hash dump) and checks it offline. Time-consuming but a high success rate since hashes can be reversed thanks to their small keyspace/short length.”
- options: 
  0. From "In" to "In Charge"
  1. Password Cracking Techniques
  2. The Four Stages of System Hacking
  3. Before You Can Crack It, Know How It's Stored
- correct: 1
- why: Password Cracking Techniques is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within From Password Cracks to Covering Tracks.
- CORRECT ANSWER: Password Cracking Techniques

### 13

- q: Which concept best matches this statement? “5. Default Password Attacks: Manufacturers ship devices (switches, hubs, routers) with default passwords meant to be changed at setup. Admins often forget to change them. Attackers find the default password from manufacturer sites or online lookup tools, then fold it into their dictionary/guessing attacks. Example sites named in the slides: open-sez.me, fortypoundhead.com, cirt.net, defaultpassword.us, routerpasswords.com, default-password.info, 192-168-1-1ip.mobi .”
- options: 
  0. Password Cracking Techniques
  1. The Four Stages of System Hacking
  2. Before You Can Crack It, Know How It's Stored
  3. From "In" to "In Charge"
- correct: 0
- why: Password Cracking Techniques is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within From Password Cracks to Covering Tracks.
- CORRECT ANSWER: Password Cracking Techniques

### 14

- q: During a review, the team identifies this concern: “2.1 Dictionary and Brute-Force Attack (Deep Dive): A dictionary file is loaded into a cracking application and run against user accounts - the program tries every word in the dictionary. Attacker dictionaries also mix in numbers/symbols (e.g. "3December!962") and common keyboard patterns (e.g. "qwer0987"). Dictionary attacks are more efficient than raw brute-force, but don't work against long passphrases.” Which topic should guide the response?
- options: 
  0. The Four Stages of System Hacking
  1. Before You Can Crack It, Know How It's Stored
  2. From "In" to "In Charge"
  3. Password Cracking Techniques
- correct: 3
- why: Password Cracking Techniques is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within From Password Cracks to Covering Tracks.
- CORRECT ANSWER: Password Cracking Techniques

### 15

- q: Which chapter area includes the following principle or practice? “Password Cracking Targets”
- options: 
  0. Before You Can Crack It, Know How It's Stored
  1. From "In" to "In Charge"
  2. Password Cracking Techniques
  3. The Four Stages of System Hacking
- correct: 2
- why: Password Cracking Techniques is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within From Password Cracks to Covering Tracks.
- CORRECT ANSWER: Password Cracking Techniques

### 16

- q: Which concept best matches this statement? “Administrator Account: Highest value target - full system control.”
- options: 
  0. From "In" to "In Charge"
  1. Password Cracking Techniques
  2. The Four Stages of System Hacking
  3. Before You Can Crack It, Know How It's Stored
- correct: 1
- why: Password Cracking Techniques is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within From Password Cracks to Covering Tracks.
- CORRECT ANSWER: Password Cracking Techniques

### 17

- q: During a review, the team identifies this concern: “Escalating privileges is the second stage of system hacking. The attacker uses the password obtained in stage 1 to get into the target system, then tries to attain higher-level privileges . Privilege escalation attacks take advantage of design flaws, programming errors, bugs, and configuration oversights in the OS/applications. These elevated privileges let attackers view sensitive info, delete files, or install malware (viruses, Trojans, worms).” Which topic should guide the response?
- options: 
  0. From "In" to "In Charge"
  1. The Four Stages of System Hacking
  2. Before You Can Crack It, Know How It's Stored
  3. Password Cracking Techniques
- correct: 0
- why: From "In" to "In Charge" is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within From Password Cracks to Covering Tracks.
- CORRECT ANSWER: From "In" to "In Charge"

### 18

- q: Which chapter area includes the following principle or practice? “Privilege Escalation Tools”
- options: 
  0. The Four Stages of System Hacking
  1. Before You Can Crack It, Know How It's Stored
  2. Password Cracking Techniques
  3. From "In" to "In Charge"
- correct: 3
- why: From "In" to "In Charge" is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within From Password Cracks to Covering Tracks.
- CORRECT ANSWER: From "In" to "In Charge"

### 19

- q: Which concept best matches this statement? “Active@ Password Changer: Resets/changes local passwords to gain elevated access.”
- options: 
  0. Before You Can Crack It, Know How It's Stored
  1. Password Cracking Techniques
  2. From "In" to "In Charge"
  3. The Four Stages of System Hacking
- correct: 2
- why: From "In" to "In Charge" is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within From Password Cracks to Covering Tracks.
- CORRECT ANSWER: From "In" to "In Charge"

### 20

- q: During a review, the team identifies this concern: “Trinity Rescue Kit: Bootable Linux toolkit used for recovery/password reset tasks.” Which topic should guide the response?
- options: 
  0. Password Cracking Techniques
  1. From "In" to "In Charge"
  2. The Four Stages of System Hacking
  3. Before You Can Crack It, Know How It's Stored
- correct: 1
- why: From "In" to "In Charge" is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within From Password Cracks to Covering Tracks.
- CORRECT ANSWER: From "In" to "In Charge"

### 21

- q: Which chapter area includes the following principle or practice? “ERD Commander: Windows recovery/repair environment abused for offline account manipulation.”
- options: 
  0. From "In" to "In Charge"
  1. The Four Stages of System Hacking
  2. Before You Can Crack It, Know How It's Stored
  3. Password Cracking Techniques
- correct: 0
- why: From "In" to "In Charge" is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within From Password Cracks to Covering Tracks.
- CORRECT ANSWER: From "In" to "In Charge"

### 22

- q: Which concept best matches this statement? “Recovery Console: Windows built-in recovery environment, similarly abusable for account access.”
- options: 
  0. The Four Stages of System Hacking
  1. Before You Can Crack It, Know How It's Stored
  2. Password Cracking Techniques
  3. From "In" to "In Charge"
- correct: 3
- why: From "In" to "In Charge" is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within From Password Cracks to Covering Tracks.
- CORRECT ANSWER: From "In" to "In Charge"

### 23

- q: During a review, the team identifies this concern: “After gaining access and escalating privileges, attackers work to maintain that access for further exploitation - or to turn the compromised system into a launchpad for attacking other systems on the network. They remotely execute malicious applications such as keyloggers and spyware to hold onto access and steal usernames/passwords, hiding their tools using rootkits, steganography, and NTFS data streams .” Which topic should guide the response?
- options: 
  0. Before You Can Crack It, Know How It's Stored
  1. Password Cracking Techniques
  2. Staying In the House
  3. The Four Stages of System Hacking
- correct: 2
- why: Staying In the House is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within From Password Cracks to Covering Tracks.
- CORRECT ANSWER: Staying In the House

### 24

- q: Which chapter area includes the following principle or practice? “Executing Applications ("Owning" the System): Once attackers have higher privileges, they may execute a malicious application by exploiting a vulnerability to run arbitrary code. This lets them steal information, gain unauthorized resource access, crack passwords, capture screenshots, and install a backdoor. This whole act of executing malicious applications on an owned system is called "owning" the system .”
- options: 
  0. Password Cracking Techniques
  1. Staying In the House
  2. The Four Stages of System Hacking
  3. Before You Can Crack It, Know How It's Stored
- correct: 1
- why: Staying In the House is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within From Password Cracks to Covering Tracks.
- CORRECT ANSWER: Staying In the House

### 25

- q: Which concept best matches this statement? “Backdoors: Programs designed to deny/disrupt operations, gather information leading to exploitation/privacy loss, or grant unauthorized access to system resources.”
- options: 
  0. Staying In the House
  1. The Four Stages of System Hacking
  2. Before You Can Crack It, Know How It's Stored
  3. Password Cracking Techniques
- correct: 0
- why: Staying In the House is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within From Password Cracks to Covering Tracks.
- CORRECT ANSWER: Staying In the House

### 26

- q: During a review, the team identifies this concern: “Crackers: Software components designed specifically for cracking codes or passwords.” Which topic should guide the response?
- options: 
  0. The Four Stages of System Hacking
  1. Before You Can Crack It, Know How It's Stored
  2. Password Cracking Techniques
  3. Staying In the House
- correct: 3
- why: Staying In the House is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within From Password Cracks to Covering Tracks.
- CORRECT ANSWER: Staying In the House

### 27

- q: Which chapter area includes the following principle or practice? “Keyloggers: Hardware or software that records every keystroke made on the keyboard.”
- options: 
  0. Before You Can Crack It, Know How It's Stored
  1. Password Cracking Techniques
  2. Staying In the House
  3. The Four Stages of System Hacking
- correct: 2
- why: Staying In the House is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within From Password Cracks to Covering Tracks.
- CORRECT ANSWER: Staying In the House

### 28

- q: Which concept best matches this statement? “Spyware: Captures screenshots and sends them to a location the attacker defines; often used alongside backdoors for future easy access.”
- options: 
  0. Password Cracking Techniques
  1. Staying In the House
  2. The Four Stages of System Hacking
  3. Before You Can Crack It, Know How It's Stored
- correct: 1
- why: Staying In the House is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within From Password Cracks to Covering Tracks.
- CORRECT ANSWER: Staying In the House

### 29

- q: During a review, the team identifies this concern: “Covering tracks is the attacker's attempt to hide and avoid being detected or "traced out" by removing all logs/traces generated while accessing the target system. Erasing evidence starts with wiping contaminated logs and error messages, and can involve tricking the admin into believing no intrusion has occurred by manipulating event logs.” Which topic should guide the response?
- options: 
  0. Erasing the Footprints
  1. The Four Stages of System Hacking
  2. Before You Can Crack It, Know How It's Stored
  3. Password Cracking Techniques
- correct: 0
- why: Erasing the Footprints is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within From Password Cracks to Covering Tracks.
- CORRECT ANSWER: Erasing the Footprints

### 30

- q: Which chapter area includes the following principle or practice? “Techniques Used for Covering Tracks”
- options: 
  0. The Four Stages of System Hacking
  1. Before You Can Crack It, Know How It's Stored
  2. Password Cracking Techniques
  3. Erasing the Footprints
- correct: 3
- why: Erasing the Footprints is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within From Password Cracks to Covering Tracks.
- CORRECT ANSWER: Erasing the Footprints

### 31

- q: Which concept best matches this statement? “Defending Against Covering Tracks”
- options: 
  0. Before You Can Crack It, Know How It's Stored
  1. Password Cracking Techniques
  2. Erasing the Footprints
  3. The Four Stages of System Hacking
- correct: 2
- why: Erasing the Footprints is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within From Password Cracks to Covering Tracks.
- CORRECT ANSWER: Erasing the Footprints

### 32

- q: During a review, the team identifies this concern: “Activate Logging Everywhere: Turn on logging functionality on all critical systems, and audit periodically to confirm logging matches the security policy.” Which topic should guide the response?
- options: 
  0. Password Cracking Techniques
  1. Erasing the Footprints
  2. The Four Stages of System Hacking
  3. Before You Can Crack It, Know How It's Stored
- correct: 1
- why: Erasing the Footprints is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within From Password Cracks to Covering Tracks.
- CORRECT ANSWER: Erasing the Footprints

### 33

- q: Which chapter area includes the following principle or practice? “Protect Log Storage: Ensure new events don't overwrite old entries when storage limits are hit; configure minimal necessary permissions to read/write log files.”
- options: 
  0. Erasing the Footprints
  1. The Four Stages of System Hacking
  2. Before You Can Crack It, Know How It's Stored
  3. Password Cracking Techniques
- correct: 0
- why: Erasing the Footprints is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within From Password Cracks to Covering Tracks.
- CORRECT ANSWER: Erasing the Footprints

### 34

- q: Which concept best matches this statement? “Centralize Logs: Maintain a separate logging server in the DMZ so critical servers (DNS, mail, web) forward and store logs there, away from the attacker's reach.”
- options: 
  0. The Four Stages of System Hacking
  1. Before You Can Crack It, Know How It's Stored
  2. Password Cracking Techniques
  3. Erasing the Footprints
- correct: 3
- why: Erasing the Footprints is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within From Password Cracks to Covering Tracks.
- CORRECT ANSWER: Erasing the Footprints

### 35

- q: During a review, the team identifies this concern: “Patch and Harden: Regularly update/patch OSes, applications, and firmware; close all unused open ports and services.” Which topic should guide the response?
- options: 
  0. Before You Can Crack It, Know How It's Stored
  1. Password Cracking Techniques
  2. Erasing the Footprints
  3. The Four Stages of System Hacking
- correct: 2
- why: Erasing the Footprints is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within From Password Cracks to Covering Tracks.
- CORRECT ANSWER: Erasing the Footprints

### 36

- q: Which chapter area includes the following principle or practice? “Protect the Logs Themselves: Encrypt log files so they can't be altered without the decryption key; set logs to "append only" mode; periodically back up logs to unalterable media; use restricted ACLs to secure log files.”
- options: 
  0. Password Cracking Techniques
  1. Erasing the Footprints
  2. The Four Stages of System Hacking
  3. Before You Can Crack It, Know How It's Stored
- correct: 1
- why: Erasing the Footprints is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within From Password Cracks to Covering Tracks.
- CORRECT ANSWER: Erasing the Footprints

### 37

- q: Which concept best matches this statement? “Disabling Auditing: Deprives the system owner of the ability to detect any activity that occurred.”
- options: 
  0. Erasing the Footprints
  1. The Four Stages of System Hacking
  2. Before You Can Crack It, Know How It's Stored
  3. Password Cracking Techniques
- correct: 0
- why: Erasing the Footprints is correct because this statement describes its defining purpose or practice. The other choices cover different concerns within From Password Cracks to Covering Tracks.
- CORRECT ANSWER: Erasing the Footprints

### 38

- q: In 1–2 sentences, explain The Four Stages of System Hacking and include one important detail.
- keywords: the four stages of system hacking | before | hacking | system
- answer: Before hacking a system, an attacker uses footprinting, scanning, and enumeration to detect the target area and the vulnerabilities that act as doorways in. Once the attacker has the information needed, the actual "system hacking" begins - and it follows a consistent methodology, whether it's a criminal or an ethical hacker running the same playbook to test defenses.

### 39

- q: In 1–2 sentences, explain Before You Can Crack It, Know How It's Stored and include one important detail.
- keywords: before you can crack it, know how it's stored | system | hacking | windows
- answer: System hacking on Windows starts with understanding how the OS stores and verifies credentials. Three mechanisms matter here.

### 40

- q: In 1–2 sentences, explain Password Cracking Techniques and include one important detail.
- keywords: password cracking techniques | password | cracking | classic
- answer: Password cracking is the classic way to gain privileges on a system - continually trying guesses until one works. The slides give five categories of password cracking technique.

### 41

- q: In 1–2 sentences, explain From "In" to "In Charge" and include one important detail.
- keywords: from "in" to "in charge" | escalating | privileges | second
- answer: Escalating privileges is the second stage of system hacking. The attacker uses the password obtained in stage 1 to get into the target system, then tries to attain higher-level privileges . Privilege escalation attacks take advantage of design flaws, programming errors, bugs, and configuration oversights in the OS/applications. These elevated privileges let attackers view sensitive info, delete files, or install malware (viruses, Trojans, worms).

### 42

- q: In 1–2 sentences, explain Staying In the House and include one important detail.
- keywords: staying in the house | after | gaining | access
- answer: After gaining access and escalating privileges, attackers work to maintain that access for further exploitation - or to turn the compromised system into a launchpad for attacking other systems on the network. They remotely execute malicious applications such as keyloggers and spyware to hold onto access and steal usernames/passwords, hiding their tools using rootkits, steganography, and NTFS data streams .

### 43

- q: In 1–2 sentences, explain Erasing the Footprints and include one important detail.
- keywords: erasing the footprints | covering | tracks | attacker
- answer: Covering tracks is the attacker's attempt to hide and avoid being detected or "traced out" by removing all logs/traces generated while accessing the target system. Erasing evidence starts with wiping contaminated logs and error messages, and can involve tricking the admin into believing no intrusion has occurred by manipulating event logs.
