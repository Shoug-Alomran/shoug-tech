"""Versions A–E for the SE401 mock exam: new questions in the format and tone of the instructors' finals.

A and B follow Final 252 (10 MCQs, a word bank, a Java method, a second short method, a metrics case).
C and D follow Final 242 (14 MCQs, 5 discussion questions, white box, black box, a metrics report).
E follows the MCQ and fill-in final (14 MCQs, 6 true/false, a scenario with 10 blanks).
Everything is grounded in the course slides. The first option of every MCQ is the right one: the exam page
shuffles the options and spreads the right answers evenly over A–D. build_se401_mock_papers.py checks and
converts this file. The number that starts each question is its topic (deck 01–13).
"""
import html


def M(t, q, opts, why):
    return {'t': 'mcq', 'c': t, 'q': q, 'o': opts, 'a': 0, 'e': why}


def TF(t, q, a, why):
    return {'t': 'tf', 'c': t, 'q': q, 'o': ['True', 'False'], 'a': 0 if a else 1, 'e': why}


def W(t, q, k, model, n=None):
    """Written: k = [[point the answer needs, [keywords]], ...]; n = points needed when fewer than all."""
    it = {'t': 'written', 'c': t, 'q': q, 'k': k, 'm': model}
    if n:
        it['n'] = n
    return it


def N(t, q, a, why, u='', tol=0.0):
    it = {'t': 'num', 'c': t, 'q': q, 'a': a, 'e': why, 'tol': tol}
    if u:
        it['u'] = u
    return it


def MT(t, q, pairs, extra, why):
    """Matching; extra = words in the bank that fit nothing. Several pairs may share an answer."""
    return {'t': 'match', 'c': t, 'q': q, 'pairs': [list(p) for p in pairs], 'x': extra, 'e': why}


def G(ctx, items):
    """Questions that share a code listing, a data table or a scenario."""
    return {'ctx': ctx, 'items': items}


def code(src, lead='Consider the following code:'):
    return '%s<pre>%s</pre>' % (lead, html.escape(src.strip('\n'), quote=False))


def facts(lead, rows):
    return '%s<br>%s' % (lead, '<br>'.join('%s = <b>%s</b>' % r for r in rows))


FILL = 'Please choose the appropriate testing technique/procedure from the list for each of the statements given.'

# ---------------------------------------------------------------- Version A (format of Final 252)
PARKING = '''
public class ParkingRateCalculator {

  public static String getParkingRate(int hours, int age) {
    /*
      Determines the parking rate based on:
      - hours: 0-24
      - age of the driver: 18-100
    */
    if (hours < 0 || hours > 24)
      return "Invalid Input";

    if (age < 18 || age > 100)
      return "Invalid Input";

    if (hours <= 1)
      return "Free Parking";
    else if (age >= 65)
      return "Senior Rate";
    else if (hours >= 10)
      return "Daily Rate";
    else
      return "Hourly Rate";
  }
}
'''
DELIVERY = '''
public class DeliveryService {

  public static int getDeliveryFee(int weight) {
    /*
      Returns the delivery fee in SAR based on weight in kg:
      1-5   -> 20
      6-20  -> 45
      21-50 -> 80
      Any other weight is refused (-1)
    */
    if (weight < 1 || weight > 50)
      return -1;

    if (weight <= 5)
      return 20;
    else if (weight <= 20)
      return 45;
    else
      return 80;
  }
}
'''
A = [
    M(13, '“Faster feedback” and “faster time to market” are examples of?',
      ['Benefits of website test automation', 'Challenges in mobile application testing', 'Types of mobile application testing', 'Common features of monitoring tools'],
      'The slides list faster feedback, improved test efficiency, reduced expenses, reusability of test cases and faster time to market as benefits of website test automation.'),
    M(8, 'Which of the following “requires each condition in a decision to take on all possible values at least once”:',
      ['Condition coverage', 'Statement coverage', 'Function coverage', 'Decision coverage'],
      'Condition coverage looks at every condition inside a decision. Decision coverage only looks at the outcome of the whole decision.'),
    M(13, 'Which of the following associates with “testing the memory, camera, Bluetooth and screen resolution of a phone”?',
      ['Mobile testing', 'Mobile application testing', 'Hybrid application testing', 'Web application testing'],
      'Mobile testing tests the device (the hardware). Mobile application testing tests the software that works on it.'),
    M(1, 'The principle “Exhaustive testing is impossible” means:',
      ['Risks and priorities should be used to focus the testing', 'Testing should continue until every input has been tried', 'Only automated tools can test every combination of inputs', 'Testing should be skipped when the system has many inputs'],
      'Principle 2: testing all combinations of inputs and preconditions is not feasible except in specific cases, so risks and priorities focus the effort.'),
    M(4, 'A tester runs the finished registration module against its requirements, finds three defects and reports them to the developers. Which activity is being emphasized?',
      ['Quality Control', 'Quality Assurance', 'Quality Planning', 'Quality Training'],
      'Quality control is concerned with the quality of the product: it finds the defects. Quality assurance works on the process.'),
    M(1, 'Before a release, a team notices that 3 of the 40 modules contain most of the defects found so far. Which testing principle is most related to this situation?',
      ['Defect clustering', 'Pesticide paradox', 'Absence of error fallacy', 'Early testing'],
      'Principle 4: a small number of modules contains most of the defects discovered during pre-release testing.'),
    M(1, 'A company tests its heart monitoring device much more strictly than its online shop. This demonstrates that testing:',
      ['Is dependent on the context of the software', 'Is only needed for safety-critical software', 'Is finished once the requirements are met', 'Is less important for commercial websites'],
      'Principle 6: testing is done differently in different contexts; safety-critical software is not tested like an e-commerce site.'),
    M(11, 'After a payment defect was fixed, the QA team also re-ran the login and booking tests, although those features were not changed. What is the main reason for this?',
      ['To check that the fix did not break unchanged areas', 'To confirm that the payment defect itself was fixed', 'To increase the statement coverage of the payment code', 'To find out which developer introduced the defect'],
      'This is regression testing: changes can affect unchanged areas. Re-running the failed payment test would be confirmation testing.'),
    M(3, 'Which quality attribute describes “the probability that a system will work as required when required during the period of a mission”?',
      ['Availability', 'Correctness', 'Robustness', 'Usability'],
      'This is the slides’ definition of availability. Correctness is whether the system is consistent with its specification.'),
    M(9, 'A coverage report shows that the test suite reached 90% code coverage. Which statement best describes this result?',
      ['10% of the code was never executed by the tests', '10% of the test cases in the suite have failed', '90% of the defects in the code have been found', '90% of the requirements have been implemented'],
      'Coverage only tells how much of the code the tests executed. It says nothing about the defects that remain in the covered code.'),
    MT(5, FILL, [
        ('1. ________ (A) is the testing of a previously tested program following modification, to ensure that new defects have not been introduced in unchanged areas.', 'Regression testing'),
        ('2. The ________ (B) is the source of information about the correct behavior of the system.', 'Test oracle'),
        ('3. ________ (C) divides the input domain of a program into classes of data from which test cases are derived.', 'Equivalence partitioning'),
        ('4. A ________ (D) is a fixed state of the software under test used as a baseline for running tests.', 'Test fixture'),
        ('5. ________ (E) is the process of finding defects by executing the program in a real environment or with real users.', 'Validation'),
        ('6. ________ (F) is concerned with the quality of the product; it finds the defects and suggests improvements.', 'Quality Control'),
        ('7. A ________ (G) replaces a called component in order to simulate its purpose.', 'Stub')],
       ['Verification', 'Test driver', 'Boundary value analysis', 'Confirmation testing', 'Test suite', 'Quality Assurance', 'Test analysis', 'Defect clustering'],
       'Watch the pairs: regression testing looks for side effects while confirmation testing re-runs the failed test; a stub is called by the unit, a driver calls it; validation uses a real environment, verification a test or simulated one.'),
    G(code(PARKING), [
        M(5, 'What does the method return for hours = 1, age = 70?',
          ['Free Parking', 'Senior Rate', 'Hourly Rate', 'Daily Rate'],
          'hours <= 1 is checked before the age, so the method returns “Free Parking” and never reaches the senior check.'),
        M(7, 'Which of the following test cases belongs to the same equivalence partition as hours = 5, age = 30?',
          ['hours = 8, age = 40', 'hours = 1, age = 30', 'hours = 12, age = 30', 'hours = 5, age = 70'],
          'Hours 2–9 with an age of 18–64 all return “Hourly Rate”. The others return Free Parking, Daily Rate and Senior Rate.'),
        M(5, 'Which option represents a complete and correct test case?',
          ['hours = 25, age = 40; Expected result: “Invalid Input”', 'hours = 12, age = 40; Expected result: “Hourly Rate”', 'hours = 25, age = 40; check that the output is correct', 'Verify that a wrong number of hours is always rejected'],
          'A test case needs specific inputs and the right expected result. 12 hours returns “Daily Rate”, and the last two have no expected result.'),
        M(7, 'Which test case demonstrates boundary value analysis?',
          ['hours = 10, age = 40', 'hours = 5, age = 30', 'hours = 15, age = 50', 'hours = 20, age = 80'],
          '10 is the first value of the “Daily Rate” range. The other values lie inside their partitions.'),
        M(8, 'How many decision points exist in the method?', ['5', '4', '6', '7'],
          'There are five if statements: two range checks, hours <= 1, age >= 65 and hours >= 10. The final else is not a decision.'),
        W(6, 'Identify one important test condition that combines a senior driver with another rule of the method, and briefly explain its potential impact.', [
            ['Combines age 65 or more with 10 hours or more, or with 1 hour or less', ['10', 'daily', 'free', '1 hour', 'long', 'ten']],
            ['Impact: one rule hides the other, so the driver gets a different rate than expected', ['never', 'wrong', 'instead', 'hides', 'priority', 'first', 'incorrect', 'overcharge', 'not reached']]],
          'Example: a senior (age 70) who parks for 12 hours. Both the senior rule and the daily rule are true, but the age is checked first, so the method returns “Senior Rate” and never “Daily Rate”. If the specification expects a daily rate for long stays, the driver is charged the wrong amount without any error. (hours = 1 with age = 70 is just as good: “Free Parking” hides “Senior Rate”.)'),
        W(8, 'Calculate the cyclomatic complexity of the provided function and describe the meaning of the result.', [
            ['V(G) = 5 decision points + 1 = 6 (8 if the || conditions are split)', ['6', 'six', '8', 'eight']],
            ['The number of independent paths, so the minimum number of tests needed to cover them', ['path', 'minimum number', 'number of tests']],
            ['1–10 means simple code with high testability', ['simple', 'well written', 'testability', 'low risk', 'easy to test', '1 10']]],
          'V(G) = number of decision points + 1 = 5 + 1 = 6. The method has 6 independent paths, so at least 6 test cases are needed to cover them. 6 is in the 1–10 band: simple, well-written code with high testability and a low cost to maintain.', 2)]),
    G(code(DELIVERY, 'You are given the following Java method used in an online store:'), [
        W(7, 'Using Equivalence Partitioning, identify the equivalence classes for the weight field and provide one test case with its expected result for each class.', [
            ['Invalid class below 1 kg, expected −1', ['less than 1', 'below 1', 'weight 0', '< 1', 'negative', '0 1', 'zero']],
            ['Valid class 1–5 kg, expected 20', ['1 5', '1 to 5', '20 sar', 'returns 20', '1 and 5']],
            ['Valid class 6–20 kg, expected 45', ['45', '6 20', '6 to 20']],
            ['Valid class 21–50 kg, expected 80', ['80', '21 50', '21 to 50']],
            ['Invalid class above 50 kg, expected −1', ['above 50', 'more than 50', '> 50', 'over 50', 'greater than 50', '51', '60']]],
          'Five classes: weight < 1 (invalid), e.g. 0 → −1; 1–5, e.g. 3 → 20; 6–20, e.g. 10 → 45; 21–50, e.g. 30 → 80; weight > 50 (invalid), e.g. 60 → −1.'),
        W(7, 'Using Boundary Value Analysis, list the boundary values that should be tested for this method.', [
            ['Lower limit: 0 and 1', ['0 and 1', '0 1']], ['5 and 6', ['5 and 6', '5 6', '5 20 6']], ['20 and 21', ['21']], ['Upper limit: 50 and 51', ['51']]],
          'Test both sides of each boundary: 0 and 1, 5 and 6, 20 and 21, 50 and 51. Errors tend to occur at the boundaries, for example when a developer writes < instead of <=.')]),
    G(facts('A hospital has developed an Appointment Booking System. During testing, the QA team collected the following base metrics:', [
        ('Total test cases designed', '500'), ('Test cases executed', '400'), ('Test cases passed', '320'), ('Test cases failed', '80'),
        ('Defects found during testing', '100'), ('Defects fixed', '75')]), [
        M(12, 'What is the Test Case Execution Coverage (%)?', ['80%', '64%', '75%', '85%'],
          '400 ÷ 500 × 100 = 80%. (64% divides the passed tests by the designed tests.)'),
        M(12, 'Based on the execution coverage, what is the most likely risk?',
          ['Defects may remain in the areas of the 100 unexecuted tests', 'The developers may need too long to fix the 25 open defects', 'The 80 failed test cases may have been written incorrectly', 'The booking system may be too slow during the peak hours'],
          'Execution coverage compares the tests that were run with the tests that should be run. The 100 tests that were never run may still hide defects.'),
        M(12, 'What is the Defect Fix Rate (%)?', ['75%', '80%', '20%', '25%'], '75 ÷ 100 × 100 = 75%.'),
        M(12, 'Based on the defect fix rate, what is the best interpretation?',
          ['A quarter of the reported defects are still open', 'A quarter of the test cases have not been executed', 'Three quarters of the test cases were successful', 'Three quarters of the requirements were covered'],
          'The fix rate only compares fixed defects with reported defects: 25 of the 100 reported defects still need a fix.'),
        M(12, 'What is the Test Case Failure Rate (%)?', ['20%', '16%', '25%', '80%'],
          '80 ÷ 400 × 100 = 20%. (16% divides by the designed tests and 25% divides by the passed tests.)'),
        M(12, 'What is the correct ratio of defects (bugs) per test case executed in the given system?', ['0.25', '0.20', '0.31', '1.25'],
          '100 defects ÷ 400 executed tests = 0.25.'),
        N(12, 'After the fixes, 50 of the 80 failed test cases are re-run and pass. What is the new percentage of passed test cases, out of the executed test cases?', 92.5,
          '(320 + 50) ÷ 400 × 100 = 92.5%.', '%', 0.1)]),
]

# ---------------------------------------------------------------- Version B (format of Final 252)
GYM = '''
public class GymMembership {

  public static String getPlan(int age, int visits) {
    /*
      Determines the membership plan based on:
      - age: 16-90
      - visits per month: 0-60
    */
    if (age < 16 || age > 90)
      return "Invalid Age";

    if (visits < 0 || visits > 60)
      return "Invalid Visits";

    if (age < 18)
      return "Junior Plan";
    else if (visits >= 20) {
      if (age >= 60)
        return "Senior Gold";
      return "Gold Plan";
    } else
      return "Basic Plan";
  }
}
'''
HOTEL = ('A hotel is developing an Online Discount System. The system checks three conditions: the room is <b>available</b>, the guest is a <b>member</b>, '
         'and the stay is <b>three nights or more</b>.<br>• If the room is not available, the booking is rejected.<br>• A member who stays three nights or more gets 25% off.'
         '<br>• A member with a shorter stay gets 10% off.<br>• A guest who is not a member gets 5% off for three nights or more, and no discount otherwise.')
B = [
    M(13, '“Installed through the App Store, platform specific, and the most responsive experience to the users” is a description of?',
      ['Native applications', 'Hybrid applications', 'Mobile web applications', 'Desktop applications'],
      'Native apps are installed through the platform’s store and are platform specific. Mobile web apps run in a browser, and hybrid apps are a web app inside a native one.'),
    M(8, 'Which of the following “requires every decision to have both a true and a false outcome at least once”:',
      ['Decision coverage', 'Statement coverage', 'Function coverage', 'Path coverage'],
      'This is the definition of decision (branch) coverage. Statement coverage does not require the false outcome of an if without an else.'),
    M(1, 'A test case execution was not completed because of an unexpected event in the program. Which verdict is given to this test case?',
      ['Error', 'Fail', 'Pass', 'Defect'],
      'Pass and fail both mean that the execution was completed. Error means that it was not completed, for example because of an unexpected exception.'),
    M(1, 'The principle “Early testing saves time and money” means:',
      ['Testing activities should start as early as possible in the life cycle', 'Testing activities should be completed before the coding phase begins', 'The first modules should receive more testing than the later modules', 'The software should be released early so that the users can test it'],
      'Principle 3: testing activities should start as early as possible in the software life cycle and be focused on defined objectives.'),
    M(1, 'A team has executed the same 200 test cases for every release, and they no longer find any new defects. What should the team do?',
      ['Review the test cases and add new and different ones', 'Execute the same test cases more often in each release', 'Stop testing because the software has no more defects', 'Remove the test cases that have found defects before'],
      'This is the pesticide paradox. To overcome it, test cases are regularly reviewed and revised, and new and different ones are written.'),
    M(2, 'A university moves its student portal, which is already in use, to a new operating system and then tests the changed environment. This is an example of?',
      ['Maintenance testing', 'Component testing', 'Alpha testing', 'Contract acceptance testing'],
      'Maintenance testing is done on an existing operational system and is triggered by modifications, migration or retirement.'),
    M(3, 'After release, a company pays for product returns, a help line and the handling of customer complaints. Which cost of quality is this?',
      ['External failure costs', 'Internal failure costs', 'Prevention costs', 'Appraisal costs'],
      'Complaint resolution, returns, help line support and warranty work are external failure costs. Internal failure costs (rework, repair) come before delivery.'),
    M(8, 'A programmer presents a module to a group of colleagues who ask questions. The meeting has no assigned roles and is less formal than an inspection. Which static testing type is this?',
      ['Code walkthrough', 'Desk checking', 'Fagan inspection', 'Static analysis'],
      'A walkthrough is group oriented but less formal than an inspection. Desk checking is done by the author alone.'),
    M(12, 'Testing found 45 defects and the customers reported 5 more after release. Which metric uses both numbers?',
      ['Defect removal efficiency', 'Defects per test hour', 'Test execution coverage', 'Fixed defects percentage'],
      'Defect removal efficiency = defects found before release ÷ all defects found = 45 ÷ 50 = 90%.'),
    M(1, 'Which statement best describes the relation between testing and quality assurance?',
      ['Testing is necessary but not sufficient for quality assurance', 'Testing and quality assurance are two names for one activity', 'Testing sets the standards that quality assurance has to follow', 'Testing replaces quality assurance when the tests are automated'],
      'Testing contributes to quality by identifying problems; quality assurance sets the standards for the team to build better software.'),
    MT(2, FILL, [
        ('1. ________ (A) tests the interfaces between components and the interactions with different parts of a system.', 'Integration testing'),
        ('2. A ________ (B) can load a collection of test cases and handle the comparison between expected and actual outputs.', 'Test driver'),
        ('3. ________ (C) is a good way to test a system whose behavior depends on combinations of true and false conditions.', 'Decision table testing'),
        ('4. ________ (D) is a technique in which testers anticipate defects based on their experience.', 'Error guessing'),
        ('5. ________ (E) determines how the existing system may be affected by changes.', 'Impact analysis'),
        ('6. In ________ (F), the author informally checks the code against the specifications without a log or a checklist.', 'Desk checking'),
        ('7. ________ (G) tests the system under extreme conditions, beyond the limits of normal use.', 'Stress testing')],
       ['Stub', 'System testing', 'State transition testing', 'Regression testing', 'Test suite', 'Limit testing', 'Static analysis tools', 'Equivalence partitioning'],
       'Limit testing stays at the limits of normal use, while stress testing goes beyond them. Impact analysis comes before regression testing: it helps decide how much of it to do.'),
    G(code(GYM), [
        M(5, 'What does the method return for age = 17, visits = 25?',
          ['Junior Plan', 'Gold Plan', 'Basic Plan', 'Invalid Age'],
          'age < 18 is checked before the number of visits, so 25 visits do not matter here.'),
        M(7, 'Which of the following test cases belongs to the same equivalence partition as age = 30, visits = 25?',
          ['age = 45, visits = 40', 'age = 45, visits = 19', 'age = 65, visits = 25', 'age = 30, visits = 61'],
          'Ages 18–59 with 20–60 visits all return “Gold Plan”. The others return Basic Plan, Senior Gold and Invalid Visits.'),
        M(7, 'Which pair of ages tests both sides of the lower limit of the valid age range?',
          ['15 and 16', '16 and 17', '17 and 18', '18 and 19'],
          'The valid range starts at 16, so 15 is just outside it and 16 is on the boundary. 17 and 18 test the edge of the junior plan.'),
        M(5, 'Which option represents a complete and correct test case?',
          ['age = 65, visits = 20; Expected result: “Senior Gold”', 'age = 65, visits = 19; Expected result: “Senior Gold”', 'age = 17, visits = 20; Expected result: “Gold Plan”', 'age = 91, visits = 10; Expected result: “Basic Plan”'],
          'All four have inputs and an expected result, but only the first expected result matches the code. The others return Basic Plan, Junior Plan and Invalid Age.'),
        M(8, 'What is the minimum number of test cases needed to execute every return statement?', ['6', '4', '5', '7'],
          'There are six return statements and each call reaches exactly one of them, so six test cases are needed.'),
        W(8, 'Do six test cases that execute every return statement also satisfy decision coverage for this method? Explain your answer.', [
            ['Yes', ['yes', 'they do', 'also satisfy', 'it does']],
            ['Because each outcome of each if leads to its own return, so every decision is both true and false', ['true and false', 'false at least once', 'both true and', 'different return', 'both outcomes', 'each outcome', 'every outcome', 'each decision', 'every decision', 'true and the false', 'each branch', 'every branch']]],
          'Yes. Every if statement leads to a different return when it is true and when it is false, so reaching all six returns makes each of the five decisions true at least once and false at least once. This is not a general rule: an if without an else can be fully executed without ever being false.'),
        W(8, 'Calculate the cyclomatic complexity of the provided function and describe the meaning of the result.', [
            ['V(G) = 5 decision points + 1 = 6 (8 if the || conditions are split)', ['6', 'six', '8', 'eight']],
            ['The number of independent paths, so the minimum number of tests needed to cover them', ['path', 'minimum number', 'number of tests']],
            ['1–10 means simple code with high testability', ['simple', 'well written', 'testability', 'low risk', 'easy to test', '1 10']]],
          'V(G) = 5 if statements + 1 = 6, so there are 6 independent paths and at least 6 test cases are needed to cover them. The value is in the 1–10 band: simple, well-written code with high testability.', 2)]),
    G(HOTEL, [
        MT(7, 'Complete the decision table: choose the action of the system for each rule.', [
            ('Rule 1: Available = T, Member = T, 3+ nights = T', '25% discount'), ('Rule 2: Available = T, Member = T, 3+ nights = F', '10% discount'),
            ('Rule 3: Available = T, Member = F, 3+ nights = T', '5% discount'), ('Rule 4: Available = T, Member = F, 3+ nights = F', 'No discount'),
            ('Rule 5: Available = F, Member = T, 3+ nights = T', 'Booking rejected'), ('Rule 6: Available = F, Member = T, 3+ nights = F', 'Booking rejected'),
            ('Rule 7: Available = F, Member = F, 3+ nights = T', 'Booking rejected'), ('Rule 8: Available = F, Member = F, 3+ nights = F', 'Booking rejected')], [],
           'Three conditions give 2³ = 8 rules. When the room is not available the booking is rejected, whatever the other two conditions are.'),
        N(7, 'Some rules have the same action because a condition does not affect the outcome. How many rules are left after the decision table is simplified?', 5,
          'Rules 5–8 all reject the booking, because the last two conditions do not matter when the room is not available. They collapse into one rule: 4 + 1 = 5.', 'rules')]),
    G(facts('A bank has developed a Mobile Transfer System. During testing, the QA team collected the following base metrics:', [
        ('Total test cases designed', '240'), ('Test cases executed', '180'), ('Test cases passed', '144'), ('Test cases failed', '36'),
        ('Requirements covered by tests', '52 of 80'), ('Defects found during testing', '60'), ('Defects fixed', '51'), ('Test hours', '24')]), [
        M(12, 'What is the Test Case Execution Coverage (%)?', ['75%', '60%', '65%', '80%'],
          '180 ÷ 240 × 100 = 75%. (60% divides the passed tests by the designed tests.)'),
        M(12, 'What is the Requirement Coverage (%)?', ['65%', '52%', '75%', '80%'], '52 ÷ 80 × 100 = 65%.'),
        M(12, 'Based on the requirement coverage, what is the best interpretation?',
          ['28 requirements have not been covered by any test case', '28 requirements were implemented with at least one defect', '52 requirements are guaranteed to be free of any defects', '52 requirements were changed after the tests were written'],
          'Requirement coverage compares the covered requirements with all requirements: 80 − 52 = 28 have no test. Being covered does not prove that a requirement has no defects.'),
        M(12, 'What is the Test Case Failure Rate (%)?', ['20%', '15%', '25%', '36%'],
          '36 ÷ 180 × 100 = 20%. (15% divides by the designed tests and 25% divides by the passed tests.)'),
        N(12, 'What is the number of defects found per test hour?', 2.5, '60 defects ÷ 24 test hours = 2.5 defects per hour.', 'defects per hour', 0.01),
        M(12, 'What is the Defect Fix Rate (%)?', ['85%', '51%', '80%', '90%'], '51 ÷ 60 × 100 = 85%.'),
        M(12, 'Based on all the metrics, what is the best decision for the coming release?',
          ['Postpone it until the uncovered requirements are tested', 'Release it because most of the executed tests have passed', 'Release it because most of the defects are already fixed', 'Cancel it because the QA team has found too many defects'],
          'A third of the requirements and a quarter of the tests are untested, and 9 defects are open. Good pass and fix rates say nothing about the parts that were never tested.')]),
]

# ---------------------------------------------------------------- Version C (format of Final 242)
CLASSIFY = '''
public static String classifyClass(int[] marks) {
  if (marks == null || marks.length == 0) {
    return "No marks";
  }
  int passed = 0;
  for (int i = 0; i < marks.length; i++) {
    if (marks[i] >= 60) {
      passed++;
    }
  }
  if (passed == marks.length) {
    return "All passed";
  } else if (passed > 0) {
    return "Some passed";
  }
  return "None passed";
}
'''
ORDER = ('An online store is developing an Order Approval System. The system checks three conditions before approving an order: the <b>payment</b> is accepted, the item is in <b>stock</b>, '
         'and the delivery <b>address</b> is inside the country.<br>• If all conditions are met, the order is approved.<br>• If multiple conditions fail, the system returns only the most critical message, '
         'in this priority: 1. Payment Failed, 2. Out of Stock, 3. Address Not Supported.')
C = [
    M(2, 'Which testing level is most responsible for testing the interfaces between components?',
      ['Integration testing', 'Component testing', 'System testing', 'Acceptance testing'],
      'Integration testing tests the interfaces between components and the interactions with other parts of the system.'),
    M(8, 'In the V-model, which phase directly corresponds to acceptance testing?',
      ['Business requirements', 'High-level design', 'Low-level design', 'Coding'],
      'Overall business requirements ↔ acceptance testing. High-level design pairs with integration testing and low-level design with component testing.'),
    M(8, 'Which of the following best defines statement coverage in white-box testing?',
      ['Executing every statement in the program at least once', 'Executing every decision with a true and a false outcome', 'Executing every combination of conditions in a decision', 'Executing every possible path from the entry to the exit'],
      'The other three describe decision coverage, multiple condition coverage and path coverage, which are all stronger.'),
    M(11, 'Which of the following test cases should be removed from a regression test suite?',
      ['A test case for a feature that was removed', 'A test case that has detected a fault before', 'A test case that was not executed recently', 'A test case for a feature that was just added'],
      'It is obsolete: a test case that is no longer valid because its feature was modified, substituted or removed.'),
    M(7, 'A course registration form accepts 12 to 18 credit hours. Which set of values has one value from each equivalence class?',
      ['10, 15 and 20', '12, 15 and 18', '11, 12 and 13', '13, 15 and 17'],
      'There is one valid class (12–18) and two invalid classes (below 12 and above 18). The second set and the last one are all valid; the third has nothing above 18.'),
    M(8, 'The cyclomatic complexity of a program is 25. What can be said about this program?',
      ['It is very complex and its testability is low', 'It is well written and its testability is high', 'It is moderately complex with medium testability', 'It is not testable at any amount of money or effort'],
      '20–40 means very complex with low testability. 1–10 is well written, 10–20 moderately complex, and above 40 not testable.'),
    M(8, 'Which role controls the meetings in a formal inspection?',
      ['The moderator', 'The author', 'The scribe', 'The inspector'],
      'The moderator controls the meetings, inspectors report defects, the scribe takes the notes, and the author fixes the defects.'),
    M(8, 'For the decision <code>if (a &gt; 0 &amp;&amp; b &gt; 0)</code>, which two test cases satisfy decision coverage but not condition coverage?',
      ['(a=1, b=1) and (a=1, b=−1)', '(a=1, b=−1) and (a=−1, b=1)', '(a=1, b=1) and (a=−1, b=−1)', '(a=1, b=−1) and (a=−1, b=−1)'],
      'The first pair makes the decision true and then false, but a > 0 is never false. The second pair is the opposite: it covers the conditions but the decision is always false.'),
    M(3, 'Which of the following is true about the majority of defects in a software project?',
      ['They are introduced early and discovered late', 'They are introduced late and discovered early', 'They are introduced and discovered in unit testing', 'They are introduced by the customers after release'],
      'In the slides’ table 70% of the defects are introduced in specification and design, while about half are detected only in integration and system testing.'),
    M(8, 'Why is formal inspection usually not applied to all the code of a project?',
      ['It is time consuming and logistically difficult', 'It cannot find defects without running the code', 'It can only be applied by the author of the code', 'It needs automated tools that are very expensive'],
      'Inspection is very effective, but it takes time and people, so high-priority code is inspected and the rest gets walkthroughs or desk checking.'),
    M(10, 'In JUnit, how is a single test case represented?',
      ['As a method in a test class', 'As a package of test classes', 'As an assertion in a method', 'As a suite of test methods'],
      'A JUnit test is a test class, and each test case is a method in it.'),
    M(12, 'How is the average time to repair a defect calculated?',
      ['Total time to fix all bugs ÷ number of bugs', 'Number of bugs ÷ total number of test hours', 'Number of bugs fixed ÷ number of bugs reported', 'Total time to run all tests ÷ number of tests'],
      'This test efficiency metric divides the total time taken to fix all bugs by the number of bugs.'),
    M(7, 'A form accepts ages from 21 to 65. The developer wrote <code>age &gt; 21</code> instead of <code>age &gt;= 21</code>. Which test input would find this defect?',
      ['21', '20', '22', '65'],
      'Only 21 gives a different result: it should be accepted but the code rejects it. 20, 22 and 65 behave the same in both versions.'),
    M(9, 'Why is a high code coverage not enough to say that the software is well tested?',
      ['Code can be executed without its result being checked', 'Coverage can only be measured after the final release', 'Coverage tools ignore all code with an if statement', 'Code with high coverage usually has poor performance'],
      'Coverage shows which code was executed, not whether the tests checked the right results. It finds untested code; it does not prove quality.'),
    W(1, 'Why is independent testing often more effective at finding defects? Discuss the different levels of independence.', [
        ['Developers have blind spots / assumptions about their own code; another person sees other defects', ['blind', 'own code', 'assum', 'bias', 'different', 'perspective', 'fresh']],
        ['Lowest: tests designed by the person who wrote the code', ['wrote the code', 'same person', 'author', 'developer']],
        ['Another person from the same team', ['same team', 'another developer', 'colleague', 'another person', 'team member']],
        ['A separate testing team in the same organization', ['separate', 'testing team', 'test team', 'qa team']],
        ['Highest: an outside organization', ['outside', 'third party', 'external', 'another organization', 'another company']]],
      'Developers develop blind spots for their own defects: they test the code with the same assumptions they used to write it. An independent tester brings another perspective and finds other defects. The levels, from lowest to highest: the person who wrote the code; another person from the same team; a person from a separate testing team in the same organization; a person from an outside organization.', 4),
    W(2, 'Explain the difference between alpha testing and beta testing. When would you use each one?', [
        ['Alpha: performed at the developing organization’s site', ['developing organization', 'developer s site', 'developers site', 'development site', 'in house', 'internal', 'development organization', 'company site']],
        ['Beta: performed by customers at their own locations', ['customer', 'real user', 'external user', 'their own', 'end user']],
        ['When: alpha first, before giving it to external users; beta after it, for feedback from real use', ['before', 'after', 'first', 'feedback', 'real environment', 'then']]],
      'Alpha testing is performed at the developing organization’s site, before the software leaves the company. Beta testing is performed by customers or potential users at their own locations, in a real environment. Use alpha testing first, when the product is almost ready and problems must still be found internally; use beta testing after it, to get feedback from real use before the final release.'),
    W(2, 'What role do stubs and drivers play in component testing? Provide an example of each one.', [
        ['Stub: replaces a component that is called by the unit under test', ['stub']],
        ['It simulates its purpose, e.g. hard-coded data', ['simulat', 'hard coded', 'replaces', 'fake', 'dummy', 'stand in', 'not ready']],
        ['Driver: replaces the component that calls the unit under test', ['driver']],
        ['It calls the unit with test data', ['calls', 'call the', 'trigger', 'invoke', 'runs the']],
        ['An example', ['example', 'e g', 'for instance', 'such as']]],
      'They make it possible to test a component in isolation. A stub replaces a component that is called by the unit under test and simulates it, for example a stub that returns a hard-coded exchange rate instead of calling the bank’s service. A driver replaces the component that calls the unit under test, for example a small main program that calls calculateTotal() with test data and prints the result.', 4),
    W(12, 'Explain how “requirement coverage” and “fixed defects percentage” can guide the decision to stop testing.', [
        ['Requirement coverage = requirements covered by tests ÷ total requirements', ['covered', 'total requirement', 'requirements tested', 'tested requirement', 'number of requirements']],
        ['Low coverage: untested requirements, so continue testing', ['untested', 'not tested', 'low', 'continue', 'missing', 'uncovered']],
        ['Fixed defects % = fixed defects ÷ reported defects', ['reported', 'fixed defects', 'defects fixed', 'found defects']],
        ['Open defects, mainly critical ones, are a risk', ['open', 'remaining', 'unfixed', 'critical', 'risk']],
        ['Stop when both reach the exit criteria', ['exit', 'criteria', 'target', 'stop when', 'both', 'threshold']]],
      'Requirement coverage is the number of requirements covered by tests ÷ all requirements. If it is low, whole features have never been tested, so testing should continue there. The fixed defects percentage is fixed defects ÷ reported defects. If it is low, known defects are still open, and critical ones are a risk for the release. Testing can stop when both values reach the exit criteria in the test plan, for example all critical requirements covered and no critical defect open.', 4),
    W(11, 'A regression test suite is too large to be executed every day. Give 3 priority schemes that can be used to order its test cases, and explain each one.', [
        ['Round robin', ['round robin']], ['Priority to the least recently run test cases', ['least recently', 'not run recently', 'longest', 'oldest', 'recently run']],
        ['Track record', ['track record']], ['Priority to test cases that have detected faults before', ['detected', 'found fault', 'found defect', 'found bug', 'faults before', 'history']],
        ['Structural', ['structur']], ['Priority to elements that have not been recently executed', ['not been recently', 'elements', 'not recently executed', 'code that', 'parts of the code']]],
      'Round robin: priority to the least recently run test cases. Track record: priority to the test cases that have detected faults before. Structural: priority to the test cases that execute elements which have not been recently executed. The idea in all three is to execute all test cases eventually, but some sooner than others.', 5),
    G(code(CLASSIFY, 'Consider the following Java method:'), [
        W(8, 'Is one test case with marks = {70, 40} enough to execute all the statements of the above method? Explain your answer.', [
            ['No', ['no', 'not enough', 'not sufficient']],
            ['It only reaches “Some passed”; the other return statements are never executed', ['some passed', 'other return', 'return statement', 'no marks', 'all passed', 'none passed', 'never executed', 'not executed']]],
          'No. This test case runs the loop and returns “Some passed”. The statements return "No marks", return "All passed" and return "None passed" are never executed, so more test cases are needed: an empty array, an array where all marks pass and an array where none do.'),
        W(8, 'Write down the test cases that together satisfy decision coverage. Give the input and the expected result of each one.', [
            ['An empty or null array → “No marks”', ['no marks']], ['All marks 60 or more → “All passed”', ['all passed']],
            ['Some marks below 60 → “Some passed”', ['some passed']], ['All marks below 60 → “None passed”', ['none passed']]],
          'T1: {} → “No marks” (first if true). T2: {70} → “All passed” (first if false, loop entered and left, mark >= 60 true, passed == length true). T3: {70, 40} → “Some passed” (mark >= 60 false, passed == length false, passed > 0 true). T4: {40} → “None passed” (passed > 0 false). Every decision is now both true and false.'),
        N(8, 'Calculate the cyclomatic complexity. Count each if statement and each loop as one decision.', 6,
          'Decisions: the first if, the for loop, marks[i] >= 60, passed == marks.length and passed > 0 = 5. V(G) = 5 + 1 = 6. (Splitting the || condition would give 7.)')]),
    G(ORDER, [
        MT(7, 'Design the decision table for this system: choose the action of the system for each rule.', [
            ('Rule 1: Payment = T, Stock = T, Address = T', 'Approved'), ('Rule 2: Payment = T, Stock = T, Address = F', 'Address Not Supported'),
            ('Rule 3: Payment = T, Stock = F, Address = T', 'Out of Stock'), ('Rule 4: Payment = T, Stock = F, Address = F', 'Out of Stock'),
            ('Rule 5: Payment = F, Stock = T, Address = T', 'Payment Failed'), ('Rule 6: Payment = F, Stock = T, Address = F', 'Payment Failed'),
            ('Rule 7: Payment = F, Stock = F, Address = T', 'Payment Failed'), ('Rule 8: Payment = F, Stock = F, Address = F', 'Payment Failed')], [],
           'Three conditions give 2³ = 8 rules. A failed payment has the highest priority, then the stock, then the address; only rule 1 is approved.')]),
    W(7, 'You are testing a water billing system based on monthly usage. The first 10 m³ are free; the next 20 m³ (up to 30 m³) are charged at 1 SAR per m³; any usage above 30 m³ is charged at 3 SAR per m³. Using the Equivalence Partitioning technique, identify the equivalence classes for the usage field and provide at least one test case for each class.', [
        ['Invalid class: negative usage', ['negative', 'less than 0', '< 0', 'below 0', 'invalid', 'below zero']],
        ['Valid class 0–10 m³ (free)', ['0 10', '0 to 10', 'free']],
        ['Valid class above 10 to 30 m³ (1 SAR)', ['10 30', '11 30', '10 to 30', '11 to 30', '1 sar', 'up to 30']],
        ['Valid class above 30 m³ (3 SAR)', ['above 30', 'more than 30', '> 30', 'over 30', '3 sar', 'greater than 30']]],
      'Classes: usage < 0 (invalid), e.g. −5 → rejected; 0–10, e.g. 6 → 0 SAR; above 10 up to 30, e.g. 20 → 10 × 1 = 10 SAR; above 30, e.g. 40 → 20 × 1 + 10 × 3 = 50 SAR.'),
    W(7, 'You are testing the Online Scholarship System of a university. The system validates: (1) GPA between 3.50 and 4.00 inclusive; (2) applicant age between 17 and 25 years inclusive; (3) at least 12 registered credit hours. Using Boundary Value Analysis, design a minimum of 2 test cases per field.', [
        ['GPA: 3.49 and 3.50 (or 4.00 and 4.01)', ['3 49', '4 01']],
        ['Age: 16 and 17 (or 25 and 26)', ['16', '26']],
        ['Credit hours: 11 and 12', ['11']],
        ['Says which values are accepted and which are rejected', ['reject', 'accept', 'invalid', 'valid']]],
      'GPA: 3.49 (reject), 3.50 (accept), 4.00 (accept), 4.01 (reject). Age: 16 (reject), 17 (accept), 25 (accept), 26 (reject). Credit hours: 11 (reject), 12 (accept). The boundary values themselves are valid because the ranges are inclusive.'),
    G(facts('You are reviewing a QA report from a completed release of a Library Management System. The following summary was presented:', [
        ('Test cases executed', '200'), ('Test cases passed', '160'), ('Defects reported during testing', '90'), ('Defects fixed before release', '63'),
        ('Requirements validated through test cases', '102'), ('Total system requirements', '120'), ('Hours spent on fixing defects', '21'), ('Defects discovered post-release', '30')]), [
        N(12, 'Calculate the requirements coverage.', 85, '102 ÷ 120 × 100 = 85%.', '%', 0.1),
        N(12, 'Calculate the percentage of passed test cases.', 80, '160 ÷ 200 × 100 = 80%.', '%', 0.1),
        N(12, 'Calculate the fixed defects percentage.', 70, '63 ÷ 90 × 100 = 70%.', '%', 0.1),
        N(12, 'Calculate the average time to repair one of the fixed defects, in minutes.', 20, '21 hours ÷ 63 defects = 0.333 hour = 20 minutes.', 'minutes', 0.2),
        N(12, 'Calculate the test effectiveness (defects found in testing out of all the defects found).', 75, '90 ÷ (90 + 30) × 100 = 75%.', '%', 0.1),
        W(12, 'Interpret your results: what do they imply about the software quality and the release readiness of the system?', [
            ['Most requirements are covered, but 18 (15%) were never tested', ['15', '18', 'untested', 'not tested', 'not covered', 'uncovered']],
            ['27 reported defects (30%) were still open at release', ['27', '30', 'open', 'unfixed', 'not fixed', 'remaining']],
            ['Defects are repaired quickly', ['quick', 'fast', 'efficient', '20 min']],
            ['A quarter of the defects reached the customers', ['quarter', '25', 'customer', 'user', 'escaped', 'missed', 'post release']],
            ['Not ready / released too early', ['not ready', 'too early', 'delay', 'postpone', 'should not', 'more testing']]],
          'Coverage of 85% is good, but 18 requirements were never tested. 80% of the tests passed, so one in five failed. Defects are repaired quickly (20 minutes), yet only 70% were fixed, so 27 known defects went into the release. Effectiveness of 75% means that the customers found a quarter of all the defects. The system was released too early: the open defects should be fixed and the missing requirements tested first.', 3)]),
    W(7, 'Explain the difference between limit testing and stress testing, then give one test for each in an online ticket store.', [
        ['Limit testing: at the limits of normal use defined in the requirements', ['limit', 'maximum', 'normal use']],
        ['Stress testing: beyond those limits / extreme conditions', ['beyond', 'extreme', 'more than', 'exceed', 'abnormal', 'break']],
        ['One example for each', ['example', 'users', 'requests', 'concurrent', 'tickets', 'memory']]],
      'Limit testing tests the system at the limits of normal use that are defined in the requirements. Stress testing goes beyond them, to extreme conditions such as an unusually high number of requests or low memory. Example: if the store must support 5,000 concurrent users, limit testing uses exactly 5,000 users, and stress testing uses 20,000 to see how the store fails and recovers.'),
]

# ---------------------------------------------------------------- Version D (format of Final 242)
WITHDRAW = '''
public static String withdraw(double balance, double amount, boolean blocked) {
  if (blocked) {
    return "Card blocked";
  }
  if (amount <= 0 || amount > 5000) {
    return "Invalid amount";
  }
  if (amount > balance) {
    return "Insufficient funds";
  }
  if (balance - amount < 100) {
    System.out.println("Low balance warning");
  }
  return "Approved";
}
'''
COURSEREG = ('A university is developing a Course Registration System. The system checks three conditions before registering a student in a course: the <b>prerequisite</b> is passed, a <b>seat</b> is available, '
             'and there is no <b>time conflict</b> with another course.<br>• If all conditions are met, the student is registered.<br>• If multiple conditions fail, the system returns only the most critical message, '
             'in this priority: 1. Prerequisite Missing, 2. Section Full, 3. Time Conflict.')
D = [
    M(2, 'Which testing level usually involves the programmer who wrote the code?',
      ['Component testing', 'System testing', 'Acceptance testing', 'System integration testing'],
      'Component (unit) testing usually involves the programmer who wrote the code, and defects are fixed as soon as they are found.'),
    M(2, 'According to the V-model, when should the design of the tests for a given test level begin?',
      ['During the corresponding development activity', 'After the coding of all modules is completed', 'After the previous test level has been passed', 'During the execution of the acceptance tests'],
      'The analysis and design of tests for a level should begin during the corresponding development activity.'),
    M(8, 'Which of the following is the strongest coverage criterion?',
      ['Path coverage', 'Decision coverage', 'Condition coverage', 'Statement coverage'],
      'The ultimate white-box testing is to execute every path in the program. Even multiple condition coverage does not guarantee path coverage.'),
    M(2, 'What is the primary goal of confirmation testing?',
      ['Check that a reported defect has been fixed', 'Check that unchanged features still work', 'Check that the users accept the new system', 'Check that the system can handle peak loads'],
      'Confirmation testing (re-testing) runs the failed test again after the fix. Checking the unchanged features is regression testing.'),
    M(7, 'Which of the following is an invalid equivalence partition for an order quantity field that accepts 1 to 99?',
      ['Quantities greater than 99', 'Quantities from 10 to 99', 'Quantities from 1 to 9', 'Quantities equal to 50'],
      'Everything from 1 to 99 is valid. The invalid partitions are below 1, above 99 and non-numeric input.'),
    M(8, 'A flow graph has 11 edges and 8 nodes. What is its cyclomatic complexity?', ['5', '3', '4', '19'],
      'V(G) = E − N + 2 = 11 − 8 + 2 = 5.'),
    M(8, 'Which of the following problems can a static analysis tool find?',
      ['A variable that is declared but never used', 'A page that is slow when many users log in', 'A total that is wrong for some of the orders', 'A server that runs out of memory at night'],
      'Static analysis examines the source code without executing it: unreachable code, unused variables, mismatched definitions. The others only appear when the program runs.'),
    M(8, 'Why can a test suite with 100% statement coverage still miss a defect in an <code>if</code> statement without an <code>else</code>?',
      ['The false outcome of the decision may never be tested', 'The statements inside the if may never be executed', 'The if statement is not counted by the coverage tool', 'The true outcome of the decision may never be tested'],
      'One test that makes the decision true executes all the statements, so nothing forces the false outcome to be tested. Decision coverage does.'),
    M(3, 'A payment server rarely fails, but every failure takes two days to repair. How can this server be described?',
      ['High MTTF and high MTTR', 'High MTTF and low MTTR', 'Low MTTF and high MTTR', 'Low MTTF and low MTTR'],
      'It operates for a long time before it fails (high mean time to failure), and each repair takes long (high mean time to repair), which reduces its availability.'),
    M(7, 'An ATM keeps the card after three wrong PINs. The same wrong PIN gives a different response depending on the previous attempts. Which technique is most suitable to test this?',
      ['State transition testing', 'Equivalence partitioning', 'Boundary value analysis', 'Decision table testing'],
      'State transition testing is used when a system may respond differently depending on current conditions or previous history.'),
    M(10, 'What is the main advantage of writing many small JUnit tests instead of one big test?',
      ['It is easy to know exactly what failed', 'It guarantees that all code is covered', 'It removes the need for any assertions', 'It makes integration testing unnecessary'],
      'Tests need failure atomicity: the ability to know exactly what failed. One big test stops at its first failed assertion.'),
    M(12, 'Which of the following is a calculated metric?',
      ['Percentage of test cases passed', 'Number of test cases executed', 'Number of defects found', 'Number of actual test hours'],
      'Base metrics are raw counts collected during testing. Calculated metrics, such as the pass percentage, are derived from them.'),
    M(7, 'An online store gives free delivery for orders of 200 SAR or more. Which pair of order totals best tests this rule?',
      ['199.99 and 200.00', '200.00 and 300.00', '100.00 and 250.00', '0.00 and 200.00'],
      'Defects occur at the boundary, so test its two sides: the last total without free delivery and the first one with it.'),
    M(13, 'Which test determines the break point of a web site when it is pushed beyond normal loads at peak time?',
      ['Stress test', 'Load test', 'Usability test', 'Compatibility test'],
      'Load testing determines the behavior under normal and peak loads. Stress testing pushes the site beyond them to find its break point.'),
    W(1, 'Why is exhaustive testing impossible? Discuss how testers decide what should be tested.', [
        ['Too many combinations of inputs, preconditions and paths', ['combination', 'too many', 'inputs', 'paths', 'large']],
        ['It would take too much time or cost', ['time', 'cost', 'years', 'budget', 'resources']],
        ['Risk is used to choose', ['risk']],
        ['Priorities / techniques select a subset of tests', ['priorit', 'subset', 'select', 'technique', 'partition', 'representative']]],
      'Even a small program has too many combinations of inputs, preconditions and paths: the slides’ short loop has 10¹⁴ paths and would need 3,170 years at one test per millisecond. So testers select a subset. They use risks and priorities to focus on the parts where a failure is most likely or most serious, and techniques such as equivalence partitioning to pick representative values, within the time and budget of the project.', 3),
    W(8, 'Explain the difference between a code walkthrough and a formal inspection. When would you prefer each one?', [
        ['Walkthrough: group review, less formal', ['less formal', 'informal', 'not formal']],
        ['Inspection: highly formal and structured', ['highly formal', 'very formal', 'structured', 'more formal', 'formal']],
        ['Inspection has specific roles and needs preparation', ['role', 'moderator', 'scribe', 'prepar']],
        ['When: inspection for critical code, walkthrough for medium-priority code or when time is short', ['critical', 'important', 'priority', 'high', 'medium', 'time']]],
      'Both are group oriented and bring multiple perspectives. A walkthrough is less formal. A formal (Fagan) inspection is highly structured: it has specific roles (author, moderator, inspectors, scribe), needs thorough preparation and records all findings. Prefer the inspection for high-priority or critical code, because it is effective but time consuming, and the walkthrough for medium-priority code.'),
    W(9, 'A team reaches 95% code coverage and says that its software is free of defects. Do you agree? Discuss.', [
        ['No', ['no', 'disagree', 'not agree', 'not correct', 'wrong']],
        ['Coverage only shows which code was executed', ['executed', 'ran', 'run by', 'how much']],
        ['It does not show that the results were checked or that the tests are good', ['assert', 'checked', 'quality of the test', 'expected', 'does not prove', 'correct result', 'not mean', 'guarantee']],
        ['Missing requirements, the uncovered 5% or combinations can still hide defects', ['missing', '5', 'requirement', 'combination', 'path', 'uncovered', 'hide']]],
      'No. Coverage only shows how much of the code was executed by the tests. It does not show that the results were checked, and it cannot find functionality that is missing. The remaining 5% and untested combinations of conditions can hide defects as well. And testing in general shows the presence of defects, not their absence. High coverage is useful to find untested code, but it can give a false sense of security.', 3),
    W(7, 'Why should equivalence partitioning and boundary value analysis be used together? Give an example.', [
        ['EP reduces the number of tests: one representative value per class', ['one value', 'representative', 'reduce', 'each class', 'each partition', 'fewer']],
        ['BVA finds the errors at the edges of the classes', ['edge', 'boundar', 'limit', 'just below', 'just above']],
        ['Boundary values are extreme: normal values are needed for confidence', ['normal', 'typical', 'confidence', 'middle', 'inside', 'extreme']],
        ['An example with values', ['example', '18', '100', '0', 'e g', 'field']]],
      'Equivalence partitioning reduces the number of tests by taking one representative value from each class. But more errors occur at the edges of the classes than in the center, so boundary value analysis adds the values at and around the edges. Boundary values are extreme, so normal values are also needed to gain confidence in everyday use. Example: for a field that accepts 1–100, partitioning gives −5, 50 and 150, and boundary analysis adds 0, 1, 100 and 101.', 3),
    W(13, 'Testing mobile applications can be more challenging than testing web applications, give 4 challenges.', [
        ['Variety of mobile devices', ['device', 'samsung', 'iphone', 'screen']],
        ['Diverse operating platforms (iOS, Android)', ['ios', 'android', 'operating', 'platform', 'version']],
        ['Different network service providers', ['network', 'provider', 'connection', 'operator']],
        ['Different input methods', ['input', 'touch', 'gesture', 'keyboard']],
        ['Hardware compatibility / limited memory and processor', ['hardware', 'memory', 'processor', 'battery', 'compatib']]],
      'Any four of: the variety of mobile devices in the market; diverse mobile operating platforms (iOS, Android); different network service providers; different input methods; hardware compatibility, with limited memory or processor.', 4),
    G(code(WITHDRAW, 'Consider the following Java method:'), [
        W(8, 'Is 100% statement coverage enough to satisfy decision coverage for the above method? Explain your answer.', [
            ['No', ['no', 'not enough', 'not sufficient']],
            ['The last if has no else, so its false outcome (no warning) may never be tested', ['no else', 'without else', 'without an else', 'last if', 'false outcome', 'low balance', 'warning', 'balance amount']]],
          'No. The last if has no else. A withdrawal that prints the low balance warning executes every remaining statement, so statement coverage is complete without ever making balance - amount < 100 false. Decision coverage needs one more test: an approved withdrawal without the warning.'),
        W(8, 'Write down the test cases that together satisfy decision coverage. Give the input and the expected result of each one.', [
            ['A blocked card → “Card blocked”', ['card blocked']], ['Amount ≤ 0 or above 5000 → “Invalid amount”', ['invalid amount']],
            ['Amount above the balance → “Insufficient funds”', ['insufficient']], ['Approved with the warning (less than 100 left)', ['warning']],
            ['Approved without the warning (100 or more left)', ['no warning', 'without', 'approved']]],
          'T1: (500, 100, true) → “Card blocked”. T2: (500, 6000, false) → “Invalid amount”. T3: (500, 600, false) → “Insufficient funds”. T4: (500, 450, false) → “Approved” with the low balance warning. T5: (500, 100, false) → “Approved” without the warning. T4 and T5 give the last decision its true and false outcomes.'),
        N(8, 'Calculate the cyclomatic complexity. Count each if statement as one decision.', 5, 'There are 4 if statements, so V(G) = 4 + 1 = 5. (Splitting the || condition would give 6.)')]),
    G(COURSEREG, [
        MT(7, 'Design the decision table for this system: choose the action of the system for each rule.', [
            ('Rule 1: Prerequisite = T, Seat = T, No conflict = T', 'Registered'), ('Rule 2: Prerequisite = T, Seat = T, No conflict = F', 'Time Conflict'),
            ('Rule 3: Prerequisite = T, Seat = F, No conflict = T', 'Section Full'), ('Rule 4: Prerequisite = T, Seat = F, No conflict = F', 'Section Full'),
            ('Rule 5: Prerequisite = F, Seat = T, No conflict = T', 'Prerequisite Missing'), ('Rule 6: Prerequisite = F, Seat = T, No conflict = F', 'Prerequisite Missing'),
            ('Rule 7: Prerequisite = F, Seat = F, No conflict = T', 'Prerequisite Missing'), ('Rule 8: Prerequisite = F, Seat = F, No conflict = F', 'Prerequisite Missing')], [],
           'Three conditions give 2³ = 8 rules. A missing prerequisite has the highest priority, then the seat, then the time conflict; only rule 1 registers the student.')]),
    W(7, 'You are testing a taxi fare system based on trip distance. A trip of up to 3 km costs a fixed 10 SAR; a trip of more than 3 km and up to 15 km costs 2 SAR per km; a trip of more than 15 km and up to 50 km costs 1.5 SAR per km; longer trips are refused. Using the Equivalence Partitioning technique, identify the equivalence classes for the distance field and provide at least one test case for each class.', [
        ['Invalid class: zero or negative distance', ['negative', 'less than 0', '< 0', 'below 0', 'zero', 'invalid']],
        ['Valid class up to 3 km (10 SAR)', ['0 3', 'up to 3', '10 sar', '1 3', '0 to 3', 'fixed']],
        ['Valid class above 3 to 15 km (2 SAR per km)', ['3 15', 'up to 15', '3 to 15', '2 sar', '4 15']],
        ['Valid class above 15 to 50 km (1.5 SAR per km)', ['15 50', 'up to 50', '15 to 50', '1 5 sar', '16 50']],
        ['Invalid class above 50 km (refused)', ['above 50', 'more than 50', '> 50', 'over 50', 'refused', 'greater than 50']]],
      'Classes: distance ≤ 0 (invalid), e.g. −2 → rejected; up to 3 km, e.g. 2 → 10 SAR; above 3 up to 15 km, e.g. 10 → 20 SAR; above 15 up to 50 km, e.g. 20 → 30 SAR; above 50 km (invalid), e.g. 60 → refused.'),
    W(7, 'You are testing the Job Application System of a company. The system validates: (1) applicant age between 18 and 60 years inclusive; (2) at least 2 years of experience; (3) expected salary between 4,000 and 25,000 SAR. Using Boundary Value Analysis, design a minimum of 2 test cases per field.', [
        ['Age: 17 and 18 (or 60 and 61)', ['17', '61']],
        ['Experience: 1 and 2 years', ['1 and 2', '1 year', '1 reject', '1 invalid', 'experience 1']],
        ['Salary: 3,999 and 4,000 (or 25,000 and 25,001)', ['3999', '3 999', '25001', '25 001']],
        ['Says which values are accepted and which are rejected', ['reject', 'accept', 'invalid', 'valid']]],
      'Age: 17 (reject), 18 (accept), 60 (accept), 61 (reject). Experience: 1 year (reject), 2 years (accept). Salary: 3,999 (reject), 4,000 (accept), 25,000 (accept), 25,001 (reject).'),
    G(facts('You are reviewing a QA report from a completed sprint of a Food Delivery System. The following summary was presented:', [
        ('Test cases executed', '250'), ('Test cases passed', '200'), ('Defects reported during testing', '40'), ('Critical defects reported', '10'),
        ('Defects fixed before release', '36'), ('Requirements validated through test cases', '45'), ('Total system requirements', '60'), ('Test hours', '16'), ('Hours spent on fixing defects', '18')]), [
        N(12, 'Calculate the requirements coverage.', 75, '45 ÷ 60 × 100 = 75%.', '%', 0.1),
        N(12, 'Calculate the number of defects found per test hour.', 2.5, '40 ÷ 16 = 2.5 defects per test hour. The 18 hours are fixing time, not test time.', 'defects per hour', 0.01),
        N(12, 'Calculate the percentage of critical defects.', 25, '10 ÷ 40 × 100 = 25%.', '%', 0.1),
        N(12, 'Calculate the fixed defects percentage.', 90, '36 ÷ 40 × 100 = 90%.', '%', 0.1),
        N(12, 'Calculate the average time to repair one of the fixed defects, in minutes.', 30, '18 hours ÷ 36 defects = 0.5 hour = 30 minutes.', 'minutes', 0.2),
        W(12, 'Interpret your results: what do they imply about the software quality and the release readiness of the system?', [
            ['A quarter of the requirements (15) were never tested', ['15', 'quarter', 'untested', 'not tested', 'not covered', 'uncovered']],
            ['A quarter of the defects are critical', ['critical']],
            ['90% fixed: 4 defects are still open', ['4 defects', 'four', 'open', 'remaining', 'unfixed', 'not fixed']],
            ['Fixing is efficient', ['quick', 'fast', 'efficient', '30 min']],
            ['Not ready until the open defects are checked and the missing requirements tested', ['not ready', 'before release', 'delay', 'postpone', 'more test', 'until']]],
          'The fixing process is efficient: 90% of the defects are fixed, in 30 minutes on average. But a quarter of the requirements were never tested, and a quarter of the reported defects were critical, so serious defects may also be hidden in the untested part. Four defects are still open and may be critical. The system is not ready: test the 15 remaining requirements and check the open defects first.', 3)]),
    W(12, 'Discuss why the data and scenarios used in performance testing should be realistic, and explain how test data preparation tools help.', [
        ['Realistic scenarios show how the system behaves in real use', ['real', 'production', 'actual use']],
        ['Unrealistic data gives misleading results / hides problems', ['mislead', 'hide', 'wrong', 'false', 'inaccurate', 'compromise', 'miss']],
        ['Tools select data from an existing database', ['existing', 'database', 'select']],
        ['Tools create or alter large numbers of records', ['create', 'generate', 'alter', 'large', 'volume', 'similar records']]],
      'Performance depends on the data and the load. With a small or unrealistic data set the system looks fast, and problems only appear in real use, so tests should reflect realistic scenarios. Setting up such data takes significant effort. Test data preparation tools help: they select data from an existing database, create, generate and alter data for the tests, and construct a large number of similar records for volume tests.', 3),
]

# ---------------------------------------------------------------- Version E (format of the MCQ and fill-in final)
CLINIC = ('The development team at <b>MedLine Solutions</b> is preparing to release a new clinic booking application. The testers first study the requirements document to identify what should be tested, which is called ______ <b>(21)</b>. '
          'They then specify the inputs and the expected results that cover each condition, an activity known as ______ <b>(22)</b>.<br><br>'
          'The application accepts patients of certain ages only, so the testers split the age field into valid and invalid groups and choose one value from each group. This technique is ______ <b>(23)</b>. '
          'They also add the values at the edges of each group, which is ______ <b>(24)</b>. Because the insurance discount depends on the combination of three yes/no conditions, they cover all the combinations using ______ <b>(25)</b>.<br><br>'
          'Meanwhile, each developer reads through their own code alone and compares it with the specification, which is ______ <b>(26)</b>. The payment module is critical, so it is examined in a meeting with a moderator, inspectors and a scribe; this is a ______ <b>(27)</b>.<br><br>'
          'When a defect in the payment module is fixed, the tester repeats the test that had failed, which is ______ <b>(28)</b>, and then re-runs the older tests to make sure that nothing else was affected, which is ______ <b>(29)</b>. '
          'Finally, the team sends far more requests than the system was designed for to see how it fails, which is ______ <b>(30)</b>.')
CLINIC_EXTRA = ['Use case testing', 'State transition testing', 'Code walkthrough', 'Test implementation', 'Usability testing', 'Smoke testing']
CLINIC_1 = [('(21)', 'Test analysis'), ('(22)', 'Test design'), ('(23)', 'Equivalence partitioning'), ('(24)', 'Boundary value analysis'), ('(25)', 'Decision table testing')]
CLINIC_2 = [('(26)', 'Desk checking'), ('(27)', 'Formal inspection'), ('(28)', 'Confirmation testing'), ('(29)', 'Regression testing'), ('(30)', 'Stress testing')]
E = [
    M(1, 'Cost of Conformance (CoC) includes',
      ['Prevention costs + Appraisal costs', 'Prevention costs + Internal failures', 'Appraisal costs + External failures', 'Internal failures + External failures'],
      'CoC = prevention (quality planning, tools, training) + appraisal (testing, inspection). Internal and external failures are the cost of non-conformance.'),
    M(1, 'Which of the following is NOT included in the Cost of Conformance?',
      ['Rework', 'Testing', 'Inspection', 'Quality training'],
      'Rework is caused by internal failures, so it is a cost of non-conformance.'),
    M(2, 'Is a test that is performed by customers at their own locations.',
      ['Beta test', 'Alpha test', 'Smoke test', 'Unit test'],
      'Beta testing is performed by customers or potential customers at their own locations; alpha testing at the developing organization’s site.'),
    M(3, 'Which of the following defines “Average amount of time needed to restore a system after it fails”?',
      ['Mean time to repair', 'Mean time to failure', 'Mean time between failures', 'Mean time to release'],
      'MTTR is the average repair time. MTTF is the average time before a failure, and MTBF = MTTF + MTTR.'),
    M(3, 'Which of the following defines “Whether a system is consistent with its specification”?',
      ['Correctness', 'Reliability', 'Availability', 'Robustness'],
      'Correctness compares the system with its specification. Reliability is the probability of operating without failures.'),
    M(1, 'A human action that results in a fault in the system is called',
      ['Error', 'Defect', 'Failure', 'Verdict'],
      'A human makes an error (mistake), which leads to a defect (fault) in the code, which may cause a failure when it is executed.'),
    M(2, 'Which of the following defines “software verification”?',
      ['Are we building the software right?', 'Are we building the right software?', 'Are we testing the software enough?', 'Are we releasing the software early?'],
      'Verification checks the work products against their specified requirements. Validation asks whether we are building the right software.'),
    {'t': 'mcq', 'c': 1, 'q': 'Which of the following is CORRECT about the term “test suite”?',
     'o': ['A collection of test cases', 'Its test cases usually share a similar configuration', 'Its test cases can usually be run together in sequence', 'All of the above'], 'a': 3,
     'e': 'A test suite is a collection of test cases that usually share similar prerequisites and configuration and can usually be run together in sequence.'},
    M(8, 'If the cyclomatic complexity value of a code/program is 8, what can be said about the code/program?',
      ['It is well-written code and testability is high', 'It is moderately complex and testability is medium', 'It is very complex and the testability is low', 'It is extremely complex and it is not testable'],
      '1–10 means well-written code with high testability and a low cost to maintain.'),
    {'t': 'mcq', 'c': 2, 'q': 'Which of the following can be used as a test basis for acceptance testing?',
     'o': ['User requirements specification', 'Use cases', 'Business processes', 'All of the above'], 'a': 3,
     'e': 'The slides list the user requirements specification, use cases, system requirements specification and business processes, among others.'},
    M(2, 'Which of the following is a non-functional testing type?',
      ['Usability testing', 'Accuracy testing', 'Suitability testing', 'Interoperability testing'],
      'Usability describes how the system works. Suitability, accuracy and interoperability describe what the system does.'),
    M(8, 'Which of the following roles takes down notes during a formal inspection and circulates them to the participants?',
      ['Scribe', 'Author', 'Moderator', 'Inspector'],
      'The scribe takes the notes, documents the minutes and circulates them. The moderator controls the meeting.'),
    M(11, 'Which of the following schemes gives priority to test cases that have detected faults before?',
      ['Track record', 'Round robin', 'Structural', 'Random order'],
      'Track record uses the history of each test case. Round robin gives priority to the least recently run test cases.'),
    M(10, 'Which of the following is a characteristic of a good JUnit test?',
      ['It has a clear and descriptive name', 'It checks many features in one method', 'It depends on the result of other tests', 'It prints its result for a manual check'],
      'Each test should have a clear, long, descriptive name, and it is better to write many small tests than one big one.'),
    TF(1, 'Software testing and debugging are the same activity.', False,
       'Testing finds defects by exhibiting failures; debugging finds and eliminates the defect that led to an observed failure.'),
    TF(2, 'With reference to the V-model, the design of the tests should wait until the coding phase is completed.', False,
       'Test design for each level should begin during the corresponding development activity.'),
    TF(8, 'Decision coverage provides statement coverage in most circumstances.', True,
       'Every statement is executed if every branch direction is executed. The exceptions are programs with no decisions or with multiple entry points.'),
    TF(11, 'A redundant test case is no longer valid and must always be removed from the test suite.', False,
       'That describes an obsolete test case. A redundant one does not differ significantly from others and may or may not be removed, depending on the costs.'),
    TF(13, 'A hybrid application is installed like a native application, but it is a web application on the inside.', True,
       'Hybrid apps combine native and web apps and are written using web technologies such as HTML5 and CSS.'),
    TF(4, 'Quality control is performed throughout the project and is concerned with monitoring specific project results.', True,
       'Quality control monitors specific project results for compliance with quality standards, and it is performed throughout the project.'),
    G(CLINIC, [
        MT(6, 'Fill in the blanks (21) to (25) with the correct answer from the list.', CLINIC_1, [b for _, b in CLINIC_2] + CLINIC_EXTRA,
           'Test analysis decides what to test, test design specifies the test cases. One value per group is equivalence partitioning, the edges are boundary value analysis, and combinations of conditions call for a decision table.'),
        MT(8, 'Fill in the blanks (26) to (30) with the correct answer from the list.', CLINIC_2, [b for _, b in CLINIC_1] + CLINIC_EXTRA,
           'Desk checking is done by the author alone; an inspection has fixed roles. Repeating the failed test is confirmation testing, re-running the others is regression testing, and going beyond the design limits is stress testing.')]),
]

VERSIONS = [
    ('A', 'in the format of Final 252', A), ('B', 'in the format of Final 252', B),
    ('C', 'in the format of Final 242', C), ('D', 'in the format of Final 242', D),
    ('E', 'in the format of the MCQ and fill-in final', E),
]
