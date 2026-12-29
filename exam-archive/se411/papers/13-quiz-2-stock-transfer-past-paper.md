# SE411 | Quiz 2: Stock Transfer (Past Paper)

Course: SE411  
Source: docs/academics/software-engineering/se411/exams/13-quiz-2-stock-transfer-past-paper/quiz-2-stock-transfer-past-paper.html

## Paper

SE411 · Software Construction · Past paper

### Quiz 2: Stock Transfer (Past Paper)

 Another real SE411 Quiz 2, with the Stock Transfer code question. Use Check answer on any question to see its answer and explanation straight away, or submit at the end for your total.

Marks3.5 of 5

Questions5 MCQ, 2 written

CoversChapter 5

 The paper has a third page we don't have, worth the last 1.5 marks. Written and code answers are checked for the key points the question asks for, and you can mark them yourself after reading the model answer.

### Question 1: Multiple choice
2.5 marks

Circle the correct answer for each question.

0.5 mark

1.Thread 1 locks A and then tries to lock B. At the same time, Thread 2 locks B and then tries to lock A. Which change prevents deadlock, using the technique from the slides?

( ) AGive Thread 1 a higher priority than Thread 2

( ) BMake both threads acquire the locks in the same global order, for example always A before B

( ) CCall Thread.yield() between the two lock() calls

( ) DReplace both locks with fair ReentrantLocks

0.5 mark

2.A list is wrapped with Collections.synchronizedList(new ArrayList<>()). One thread iterates over it with a for-each loop while another thread adds elements. What is the most likely result?

( ) AThe loop runs safely because every method of the wrapper is synchronized

( ) BThe iterator throws ConcurrentModificationException

( ) CThe new elements are added after the loop finishes

( ) DThe adding thread throws IllegalMonitorStateException

0.5 mark

3.Which code is equivalent to public synchronized void xMethod() { body }?

( ) Apublic void xMethod() { synchronized (xMethod) { body } }

( ) Bpublic void xMethod() { synchronized (this) { body } }

( ) Cpublic void xMethod() { synchronized (Object.class) { body } }

( ) Dpublic static void xMethod() { synchronized (this) { body } }

0.5 mark

4.A ReentrantLock is created with new ReentrantLock(true). Compared with the default lock, which statement is correct?

( ) AThe longest-waiting thread gets the lock first, so starvation is avoided, but overall performance may be lower

( ) BThe lock can be acquired by several threads at once

( ) CThe lock is released automatically when the thread leaves the method

( ) DPerformance is better, because fewer threads have to wait

0.5 mark

5.A thread is blocked inside Thread.sleep(5000) when another thread calls interrupt() on it. What happens?

( ) ANothing; the sleep always lasts the full 5 seconds

( ) BThe thread wakes up and an InterruptedException is thrown

( ) CThe thread finishes immediately and cannot be restarted

( ) DOnly the interrupted flag is set; the thread keeps sleeping

### Question 2: Stock Transfer
1 marks

Stock moves between warehouses at the same time. Every Warehouse has a unique int id and its own lock.

```
public class Warehouse {
  private int id;
  private int stock;
  private final ReentrantLock lock = new ReentrantLock();

  public Warehouse(int id, int stock) { this.id = id; this.stock = stock; }
  public int getId() { return id; }
  public int getStock() { return stock; }
  public void remove(int q) { stock -= q; }
  public void add(int q) { stock += q; }
  public ReentrantLock getLock() { return lock; }
}

public class StockTransfer implements Runnable {
  private Warehouse from, to;
  private int quantity;

  public StockTransfer(Warehouse from, Warehouse to, int quantity) {
    this.from = from; this.to = to; this.quantity = quantity;
  }

  @Override
  public void run() {
    from.getLock().lock();
    to.getLock().lock();
    if (from.getStock() >= quantity) {
      from.remove(quantity);
      to.add(quantity);
    }
    to.getLock().unlock();
    from.getLock().unlock();
  }
}
```

0.5 mark

6.a) One thread runs StockTransfer(W1, W2, 5) and another runs StockTransfer(W2, W1, 3) at the same time. Describe the problem that can occur.

____

0 words

0.5 mark

7.b) Identify a second weakness in how the locks are used in run().

____

0 words

0 of 7 answered. Answers are saved in this browser.

 SE411 · Quiz 2: Stock Transfer (Past Paper) · 3.5 marks

## Questions with answers (2)

Answer numbers count from 0, matching the numbered options.

### 1

- title: Question 1: Multiple choice
- intro: Circle the correct answer for each question.
- items: 
  0. - type: mcq
     - q: Thread 1 locks A and then tries to lock B. At the same time, Thread 2 locks B and then tries to lock A. Which change prevents deadlock, using the technique from the slides?
     - pts: 0.5
     - c: Preventing deadlock
     - ch: Ch 5
     - opts: 
       0. Give Thread 1 a higher priority than Thread 2
       1. Make both threads acquire the locks in the same global order, for example always A before B
       2. Call Thread.yield() between the two lock() calls
       3. Replace both locks with fair ReentrantLocks
     - a: 1
     - why: This is resource ordering. With A always first, a thread holding B never waits for A, so there's no circle. Priority, yield and fairness change who runs next, not who holds what.
     - CORRECT ANSWER: Make both threads acquire the locks in the same global order, for example always A before B
  1. - type: mcq
     - q: A list is wrapped with Collections.synchronizedList(new ArrayList<>()) . One thread iterates over it with a for-each loop while another thread adds elements. What is the most likely result?
     - pts: 0.5
     - c: Fail-fast iterators
     - ch: Ch 5
     - opts: 
       0. The loop runs safely because every method of the wrapper is synchronized
       1. The iterator throws ConcurrentModificationException
       2. The new elements are added after the loop finishes
       3. The adding thread throws IllegalMonitorStateException
     - a: 1
     - why: The wrapper locks each single call, but the iterator is fail-fast: it fails when the list changes under it. Put the whole loop inside synchronized (list) { ... } .
     - CORRECT ANSWER: The iterator throws ConcurrentModificationException
  2. - type: mcq
     - q: Which code is equivalent to public synchronized void xMethod() { body } ?
     - pts: 0.5
     - c: synchronized statements
     - ch: Ch 5
     - opts: 
       0. public void xMethod() { synchronized (xMethod) { body } }
       1. public void xMethod() { synchronized (this) { body } }
       2. public void xMethod() { synchronized (Object.class) { body } }
       3. public static void xMethod() { synchronized (this) { body } }
     - a: 1
     - why: A synchronized instance method locks this . A method name isn't an object, Object.class is a different lock, and a static method has no this .
     - CORRECT ANSWER: public void xMethod() { synchronized (this) { body } }
  3. - type: mcq
     - q: A ReentrantLock is created with new ReentrantLock(true). Compared with the default lock, which statement is correct?
     - pts: 0.5
     - c: Fairness policy
     - ch: Ch 5
     - opts: 
       0. The longest-waiting thread gets the lock first, so starvation is avoided, but overall performance may be lower
       1. The lock can be acquired by several threads at once
       2. The lock is released automatically when the thread leaves the method
       3. Performance is better, because fewer threads have to wait
     - a: 0
     - why: true turns the fairness policy on: first come, first served. Keeping that order costs time. You still have to call unlock() yourself.
     - CORRECT ANSWER: The longest-waiting thread gets the lock first, so starvation is avoided, but overall performance may be lower
  4. - type: mcq
     - q: A thread is blocked inside Thread.sleep(5000) when another thread calls interrupt() on it. What happens?
     - pts: 0.5
     - c: Thread methods
     - ch: Ch 5
     - opts: 
       0. Nothing; the sleep always lasts the full 5 seconds
       1. The thread wakes up and an InterruptedException is thrown
       2. The thread finishes immediately and cannot be restarted
       3. Only the interrupted flag is set; the thread keeps sleeping
     - a: 1
     - why: Interrupting a sleeping thread wakes it with InterruptedException. The flag alone is set only when the thread is running or ready.
     - CORRECT ANSWER: The thread wakes up and an InterruptedException is thrown

### 2

- title: Question 2: Stock Transfer
- intro: 
      <p>Stock moves between warehouses at the same time. Every Warehouse has a unique <code>int id</code> and its own lock.</p><pre><code>public class Warehouse {
        private int id;
        private int stock;
        private final ReentrantLock lock = new ReentrantLock();
      
        public Warehouse(int id, int stock) { this.id = id; this.stock = stock; }
        public int getId() { return id; }
        public int getStock() { return stock; }
        public void remove(int q) { stock -= q; }
        public void add(int q) { stock += q; }
        public ReentrantLock getLock() { return lock; }
      }
      
      public class StockTransfer implements Runnable {
        private Warehouse from, to;
        private int quantity;
      
        public StockTransfer(Warehouse from, Warehouse to, int quantity) {
          this.from = from; this.to = to; this.quantity = quantity;
        }
      
        @Override
        public void run() {
          from.getLock().lock();
          to.getLock().lock();
          if (from.getStock() &gt;= quantity) {
            from.remove(quantity);
            to.add(quantity);
          }
          to.getLock().unlock();
          from.getLock().unlock();
        }
      }</code></pre>
- items: 
  0. - type: short
     - q: a) One thread runs StockTransfer(W1, W2, 5) and another runs StockTransfer(W2, W1, 3) at the same time. Describe the problem that can occur.
     - pts: 0.5
     - c: Deadlock
     - ch: Ch 5
     - groups: 
       0. 0. Deadlock
          1. deadlock | dead lock
       1. 0. Each thread holds one lock and waits for the lock the other holds (circular wait)
          1. wait | hold | circular | each other | opposite
     - model: Deadlock. The first thread locks W1 and the second locks W2. Then the first waits for W2 and the second waits for W1. Each holds what the other needs (circular wait), so neither ever continues. The fix is resource ordering: always lock the warehouse with the smaller ID first.
  1. - type: short
     - q: b) Identify a second weakness in how the locks are used in run().
     - pts: 0.5
     - c: Explicit locks
     - ch: Ch 5
     - groups: 
       0. 0. unlock() isn't in a finally block
          1. finally
          2. 2
       1. 0. If an exception is thrown, the locks are never released
          1. exception | never released | not released | stay locked | error
     - model: 
           <p>The <code>unlock()</code> calls are not in a <code>finally</code> block. If anything between <code>lock()</code> and <code>unlock()</code> throws an exception, both locks stay locked for ever and every other thread that needs those warehouses is stuck.</p><p>Both fixes together:</p><pre><code>@Override
           public void run() {
             Warehouse first  = from.getId() &lt; to.getId() ? from : to;
             Warehouse second = from.getId() &lt; to.getId() ? to : from;
             first.getLock().lock();
             try {
               second.getLock().lock();
               try {
                 if (from.getStock() &gt;= quantity) {
                   from.remove(quantity);
                   to.add(quantity);
                 }
               } finally {
                 second.getLock().unlock();
               }
             } finally {
               first.getLock().unlock();
             }
           }</code></pre>
