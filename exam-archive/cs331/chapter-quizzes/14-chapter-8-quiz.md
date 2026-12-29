# CS331 | Chapter 8 Quiz - Network Layer: Routing

Course: CS331  
Source: docs/academics/computer-science/cs331/exams/14-chapter-8-quiz/chapter-8-quiz.html

## Paper

### CS331 Chapter 8 Quiz: Network Layer: Routing

-  12 questions over 5 concepts: every idea in the Chapter 8 slides is tested at least once.

-  Fill tables and diagrams like the exam: type into the boxes or pick from the menus, then press Check.

- Each question has a model answer that explains the working.

12Questions

15Marks

1Chapters

###  1. Routing vs forwarding/3

 1.
 Routing vs forwarding
Routing or forwarding?

 Activity |  Which |

 Building the table with a protocol |    [choose: choose… / Routing / Forwarding] [answer: Routing]   |

  Looking up one packet's destination to pick an interface  |    [choose: choose… / Routing / Forwarding] [answer: Forwarding]   |

Routing plans; forwarding acts per packet.

 2.
 Routing vs forwarding
 True or false: Internet routing is hierarchical because one flat table for every router would be far too large.

(x) i.True

( ) ii.False
  [answer: 0]

Autonomous systems split the problem.

 3.
 Routing vs forwarding
Static or dynamic routing?

 Description |  Type |

 Entered by an administrator, changes slowly |    [choose: choose… / Static / Dynamic] [answer: Static]   |

 Updated automatically by a protocol |    [choose: choose… / Static / Dynamic] [answer: Dynamic]   |

Static routes are manual; dynamic routes adapt.

###  2. Least-cost paths/3

 1.
 Least-cost paths
 From node A, find the least cost and the next hop to each node.

[diagram: 2 · 5 · 1 · 4 · 1 · 6 · 2 · A · B · C · D · E]

 Destination |  Least cost |  Next hop |

 B |    ____ [answer: 2]   |    ____ [answer: B]   |

 C |    ____ [answer: 3]   |    ____ [answer: B]   |

 D |    ____ [answer: 4]   |    ____ [answer: B]   |

 E |    ____ [answer: 6]   |    ____ [answer: B]   |

 A→B = 2; A→C via B = 2 + 1 = 3 (direct is 5); A→D via B, C = 4; A→E via B, C, D = 6 (other paths cost 8).

 2.
 Least-cost paths
 True or false: The shortest path always has the fewest hops.

( ) i.True

(x) ii.False
  [answer: 1]

 It has the least total cost; a longer path can be cheaper.

###  3. Forwarding tables/3

 1.
 Forwarding tables
 A router has these entries, checked longest mask first: 200.10.8.128/25 → m2, 200.10.8.0/21 → m1, 200.10.0.0/16 → m0, default → m3. Which interface for each destination?

 Destination |  Interface |

 200.10.8.200 |    [choose: choose… / m0 / m1 / m2 / m3] [answer: m2]   |

 200.10.12.5 |    [choose: choose… / m0 / m1 / m2 / m3] [answer: m1]   |

 200.10.99.1 |    [choose: choose… / m0 / m1 / m2 / m3] [answer: m0]   |

 201.1.1.1 |    [choose: choose… / m0 / m1 / m2 / m3] [answer: m3]   |

 200.10.8.100 |    [choose: choose… / m0 / m1 / m2 / m3] [answer: m1]   |

 200 AND 128 = 128 → /25 match. 12 AND 248 = 8 → /21 match. 99 AND 248 = 96 → only /16 matches. 201.x matches nothing → default. 100 AND 128 = 0 → not the /25, but /21 matches.

 2.
 Forwarding tables
Name the route type.

 Entry |  Type |

 0.0.0.0/0 |    [choose: choose… / Network-specific / Host-specific / Default] [answer: Default]   |

 192.168.5.0/24 |    [choose: choose… / Network-specific / Host-specific / Default] [answer: Network-specific]   |

 192.168.5.7/32 |    [choose: choose… / Network-specific / Host-specific / Default] [answer: Host-specific]   |

 /0 matches everything (default); /32 is one host.

###  4. Distance vector and link state/3

 1.
 Distance vector and link state
 Node X has neighbours Y (link cost 3) and Z (link cost 1). Y reports distances P 4, Q 7, R 2; Z reports P 8, Q 2, R 5. Fill X's new table.

 Destination |  Cost |  Next hop |

 P |    ____ [answer: 7]   |    ____ [answer: Y]   |

 Q |    ____ [answer: 3]   |    ____ [answer: Z]   |

 R |    ____ [answer: 5]   |    ____ [answer: Y]   |

 P: min(3 + 4, 1 + 8) = 7 via Y. Q: min(3 + 7, 1 + 2) = 3 via Z. R: min(3 + 2, 1 + 5) = 5 via Y.

 2.
 Distance vector and link state
Distance vector or link state?

 Feature |  Algorithm |

 Shares its whole table with neighbours only |    [choose: choose… / Distance vector / Link state] [answer: Distance vector]   |

 Floods LSPs and builds a full map (LSDB) |    [choose: choose… / Distance vector / Link state] [answer: Link state]   |

 Uses Dijkstra's algorithm |    [choose: choose… / Distance vector / Link state] [answer: Link state]   |

 Uses the Bellman-Ford equation |    [choose: choose… / Distance vector / Link state] [answer: Distance vector]   |

 RIP |    [choose: choose… / Distance vector / Link state] [answer: Distance vector]   |

 OSPF |    [choose: choose… / Distance vector / Link state] [answer: Link state]   |

 DV = neighbour gossip (Bellman-Ford, RIP); LS = everyone builds the same map (LSPs, Dijkstra, OSPF).

###  5. Autonomous systems/3

 1.
 Autonomous systems
Interior or exterior routing protocol?

 Protocol |  Kind |

 RIP |    [choose: choose… / Interior / Exterior] [answer: Interior]   |

 OSPF |    [choose: choose… / Interior / Exterior] [answer: Interior]   |

 EIGRP |    [choose: choose… / Interior / Exterior] [answer: Interior]   |

 BGP |    [choose: choose… / Interior / Exterior] [answer: Exterior]   |

 Interior protocols work inside one AS; BGP connects autonomous systems.

 2.
 Autonomous systems
 A router at the edge of an AS that connects it to a neighbouring AS runs…

( ) a.Only RIP

( ) b.Only BGP

(x) c.An interior protocol inside and BGP outside

( ) d.No routing protocol
  [answer: 2]

Border routers run both.

 3.
 Autonomous systems
 True or false: An autonomous system is a group of networks under one administration with a unique AS number.

(x) i.True

( ) ii.False
  [answer: 0]

That is the definition.
