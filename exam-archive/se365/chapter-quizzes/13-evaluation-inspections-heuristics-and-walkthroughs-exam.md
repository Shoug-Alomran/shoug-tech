# SE365 Lecture 13 Exam - Evaluation: Inspections, Heuristics and Walkthroughs

Course: SE365  
Source: docs/academics/software-engineering/se365/exams/13-evaluation-inspections-heuristics-and-walkthroughs-exam/evaluation-inspections-heuristics-and-walkthroughs-exam.html

## Paper

SELF-GRADED · COMPREHENSIVE PRACTICE

### Evaluation: Inspections, Heuristics and Walkthroughs

 Apply this lecture's definitions, distinctions and design implications. Submit for instant grading; every item carries an explanation of why the right answer is right and the others are wrong, or a model answer.

 12 questions6 MCQ + 6 short answer 18 points30 minutesPass mark 60%

### Part A — Multiple choice

Q1
Which statement describes inspection methods correctly?

( )  A. Users are observed and timed performing typical tasks

( )  B. Two groups of users are compared on two versions of a design

( )  C. Participants are matched in pairs on expertise

( )  D. An expert role-plays the users and identifies usability problems using guidelines, with no users present

Q2
How many usability problems were analysed to derive Nielsen's original heuristics?

( )  A. 56

( )  B. 249

( )  C. 10

( )  D. 1,000

Q3
In the revised heuristics, which one is summarised as "present users with a confirmation option before they commit to the action"?

( )  A. User control and freedom

( )  B. Help users recognize, diagnose and recover from errors

( )  C. Visibility of system status

( )  D. Error prevention

Q4
Which is the correct order of the three stages of heuristic evaluation?

( )  A. Debriefing, evaluation, briefing

( )  B. Briefing, evaluation with experts working separately, debriefing to prioritize together

( )  C. Briefing, joint evaluation, individual reporting

( )  D. Individual evaluation, briefing, debriefing

Q5
Which method is described as suitable for evaluating SMALL PARTS of a product?

( )  A. Walkthroughs

( )  B. A/B testing

( )  C. Field studies

( )  D. Living lab evaluation

Q6
Which of Budd's (2007) website criteria is stated in the lecture?

( )  A. Follow platform conventions

( )  B. Design dialogs to yield closure

( )  C. Minimize unnecessary complexity and cognitive load

( )  D. Support undo and redo

### Part B — Short answer

Q7
What are inspection methods, and what can they be used to evaluate?

____

Q8
Describe the three stages of a heuristic evaluation.

____

Q9
Give the advantages and problems of heuristic evaluation.

____

Q10
Explain the cognitive walkthrough method and state its three questions.

____

Q11
What is a pluralistic walkthrough and how does it differ from a cognitive walkthrough?

____

Q12
Describe A/B testing and its ethical dilemma.

____

## Questions with answers (12)

Answer numbers count from 0, matching the numbered options.

### 1

- q: Which statement describes inspection methods correctly?
- options: 
  0. Users are observed and timed performing typical tasks
  1. Two groups of users are compared on two versions of a design
  2. Participants are matched in pairs on expertise
  3. An expert role-plays the users and identifies usability problems using guidelines, with no users present
- correct: 3
- why: That is the definition of inspection methods. Observing and timing users is usability testing, comparing two live versions is A/B testing, and matched pairs is an experimental participant design.
- CORRECT ANSWER: An expert role-plays the users and identifies usability problems using guidelines, with no users present

### 2

- q: How many usability problems were analysed to derive Nielsen's original heuristics?
- options: 56 | 249 | 10 | 1,000
- correct: 1
- why: The heuristics were derived empirically from an analysis of 249 usability problems in the early 1990s. Ten is the number of heuristics that resulted, not the number of problems analysed.
- CORRECT ANSWER: 249

### 3

- q: In the revised heuristics, which one is summarised as "present users with a confirmation option before they commit to the action"?
- options: 
  0. User control and freedom
  1. Help users recognize, diagnose and recover from errors
  2. Visibility of system status
  3. Error prevention
- correct: 3
- why: That is the revised wording of error prevention. User control and freedom is about supporting undo and redo; heuristic 9 concerns messages after an error has occurred; heuristic 1 concerns keeping users informed of what is going on.
- CORRECT ANSWER: Error prevention

### 4

- q: Which is the correct order of the three stages of heuristic evaluation?
- options: 
  0. Debriefing, evaluation, briefing
  1. Briefing, evaluation with experts working separately, debriefing to prioritize together
  2. Briefing, joint evaluation, individual reporting
  3. Individual evaluation, briefing, debriefing
- correct: 1
- why: Briefing tells the experts what to do; during the 1-2 hour evaluation each works separately, one pass for feel and one for features; the debriefing brings them together to prioritize.
- CORRECT ANSWER: Briefing, evaluation with experts working separately, debriefing to prioritize together

### 5

- q: Which method is described as suitable for evaluating SMALL PARTS of a product?
- options: Walkthroughs | A/B testing | Field studies | Living lab evaluation
- correct: 0
- why: The key points state that walkthroughs are focused, so they are suitable for evaluating small parts of a product. A/B testing is large-scale, and field studies and living labs cover whole systems in natural settings.
- CORRECT ANSWER: Walkthroughs

### 6

- q: Which of Budd's (2007) website criteria is stated in the lecture?
- options: 
  0. Follow platform conventions
  1. Design dialogs to yield closure
  2. Minimize unnecessary complexity and cognitive load
  3. Support undo and redo
- correct: 2
- why: Budd's four criteria are clarity, minimizing unnecessary complexity and cognitive load, providing users with context, and promoting a positive and pleasurable user experience. Undo/redo and platform conventions are Nielsen heuristics 3 and 4; closure is Shneiderman's fourth golden rule.
- CORRECT ANSWER: Minimize unnecessary complexity and cognitive load

### 7

- q: What are inspection methods, and what can they be used to evaluate?
- keywords: expert | role | guideline | prototyp
- answer: Inspection methods are based on understanding users through knowledge codified in heuristics, or models that predict users' performance, and they do not require users to be present. They typically involve an expert role-playing the users for whom the product is designed and identifying potential usability problems by using a set of guidelines. Experts use their knowledge of users and technology to review software usability, and expert critiques can be formal or informal. They can be used at any stage of a design and can complement user testing. They can be used to evaluate requirements, mockups, functional prototypes, or systems.

### 8

- q: Describe the three stages of a heuristic evaluation.
- keywords: briefing | separately | debriefing | prioriti
- answer: First, a briefing session to tell the experts what to do. Second, an evaluation period of 1-2 hours in which each expert works separately , taking one pass to get a feel for the product and a second pass to focus on specific features - working alone prevents the evaluators anchoring on each other and shrinking the total set of problems found. Third, a debriefing session in which the experts work together to prioritize the problems, since prioritisation requires comparing severity across the whole aggregated list.

### 9

- q: Give the advantages and problems of heuristic evaluation.
- keywords: ethical | expert | experience | multiple
- answer: Advantages: there are few ethical and practical issues to consider because users are not involved; the method can be used at any stage of design; and it complements user testing, since the two may reveal different usability problems. Problems: it can be difficult and expensive to find experts, and the best ones need knowledge of both the application domain and the users; applying heuristics requires knowledge and experience; trained usability experts are sometimes hard to find and can be expensive; and because a single evaluator finds only a fraction of the problems, multiple experts should be used and their results aggregated.

### 10

- q: Explain the cognitive walkthrough method and state its three questions.
- keywords: learning | scenario | evident | response
- answer: A cognitive walkthrough focuses on ease of learning . The designer presents an aspect of the design together with usage scenarios, and the expert is told the assumptions about the user population, the context of use and the task details. One or more experts then walk through the design prototype with the scenario, guided by three questions and noting problems as they go: 1. Will the correct action be sufficiently evident to the user? 2. Will the user notice that the correct action is available? 3. Will the user associate and interpret the response from the action correctly? Because walkthroughs are focused, they suit evaluating small parts of a product.

### 11

- q: What is a pluralistic walkthrough and how does it differ from a cognitive walkthrough?
- keywords: pluralistic | team | separately | participatory
- answer: A pluralistic walkthrough is a variation on the cognitive walkthrough theme, performed by a carefully managed team rather than by one or more experts working independently. The panel of experts begins by working separately, and there is then a managed discussion that leads to agreed decisions . Because the discussion is deliberately steered toward agreement, the approach lends itself well to participatory design , where users and other stakeholders can sit on the panel alongside experts. Other adaptations of the basic cognitive walkthrough also exist.

### 12

- q: Describe A/B testing and its ethical dilemma.
- keywords: large-scale | two | thousands | ethic
- answer: A/B testing is a large-scale experiment offering another way to evaluate a website or an application running on a mobile device, and it is often used for evaluating changes in design on social media applications. It compares how two groups of users perform on two versions of a design , and can involve thousands of users . Two cautions apply. First, it may create ethical dilemmas if users do not know they are part of the test - every other method in the course obtains informed consent telling participants why the study is happening, what they will do and what their rights are, and A/B participants typically receive none of that. Second, care is needed to ensure that other issues are not affecting users' behaviour, since a promotion, news event or seasonal peak can move the metric more than the design change does.
