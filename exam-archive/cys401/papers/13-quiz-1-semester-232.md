# CYS401 | Quiz 1 (Semester 232)

Course: CYS401  
Source: docs/academics/cybersecurity/cys401/exams/13-quiz-1-semester-232/quiz-1-semester-232.html

## Paper

### Quiz 1 · Semester 232

-  MCQs, the blanks and the McCumber labels are checked automatically; the SecSDLC and defense-in-depth answers show a model answer to mark yourself against.

 Q1: Choose the best option: [0.5 Mark Each = 1 Marks]

 1.

 Which of the following is not a physical security measure to protect against physical hacking?

( ) a)Create a phishing policy.

(x) b)Updating the patches in the software you're working on at your office laptop.

( ) c)Add front desk & restrict unknown access to the back room.

( ) d)Analyze how employees maintain their physical data and data storage peripheral devices.
  [answer: b]

 Patching software is a technical control; it does nothing against someone who walks up to the machine. A phishing policy (a) is also not physical (it is administrative), so the question has two defensible answers; (b) is keyed, matching the same question on the Semester 222 quiz.

 2.

 What is a characteristic of a layered defense-in-depth security approach?

( ) a)Three or more devices are used.

( ) b)Routers are replaced with firewalls.

(x) c)One safeguard failure does not affect the effectiveness of other safeguards.

( ) d)When one device fails, another one takes over.
  [answer: c]

 Defense in depth stacks independent safeguards, so losing one leaves the others working. (d) describes fail-over redundancy, which protects availability, not layering.

 Q2: For each statement, choose the appropriate option from the given table. [1 Marks]

 Utility |  Authentic |

 Integrity |  Accuracy |

 a)
 When the information is the same as it was originally created, placed, stored, or transferred, it is  [choose: choose… / Utility / Authentic / Integrity / Accuracy] [answer: Authentic] .

 Authenticity is the quality of being genuine or original — unchanged since it was created, placed, stored or transferred.

 b)
 If information contains a value different from the user's expectations due to intentional or unintentional modification of the content, it means no  [choose: choose… / Utility / Authentic / Integrity / Accuracy] [answer: Accuracy] .

 Accuracy means free from errors and holding the value the user expects; modified content is no longer accurate.

 c)
 If information is available, but not in the format meaningful to the end user, it means no  [choose: choose… / Utility / Authentic / Integrity / Accuracy] [answer: Utility] .

 Utility is the quality of being useful for a purpose. Data that is present but unreadable to the user has no utility.

 d)
 If an unauthorized user obtains an organization's procedure, this poses a threat to the  [choose: choose… / Utility / Authentic / Integrity / Accuracy] [answer: Integrity]  of the information.

 This is the answer the marked paper accepted for full marks.

 Q3: For the given McCumber Graph, label it with THREE different dimensions. [0.75 Marks]

[diagram: 1 · 3 · 2]

 Axis 1 · vertical axis
  [choose: … / Security goals / Information states / Security measures]

  [choose: … / Availability / Confidentiality / Education / Integrity / Policy / Processing / Storage / Technology / Transmission]

  [choose: … / Availability / Confidentiality / Education / Integrity / Policy / Processing / Storage / Technology / Transmission]

  [choose: … / Availability / Confidentiality / Education / Integrity / Policy / Processing / Storage / Technology / Transmission]

 Axis 2 · diagonal axis
  [choose: … / Security goals / Information states / Security measures]

  [choose: … / Availability / Confidentiality / Education / Integrity / Policy / Processing / Storage / Technology / Transmission]

  [choose: … / Availability / Confidentiality / Education / Integrity / Policy / Processing / Storage / Technology / Transmission]

  [choose: … / Availability / Confidentiality / Education / Integrity / Policy / Processing / Storage / Technology / Transmission]

 Axis 3 · horizontal axis
  [choose: … / Security goals / Information states / Security measures]

  [choose: … / Availability / Confidentiality / Education / Integrity / Policy / Processing / Storage / Technology / Transmission]

  [choose: … / Availability / Confidentiality / Education / Integrity / Policy / Processing / Storage / Technology / Transmission]

  [choose: … / Availability / Confidentiality / Education / Integrity / Policy / Processing / Storage / Technology / Transmission]

 Each axis earns 0.25 when its dimension name and its three labels belong together. The cube's dimensions: Security goals (confidentiality, integrity, availability), Information states (processing, storage, transmission) and Security measures (technology, policy, education).

 Q4: For the given SDLC phases, write any TWO points for each phase to make it SecSDLC. [1 Marks]

[diagram: User · Requirements · Analysis · System Design · Implementation · Integration and · Deployment · Operation and · Maintenance · Product]

System Design

____

Mark yourself:

 Model answer · 0.5 marks

- Security planning and secure architecture design

- Threat modelling and risk assessment of the design

-  Define security functional and assurance requirements

-  Design review against security requirements (attack-surface analysis)

Operation and Maintenance

____

Mark yourself:

 Model answer · 0.5 marks

- Apply patches and security updates

-  Continuously monitor performance and logs with respect to security

-  Incident response and periodic vulnerability assessments / audits

-  Secure disposal of the system and its data at end of life

 Q5: You are working as a security analyst in Hitech security company. The company assigns you the task of implementing a defense-in-depth approach to protect it from various cyber-attacks. For the given scenario, suggest any ONE security control for the given layers (in figure) to protect the company from cyber-attacks. [0.25 marks each = 1.25 marks]

[diagram: Perimeter · Network · Client · Server · Application · Application · Data · Data]

 Layer |  One security control |

 Data |

____

Mark yourself:

 Model answer · 0.25 marksEncryption at rest, or backup and restore

  |

 Application |

____

Mark yourself:

 Model answer · 0.25 marksApplication hardening, input validation / secure coding

  |

 Host (Client / Server) |

____

Mark yourself:

 Model answer · 0.25 marksOS hardening, patching, or antivirus with updates

  |

 Network |

____

Mark yourself:

 Model answer · 0.25 marksNetwork segmentation, or IDS/IPS

  |

 Perimeter |

____

Mark yourself:

 Model answer · 0.25 marksFirewall, or VPN with quarantine for remote access

  |

 ************************ END ************************
