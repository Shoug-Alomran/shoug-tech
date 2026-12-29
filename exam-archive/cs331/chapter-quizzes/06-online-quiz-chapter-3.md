# CS331 | Online Quiz - Chapter 3 (partial)

Course: CS331  
Source: docs/academics/computer-science/cs331/exams/06-online-quiz-chapter-3/online-quiz-chapter-3.html

## Paper

### CS331 Online Quiz: Data Link Layer (partial)

-  Four questions from this online quiz. The correct answers are from the LMS review; the explanations were added here.

- The tag on each question shows its course chapter.

4Questions

4Marks

1Chapters

Score /4

 CRC encodingMark /1.00

 Ch 3
 If a CRC generator polynomial has a degree of r, how many zero bits are appended to the dataword during CRC encoding?

( ) a.r + 1 zeros

( ) b.2r zeros

( ) c.r - 1 zeros

(x) d.r zeros
  [answer: 3]

 The remainder has r bits, so r zeros are appended before dividing.

 Question 4Mark /1.00

 Ch 3
What is Forward Error Correction (FEC)?

(x) a.A technique to detect and correct a limited number of errors without needing retransmission.

( ) b.An encryption standard for securing L2 frames.

( ) c.A protocol requiring the sender to resend all corrupted data blocks automatically.

( ) d.A mechanism for doubling physical link bandwidth capacity.
  [answer: 0]

 FEC adds enough redundancy for the receiver to repair limited errors by itself, without retransmission.

 p-persistent CSMAMark /1.00

 Ch 3
 In p-persistent CSMA, what step does a station take when it finds the medium idle?

( ) a.Sends a polling frame to the central coordinator.

( ) b.Transmits immediately with probability 1 without waiting.

(x) c.Transmits with probability p, OR waits one time slot with probability (1 - p) and then re-senses.

( ) d.Waits a random exponential backoff time before sensing again.
  [answer: 2]

 Transmitting with probability 1 is 1-persistent. p-persistent transmits with probability p, otherwise waits one slot and senses again.

 CSMA/CDMark /1.00

 Ch 3
 CSMA/CD is widely used in which network topology when a hub is deployed?

( ) a.Mesh topology

( ) b.Point-to-point satellite link

(x) c.Star topology

( ) d.Ring topology
  [answer: 2]

 Stations cabled to a hub form a physical star, and the hub makes them share one collision domain, so CSMA/CD applies.
