# SE423 · Chapter 9 Quiz — Change Management

Course: SE423  
Source: docs/academics/software-engineering/se423/exams/01-change-management-quiz/01-change-management-quiz.html

## Paper

### Multiple choice
8 points

Pick the best answer.

Q11 ptMaintenance

Roughly what share of maintenance effort goes to adding or modifying functionality?

( ) A) About 65%

( ) B) About 17%

( ) C) About 35%

( ) D) About 18%

Q21 ptMaintenance

Updating an application so it runs on a new operating system version is which type of maintenance?

( ) A) Perfective

( ) B) Adaptive

( ) C) Preventive

( ) D) Corrective

Q31 ptLehman's laws

“As a program changes, its structure becomes more complex and extra resources are needed.” Which of Lehman's laws is this?

( ) A) Continuing change

( ) B) Organizational stability

( ) C) Increasing complexity

( ) D) Conservation of familiarity

Q41 ptMaintenance prediction

The number of outstanding change requests and the time to implement each change keep rising. What is this a sign of?

( ) A) The team needs a new CCB

( ) B) Users want new features

( ) C) The system needs a pilot

( ) D) Maintainability is declining

Q51 ptArchitecture evolution

A legacy mainframe system moves to a client-server architecture, driven by cheaper server hardware and by users expecting a graphical interface. What is driving this change?

( ) A) A need for stronger data security

( ) B) Cheaper hardware and demand for a GUI

( ) C) A need for distributed access alone

( ) D) A new regulatory compliance requirement

Q61 ptAgile change

In an agile project, what does integrated change control map to?

( ) A) A formal RFC for every story

( ) B) Continuous backlog management

( ) C) A weekly change control board

( ) D) A frozen requirements baseline

Q71 ptNot on the final · Migration

Every employee must switch to a new company-wide calendar on the same day, and there is no practical way to run the old and new calendars side by side. Which migration strategy is this?

( ) A) Pilot implementation

( ) B) Parallel operation

( ) C) Phased implementation

( ) D) Flash-cut migration

Q81 ptNot on the final · Change strategies

A team changes its software for new requirements, but the system's fundamental structure stays the same. Which change strategy is this?

( ) A) Architectural transformation

( ) B) Complete re-development

( ) C) Software maintenance

( ) D) Re-engineering

### True or false
6 points

Decide whether each statement is true or false.

Q91 ptAgile change

In agile change control, a change control board approves every product change.

( ) True

( ) False

Q101 ptChange during development

Scrum lets the product backlog change at any time but freezes the current sprint backlog.

( ) True

( ) False

Q111 ptChange control

In CPM scheduling, a change on the critical path has less impact than a change off it.

( ) True

( ) False

Q121 ptMaintenance cost

Maintenance usually costs less than the original development.

( ) True

( ) False

Q131 ptNot on the final · Migration

Parallel operation runs the old and new systems at the same time for a period.

( ) True

( ) False

Q141 ptNot on the final · Migration

A back-out plan says how to return to the old system if the migration fails.

( ) True

( ) False

### Matching
5.5 points

Choose the matching item for each row.

Q151.5 ptsMaintenance

Match each maintenance type to an example.

Corrective
 [choose: Choose… / Fixing a crash that users reported / Writing the original requirements / Adding an export feature users asked for / Moving the app to a new database server]

Adaptive
 [choose: Choose… / Fixing a crash that users reported / Writing the original requirements / Adding an export feature users asked for / Moving the app to a new database server]

Perfective
 [choose: Choose… / Fixing a crash that users reported / Writing the original requirements / Adding an export feature users asked for / Moving the app to a new database server]

One option on the right is not used.

Q162 ptsMaintenance cost

Match each maintenance cost factor to what it means.

Team stability
 [choose: Choose… / Older programs are harder to understand and change / Costs fall when the same staff stay on the system / Maintainers are often inexperienced in the domain / Developers may have no incentive to design for change]

Contractual responsibility
 [choose: Choose… / Older programs are harder to understand and change / Costs fall when the same staff stay on the system / Maintainers are often inexperienced in the domain / Developers may have no incentive to design for change]

Staff skills
 [choose: Choose… / Older programs are harder to understand and change / Costs fall when the same staff stay on the system / Maintainers are often inexperienced in the domain / Developers may have no incentive to design for change]

Program age and structure
 [choose: Choose… / Older programs are harder to understand and change / Costs fall when the same staff stay on the system / Maintainers are often inexperienced in the domain / Developers may have no incentive to design for change]

Q172 ptsNot on the final · Migration

Match each migration strategy to its description.

Flash-cut
 [choose: Choose… / Everyone switches to the new system at once / Old and new systems run side by side for a while / Tried first with one small group of users / Rolled out one location or module at a time]

Parallel operation
 [choose: Choose… / Everyone switches to the new system at once / Old and new systems run side by side for a while / Tried first with one small group of users / Rolled out one location or module at a time]

Phased
 [choose: Choose… / Everyone switches to the new system at once / Old and new systems run side by side for a while / Tried first with one small group of users / Rolled out one location or module at a time]

Pilot
 [choose: Choose… / Everyone switches to the new system at once / Old and new systems run side by side for a while / Tried first with one small group of users / Rolled out one location or module at a time]

### Ordering
2 points

Q182 ptsChange control

Put the change control steps in order.

 [choose: # / 1 / 2 / 3 / 4 / 5 / 6]
The CCB makes a decision

 [choose: # / 1 / 2 / 3 / 4 / 5 / 6]
Submit a change request (RFC or ECO)

 [choose: # / 1 / 2 / 3 / 4 / 5 / 6]
Evaluate impact and desirability

 [choose: # / 1 / 2 / 3 / 4 / 5 / 6]
Implement, audit and baseline the change

 [choose: # / 1 / 2 / 3 / 4 / 5 / 6]
Recognize the need for a change

 [choose: # / 1 / 2 / 3 / 4 / 5 / 6]
Generate the change report

Number the steps 1 to 6.

### Scenarios
9 points

Read each case, then answer its parts.

Q19 · Scenario · Architecture evolution

LegacyBank

LegacyBank runs its core system on an expensive mainframe with a command-line interface. Staff want a graphical interface and branch employees need to reach the system from other cities. Over the last year the number of outstanding change requests has doubled and each change takes longer to implement.

Q19a1 pt

The branch employees' need is which architecture evolution driver?

( ) A) Distributed access

( ) B) Hardware costs

( ) C) Business importance

( ) D) User interface expectations

Q19b1 pt

The growing number of outstanding change requests suggests the system's maintainability is declining.

( ) True

( ) False

Q19c · 2 pts

Name two factors that decide whether distributing this legacy system is worth it.

____

Model answer
Any two of: business importance, system age, system structure, hardware procurement policies.

Q20 · Scenario · Not on the final · Recovery

Drowning project

A project is six weeks behind schedule. The customer keeps adding requirements, one module causes most of the defects, and the team has no clear view of how far along it really is.

Q20a1 pt

Which of these is a product-focused recovery step?

( ) A) Freeze requirements and trim features

( ) B) Add miniature milestones to track work

( ) C) Have the team work every weekend

( ) D) Replace the project manager at once

Q20b1 pt

Adding several new developers now is a safe way to win back the lost six weeks.

( ) True

( ) False

Q20c · 3 pts

Name the three core options for a project in trouble.

____

Model answer
Cut the size of the software, increase process productivity, or slip the schedule (with damage control).

### Short answer
8 points

Answer only what the question asks. Each point it asks for is worth marks.

Q21 · 2 pts

In an agile project, who owns product changes and who owns process changes?

____

Model answer
The customer, usually through the product owner, owns product changes. The team owns process changes. (There is no change control board; the PM just facilitates.)

Q22 · 3 pts

Name three of Lehman's laws.

____

Model answer
Any three of the eight: continuing change, increasing complexity, large program evolution, organizational stability, conservation of familiarity, continuing growth, declining quality, feedback system.

Q23 · 3 pts

Name the three things maintenance prediction tries to predict.

____

Model answer
Maintainability (which parts will be hard or expensive to maintain), system changes (how many change requests and where), and maintenance costs (next year and over the lifetime).

0

## Questions with answers (6)

Answer numbers count from 0, matching the numbered options.

### 1

- title: Multiple choice
- short: MCQ
- note: Pick the best answer.
- items: 
  0. - type: mcq
     - q: Roughly what share of maintenance effort goes to adding or modifying functionality?
     - options: About 65% | About 17% | About 18% | About 35%
     - why: Functionality addition or modification takes about 65%, software adaptation 18% and fault repair 17%.
     - tag: Maintenance
     - wrong: 
     - CORRECT ANSWER: About 65%
  1. - type: mcq
     - q: Updating an application so it runs on a new operating system version is which type of maintenance?
     - options: Adaptive | Corrective | Perfective | Preventive
     - why: Adaptive maintenance adapts software to a new environment. Corrective fixes faults; perfective adds new requirements.
     - tag: Maintenance
     - wrong: 
     - CORRECT ANSWER: Adaptive
  2. - type: mcq
     - q: “As a program changes, its structure becomes more complex and extra resources are needed.” Which of Lehman's laws is this?
     - options: Increasing complexity | Continuing change | Organizational stability | Conservation of familiarity
     - why: Increasing complexity: change makes the structure worse unless effort goes into simplifying it.
     - tag: Lehman's laws
     - wrong: 
     - CORRECT ANSWER: Increasing complexity
  3. - type: mcq
     - q: The number of outstanding change requests and the time to implement each change keep rising. What is this a sign of?
     - options: 
       0. Maintainability is declining
       1. The team needs a new CCB
       2. Users want new features
       3. The system needs a pilot
     - why: Rising process metrics (corrective requests, impact analysis time, change time, outstanding requests) indicate declining maintainability.
     - tag: Maintenance prediction
     - wrong: 
     - CORRECT ANSWER: Maintainability is declining
  4. - type: mcq
     - q: A legacy mainframe system moves to a client-server architecture, driven by cheaper server hardware and by users expecting a graphical interface. What is driving this change?
     - options: 
       0. Cheaper hardware and demand for a GUI
       1. A need for distributed access alone
       2. A new regulatory compliance requirement
       3. A need for stronger data security
     - why: Hardware costs and user-interface expectations are two of the three drivers of architecture evolution.
     - tag: Architecture evolution
     - wrong: 
     - CORRECT ANSWER: Cheaper hardware and demand for a GUI
  5. - type: mcq
     - q: In an agile project, what does integrated change control map to?
     - options: 
       0. Continuous backlog management
       1. A weekly change control board
       2. A frozen requirements baseline
       3. A formal RFC for every story
     - why: Agile has no CCB: changes flow through continuous backlog management.
     - tag: Agile change
     - wrong: 
     - CORRECT ANSWER: Continuous backlog management
  6. - type: mcq
     - q: Every employee must switch to a new company-wide calendar on the same day, and there is no practical way to run the old and new calendars side by side. Which migration strategy is this?
     - options: Flash-cut migration | Parallel operation | Phased implementation | Pilot implementation
     - why: A flash cut switches everyone at once. It is fast but needs careful planning, testing and a back-out plan.
     - tag: Not on the final · Migration
     - wrong: 
     - off: true
     - CORRECT ANSWER: Flash-cut migration
  7. - type: mcq
     - q: A team changes its software for new requirements, but the system's fundamental structure stays the same. Which change strategy is this?
     - options: Software maintenance | Architectural transformation | Re-engineering | Complete re-development
     - why: Maintenance changes the software while keeping its structure. Architectural transformation changes the structure.
     - tag: Not on the final · Change strategies
     - wrong: 
     - off: true
     - CORRECT ANSWER: Software maintenance

### 2

- title: True or false
- short: True/false
- note: Decide whether each statement is true or false.
- items: 
  0. - type: tf
     - q: In agile change control, a change control board approves every product change.
     - a: false
     - why: Agile has no CCB: the customer owns product changes and the team owns process changes.
     - tag: Agile change
  1. - type: tf
     - q: Scrum lets the product backlog change at any time but freezes the current sprint backlog.
     - a: true
     - why: Freezing the sprint backlog is how Scrum manages the risk of change.
     - tag: Change during development
  2. - type: tf
     - q: In CPM scheduling, a change on the critical path has less impact than a change off it.
     - a: false
     - why: Changes on the critical path have the greatest impact; in CCM, buffers absorb changes.
     - tag: Change control
  3. - type: tf
     - q: Maintenance usually costs less than the original development.
     - a: false
     - why: Maintenance usually costs more: 2 to 100 times development, depending on the application.
     - tag: Maintenance cost
  4. - type: tf
     - q: Parallel operation runs the old and new systems at the same time for a period.
     - a: true
     - why: It is safe but expensive, because both systems must be run and compared.
     - tag: Not on the final · Migration
     - off: true
  5. - type: tf
     - q: A back-out plan says how to return to the old system if the migration fails.
     - a: true
     - why: Every migration, especially a flash cut, needs one.
     - tag: Not on the final · Migration
     - off: true

### 3

- title: Matching
- short: Matching
- note: Choose the matching item for each row.
- items: 
  0. - type: match
     - q: Match each maintenance type to an example.
     - pairs: 
       0. Corrective | Fixing a crash that users reported
       1. Adaptive | Moving the app to a new database server
       2. Perfective | Adding an export feature users asked for
     - extra: Writing the original requirements
     - tag: Maintenance
     - each: 0.5
  1. - type: match
     - q: Match each maintenance cost factor to what it means.
     - pairs: 
       0. Team stability | Costs fall when the same staff stay on the system
       1. Contractual responsibility | Developers may have no incentive to design for change
       2. Staff skills | Maintainers are often inexperienced in the domain
       3. Program age and structure | Older programs are harder to understand and change
     - extra: 
     - tag: Maintenance cost
     - each: 0.5
  2. - type: match
     - q: Match each migration strategy to its description.
     - pairs: 
       0. Flash-cut | Everyone switches to the new system at once
       1. Parallel operation | Old and new systems run side by side for a while
       2. Phased | Rolled out one location or module at a time
       3. Pilot | Tried first with one small group of users
     - extra: 
     - tag: Not on the final · Migration
     - each: 0.5
     - off: true

### 4

- title: Ordering
- short: Ordering
- items: 
  0. - type: order
     - q: Put the change control steps in order.
     - items: 
       0. Recognize the need for a change
       1. Submit a change request (RFC or ECO)
       2. Evaluate impact and desirability
       3. Generate the change report
       4. The CCB makes a decision
       5. Implement, audit and baseline the change
     - tag: Change control
     - pts: 2

### 5

- title: Scenarios
- short: Scenarios
- note: Read each case, then answer its parts.
- items: 
  0. - type: scenario
     - title: LegacyBank
     - text: LegacyBank runs its core system on an expensive mainframe with a command-line interface. Staff want a graphical interface and branch employees need to reach the system from other cities. Over the last year the number of outstanding change requests has doubled and each change takes longer to implement.
     - parts: 
       0. - type: mcq
          - q: The branch employees' need is which architecture evolution driver?
          - options: Distributed access | Hardware costs | User interface expectations | Business importance
          - why: Users wanting to reach the system from different, geographically separated computers is distributed access.
          - wrong: 
          - CORRECT ANSWER: Distributed access
       1. - type: tf
          - q: The growing number of outstanding change requests suggests the system's maintainability is declining.
          - a: true
          - why: Rising process metrics are a sign of declining maintainability.
       2. - type: short
          - q: Name two factors that decide whether distributing this legacy system is worth it.
          - rubric: 
            0. 0. Business importance
               1. business importance | importan | business value | stable business
            1. 0. System age
               1. age | older | old system
            2. 0. System structure
               1. structure | modular | intertwined
            3. 0. Hardware procurement policies
               1. procurement | polic | replace mainframe | cheaper server
          - model: Any two of: business importance, system age, system structure, hardware procurement policies.
          - need: 2
          - rows: 3
     - tag: Architecture evolution
  1. - type: scenario
     - title: Drowning project
     - text: A project is six weeks behind schedule. The customer keeps adding requirements, one module causes most of the defects, and the team has no clear view of how far along it really is.
     - parts: 
       0. - type: mcq
          - q: Which of these is a product-focused recovery step?
          - options: 
            0. Freeze requirements and trim features
            1. Add miniature milestones to track work
            2. Replace the project manager at once
            3. Have the team work every weekend
          - why: Product steps stabilize requirements, raise the bar on change requests and trim the feature set.
          - wrong: 
          - off: true
          - CORRECT ANSWER: Freeze requirements and trim features
       1. - type: tf
          - q: Adding several new developers now is a safe way to win back the lost six weeks.
          - a: false
          - why: Brooks's law: adding people to a late project makes it later.
          - off: true
       2. - type: short
          - q: Name the three core options for a project in trouble.
          - rubric: 
            0. 0. Cut the size of the software
               1. cut | reduce | size | scope | trim | feature
            1. 0. Increase productivity
               1. productiv | efficien
            2. 0. Slip the schedule
               1. slip | extend | delay | move the deadline | more time | schedule
          - model: Cut the size of the software, increase process productivity, or slip the schedule (with damage control).
          - rows: 3
          - off: true
     - tag: Not on the final · Recovery
     - off: true

### 6

- title: Short answer
- short: Short answer
- note: Answer only what the question asks. Each point it asks for is worth marks.
- items: 
  0. - type: short
     - q: In an agile project, who owns product changes and who owns process changes?
     - rubric: 
       0. 0. The customer (product owner) owns product changes
          1. customer | client | product owner | user
       1. 0. The team owns process changes
          1. team
     - model: The customer, usually through the product owner, owns product changes. The team owns process changes. (There is no change control board; the PM just facilitates.)
     - rows: 3
  1. - type: short
     - q: Name three of Lehman's laws.
     - rubric: 
       0. 0. Continuing change
          1. continuing change | continuous change
       1. 0. Increasing complexity
          1. complexity
       2. 0. Large program evolution
          1. large program | program evolution
       3. 0. Organizational stability
          1. organizational stability | organisational stability | stability
       4. 0. Conservation of familiarity
          1. familiar
       5. 0. Continuing growth
          1. growth
       6. 0. Declining quality
          1. declining quality | quality
       7. 0. Feedback system
          1. feedback
     - model: Any three of the eight: continuing change, increasing complexity, large program evolution, organizational stability, conservation of familiarity, continuing growth, declining quality, feedback system.
     - need: 3
     - rows: 3
  2. - type: short
     - q: Name the three things maintenance prediction tries to predict.
     - rubric: 
       0. 0. Maintainability
          1. maintainab
       1. 0. System changes
          1. change
       2. 0. Maintenance costs
          1. cost
     - model: Maintainability (which parts will be hard or expensive to maintain), system changes (how many change requests and where), and maintenance costs (next year and over the lifetime).
     - rows: 3
