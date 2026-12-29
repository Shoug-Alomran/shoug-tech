# CS331 | Chapter 6 Quiz - Connecting Devices and VLANs

Course: CS331  
Source: docs/academics/computer-science/cs331/exams/12-chapter-6-quiz/chapter-6-quiz.html

## Paper

### CS331 Chapter 6 Quiz: Connecting Devices and VLANs

-  16 questions over 5 concepts: every idea in the Chapter 6 slides is tested at least once.

-  Fill tables and diagrams like the exam: type into the boxes or pick from the menus, then press Check.

- Each question has a model answer that explains the working.

16Questions

17Marks

1Chapters

###  1. Devices and layers/4

 1.
 Devices and layers
 Fill the layer and the data unit of each device.

 Device |  Layer |  Data unit |

 Hub (repeater) |    [choose: choose… / Physical / Data link / Network] [answer: Physical]   |    [choose: choose… / Bits / Frames / Packets] [answer: Bits]   |

 Link-layer switch (bridge) |    [choose: choose… / Physical / Data link / Network] [answer: Data link]   |    [choose: choose… / Bits / Frames / Packets] [answer: Frames]   |

 Router |    [choose: choose… / Physical / Data link / Network] [answer: Network]   |    [choose: choose… / Bits / Frames / Packets] [answer: Packets]   |

 Hub hears bits, switch studies frames, router reads packets.

 2.
 Devices and layers
 True or false: A hub filters frames by their destination MAC address.

( ) i.True

(x) ii.False
  [answer: 1]

 A hub copies every bit out of every other port; it does not look at addresses.

 3.
 Devices and layers
 True or false: A router interface has both an IP address and a MAC address.

(x) i.True

( ) ii.False
  [answer: 0]

 It is a network-layer device that also sits on a link.

 4.
 Devices and layers
 A network built with a hub is physically a ___ but behaves logically like a ___.

( ) a.bus, star

(x) b.star, bus

( ) c.ring, mesh

( ) d.mesh, star
  [answer: 1]

 Cables form a star around the hub, but every station hears every transmission, like a bus.

###  2. Collision and broadcast domains/3

 1.
 Collision and broadcast domains
 In the figure there are  ____ [answer: 5]  collision domains and  ____ [answer: 2]  broadcast domains.

[diagram: Router · Switch · Hub]

 Every switch port is its own collision domain: 3 PCs + the uplink to the router = 4. The hub and everything on it (2 PCs + its link to the router) share 1. Total 5. Each router interface is one broadcast domain: 2.

 2.
 Collision and broadcast domains
 True or false: A switch with 8 connected ports creates 8 collision domains but only 1 broadcast domain.

(x) i.True

( ) ii.False
  [answer: 0]

 Switches split collision domains; routers and VLANs split broadcast domains.

 3.
 Collision and broadcast domains
 Which device (or feature) separates broadcast domains?

( ) a.Hub

( ) b.Repeater

(x) c.Router or VLANs

( ) d.Switch without VLANs
  [answer: 2]

 Broadcasts stop at a router interface; VLANs make separate broadcast domains on one switch.

###  3. Switch learning and forwarding/5

 1.
 Switch learning and forwarding
 The switch table starts empty. For each frame, fill what the switch learns and what it does.

[diagram: Switch · port 1 · A · port 2 · B · port 3 · C · port 4 · D]

 Frame |  Entry learned (station : port) |  Action |

 A → D |    ____ [answer: A1|A:1|A port 1]   |    [choose: choose… / Flood out ports 2, 3, 4 / Forward out port 4 only / Drop] [answer: Flood out ports 2, 3, 4]   |

 D → A |    ____ [answer: D4|D:4|D port 4]   |    [choose: choose… / Flood out ports 1, 2, 3 / Forward out port 1 only / Drop] [answer: Forward out port 1 only]   |

 B → A |    ____ [answer: B2|B:2|B port 2]   |    [choose: choose… / Flood out ports 1, 3, 4 / Forward out port 1 only / Drop] [answer: Forward out port 1 only]   |

 A switch learns the source address and its incoming port. An unknown destination is flooded to every other port; a known one goes out its port only.

 2.
 Switch learning and forwarding
 Redundant links between switches without spanning tree cause…

( ) a.Faster delivery

(x) b.Broadcast storms (frames loop forever)

( ) c.Fewer collisions

( ) d.Smaller MAC tables
  [answer: 1]

Broadcasts circulate endlessly around the loop.

 3.
 Switch learning and forwarding
 True or false: Spanning tree removes loops by logically blocking some ports while keeping the physical links.

(x) i.True

( ) ii.False
  [answer: 0]

Blocked links stay as backups.

 4.
 Switch learning and forwarding
Store-and-forward or cut-through?

 Behaviour |  Switching |

  Receives the whole frame and checks the CRC before sending it on  |    [choose: choose… / Store-and-forward / Cut-through] [answer: Store-and-forward]   |

  Starts forwarding as soon as it reads the destination address  |    [choose: choose… / Store-and-forward / Cut-through] [answer: Cut-through]   |

 Store-and-forward is safer; cut-through is faster.

###  4. Bandwidth and cabling/2

 1.
 Bandwidth and cabling
 10 hosts share a 100 Mbps hub: each gets about  ____ [answer: 10]  Mbps. On a full-duplex 100 Mbps switch each host gets  ____ [answer: 200]  Mbps.

 A hub shares its bandwidth (100 / 10). A full-duplex switch port gives 100 Mbps each way.

 2.
 Bandwidth and cabling
 In a star LAN the cable from a host NIC to the hub can be at most  ____ [answer: 100]  m, and any two nodes at most  ____ [answer: 200]  m apart.

100 m per segment, 200 m between nodes.

###  5. VLANs/3

 1.
 VLANs
A VLAN creates a separate…

( ) a.Collision domain

(x) b.Broadcast domain

( ) c.IP header

( ) d.Physical cable
  [answer: 1]

 VLANs are broadcast domains defined in software.

 2.
 VLANs
 Three advantages of VLANs: lower  ____ [answer: cost]  and installation time, more  ____ [answer: security] , and virtual  ____ [answer: workgroups|workgroup] .

 Cost and time reduction, security, virtual workgroups.

 3.
 VLANs
 True or false: Moving a station to another VLAN requires rewiring the building.

( ) i.True

(x) ii.False
  [answer: 1]

Membership is changed in software.
