# SE411 | Quiz 2 (Past Paper)

Course: SE411  
Source: docs/academics/software-engineering/se411/exams/12-quiz-2-past-paper/quiz-2-past-paper.html

## Paper

SE411 · Software Construction · Past paper

### Quiz 2 (Past Paper)

 A real SE411 Quiz 2: fifteen multiple choice on object-oriented concepts and threads. Use Check answer on any question to see its answer and explanation straight away, or submit at the end for your total.

Marks5

Questions15 MCQ

CoversChapters 4 and 5

Each question is worth a third of a mark.

### Quiz 02
5 marks

15 multiple-choice questions. Circle the right answer, select exactly one answer (A, B, C, or D) per question.

0.33 mark

1.Which statement about superclass constructors is TRUE?

( ) AThey are inherited like ordinary methods.

( ) BThey can be called from a subclass by their name, e.g. Person();.

( ) CThe super(...) call may appear anywhere in the subclass constructor.

( ) DThey are not inherited; a subclass constructor calls them with super(...), which must be its first statement.

0.33 mark

2.What is printed by the following code?

```
class Person { public String toString() { return "Person"; } }
class Student extends Person { public String toString() { return "Student"; } }
class GraduateStudent extends Student { }
// in main:
Object x = new GraduateStudent();
System.out.println(x.toString());
```

( ) APerson

( ) BGraduateStudent

( ) CStudent

( ) DCompilation error: Object has no toString() method.

0.33 mark

3.A functional interface (SAM interface), such as Runnable or Comparator, is an interface that:

( ) AContains exactly one abstract method.

( ) BContains no methods at all.

( ) CContains only static methods.

( ) DCan only be implemented by a final class.

0.33 mark

4.Class Math contains only static constants and static methods. Why is its constructor declared private?

( ) ATo make Math thread-safe.

( ) BTo prevent client code from creating Math objects, which are not needed.

( ) CTo allow subclasses to override its static methods.

( ) DBecause static methods require a private constructor to compile.

0.33 mark

5.How do the threads of the same process communicate, compared with separate processes?

( ) AThreads must use pipes and sockets; processes share variables directly.

( ) BBoth threads and processes can only communicate through files.

( ) CThreads read and write shared variables in the process memory; processes need IPC (pipes, sockets, ...).

( ) DThreads cannot communicate with each other.

0.33 mark

6.Compared with implementing Runnable, what is the trade-off of creating a task by extending Thread?

( ) AThe class can still extend another class.

( ) BThe client code is cleaner, but the class is polluted with all the Thread methods.

( ) CThe task no longer needs a run() method.

( ) DThe task runs faster because it has a higher priority.

0.33 mark

7.Thread.sleep(long millis) is best described as:

( ) AAn instance method declared in the Runnable interface.

( ) BA method whose argument is given in seconds.

( ) CA method that blocks forever until another thread wakes it.

( ) DA static method of Thread; the time is in milliseconds and it may throw InterruptedException, which must be handled.

0.33 mark

8.The join() method is used to:

( ) AForce one thread to wait for another thread to finish.

( ) BMerge two threads into a single thread.

( ) CStart two threads at the same time.

( ) DTemporarily release CPU time for other threads.

0.33 mark

9.Which of the following calls correctly gives thread t the highest priority?

( ) At.setPriority("HIGH");

( ) Bt.priority = Thread.MAX_PRIORITY;

( ) Ct.setPriority(Thread.MAX_PRIORITY);

( ) DThread.MAX_PRIORITY.set(t);

0.33 mark

10.Which statement about thread pools in Java is TRUE?

( ) AExecutor is a subinterface of ExecutorService.

( ) BExecutors are created with new ExecutorService(3);.

( ) CA thread pool always starts a new thread for every task.

( ) DExecutorService is a subinterface of Executor, and executors are created using static methods of the Executors class.

0.33 mark

11.The parts of a program that must not be executed by more than one thread at the same time, to avoid race conditions, are called:

( ) AThread pools.

( ) BCritical regions.

( ) CStatic blocks.

( ) DDaemon regions.

0.33 mark

12.deposit() is a synchronized instance method of Account. Two threads call it at the same time: one on account1, the other on account2 (two different objects). What happens?

( ) ABoth calls can run at the same time, because each thread locks a different object.

( ) BThe second thread is blocked until the first one finishes, because the method is locked.

( ) CA deadlock occurs.

( ) DBoth threads lock the Account class, so only one runs at a time.

0.33 mark

13.A thread reaches synchronized (obj) { ... } while obj is already locked by another thread. What happens?

( ) AThe thread skips the block and continues.

( ) BThe thread acquires a second lock on obj.

( ) CThe thread is blocked until the lock on obj is released.

( ) DAn exception is thrown immediately.

0.33 mark

14.A ReentrantLock is created with the fairness policy set to false (default). Which statement is TRUE?

( ) AThe lock is granted to a waiting thread without any access order, so lack of starvation is not guaranteed.

( ) BThe longest-waiting thread always gets the lock first.

( ) CThe lock can never be acquired twice.

( ) DOnly the main thread can acquire the lock.

0.33 mark

15.Imposing a global, consistent order on lock acquisition prevents deadlock because it eliminates:

( ) ARace conditions.

( ) BCircular wait.

( ) CThread priorities.

( ) DTime slicing.

0 of 15 answered. Answers are saved in this browser.

SE411 · Quiz 2 (Past Paper) · 5 marks

## Questions with answers (1)

Answer numbers count from 0, matching the numbered options.

### 1

- title: Quiz 02
- intro: 15 multiple-choice questions. Circle the right answer, select exactly one answer (A, B, C, or D) per question.
- items: 
  0. - type: mcq
     - q: Which statement about superclass constructors is TRUE?
     - pts: 0.3333333333333333
     - c: Constructors
     - ch: Ch 4
     - opts: 
       0. They are inherited like ordinary methods.
       1. They can be called from a subclass by their name, e.g. Person();.
       2. The super(...) call may appear anywhere in the subclass constructor.
       3. They are not inherited; a subclass constructor calls them with super(...), which must be its first statement.
     - a: 3
     - why: The superclass part of the object has to be built first, so super(...) is the first statement. Calling Person(); by name is a syntax error.
     - CORRECT ANSWER: They are not inherited; a subclass constructor calls them with super(...), which must be its first statement.
  1. - type: mcq
     - q: What is printed by the following code?
     - pts: 0.3333333333333333
     - c: Dynamic binding
     - ch: Ch 4
     - code: 
           class Person { public String toString() { return "Person"; } }
           class Student extends Person { public String toString() { return "Student"; } }
           class GraduateStudent extends Student { }
           // in main:
           Object x = new GraduateStudent();
           System.out.println(x.toString());
     - opts: Person | GraduateStudent | Student | Compilation error: Object has no toString() method.
     - a: 2
     - why: Dynamic binding: Java starts at the object's real class, GraduateStudent, finds no toString() there, and moves up to Student, which has one.
     - CORRECT ANSWER: Student
  2. - type: mcq
     - q: A functional interface (SAM interface), such as Runnable or Comparator, is an interface that:
     - pts: 0.3333333333333333
     - c: Functional interfaces
     - ch: Ch 4
     - opts: 
       0. Contains exactly one abstract method.
       1. Contains no methods at all.
       2. Contains only static methods.
       3. Can only be implemented by a final class.
     - a: 0
     - why: SAM means Single Abstract Method. It may also have default and static methods. An interface with no methods is a marker interface, like Cloneable.
     - CORRECT ANSWER: Contains exactly one abstract method.
  3. - type: mcq
     - q: Class Math contains only static constants and static methods. Why is its constructor declared private?
     - pts: 0.3333333333333333
     - c: Private constructors
     - ch: Ch 4
     - opts: 
       0. To make Math thread-safe.
       1. To prevent client code from creating Math objects, which are not needed.
       2. To allow subclasses to override its static methods.
       3. Because static methods require a private constructor to compile.
     - a: 1
     - why: You call Math.sqrt(9) on the class, so an object would be useless. A private constructor makes new Math() a compile error.
     - CORRECT ANSWER: To prevent client code from creating Math objects, which are not needed.
  4. - type: mcq
     - q: How do the threads of the same process communicate, compared with separate processes?
     - pts: 0.3333333333333333
     - c: Threads and processes
     - ch: Ch 5
     - opts: 
       0. Threads must use pipes and sockets; processes share variables directly.
       1. Both threads and processes can only communicate through files.
       2. Threads read and write shared variables in the process memory; processes need IPC (pipes, sockets, ...).
       3. Threads cannot communicate with each other.
     - a: 2
     - why: Threads live inside one process and share its heap. Processes have separate memory, so they need inter-process communication. A has them the wrong way round.
     - CORRECT ANSWER: Threads read and write shared variables in the process memory; processes need IPC (pipes, sockets, ...).
  5. - type: mcq
     - q: Compared with implementing Runnable, what is the trade-off of creating a task by extending Thread?
     - pts: 0.3333333333333333
     - c: Runnable or Thread
     - ch: Ch 5
     - opts: 
       0. The class can still extend another class.
       1. The client code is cleaner, but the class is polluted with all the Thread methods.
       2. The task no longer needs a run() method.
       3. The task runs faster because it has a higher priority.
     - a: 1
     - why: new MyTask().start() is shorter, but MyTask inherits everything in Thread and can't extend anything else, because Java allows one superclass.
     - CORRECT ANSWER: The client code is cleaner, but the class is polluted with all the Thread methods.
  6. - type: mcq
     - q: Thread.sleep(long millis) is best described as:
     - pts: 0.3333333333333333
     - c: Thread methods
     - ch: Ch 5
     - opts: 
       0. An instance method declared in the Runnable interface.
       1. A method whose argument is given in seconds.
       2. A method that blocks forever until another thread wakes it.
       3. A static method of Thread; the time is in milliseconds and it may throw InterruptedException, which must be handled.
     - a: 3
     - why: Thread.sleep(1000) pauses the current thread for one second. InterruptedException is checked, so you need a try/catch.
     - CORRECT ANSWER: A static method of Thread; the time is in milliseconds and it may throw InterruptedException, which must be handled.
  7. - type: mcq
     - q: The join() method is used to:
     - pts: 0.3333333333333333
     - c: Thread methods
     - ch: Ch 5
     - opts: 
       0. Force one thread to wait for another thread to finish.
       1. Merge two threads into a single thread.
       2. Start two threads at the same time.
       3. Temporarily release CPU time for other threads.
     - a: 0
     - why: t.join() makes the calling thread wait until t ends. Nothing is merged, and giving up CPU time is yield() .
     - CORRECT ANSWER: Force one thread to wait for another thread to finish.
  8. - type: mcq
     - q: Which of the following calls correctly gives thread t the highest priority?
     - pts: 0.3333333333333333
     - c: Thread priority
     - ch: Ch 5
     - opts: 
       0. t.setPriority("HIGH");
       1. t.priority = Thread.MAX_PRIORITY;
       2. t.setPriority(Thread.MAX_PRIORITY);
       3. Thread.MAX_PRIORITY.set(t);
     - a: 2
     - why: setPriority takes an int from 1 to 10, and Thread.MAX_PRIORITY is the constant 10.
     - CORRECT ANSWER: t.setPriority(Thread.MAX_PRIORITY);
  9. - type: mcq
     - q: Which statement about thread pools in Java is TRUE?
     - pts: 0.3333333333333333
     - c: Thread pools
     - ch: Ch 5
     - opts: 
       0. Executor is a subinterface of ExecutorService.
       1. Executors are created with new ExecutorService(3);.
       2. A thread pool always starts a new thread for every task.
       3. ExecutorService is a subinterface of Executor, and executors are created using static methods of the Executors class.
     - a: 3
     - why: Create one with Executors.newFixedThreadPool(3) . ExecutorService is an interface, so new doesn't work on it, and a pool exists to reuse threads.
     - CORRECT ANSWER: ExecutorService is a subinterface of Executor, and executors are created using static methods of the Executors class.
  10. - type: mcq
     - q: The parts of a program that must not be executed by more than one thread at the same time, to avoid race conditions, are called:
     - pts: 0.3333333333333333
     - c: Critical regions
     - ch: Ch 5
     - opts: Thread pools. | Critical regions. | Static blocks. | Daemon regions.
     - a: 1
     - why: A critical region touches shared data, so one thread at a time may be inside. synchronized or a lock protects it.
     - CORRECT ANSWER: Critical regions.
  11. - type: mcq
     - q: deposit() is a synchronized instance method of Account. Two threads call it at the same time: one on account1, the other on account2 (two different objects). What happens?
     - pts: 0.3333333333333333
     - c: synchronized methods
     - ch: Ch 5
     - opts: 
       0. Both calls can run at the same time, because each thread locks a different object.
       1. The second thread is blocked until the first one finishes, because the method is locked.
       2. A deadlock occurs.
       3. Both threads lock the Account class, so only one runs at a time.
     - a: 0
     - why: A synchronized instance method locks the object it's called on, not the method. Two accounts mean two locks. Only a static synchronized method locks the class.
     - CORRECT ANSWER: Both calls can run at the same time, because each thread locks a different object.
  12. - type: mcq
     - q: A thread reaches synchronized (obj) { ... } while obj is already locked by another thread. What happens?
     - pts: 0.3333333333333333
     - c: synchronized statements
     - ch: Ch 5
     - opts: 
       0. The thread skips the block and continues.
       1. The thread acquires a second lock on obj.
       2. The thread is blocked until the lock on obj is released.
       3. An exception is thrown immediately.
     - a: 2
     - why: It waits, then takes the lock and runs the block. One object has one lock, held by one thread at a time.
     - CORRECT ANSWER: The thread is blocked until the lock on obj is released.
  13. - type: mcq
     - q: A ReentrantLock is created with the fairness policy set to false (default). Which statement is TRUE?
     - pts: 0.3333333333333333
     - c: Fairness policy
     - ch: Ch 5
     - opts: 
       0. The lock is granted to a waiting thread without any access order, so lack of starvation is not guaranteed.
       1. The longest-waiting thread always gets the lock first.
       2. The lock can never be acquired twice.
       3. Only the main thread can acquire the lock.
     - a: 0
     - why: Unfair means any waiting thread may get it, so one could wait a long time. B describes new ReentrantLock(true) . Reentrant means the thread that holds the lock can take it again.
     - CORRECT ANSWER: The lock is granted to a waiting thread without any access order, so lack of starvation is not guaranteed.
  14. - type: mcq
     - q: Imposing a global, consistent order on lock acquisition prevents deadlock because it eliminates:
     - pts: 0.3333333333333333
     - c: Preventing deadlock
     - ch: Ch 5
     - opts: Race conditions. | Circular wait. | Thread priorities. | Time slicing.
     - a: 1
     - why: If everyone takes lock A before lock B, nobody can hold B while waiting for A, so the circle of waiting threads can't form.
     - CORRECT ANSWER: Circular wait.
