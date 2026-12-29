# CS331 | Chapter 10 Quiz - DNS and the Application Layer

Course: CS331  
Source: docs/academics/computer-science/cs331/exams/16-chapter-10-quiz/chapter-10-quiz.html

## Paper

### CS331 Chapter 10 Quiz: DNS and the Application Layer

-  18 questions over 5 concepts: every idea in the Chapter 10 slides is tested at least once.

-  Fill tables and diagrams like the exam: type into the boxes or pick from the menus, then press Check.

- Each question has a model answer that explains the working.

18Questions

21Marks

1Chapters

###  1. Purpose of DNS/3

 1.
 Purpose of DNS
Which question does DNS answer?

( ) a.Which MAC belongs to an IP?

(x) b.Which IP address belongs to this host name?

( ) c.Which port does a process use?

( ) d.Which route is shortest?
  [answer: 1]

 DNS maps names to IP addresses (ARP maps IP to MAC).

 2.
 Purpose of DNS
 DNS is a client-server application that uses port  ____ [answer: 53]  over UDP or TCP.

 Port 53; UDP for normal queries, TCP for zone transfers or large replies.

 3.
 Purpose of DNS
Which protocol maps what?

 Mapping |  Protocol |

 Host name → IP address |    [choose: choose… / DNS / ARP / DHCP] [answer: DNS]   |

 IP address → MAC address |    [choose: choose… / DNS / ARP / DHCP] [answer: ARP]   |

 Gives a host its IP settings |    [choose: choose… / DNS / ARP / DHCP] [answer: DHCP]   |

DNS names, ARP links, DHCP configuration.

###  2. Name space, domains and labels/6

 1.
 Name space, domains and labels
 Using the tree, the full domain name of the node cs is  ____

[diagram: root (.) · com · edu · sa · edu · psu · cs]

 Read the labels from the node up to the root, separated by dots.

 2.
 Name space, domains and labels
 True or false: The root of the DNS tree has an empty label, written as a dot.

(x) i.True

( ) ii.False
  [answer: 0]

That is why an FQDN ends with a dot.

 3.
 Name space, domains and labels
 True or false: Two children of the same node can have the same label.

( ) i.True

(x) ii.False
  [answer: 1]

 Children of one node must have different labels; that keeps names unique.

 4.
 Name space, domains and labels
A domain is…

( ) a.One host

(x) b.A subtree of the domain name space

( ) c.A port number

( ) d.An IP block
  [answer: 1]

 The domain name is the name of the node at the top of that subtree.

 5.
 Name space, domains and labels
Generic or country domain?

 Label |  Kind |

 edu |    [choose: choose… / Generic / Country] [answer: Generic]   |

 org |    [choose: choose… / Generic / Country] [answer: Generic]   |

 sa |    [choose: choose… / Generic / Country] [answer: Country]   |

 mil |    [choose: choose… / Generic / Country] [answer: Generic]   |

 Generic labels describe the organization type; two-letter labels are countries.

 6.
 Name space, domains and labels
Match the generic label.

 Organization |  Label |

 Non-profit organizations |    ____ [answer: org]   |

 Educational institutions |    ____ [answer: edu]   |

 Commercial organizations |    ____ [answer: com]   |

 Network support centres |    ____ [answer: net]   |

org, edu, com, net.

###  3. FQDN vs PQDN/2

 1.
 FQDN vs PQDN
FQDN or PQDN?

 Name |  Kind |

 challenger.atc.fhda.edu. |    [choose: choose… / FQDN / PQDN] [answer: FQDN]   |

 challenger |    [choose: choose… / FQDN / PQDN] [answer: PQDN]   |

 cs.hmme |    [choose: choose… / FQDN / PQDN] [answer: PQDN]   |

 www.funny.int. |    [choose: choose… / FQDN / PQDN] [answer: FQDN]   |

 Only a name that ends with the root dot is fully qualified.

 2.
 FQDN vs PQDN
Who completes a PQDN?

( ) a.The root server

(x) b.The DNS resolver on the client

( ) c.The secondary server

( ) d.The router
  [answer: 1]

 The resolver adds the missing suffix; only an FQDN can be mapped to an address.

###  4. Name servers, zones and caching/4

 1.
 Name servers, zones and caching
Match the server or process.

 Description |  Term |

  Holds pointers to every top-level domain server (13 worldwide)  |    [choose: choose… / Root server / Primary server / Secondary server / Zone transfer / Caching] [answer: Root server]   |

  Loads its zone data from a disk file and is where records are changed  |    [choose: choose… / Root server / Primary server / Secondary server / Zone transfer / Caching] [answer: Primary server]   |

 Copies all its data from the primary server |    [choose: choose… / Root server / Primary server / Secondary server / Zone transfer / Caching] [answer: Secondary server]   |

 The download from primary to secondary |    [choose: choose… / Root server / Primary server / Secondary server / Zone transfer / Caching] [answer: Zone transfer]   |

  Remembering recent answers to reply faster next time  |    [choose: choose… / Root server / Primary server / Secondary server / Zone transfer / Caching] [answer: Caching]   |

 Root servers point to TLD servers; primary loads from disk; secondary copies by zone transfer; caching keeps answers for their TTL.

 2.
 Name servers, zones and caching
 There are  ____ [answer: 13]  root servers.

13 logical root servers, spread worldwide.

 3.
 Name servers, zones and caching
 True or false: DNS is a centralized database stored on one server.

( ) i.True

(x) ii.False
  [answer: 1]

 It is distributed and hierarchical, so there is no single point of failure.

 4.
 Name servers, zones and caching
 True or false: Cached DNS answers carry a time-to-live so out-of-date mappings expire.

(x) i.True

( ) ii.False
  [answer: 0]

TTL limits how long an answer is reused.

###  5. Recursive and iterative resolution/6

 1.
 Recursive and iterative resolution
 Iterative resolution: for each message, who sends it and what does it carry?

[diagram: Host A · Local server · Root server · .com server · mcgraw.com server · Numbered messages 1–8 travel between these servers. · Answer for iterative and for recursive resolution below.]

 Message |  Sent by |  Carries |

 1 |    [choose: choose… / Host A / Local server / Root server / .com server / mcgraw.com server] [answer: Host A]   |    [choose: choose… / Query / Referral / Final IP address] [answer: Query]   |

 3 |    [choose: choose… / Host A / Local server / Root server / .com server / mcgraw.com server] [answer: Root server]   |    [choose: choose… / Query / Referral / Final IP address] [answer: Referral]   |

 4 |    [choose: choose… / Host A / Local server / Root server / .com server / mcgraw.com server] [answer: Local server]   |    [choose: choose… / Query / Referral / Final IP address] [answer: Query]   |

 5 |    [choose: choose… / Host A / Local server / Root server / .com server / mcgraw.com server] [answer: .com server]   |    [choose: choose… / Query / Referral / Final IP address] [answer: Referral]   |

 7 |    [choose: choose… / Host A / Local server / Root server / .com server / mcgraw.com server] [answer: mcgraw.com server]   |    [choose: choose… / Query / Referral / Final IP address] [answer: Final IP address]   |

 8 |    [choose: choose… / Host A / Local server / Root server / .com server / mcgraw.com server] [answer: Local server]   |    [choose: choose… / Query / Referral / Final IP address] [answer: Final IP address]   |

 Iterative: the local server asks root (1–3), then .com (4–5), then mcgraw.com (6–7) itself; each server replies with a referral to the next one until mcgraw.com gives the address, which goes back to A (8).

 2.
 Recursive and iterative resolution
 Recursive resolution: who sends each message?

 Message |  Sent by |  Sent to |

 3 |    [choose: choose… / Host A / Local server / Root server / .com server / mcgraw.com server] [answer: Root server]   |    [choose: choose… / Host A / Local server / Root server / .com server / mcgraw.com server] [answer: .com server]   |

 5 |    [choose: choose… / Host A / Local server / Root server / .com server / mcgraw.com server] [answer: mcgraw.com server]   |    [choose: choose… / Host A / Local server / Root server / .com server / mcgraw.com server] [answer: .com server]   |

 7 |    [choose: choose… / Host A / Local server / Root server / .com server / mcgraw.com server] [answer: Root server]   |    [choose: choose… / Host A / Local server / Root server / .com server / mcgraw.com server] [answer: Local server]   |

 Recursive: each server asks the next one for you (1 A→local, 2 local→root, 3 root→.com, 4 .com→mcgraw.com), and the answer travels back the same way (5 mcgraw.com→.com, 6 .com→root, 7 root→local, 8 local→A).

 3.
 Recursive and iterative resolution
Recursive or iterative?

 Description |  Method |

  The local server receives referrals and contacts every server itself  |    [choose: choose… / Recursive / Iterative] [answer: Iterative]   |

  Each server forwards the query and the answer returns along the same chain  |    [choose: choose… / Recursive / Iterative] [answer: Recursive]   |

 Recursive is a relay race; iterative is "I do it myself".
