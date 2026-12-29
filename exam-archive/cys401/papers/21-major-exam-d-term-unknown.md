# CYS401 | Major Exam D (Term Unknown)

Course: CYS401  
Source: docs/academics/cybersecurity/cys401/exams/21-major-exam-d-term-unknown/major-exam-d-term-unknown.html

## Paper

### Major Exam D · Term unknown

-  Out of 20 marks. Page 1 (the cover) wasn't photographed, so the term is unknown.

-  The Hill question was marked with K−1 × column vector, the opposite of the slides' row × K example.

 Page 1 of 7 is not included — the cover page (course details, term and instructions) wasn't photographed.

 Question No.1:[  /5 Marks]

 Part 1: Choose the Best Option. [0.5 each = 2.5 Marks]

 1.

 ______ Threat modeling approach aims at selecting or developing countermeasures in relation to the value of the assets to be protected.

( ) a)STRIDE

( ) b)VAST

(x) c)PASTA

( ) d)TRIKE
  [answer: c]

 PASTA (Process for Attack Simulation and Threat Analysis) is the seven-stage, risk-centric method that selects or develops countermeasures according to the value of the assets. TRIKE (chosen on the marked paper, wrong) builds a requirements model from acceptable risk levels; STRIDE classifies threats; VAST targets Agile teams.

 2.

 ______ uses a number of substitutions at different positions in the message, where a unit from the plaintext is mapped to one of several possibilities in the ciphertext and vice versa

( ) a)Polygram Ciphers

( ) b)Monoalphabetic Ciphers

( ) c)Homophonic Ciphers

(x) d)Polyalphabetic Ciphers
  [answer: d]

 Polyalphabetic ciphers (e.g. Vigenère) switch between several substitution alphabets depending on the position, so one plaintext letter can become several ciphertext letters.

 3.

 In a “known plaintext attack” the attacker knows ______

( ) a)predetermined selected ciphertext

( ) b)one plaintext and one key

(x) c)plaintext and ciphertext

( ) d)predetermined selected plaintext
  [answer: c]

 Known plaintext: the attacker has plaintext–ciphertext pairs and tries to find the key. Choosing the plaintext or ciphertext would make it a chosen-plaintext or chosen-ciphertext attack.

 4.

 In Information Security a “Trojan Horse” refers to a:

(x) a)a useful, or apparently useful, program or command procedure but with hidden (malicious) side-effects

( ) b)a computer virus

( ) c)program that sends large volumes of unwanted e-mail

( ) d)program which secretly takes over another networked computer then uses it to indirectly launch attacks
  [answer: a]

 A Trojan looks useful but hides malicious behaviour, and unlike a virus it doesn't replicate. Option d describes a bot/zombie.

 5.

 Hackers usually used the computer virus for ______ purpose.

( ) a)To log, monitor each and every user’s stroke

( ) b)To gain access the sensitive information like user’s Id and Passwords

( ) c)To corrupt the user’s data stored in the computer system

(x) d)All of the above
  [answer: d]

 Viruses are used for all three: keystroke logging, stealing credentials and corrupting data.

Page 2 of 7

 Part II: For each statement, choose the appropriate option from the given table. [0.5 each = 2.5 Marks]

 Smishing |  Passive Threat |  Vishing |  Virus Hoax |

 Active Threat |  Spear phishing |  Phishing |  Spam email |

 a)
 An email message containing warning related to a non-existent computer security threat, asking a user to delete system files falsely identified as malware, and/or prompting them to share the message with others is an example of:  [choose: choose… / Smishing / Passive Threat / Vishing / Virus Hoax / Active Threat / Spear phishing / Phishing / Spam email] [answer: Virus Hoax]

 A warning about a threat that doesn't exist, asking you to delete real files or forward the message, is a virus hoax.

 b)
 According to the New York Times, this type of phishing is likely to be conducted by sophisticated groups using e-mail or instant messaging in order to get financial gain, trade secrets or other sensitive data from a targeted organization.  [choose: choose… / Smishing / Passive Threat / Vishing / Virus Hoax / Active Threat / Spear phishing / Phishing / Spam email] [answer: Spear phishing]

 Aimed at a specific, targeted organization, so spear phishing.

 c)
 You receive an email in your Inbox from your bank telling you there is a problem with your account. The email provides instructions and a link so you can log into your account and fix the problem.  [choose: choose… / Smishing / Passive Threat / Vishing / Virus Hoax / Active Threat / Spear phishing / Phishing / Spam email] [answer: Phishing]

 A mass email pretending to be a reputable source (the bank) with a login link is classic phishing.

 d)
 The attack that focuses on capturing small packets from the network transmitted by other computers and reading the data content in search of any type of information is:  [choose: choose… / Smishing / Passive Threat / Vishing / Virus Hoax / Active Threat / Spear phishing / Phishing / Spam email] [answer: Passive Threat]

 Capturing and reading traffic without changing it (sniffing) is a passive threat.

 e)
 Janet receives an email enticing her to click a link. But when she clicks this link she is taken to a website for her bank, asking her to reset her account info. However, Janet noticed that the bank is not hers and the website is not for her bank. What type of attack is this?  [choose: choose… / Smishing / Passive Threat / Vishing / Virus Hoax / Active Threat / Spear phishing / Phishing / Spam email] [answer: Spam email]

 The email went out in bulk to people who aren't even the bank's customers, so it is spam; this was marked correct on the paper.

 Question No.2:[  /4.5 Marks]

 1. (a) What does VAST stand for? What is the goal of VAST? [1 Marks]

____

Mark yourself:

 Model answer · 1 marks
 VAST = Visual, Agile and Simple Threat modeling (0.5).

 Goal: to integrate threat and risk management into an Agile programming environment on a scalable basis, so threat modeling keeps up with fast development cycles (0.5).

 On the marked paper, “Vulnerability Agile System Threat” lost the first half mark: the V is Visual.

 (b) In VAST, two threat models are built to address both the development and infrastructure teams. Briefly explain each. [1 Marks]

____

Mark yourself:

 Model answer · 1 marks
 Application threat model (for development teams): built with process-flow diagrams, giving an architectural view of the application and how users interact with it.

 Operational threat model (for infrastructure teams): built with data-flow diagrams, showing the infrastructure from an attacker's view and how data flows between layers and systems.

Page 3 of 7

 2. State the difference between virus and worm based on the given parameters. [1 Marks]

 Parameter |  Virus |  Worm |

 How they infect a computer? |
____
  |
____
  |

 Dependency (Attack vector) |
____
  |
____
  |

 Affecting speed |
____
  |
____
  |

Mark yourself:

 Model answer · 1 marks
 How they infect: a virus inserts itself into a host file or program and runs when that program is run; a worm exploits vulnerabilities and spreads across the network (e.g. by email) on its own.

 Dependency: a virus needs a host program and a human action to spread; a worm is standalone and self-replicating, needing no host or user.

 Speed: a virus spreads more slowly (only as fast as people share infected files); a worm spreads much faster.

 3. Write down the three ways the Threat Modeling can be approached [1.5 Marks]

____

Mark yourself:

 Model answer · 1.5 marks
 1) Focused on assets: start from what is valuable and work out how it can be attacked.

 2) Focused on attackers: profile likely attackers, their goals and abilities.

 3) Focused on software: analyse the system's design and code for weaknesses.

 The marked paper scored 0.25 for “profile of attackers” only; “abstraction of the system” and “threats” are not the three approaches.

 Question No.3:[  /5 Marks]

 1. Suppose you want to send a plaintext message of length 5189 bits to your friend using DES and 3DES algorithm. How many total numbers of padding bits you need to send the complete message. (Assuming the block size same as key size used for brute force) [2 Marks]

 DES (56-bit blocks):  ____ [answer: 19]  bits

 3DES (168-bit blocks):  ____ [answer: 19]  bits

 DES: 5189 ÷ 56 = 92.66 → 93 blocks; 93 × 56 = 5208; padding = 5208 − 5189 = 19 bits. 3DES: 5189 ÷ 168 = 30.89 → 31 blocks; 31 × 168 = 5208; padding = 5208 − 5189 = 19 bits. Always round the block count up and write it down, then subtract.

Page 4 of 7

 2. For each of the given figure, write an appropriate cyber security threat category. Also write any two attacks that belong to each category. [0.75 for each category = 3 Marks]

 Category:  [choose: choose… / Interruption / Interception / Modification / Fabrication] [answer: Fabrication]

____

Mark yourself:

 Model answer · 0.5 marks
 Spoofing (fake messages or records inserted), replay attacks; phishing emails sent in someone's name also count.

 Category:  [choose: choose… / Interruption / Interception / Modification / Fabrication] [answer: Modification]

____

Mark yourself:

 Model answer · 0.5 marks
 Man-in-the-middle altering data in transit, data tampering / data diddling, website defacement. Give two: the paper lost 0.25 for naming only one.

 Category:  [choose: choose… / Interruption / Interception / Modification / Fabrication] [answer: Interception]

____

Mark yourself:

 Model answer · 0.5 marks
 Eavesdropping, sniffing / wiretapping, man-in-the-middle reading traffic, shoulder surfing.

 Category:  [choose: choose… / Interruption / Interception / Modification / Fabrication] [answer: Interruption]

____

Mark yourself:

 Model answer · 0.5 marks
 Denial of service (DoS/DDoS), ransomware, cutting a cable or destroying hardware.

 The four threat categories each attack one property: interruption → availability, interception → confidentiality, modification → integrity, fabrication → authenticity.

 Question No.4:[  /5.5 Marks]

 1. (a) Captain John has to send a secret message using Playfair algorithm to his soldiers at Line of Control. If key is “occurrence”, and the encrypted message is “PFIZTZEOUZ”, what would be the plain text? Show the complete working. [1 Marks]

 Build the matrix here (checked, not marked), then write the plaintext.

   ____   |    ____   |    ____   |    ____   |    ____   |

   ____   |    ____   |    ____   |    ____   |    ____   |

   ____   |    ____   |    ____   |    ____   |    ____   |

   ____   |    ____   |    ____   |    ____   |    ____   |

   ____   |    ____   |    ____   |    ____   |    ____   |
  [answer: OCURENABDFGHIKLMPQSTVWXYZ]

 Plaintext:  ____ [answer: TALLTREE|TALXLTREEX|TALXLTREE|TALLTREEX]

 Matrix rows: O C U R E / N A B D F / G H I K L / M P Q S T / V W X Y Z. Decrypt each pair: PF→TA IZ→LX TZ→LT EO→RE UZ→EX. That reads TALXLTREEX; drop the filler X between the double L and the trailing X: TALL TREE.

Page 5 of 7

 (b) What is the factor on which the cryptanalysis of Playfair cipher depends upon? [0.5 Marks]

  ____

 Playfair hides single-letter frequencies, but each pair always encrypts the same way, so cryptanalysis relies on digram (letter-pair) frequencies to rebuild the keyword matrix. “No frequency on the table letters / I and J count as the same” scored 0 on the paper.

 2. (a) Decrypt the Ciphertext “YGFI” using Hill Cipher with a KEY (K−1) = 1922139. Starting with A=0, B=1, … Z=25. Show the complete working. [1.5 Marks]

 A |  B |  C |  D |  E |  F |  G |  H |  I |  J |  K |  L |  M |  N |  O |  P |  Q |  R |  S |  T |  U |  V |  W |  X |  Y |  Z |

 0 |  1 |  2 |  3 |  4 |  5 |  6 |  7 |  8 |  9 |  10 |  11 |  12 |  13 |  14 |  15 |  16 |  17 |  18 |  19 |  20 |  21 |  22 |  23 |  24 |  25 |

 Plaintext:  ____ [answer: OKRA]

 This paper multiplies the matrix by the pair as a column (K−1 × C), which is how it was marked full:

-  YG: K−1 × (24, 6)T = (534, 582) mod 26 = (14, 10) → OK

-  FI: K−1 × (5, 8)T = (199, 182) mod 26 = (17, 0) → RA

 Plaintext OKRA. Row × K−1 gives QCLH, which isn't a word. The orientation differs between papers (the slides' worked example multiplies row × K), so check which one gives a readable word and write the orientation you used.

 (b) What are the possible block sizes on which the hill cipher works? [0.5 Marks]

____

Mark yourself:

 Model answer · 0.5 marks
 Any block size n (2, 3, 4, …): the key is an n × n matrix that is invertible mod 26, and the plaintext is split into blocks of n letters. Larger n hides more frequency information.

 “26! = 4.03 × 10²⁶” scored 0: that is the key count for a monoalphabetic substitution.

Page 6 of 7

 3. What does unconditionally secure cipher mean? Give one example of unconditionally secure cipher. [0.5 Marks]

____

Mark yourself:

 Model answer · 0.5 marks
 A cipher is unconditionally secure if the ciphertext gives the attacker no information about the plaintext, no matter how much ciphertext or computing power they have. Example: the one-time pad.

 4. Encrypt the message “THIS IS A SUPER SECRET MESSAGE”, using 5-row rail fence cipher. [1.5 Marks]

 Ciphertext:  ____ [answer: TUEEHSPRTGIAECMASSREESISS]

 Write the letters (spaces removed) in a zigzag down 5 rails and back up, then read the rails top to bottom: rail 1: TUEE · rail 2: HSPRTG · rail 3: IAECMA · rail 4: SSREES · rail 5: ISS. Ciphertext TUEE HSPRTG IAECMA SSREES ISS.

GOODLUCK!!!!

Page 7 of 7
