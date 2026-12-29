# CS331 | DNS & Application Layer Exam Lab - Final Practice

Course: CS331  
Source: docs/academics/computer-science/cs331/exams/20-dns-and-application-layer-exam-lab/dns-and-application-layer-exam-lab.html

## Paper

RecursiveRecursive: lab1 → PC_ShopQ 1 / 166 · 1 mark

lab1 wants the IP address of PC_Shop. Draw the Recursive DNS resolution arrows, in order.

Map A · Only boxes with the DNS tag are name servers.

Click a box, then another box → arrow. Click an arrow's number to delete it.

[diagram: Root · DNS · Root · SA · SA · EDU · EDU · UNI · DNS · UNI · CS · CS · lab1 · lab1 · lab2 · lab2 · EE · EE · PC_EE · PC_EE · COM · DNS · COM · SHOP · DNS · SHOP · PC_Shop · PC_Shop]

### Your arrows

No arrows yet.

 Green = correct · Red = wrong · Keyboard: ← → to move, Ctrl/⌘+Z to undo an arrow, Esc to deselect.

 Rules this lab uses for the DNS drawings (Qimah / Forouzan style)

-  Only boxes with the DNS tag are name servers. Untagged boxes (SA, EDU, CS…) are domain labels and get skipped.

-  The host's local DNS server is the closest DNS-tagged box above it.

-  If the local server is above the target too, it's authoritative and answers directly.

-  Otherwise the lookup starts at Root, then goes down through each DNS-tagged server toward the target.

-  Recursive: host → local → root → … → authoritative, then the answer comes back the same way.

-  Iterative: the host asks each server itself (host → server, server → host), in chain order.

-  Mixed: host → local is recursive; the local server queries the others iteratively (the textbook "in practice" version).

-  Cached: a cached server address lets the local server skip the root. A cached answer means the local server replies at once.

## Questions with answers (70)

Answer numbers count from 0, matching the numbered options.

### 1

0. Ports & transport
1. DNS queries normally travel over…
2. TCP port 80 | UDP port 53 | UDP port 67 | TCP port 25
3. 1
4. DNS uses UDP port 53 (TCP 53 is used for large replies and zone transfers). 67 is DHCP, 25 is SMTP, 80 is HTTP.

### 2

0. Ports & transport
1. HTTP runs on…
2. UDP, port 80 | TCP, port 80 | TCP, port 21 | UDP, port 53
3. 1
4. HTTP needs reliable delivery, so it uses TCP , default port 80 (HTTPS: 443).

### 3

0. Ports & transport
1. SMTP uses which port?
2. 25 | 110 | 143 | 21
3. 0
4. SMTP = 25 , POP3 = 110, IMAP = 143, FTP control = 21.

### 4

0. Ports & transport
1. POP3 uses which port?
2. 143 | 25 | 110 | 23
3. 2
4. POP3 = 110 . IMAP = 143.

### 5

0. Ports & transport
1. IMAP uses which port?
2. 143 | 110 | 443 | 20
3. 0
4. IMAP = 143 .

### 6

0. Ports & transport
1. FTP opens its control connection on port __ and its data connection on port __.
2. 20 / 21 | 21 / 20 | 25 / 110 | 80 / 443
3. 1
4. Control = 21 , data = 20 . Two separate TCP connections.

### 7

0. Ports & transport
1. FTP is called "out-of-band" because…
2. 0. it uses UDP
   1. control information travels on a separate connection from the file data
   2. it encrypts the control channel
   3. it only works outside the LAN
3. 1
4. Commands and replies go over the control connection (21). File data goes over a separate data connection (20). HTTP is "in-band".

### 8

0. Ports & transport
1. Which pair is correct?
2. Telnet 22, SSH 23 | SSH 22, Telnet 23 | SSH 80, Telnet 21 | Telnet 25, SSH 110
3. 1
4. SSH = 22 , Telnet = 23 .

### 9

0. Ports & transport
1. An application that can't lose any data but tolerates delay (e.g., file transfer, email) should use…
2. UDP | TCP | IP only | ARP
3. 1
4. Reliability matters more than timing, so TCP .

### 10

0. Ports & transport
1. Which is a typical reason to choose UDP for an application?
2. 0. It guarantees in-order delivery
   1. It has congestion control
   2. No connection setup, so lower delay; good for real-time apps and DNS
   3. It retransmits lost segments
3. 2
4. UDP has no handshake, no congestion control, and small headers. That suits real-time media and short query/response exchanges like DNS.

### 11

0. Ports & transport
1. A process on a host is identified by…
2. MAC address only | IP address only | IP address + port number | Hostname only
3. 2
4. IP address identifies the host; port number identifies the process on it.

### 12

0. Ports & transport
1. A socket is…
2. 0. A physical port on the router
   1. The interface (door) between the application process and the transport layer
   2. A DNS record type
   3. A type of cable
3. 1
4. The app sends/receives messages through its socket; the transport layer is on the other side of the door.

### 13

0. Architectures
1. Which architecture has an always-on host with a permanent IP address?
2. Peer-to-peer | Client–server | Hybrid mesh | Ad hoc
3. 1
4. In client–server, the server is always on with a fixed address. Clients may come and go.

### 14

0. Architectures
1. "Self-scalability" is a property of P2P because…
2. 0. peers never leave
   1. each new peer brings new service capacity as well as new demand
   2. it uses a central server
   3. it only uses UDP
3. 1
4. Peers are clients and servers at once, so capacity grows with the number of users.

### 15

0. Architectures
1. In BitTorrent, the tracker…
2. 0. stores the whole file
   1. keeps track of the peers participating in a torrent
   2. encrypts chunks
   3. is the DNS server for the torrent
3. 1
4. The tracker lists peers in the torrent; chunks are exchanged between the peers.

### 16

0. Architectures
1. Why isn't the application layer processed by a router or switch?
2. 0. Routers are too slow
   1. Routers/switches only implement up to the network/data-link layers; application processing happens at the end hosts
   2. Applications use UDP
   3. Routers don't have IP addresses
3. 1
4. Routers process layers 1–3 and switches layers 1–2. Applications live only on end systems.

### 17

0. HTTP
1. HTTP is "stateless". This means…
2. 0. it doesn't use TCP
   1. the server keeps no information about past client requests
   2. it can't send images
   3. each page is encrypted
3. 1
4. The server doesn't remember earlier requests. Cookies are how sites add state on top.

### 18

0. HTTP
1. Non-persistent HTTP means…
2. 0. at most one object is sent over a TCP connection
   1. multiple objects share one TCP connection
   2. HTTP runs over UDP
   3. the server keeps state
3. 0
4. Each object needs its own TCP connection, so 2 RTT per object.

### 19

0. HTTP
1. Persistent HTTP means…
2. 0. the server remembers the user
   1. multiple objects can be sent over a single TCP connection
   2. the connection is encrypted
   3. the page never expires
3. 1
4. The server leaves the connection open after responding (default in HTTP/1.1).

### 20

0. HTTP
1. Which HTTP version uses persistent connections by default?
2. HTTP/1.0 | HTTP/1.1 | HTTP/0.9 | None
3. 1
4. HTTP/1.1 . HTTP/1.0 is non-persistent by default.

### 21

0. HTTP
1. RTT (round-trip time) is…
2. 0. the time to transmit the whole file
   1. the time for a small packet to travel from client to server and back
   2. the propagation time one way
   3. the TCP timeout
3. 1
4. One RTT is used to set up TCP and one more for the request and the start of the response.

### 22

0. HTTP
1. Response time for one object with non-persistent HTTP is…
2. 1 RTT | 2 RTT + file transmission time | RTT + 2 × transmission time | 3 RTT
3. 1
4. 1 RTT for the TCP handshake, 1 RTT for request + first bytes back, plus the time to transmit the file.

### 23

0. HTTP
1. Which method sends form input in the entity body of the request?
2. GET | POST | HEAD | DELETE
3. 1
4. POST puts input in the body. GET puts it in the URL.

### 24

0. HTTP
1. The HEAD method…
2. 0. uploads a file
   1. asks the server to leave the requested object out of the response (headers only)
   2. deletes the object
   3. is only used by proxies
3. 1
4. Same as GET but no body. Useful for debugging and cache checks.

### 25

0. HTTP
1. Status code 404 means…
2. OK | Moved Permanently | Not Found | Bad Request
3. 2
4. 200 OK, 301 Moved Permanently, 400 Bad Request, 404 Not Found , 505 HTTP Version Not Supported.

### 26

0. HTTP
1. Status code 301 means…
2. Not Modified | Moved Permanently (new URL in Location:) | Server error | OK
3. 1
4. 301 = Moved Permanently . 304 = Not Modified.

### 27

0. HTTP
1. Status code 505 means…
2. HTTP Version Not Supported | Bad Request | Not Found | Forbidden
3. 0
4. 505 = HTTP Version Not Supported .

### 28

0. HTTP
1. Cookies are used to…
2. 0. speed up TCP
   1. keep user state across HTTP's stateless requests (identify a user, a cart, a session)
   2. resolve hostnames
   3. encrypt HTTP
3. 1
4. The server sets an ID and the browser sends it back on every request.

### 29

0. HTTP
1. Which is NOT one of the four cookie components?
2. 0. Set-cookie header in the HTTP response
   1. Cookie header in the HTTP request
   2. Cookie file on the user's host, managed by the browser
   3. A cookie table stored in the router
3. 3
4. The four components: Set-cookie in the response, Cookie in the request, the cookie file on the host, and a back-end database at the site. Routers aren't involved.

### 30

0. HTTP
1. A web cache (proxy server) acts as…
2. 0. only a client
   1. only a server
   2. both a client (to the origin) and a server (to the browser)
   3. a DNS server
3. 2
4. It serves browsers and fetches from origin servers.

### 31

0. HTTP
1. Main benefits of a web cache:
2. 0. Encrypts traffic
   1. Reduces response time and reduces traffic on the institution's access link
   2. Assigns IPs
   3. Removes the need for DNS
3. 1
4. Hits are served locally: faster, and the access link carries less traffic.

### 32

0. HTTP
1. In a conditional GET, the cache sends ___ and if the object is unchanged the server replies ___.
2. If-modified-since / 304 Not Modified | Cookie / 200 OK | Set-cookie / 301 | Host / 404
3. 0
4. If unchanged, the server sends 304 Not Modified with no body.

### 33

0. Email
1. The three major components of Internet email are…
2. DNS, DHCP, ARP | User agents, mail servers, SMTP | Browser, proxy, cookie | POP3, IMAP, HTTP
3. 1
4. User agents (Outlook…), mail servers (mailbox + message queue), and SMTP between servers.

### 34

0. Email
1. SMTP is a ___ protocol; HTTP is a ___ protocol.
2. pull / push | push / pull | stateless / stateful | UDP / TCP
3. 1
4. SMTP pushes mail to the receiving server. HTTP clients pull objects.

### 35

0. Email
1. SMTP requires message header and body to be…
2. binary | 7-bit ASCII | encrypted | compressed
3. 1
4. 7-bit ASCII. Binary attachments are encoded (MIME).

### 36

0. Email
1. Which is NOT a mail access protocol?
2. POP3 | IMAP | HTTP (webmail) | SMTP
3. 3
4. SMTP delivers to the receiver's server. POP3, IMAP and HTTP are used to retrieve from it.

### 37

0. Email
1. Which protocol keeps messages on the server and lets the user organize them into folders?
2. POP3 | IMAP | SMTP | FTP
3. 1
4. IMAP keeps user state (folders) across sessions. POP3 is download-and-delete (or download-and-keep) and is stateless across sessions.

### 38

0. Email
1. Does SMTP send mail directly from the sender's PC to the receiver's PC?
2. 0. Yes, always
   1. No. It goes sender UA → sender's mail server → receiver's mail server; the receiver pulls it later
   2. Only on the same LAN
   3. Only with IMAP
3. 1
4. There's no intermediate relay between the two mail servers, but there are always two SMTP hops starting from the user agent.

### 39

0. Email
1. Does SMTP use persistent connections?
2. No | Yes, several messages can go over one TCP connection | Only with UDP | Only for attachments
3. 1
4. SMTP uses persistent TCP connections.

### 40

0. DNS
1. Why is DNS a distributed database rather than centralized?
2. 0. To hide IP addresses
   1. A centralized design has a single point of failure, huge traffic volume, distant users and hard maintenance. It doesn't scale.
   2. Because UDP requires it
   3. To avoid caching
3. 1
4. Spreading the data across many servers makes DNS scalable and reliable.

### 41

0. DNS
1. Which is NOT a DNS service?
2. 0. Hostname-to-IP translation
   1. Host aliasing
   2. Mail server aliasing
   3. Assigning IP addresses to hosts
3. 3
4. DNS also does load distribution. Assigning addresses is DHCP .

### 42

0. DNS
1. Root name servers…
2. 0. give the final IP of every host
   1. point the resolver to the right TLD servers
   2. assign domain names
   3. store web pages
3. 1
4. There are 13 logical root servers, each replicated many times.

### 43

0. DNS
1. A TLD server (.com, .sa, .edu)…
2. 0. returns the authoritative server for the requested domain
   1. stores webpages
   2. assigns private IPs
   3. converts IP → MAC
3. 0
4. TLD servers give a referral (NS record) to the domain's authoritative server.

### 44

0. DNS
1. Which server gives the official, final mapping for hosts in its domain?
2. Root | Local | TLD | Authoritative
3. 3
4. The authoritative server. Answers from a cache are "non-authoritative".

### 45

0. DNS
1. The local DNS server…
2. 0. is the top of the hierarchy
   1. is not strictly part of the hierarchy; it acts as a proxy for the host and caches answers
   2. only serves .com
   3. assigns IPs
3. 1
4. Each ISP, university or company has one (the "default name server"). The host learns its address via DHCP.

### 46

0. DNS
1. Which resolution style puts heavy load on the upper levels of the hierarchy?
2. Iterative | Recursive | Both equally | Neither
3. 1
4. In recursive resolution, root and TLD servers have to keep state and finish every lookup themselves.

### 47

0. DNS
1. In iterative resolution, a server that doesn't know the answer replies with…
2. an error | a referral to the next server to ask | the webpage | a MAC address
3. 1
4. "I don't know, but ask this server."

### 48

0. DNS
1. Cached DNS entries…
2. 0. are permanent
   1. disappear after their TTL (time to live) expires
   2. are stored only at root servers
   3. are never used
3. 1
4. Caching speeds up lookups, but an entry can be stale until its TTL runs out.

### 49

0. DNS
1. Resource record type A maps…
2. 0. hostname → IPv4 address
   1. domain → authoritative name server
   2. alias → canonical name
   3. domain → mail server
3. 0
4. A : name → IPv4. AAAA: name → IPv6.

### 50

0. DNS
1. Resource record type NS maps…
2. 0. hostname → IP
   1. domain → hostname of its authoritative name server
   2. alias → canonical name
   3. IP → hostname
3. 1
4. NS records are how referrals work.

### 51

0. DNS
1. Resource record type CNAME gives…
2. the canonical (real) name for an alias | the mail server | the IPv4 address | the TTL
3. 0
4. e.g. www.ibm.com is an alias for servereast.backup2.ibm.com.

### 52

0. DNS
1. Resource record type MX gives…
2. the name of the mail server for a domain | the IPv6 address | the root server | the web server
3. 0
4. Mail servers look up the receiver's domain MX before opening SMTP.

### 53

0. DNS
1. DNS query and reply messages…
2. 0. have different formats
   1. have the same message format
   2. use different ports
   3. are always sent over TCP
3. 1
4. Same format, with a 16-bit ID so the reply can be matched to the query.

### 54

0. DNS
1. In practice, the host → local DNS query is ___, and local → root/TLD/auth queries are ___.
2. iterative / recursive | recursive / iterative | recursive / recursive | iterative / iterative
3. 1
4. The host asks once and waits (recursive); the local server chases the referrals itself (iterative).

### 55

0. DHCP (bonus)
1. The correct order of DHCP messages is…
2. 0. Offer, Discover, ACK, Request
   1. Discover, Offer, Request, ACK
   2. Request, Offer, Discover, ACK
   3. Discover, Request, Offer, ACK
3. 1
4. DORA : Discover, Offer, Request, ACK.

### 56

0. DHCP (bonus)
1. DHCP runs over…
2. TCP 67/68 | UDP 67 (server) / 68 (client) | UDP 53 | TCP 80
3. 1
4. UDP : server 67, client 68.

### 57

0. HTTP timing
1. A page = 1 base HTML file + 10 referenced images (all small, ignore transmission time). Non-persistent HTTP, no parallel connections. Total time in RTTs?
2. 22
3. RTT
4. Each object needs 2 RTT (TCP setup + request/response). 11 objects × 2 = 22 RTT .

### 58

0. HTTP timing
1. Same page (base + 10 images). Non-persistent HTTP with 5 parallel connections. Total RTTs?
2. 6
3. RTT
4. Base: 2 RTT. Then 10 images in 2 batches of 5, each batch 2 RTT, so 4. Total = 6 RTT .

### 59

0. HTTP timing
1. Same page. Persistent HTTP without pipelining. Total RTTs?
2. 12
3. RTT
4. Base: 2 RTT (setup + request). Each image then needs 1 RTT on the open connection: 10. Total = 12 RTT .

### 60

0. HTTP timing
1. Same page. Persistent HTTP with pipelining. Total RTTs?
2. 3
3. RTT
4. Base: 2 RTT. All 10 requests are sent back to back, so 1 more RTT. Total = 3 RTT .

### 61

0. HTTP + DNS
1. To find a web server's IP, the client visits 3 DNS servers with RTTs of 3 ms, 20 ms and 26 ms. RTT to the web server = 10 ms. The page is a single small HTML file. Total time (ms) from click to receiving the page?
2. 69
3. ms
4. DNS: 3 + 20 + 26 = 49 ms. HTTP: 2 × 10 = 20 ms. Total = 69 ms .

### 62

0. HTTP + DNS
1. Same DNS lookup (49 ms), RTT₀ = 10 ms, but the HTML references 8 more small objects on the same server. Non-persistent, no parallel connections. Total ms?
2. 229
3. ms
4. 49 + 2(10) + 8 × 2(10) = 49 + 20 + 160 = 229 ms .

### 63

0. HTTP + DNS
1. Same (49 ms DNS, RTT₀ = 10 ms, base + 8 objects). Non-persistent with 5 parallel connections. Total ms?
2. 109
3. ms
4. 49 + 20 (base) + 2 batches × 20 = 49 + 20 + 40 = 109 ms .

### 64

0. HTTP + DNS
1. Same (49 ms DNS, RTT₀ = 10 ms, base + 8 objects). Persistent, no pipelining. Total ms?
2. 149
3. ms
4. 49 + 20 + 8 × 10 = 149 ms .

### 65

0. HTTP + DNS
1. Same (49 ms DNS, RTT₀ = 10 ms, base + 8 objects). Persistent with pipelining. Total ms?
2. 79
3. ms
4. 49 + 20 + 10 = 79 ms .

### 66

0. HTTP timing
1. Non-persistent HTTP, one object of 1,000,000 bits, link rate 10 Mbps, RTT = 50 ms. Response time (ms)?
2. 200
3. ms
4. 2 × RTT + L/R = 100 ms + (10⁶ / 10⁷ s = 100 ms) = 200 ms .

### 67

0. DNS counting
1. In Map A, lab1 resolves PC_Shop recursively (no caching). How many DNS messages in total?
2. 8
3. msgs
4. Chain UNI → Root → COM → SHOP: 4 queries down and 4 replies back = 8 .

### 68

0. DNS counting
1. In Map B, PC1 resolves PC_MOH iteratively (no caching). How many DNS messages?
2. 8
3. msgs
4. 

### 69

0. Web cache
1. An institution's access link carries 15 Mbps of web traffic. A web cache is installed with a hit rate of 0.4. How much traffic (Mbps) still crosses the access link?
2. 9
3. Mbps
4. Only misses (60%) go to the Internet: 0.6 × 15 = 9 Mbps .

### 70

0. DNS counting
1. A host resolves a name with the mixed method (recursive to local, iterative after). The local server contacts root, TLD and authoritative servers (nothing cached). How many DNS messages in total?
2. 8
3. msgs
4. Host ↔ local: 2. Local ↔ root, TLD, auth: 3 × 2 = 6. Total = 8 .

## Answer key

- T1: 
  - name: Map A
  - s: Root*(SA(EDU(UNI*(CS(lab1! lab2!) EE(PC_EE!)))) COM*(SHOP*(PC_Shop!)))
- T2: 
  - name: Map B
  - s: Root*(SA*(EDU*(PSU*(CCIS(PC1! PC2!) COE(PC3!))) GOV(MOH*(PC_MOH!))) COM*(GOOGLE*(MAIL(PC_Mail!))))
- T3: 
  - name: Map C
  - s: Root*(SA*(COM(STC*(PC_STC!)) EDU(KSU*(CS(labA! labB!) IS(PC_IS!)))) UK*(AC(OX*(PC_OX!))))
- T4: 
  - name: Map D
  - s: Root*(ORG*(ACM*(CHAPTER(PC_ACM!)) IEEE(PC_IEEE!)) NET*(ISP*(HOME(Laptop! Phone!))))

- T1: 
  0. lab1 | PC_Shop
  1. lab2 | PC_Shop
  2. PC_EE | PC_Shop
  3. PC_Shop | lab1
  4. PC_Shop | PC_EE
  5. lab1 | PC_EE
  6. lab1 | lab2
- T2: 
  0. PC1 | PC_Mail
  1. PC1 | PC_MOH
  2. PC_MOH | PC3
  3. PC_Mail | PC2
  4. PC_MOH | PC_Mail
  5. PC1 | PC3
- T3: 
  0. labA | PC_OX
  1. labA | PC_STC
  2. PC_OX | PC_IS
  3. PC_STC | labB
  4. labA | PC_IS
- T4: 
  0. Laptop | PC_ACM
  1. PC_IEEE | Phone
  2. PC_ACM | PC_IEEE
  3. Phone | Laptop
