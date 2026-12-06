"""CYS403 annotated slides — every Security Risk Management, Governance and Control deck.

One module holds all the decks: each deck is a namespace class with DECK and ANN (and AUTO_SLIDES).
Slides without an ANN entry are shown without notes. past(...) points at the three past papers in
exams/ (Quiz 1 Term 222, Quiz 2, Major exam). See cs331_annotated/ch01_1_introduction.py for the ANN keys."""
from .common import DECKS, mcq, past, see, short, tf, tip, trap, trick


def deck(key, title, chapter, lede):
    slug, file, folder, _ = DECKS[key]
    return {'key': key, 'slug': slug, 'file': file, 'title': title, 'chapter': chapter,
            'pdf': '/academics/cybersecurity/cys403/slides/%s/' % folder, 'lede': lede}


ALE = 'SLE = AV × EF · ARO = how many times a year · ALE = SLE × ARO · Value of a control = ALE(before) − ALE(after) − annual cost of the control.'


class governance:
    AUTO_SLIDES = True
    DECK = deck('d01', 'Security Risk Management, Governance and Control', 'Chapter 1',
                'Why cyber risk matters to the business, IT risk vs. IT value (Risk IT, Val IT, COBIT), the CIA '
                'triad, business-driven security, cybersecurity management and governance, security blueprints, '
                'the policy hierarchy (policies, standards, procedures, baselines, guidelines) and planning horizons.')
    ANN = {
        4: dict(notes=['Every business decision carries risk; security exists to support business goals, not the other way round.']),
        9: dict(notes=['IT risk is the flip side of IT value: managing risk protects the value IT creates.']),
        10: dict(notes=['Risk IT extends Val IT and COBIT (ISACA frameworks) to cover IT-related business risk.'],
                 past=[past('q222', 'the framework for compliance, risk and IT alignment')],
                 exam=[mcq('Which framework helps organizations with regulatory compliance, risk management and aligning IT strategy with business goals?', ['COBIT', 'OCTAVE', 'STRIDE', 'DREAD'], 0, '')], weight=3),
        12: dict(notes=['CIA triad: Confidentiality (only authorized people see it), Integrity (not altered improperly), Availability (there when needed).'],
                 past=[past('q222', 'only those supposed to access the data can')],
                 exam=[mcq('Making sure only those who are supposed to access the data can access it is:', ['Confidentiality', 'Integrity', 'Availability', 'Non-repudiation'], 0, '')], weight=3),
        13: dict(notes=['Business-driven security: start from business requirements and risk appetite, then choose controls.']),
        14: dict(notes=['Management support is the most important factor for a successful security program.'],
                 past=[past('q222', 'the most important factor for security to succeed')],
                 exam=[mcq('The most important factor in ensuring security succeeds in an organization is:', ['Senior management support', 'The latest technology', 'A large security budget', 'Strong passwords'], 0, '')], weight=3),
        19: dict(notes=['Governance: the board and executives set direction, accountability and oversight; management executes.'],
                 past=[past('q2', 'who should be involved in security risk management')],
                 exam=[short('Why should executives and IT/security teams communicate well?', 'Executives own the business risk and the budget; IT/security understand the threats and controls. Without shared understanding, security spending won’t match business priorities and executives can’t make informed risk decisions.')], weight=3),
        21: dict(notes=['Data owner (a senior manager) decides the classification level of information; the custodian implements the protection.'],
                 past=[past('q222', 'who decides the classification level'), past('major', 'the person in charge of a data domain', related=True)],
                 tips=[trap('Owner DECIDES classification; custodian (IT) IMPLEMENTS controls; auditors MEASURE effectiveness.')],
                 exam=[mcq('Who has primary responsibility for determining the classification level of information?', ['The data owner', 'The data custodian', 'The security administrator', 'The user'], 0, ''),
                       mcq('Who should measure the effectiveness of information-security controls?', ['IS auditors', 'Data custodians', 'End users', 'Developers'], 0, '')], weight=3),
        23: dict(notes=['Policies: high-level management statements of what must be protected and why (mandatory, technology-neutral).'],
                 past=[past('q222', 'what security policies are')],
                 exam=[mcq('Security policies are best described as:', ['High-level statements of management’s intent', 'Step-by-step instructions', 'Minimum configuration levels', 'Optional recommendations'], 0, '')], weight=3),
        26: dict(notes=['Hierarchy: policy (why) → standards (mandatory what) → procedures (step-by-step how) → baselines (minimum level) → guidelines (optional advice).'],
                 tips=[trick('Policy = WHY, Standard = WHAT (mandatory), Procedure = HOW, Baseline = MINIMUM, Guideline = SHOULD.')],
                 exam=[mcq('Detailed step-by-step instructions for a task are:', ['Procedures', 'Policies', 'Guidelines', 'Baselines'], 0, ''),
                       mcq('Recommended but optional actions are:', ['Guidelines', 'Standards', 'Procedures', 'Policies'], 0, '')], weight=3),
        27: dict(notes=['Data classification groups data by sensitivity (e.g. public, internal, confidential, secret) so each level gets suitable controls.']),
        32: dict(notes=['Planning horizons: strategic (long term, 3–5 years), tactical (mid term, 6 months–1 year or more), operational (short term, day to day to ~6 months).'],
                 past=[past('q2', 'Renee’s one-to-six-month plan')],
                 exam=[mcq('A short-term security plan with a one- to six-month horizon is:', ['Operational', 'Strategic', 'Tactical', 'Contingency'], 0, '')], weight=3),
        33: dict(notes=['Functionality = what a security mechanism does; assurance = the confidence that it does it correctly.'],
                 past=[past('q222', 'functionality vs. assurance')],
                 exam=[mcq('Security functionality defines what a mechanism does; assurance defines:', ['The degree of confidence that it works as expected', 'Its cost', 'Who installs it', 'Its performance'], 0, '')], weight=3),
    }


class fundamentals:
    AUTO_SLIDES = True
    DECK = deck('d02', 'Risk Management Fundamentals', 'Chapter 2',
                'Definitions of risk, threat, vulnerability, asset, exposure and safeguard, risk factors, the risk '
                'equation, risk-management steps and the risk register, quantitative (SLE, ARO, ALE) vs. qualitative '
                'analysis, mitigation options, countermeasure selection and types of security controls.')
    ANN = {
        5: dict(notes=['Risk = the likelihood that a threat exploits a vulnerability, and the impact if it does.']),
        8: dict(notes=['Asset: anything of value. Threat: potential cause of harm. Vulnerability: a weakness. Exposure: being open to loss. Safeguard/countermeasure: reduces risk.'],
                exam=[mcq('A weakness that a threat can exploit is a:', ['Vulnerability', 'Risk', 'Asset', 'Safeguard'], 0, '')], weight=3),
        12: dict(notes=['Threat amplifiers raise the chance of an attack (publicity, a known weakness); threat inhibitors lower it (fear of capture, strong controls).'],
                 past=[past('major', 'threat amplifiers and inhibitors')]),
        16: dict(notes=['Risk management = identify, assess, and reduce risk to an acceptable level. It never removes ALL risk.'],
                 past=[past('q222', 'the best definition of risk management'), past('major', 'the prime directive of risk management')],
                 exam=[mcq('The goal of risk management is to:', ['Reduce risk to an acceptable level', 'Eliminate all risk', 'Transfer all risk', 'Avoid every threat'], 0, '')], weight=3),
        21: dict(notes=['Total risk = threats × vulnerabilities × asset value. Residual risk = total risk − controls gap (what is left after controls).'],
                 past=[past('major', 'the formula for total risk')],
                 exam=[mcq('Total risk is represented by:', ['Threats × Vulnerability × Asset value', 'Threats + Controls', 'ALE − SLE', 'Asset value / Controls'], 0, '')], weight=3),
        22: dict(notes=['Steps: identify assets → identify threats and vulnerabilities → assess (likelihood, impact) → choose responses → monitor.'],
                 past=[past('q2', 'when risk identification happens')]),
        27: dict(notes=['Risk register: one row per risk with owner, likelihood, impact, rating, response and status.']),
        29: dict(notes=['Quantitative: numbers and money (objective, costly). Qualitative: ratings like high/medium/low (fast, subjective).'],
                 past=[past('major', 'what a quantitative analysis is')]),
        30: dict(notes=[ALE],
                 past=[past('major', 'the DoS SLE / ARO / ALE / cost–benefit calculation')],
                 tips=[tip(ALE)],
                 exam=[mcq('Asset value $100,000, exposure factor 25%, ARO 0.5. ALE =', ['$12,500', '$25,000', '$50,000', '$125,000'], 0, 'SLE = 25,000; ALE = 25,000 × 0.5.'),
                       short('Profit is $20,000 a week and a DoS attack lowers sales by 40%. Four attacks happen every 6 months. Find SLE, ARO and ALE.', 'SLE = 20,000 × 0.40 = $8,000. ARO = 4 per 6 months = 8 per year. ALE = 8,000 × 8 = $64,000.')], weight=3),
        34: dict(notes=['Qualitative analysis uses scenarios, ratings and expert judgement (Delphi, brainstorming, checklists).']),
        40: dict(notes=['Four responses: mitigate (reduce), transfer (insurance, outsourcing), avoid (stop the activity), accept (document and live with it).'],
                 past=[past('q2', 'an example of mitigation'), past('major', 'when not acting is acceptable; when to avoid')],
                 tips=[trap('Accepting a risk is a valid, documented decision when the cost of a control exceeds the expected loss.')],
                 exam=[mcq('Buying cyber insurance is risk:', ['Transference', 'Mitigation', 'Avoidance', 'Acceptance'], 0, ''),
                       mcq('It is acceptable not to act on an identified risk when:', ['The cost of the countermeasure exceeds the potential loss', 'The risk is high', 'Management is unaware', 'There is no budget review'], 0, '')], weight=3),
        42: dict(notes=['Choose a countermeasure when its value is positive: ALE before − ALE after − annual cost > 0 (cost–benefit analysis).'], weight=3),
        45: dict(notes=['Control types by nature: administrative, technical (logical), physical. By function: preventive, detective, corrective, deterrent, recovery, compensating.'],
                 past=[past('major', 'logical access control category; encrypting payment files')],
                 exam=[mcq('Logical mechanisms that control access and authenticate users are:', ['Technical controls', 'Administrative controls', 'Physical controls', 'Deterrent controls'], 0, ''),
                       mcq('Encrypting payment files to stop tampering is a:', ['Preventive control', 'Detective control', 'Corrective control', 'Recovery control'], 0, '')], weight=3),
    }


class threats:
    AUTO_SLIDES = True
    DECK = deck('d03', 'Threat and Vulnerability Management', 'Chapter 3',
                'Threat sources and types (network, host, application), threat agents, common vulnerabilities and CVE, '
                'threat modeling methods (STRIDE, PASTA, LINDDUN, CVSS, attack trees, persona non grata, security cards, '
                'hTMM, Trike, VAST, OCTAVE, DREAD) and threat/vulnerability pairs.')
    ANN = {
        6: dict(notes=['Threat sources: human (intentional or accidental), natural, environmental, technical.']),
        7: dict(notes=['Threat categories by target: network, host, application.'],
                past=[past('major', 'SQL injection’s threat type; what is not a threat')],
                exam=[mcq('SQL injection is a(n) ____ threat.', ['Application', 'Network', 'Host', 'Physical'], 0, '')], weight=3),
        12: dict(notes=['Threat agent: the actor (hacker, insider, malware) that carries out the threat.']),
        16: dict(notes=['Vulnerabilities come from design flaws, misconfiguration, missing patches, weak processes and people.']),
        20: dict(notes=['CVE: a public dictionary of known vulnerabilities, each with a CVE-ID (CVE-YEAR-NUMBER).'],
                 exam=[mcq('CVE provides:', ['Standard identifiers for publicly known vulnerabilities', 'Severity scores', 'A threat-modeling method', 'Firewall rules'], 0, 'Scores come from CVSS.')], weight=3),
        23: dict(notes=['Threat modeling: identify what can go wrong in a system and how to address it, early in design.']),
        25: dict(notes=['STRIDE: Spoofing, Tampering, Repudiation, Information disclosure, Denial of service, Elevation of privilege (each breaks one property).'],
                 past=[past('major', 'threat modeling an Azure App Service app')],
                 tips=[trick('Spoofing↔authentication, Tampering↔integrity, Repudiation↔non-repudiation, Info disclosure↔confidentiality, DoS↔availability, EoP↔authorization.')],
                 exam=[mcq('In STRIDE, "Tampering" violates:', ['Integrity', 'Confidentiality', 'Availability', 'Authentication'], 0, ''),
                       mcq('Microsoft’s threat-modeling method for an app is:', ['STRIDE', 'OCTAVE', 'LINDDUN', 'PASTA'], 0, '')], weight=3),
        28: dict(notes=['PASTA: Process for Attack Simulation and Threat Analysis: a 7-stage, risk-centric method.']),
        30: dict(notes=['LINDDUN: privacy threats (Linkability, Identifiability, Non-repudiation, Detectability, Disclosure, Unawareness, Non-compliance).'],
                 exam=[mcq('Which method focuses on PRIVACY threats?', ['LINDDUN', 'STRIDE', 'DREAD', 'Trike'], 0, '')], weight=3),
        33: dict(notes=['CVSS: scores a vulnerability’s severity 0–10 (base, temporal, environmental metrics).']),
        35: dict(notes=['Attack tree: root = attacker’s goal, children = ways to achieve it (AND/OR nodes).']),
        47: dict(notes=['OCTAVE: organizational, self-directed risk assessment of operational risk (Carnegie Mellon).']),
        49: dict(notes=['DREAD rates threats: Damage, Reproducibility, Exploitability, Affected users, Discoverability.'],
                 exam=[mcq('The "R" in DREAD stands for:', ['Reproducibility', 'Repudiation', 'Risk', 'Recovery'], 0, '')], weight=3),
        52: dict(notes=['Threat/vulnerability pair: a threat matters only if a matching vulnerability exists (and vice versa).']),
    }


class lifecycle:
    AUTO_SLIDES = True
    DECK = deck('d04', 'Risk Management Lifecycle', 'Chapter 4',
                'Accountability for risk, the risk-management cycle, risk identification, building an information-asset '
                'inventory, classifying, valuing and ranking assets, threat identification, vulnerability assessment and '
                'the TVA worksheet.')
    ANN = {
        5: dict(notes=['Everyone has a role: management sets direction, IT/security implement, users follow policy, auditors check.']),
        6: dict(notes=['Cycle: identify → assess → treat → monitor and review → repeat. Risk identification happens continuously, not once.'],
                past=[past('q2', 'when risk identification is performed')],
                exam=[mcq('Risk identification should be performed:', ['Continuously, throughout the lifecycle', 'Once at project start', 'Only after an incident', 'Only during audits'], 0, '')], weight=3),
        9: dict(notes=['Risk identification = identify, classify and prioritize assets, then the threats and vulnerabilities against them.']),
        10: dict(notes=['Asset types: people, procedures, data, software, hardware, networking.'],
                 past=[past('major', 'asset identification documentation; two assets with two attributes')],
                 exam=[short('List two information assets with two attributes each.', 'Server: name/IP address, location (or MAC, serial number). Customer database: data owner, classification level (or format, size). Any asset with identifying attributes such as name, ID, location, owner, version, classification.')], weight=3),
        18: dict(notes=['Classify assets (confidential, internal, public…) and categorize them so their importance can be compared.']),
        20: dict(notes=['Valuation questions: how critical to the mission, how much revenue or profit, cost to replace or protect, embarrassment if lost.'], weight=2),
        23: dict(notes=['Rank assets by weighted factor analysis to decide what to protect first.']),
        25: dict(notes=['Vulnerability assessment: for each threat to each asset, list how it could be exploited.']),
        28: dict(notes=['TVA worksheet: assets (ranked) on one axis, threats (ranked) on the other; each cell lists the vulnerabilities; work from the top-left (highest priority).'],
                 exam=[mcq('In a TVA worksheet, the highest-priority cells are:', ['Most valuable asset × most dangerous threat', 'Least valuable asset × weakest threat', 'Random cells', 'Only the bottom row'], 0, '')], weight=3),
    }


class approaches:
    AUTO_SLIDES = True
    DECK = deck('d05', 'Risk Assessment Approaches', 'Chapter 5',
                'Why risk assessments matter, their critical components, quantitative assessment with SLE, ARO, ALE '
                'and cost–benefit analysis, qualitative assessment with likelihood/impact matrices, and the risk '
                'assessment report.')
    ANN = {
        8: dict(notes=['A risk assessment tells management which risks matter most and where to spend money.']),
        11: dict(notes=['Critical components: scope, data collection, threats and vulnerabilities, likelihood, impact, risk determination, recommendations, documentation.']),
        15: dict(notes=['Types: quantitative, qualitative, and hybrid (semi-quantitative).']),
        17: dict(notes=[ALE], tips=[tip(ALE)], seen=[see('d02', 30, 'the same formulas')],
                 exam=[short('ALE is $64,000 a year. A mitigation service cuts attacks to 80% of the original number and costs $1,000/month + $1,500 installation. What is the control’s value in year one?', 'ALE after = 64,000 × 0.8 = $51,200. Annual cost = 12 × 1,000 + 1,500 = $13,500. Value = 64,000 − 51,200 − 13,500 = −$700, so in the first year the control costs more than it saves.')], weight=3),
        23: dict(notes=['Cost–benefit analysis (CBA) is the BEST technique to decide whether a control is cost-effective.'],
                 past=[past('major', 'the technique for deciding if a control is cost-effective')],
                 exam=[mcq('The best technique to decide whether a control is cost-effective is:', ['Cost–benefit analysis', 'Penetration testing', 'Threat modeling', 'Brainstorming'], 0, '')], weight=3),
        24: dict(notes=['Qualitative: rate likelihood and impact (e.g. low/medium/high) and read the risk level from a matrix.'],
                 past=[past('major', 'decision-tree analysis')]),
        28: dict(notes=['The report: findings, risk ratings, recommended controls, residual risk; presented to management for decisions.']),
    }


class performing:
    AUTO_SLIDES = True
    DECK = deck('d06', 'Performing a Risk Assessment', 'Chapter 6',
                'Preparing for a risk assessment, the RA plan, identifying assets and activities, evaluating threats, '
                'vulnerabilities and countermeasures, writing mitigating recommendations, presenting the results and '
                'best practices.')
    ANN = {
        2: dict(notes=['Prepare: define scope and boundaries, get management support, identify stakeholders and data sources.']),
        7: dict(notes=['RA plan: the step-by-step list of what will be assessed, by whom, how and when.']),
        8: dict(notes=['Identify the assets and activities in scope (systems, data, processes) and who owns them.']),
        11: dict(notes=['Evaluate relevant threats: which threat sources could target each asset, and how likely they are.']),
        12: dict(notes=['Evaluate vulnerabilities: scans, audits, interviews, documentation reviews.']),
        13: dict(notes=['Evaluate existing countermeasures: what is in place and how effective it is.']),
        15: dict(notes=['Recommend mitigations: controls ranked by the risk they reduce and their cost.']),
        16: dict(notes=['Present the results to management, then track the agreed actions (implementation, monitoring, reassessment).'],
                 past=[past('major', 'two steps after finishing the risk assessment')],
                 exam=[short('Name two steps to do after finishing a risk assessment.', 'Present the results and recommendations to management for decisions; implement the approved controls (a mitigation plan with owners and deadlines); then monitor and reassess the risks periodically.')], weight=3),
        17: dict(notes=['Best practices: involve stakeholders, use a consistent method, document everything, repeat regularly.']),
    }


class control:
    AUTO_SLIDES = True
    DECK = deck('d07', 'Risk Control and Mitigation', 'Chapter 7',
                'The four mitigation techniques (accept, avoid, transfer, reduce), turning a risk assessment into a '
                'mitigation plan, the mitigation process, control categories (COBIT, implementation method, control '
                'function), the 18 NIST SP 800-53 families in three classes, best practices and business impact analysis '
                '(MAO, CBFs, CSFs, RTO, RPO).')
    ANN = {
        2: dict(notes=['CLO 2: the risk management framework of identification, protection, detection, response and recovery.']),
        3: dict(notes=['From the RA: in-place controls are installed now; planned controls have an implementation date. Categories: administrative, technical/logical, physical.']),
        4: dict(notes=['Risk mitigation: introducing specific measures to minimize or eliminate risks associated with operations.']),
        6: dict(notes=['Accept (continue operating; depends on risk appetite), Avoid (stop the program or data sharing), Transfer (insurance compensates the loss), Reduce (controls lessen impact or likelihood).'],
                exam=[mcq('A company buys cyber insurance against ransomware losses. This mitigation technique is:', ['Transfer', 'Avoid', 'Accept', 'Reduce'], 0, 'Insurance compensates for the loss: transfer.'),
                      tf('Avoiding a risk means continuing the activity but buying insurance.', False, 'Avoiding stops the activity; buying insurance is transferring.')], weight=3),
        7: dict(notes=['Evaluate each countermeasure on cost (purchase, facility, installation, training), time to implement and operational impact.'],
                exam=[mcq('Which is NOT one of the cost items for a countermeasure?', ['Operational impact', 'Installation costs', 'Training costs', 'Facility costs'], 0, 'Operational impact is a separate criterion, not a cost item.')], weight=2),
        8: dict(notes=['Implementing the plan: stay within budget and on schedule; time, cost and scope/quality trade off against each other.']),
        9: dict(notes=['Mitigation cycle: assessing risk → conducting decision support (ranked risk list, POAM) → implementing controls → measuring program effectiveness.']),
        10: dict(notes=['Four ways to categorize controls: COBIT, implementation method, control function, NIST categorization.']),
        11: dict(notes=['COBIT (Control Objectives for Information and related Technology): four domains (Plan and Organize, Acquire and Implement, Deliver and Support, Monitor), 34 high-level and 300+ detailed objectives.'],
                 exam=[dict(mcq('How many high-level objectives do COBIT\'s four domains include?', ['34', '18', '300', '44'], 0, '34 high-level and over 300 detailed objectives.'), pos=2)], weight=2),
        12: dict(notes=['Implementation method: administrative (aligned with the board-approved risk appetite, e.g. policies), technical (software/hardware, e.g. firewall), physical (e.g. deadbolt lock).']),
        13: dict(notes=['Administrative examples: policies and procedures, security plans (BCP, DR, backup, IR), insurance, background checks, DLP program, awareness and training, rules of behavior, software testing.'],
                 exam=[tf('Background checks are a physical control.', False, 'They are administrative controls.')], weight=2),
        14: dict(notes=['Technical examples: logon identifier, session timeout, system logs and audit trails, data range and reasonableness checks, firewalls and router tables, encryption, PKI.']),
        15: dict(notes=['Physical examples: locked doors, guards, access logs, CCTV, fire detection and suppression, water detection, temperature and humidity detection, grounding and circuit breakers.']),
        16: dict(notes=['Control function: preventive (stop incidents, e.g. access controls), detective (alert management, e.g. suspicious-activity reports), corrective (lessen impact, e.g. business continuity plans).'],
                 exam=[dict(mcq('A business continuity plan is which kind of control by function?', ['Corrective', 'Preventive', 'Detective', 'Directive'], 0, 'Corrective controls lessen the impact after an incident.'), pos=2)], weight=3),
        17: dict(notes=['NIST SP 800-53 (Rev 3): 18 control families in three classes: technical, management and operational.'],
                 exam=[short('Name the three classes NIST SP 800-53 groups its control families into, and how many families there are.', 'Technical, management and operational; 18 families in total (4 technical, 5 management, 9 operational).')], weight=3),
        18: dict(notes=['Access Control (AC), technical: users get the rights and permissions they need to perform their jobs (account management, least privilege, separation of duties).']),
        19: dict(notes=['Audit and Accountability (AU), technical: an effective audit program, including how to determine what to audit.']),
        20: dict(notes=['Identification and Authentication (IA), technical: identify and authenticate users; each user should be uniquely identified.']),
        21: dict(notes=['System and Communications Protection (SC), technical: protects systems and communication channels, including denial of service and boundary protection; 44 items.']),
        22: dict(notes=['Certification, Accreditation and Security Assessment (CA), management: steps for a security and assessment program; seven items (per the slide).']),
        23: dict(notes=['Planning (PL), management: security plans for systems; six items (per the slide).']),
        24: dict(notes=['Risk Assessment (RA), management: risk assessments and vulnerability scanning; five items (per the slide).']),
        25: dict(notes=['System and Services Acquisition (SA), management: controls for purchasing products and services.']),
        26: dict(notes=['Program Management (PM), management: driven by FISMA, ensures compliance with FISMA.'],
                 exam=[mcq('Which NIST SP 800-53 family ensures compliance with FISMA?', ['Program Management', 'Planning', 'Risk Assessment', 'Incident Response'], 0, 'PM is driven by FISMA.')], weight=2),
        27: dict(notes=['Awareness and Training (AT), operational: raise the security awareness of all users.']),
        28: dict(notes=['Configuration Management (CM), operational: configuration and change management; change control prevents unauthorized changes.']),
        29: dict(notes=['Contingency Planning (CP), operational: recover from failures or disasters through planning, training and testing.']),
        30: dict(notes=['More operational families: Incident Response (IR), Maintenance (MA), Media Protection (MP: tapes, external drives, USB), Physical and Environmental Protection (PE), Personnel Security (PS: screening, termination, transfer), System and Information Integrity (SI).']),
        31: dict(notes=['Best practices: make sure the control is effective, review administrative, technical and physical controls, review the NIST classes, redo the RA when a control changes.']),
        32: dict(notes=['BIA: a systematic process to determine and evaluate the potential impact of an interruption to critical business operations after a disaster, accident or emergency.']),
        33: dict(notes=['MAO: maximum acceptable downtime; exceeding it affects the mission. CBFs: functions whose failure stops essential operations. CSFs: elements the mission depends on, e.g. a reliable network.'],
                 exam=[mcq('A reliable network infrastructure that all other functions depend on is a:', ['Critical success factor', 'Critical business function', 'Recovery point objective', 'Maximum outage'], 0, 'CSFs relate to the organization\'s mission.')], weight=3),
        34: dict(notes=['BIA objectives, in order: identify critical business functions → critical resources → MAO and impact → recovery requirements.']),
        35: dict(notes=['Step 1: from all web server functions, interviews with experts and stakeholders pick the CBFs (customer access, web-to-database access, order processing).']),
        36: dict(notes=['Step 2: the critical resources behind each CBF: Internet access, web server and application, database server, network connectivity, firewalls on both sides of the DMZ, warehouse application.']),
        37: dict(notes=['Step 3: MAO, also called the maximum tolerable period of disruption (MTPD). Levels range from two hours to one week; web and database servers have a 5-minute MAO (about $5,000 of lost sales per 5 minutes).']),
        38: dict(notes=['Count direct costs (lost sales, replacement, penalties, data recovery, idle salaries) and indirect costs (lost customers and goodwill, market share, brand image, credit, lost opportunities).'],
                 exam=[tf('Loss of public goodwill is a direct cost of an outage.', False, 'Goodwill is an indirect cost.')], weight=2),
        39: dict(notes=['Step 4: recovery requirements. RTO = time to recover a system or function, and RTO ≤ MAO. RPO = the maximum data loss the organization accepts (acceptable data latency).'],
                 exam=[short('Explain the difference between RTO and RPO, and how the RTO relates to the MAO.', 'RTO is the time needed to recover a system or function after a failure; RPO is the maximum amount of data loss the organization can accept. The RTO must be less than or equal to the MAO: if the MAO is one hour, the RTO is one hour or less.')], weight=3),
    }


def at(question, pos):
    """Pin an MCQ's correct option to letter `pos` (0 = A) so each deck spreads its answers over A-D."""
    return dict(question, pos=pos)


class profiling:
    AUTO_SLIDES = True
    DECK = deck('d08', 'Risk Profiling', 'Chapter 8',
                'Risk sensitivity and how to rate it, the qualitative sensitivity scale, risk appetite, tolerance, '
                'capacity and threshold, the ALARP diagram, the security risk profile with the nine-step architecture '
                'risk analysis process, and risk preferences (averse, neutral, loving).')
    ANN = {
        2: dict(notes=['CLO 2: the risk management framework of identification, protection, detection, response and recovery.']),
        3: dict(notes=['Recall from Chapter 7: the four ways to handle a risk are reduce, transfer, accept and avoid. Whether a risk can be accepted depends on the risk appetite.']),
        4: dict(notes=['This chapter: risk sensitivity, risk profile, risk capacity and risk appetite.']),
        5: dict(notes=['Not every resource matters equally; a risk manager judges importance through risk sensitivity analysis.']),
        6: dict(notes=['Risk sensitivity: a relative measure of a resource\'s tolerance for risk exposure, like criticality, independent of any particular threat or vulnerability.'],
                exam=[tf('Risk sensitivity is measured against one particular threat to the resource.', False, 'It is independent of any particular threat or vulnerability.')], weight=3),
        7: dict(notes=['Rate sensitivity by the potential impact of a compromise. Gather: general description, function and features, information classification, criticality, applicable regulations and user community.'],
                exam=[at(mcq('Which item is NOT part of the information gathered to rate a resource\'s risk sensitivity?', ['Current threat intelligence feeds', 'Information classification', 'Applicable laws and industry regulations', 'User community'], 0, 'Sensitivity is rated independently of threats; the list is description, function, classification, criticality, regulations and users.'), 1)], weight=2),
        8: dict(notes=['Rough class ratings (printers low, PCs moderate, servers high) are not enough: data class and purpose matter. An HR printer can be more sensitive for confidentiality than a general network printer.'],
                exam=[short('Why is it not enough to rate all printers as low sensitivity?', 'Sensitivity depends on the data class and purpose of each asset, not just its type. A printer in Human Resources handles confidential data, so it can have higher confidentiality sensitivity than a general network printer.')], weight=2),
        9: dict(notes=['Qualitative scale: Low = limited, generally acceptable loss, minimal impact. Moderate = marginally acceptable, noticeably impaired operations, possible contract breaches. High = unacceptable, significant loss, greatly impaired operations, possible legal non-compliance or loss of public confidence.'],
                exam=[at(mcq('A compromise that would cause significant losses and possible regulatory non-compliance is rated:', ['High', 'Moderate', 'Low', 'Very low'], 0, 'High sensitivity: unacceptable to the organization.'), 2)], weight=3),
        10: dict(notes=['Appetite = amount and type of risk the organization is willing to pursue or retain. Tolerance = readiness to bear the risk after treatment. Capacity = the maximum risk it is able to tolerate.'],
                 exam=[at(mcq('An organization\'s readiness to bear a risk after treatment, in order to reach its objectives, is its risk:', ['Tolerance', 'Appetite', 'Capacity', 'Profile'], 0, 'Risk tolerance is about bearing the residual risk after treatment.'), 3)], weight=3),
        11: dict(notes=['Sensitivity measures a resource\'s tolerance for risk; risk tolerance is the acceptable range of exposure for that resource, shown on a probability × impact matrix.']),
        12: dict(notes=['Risk threshold: the maximum risk the organization or individual is willing to accept. It is inversely proportional to sensitivity: high sensitivity → low threshold (drug research server: tolerance negligible-low, threshold low; mail-room printer: negligible-high, threshold high).'],
                 exam=[tf('A resource with low risk sensitivity should have a high risk threshold.', True, 'Threshold is inversely proportional to sensitivity.')], weight=3),
        13: dict(notes=['ALARP: the intolerable region at the top (risk cannot be justified), the ALARP band in the middle (tolerable only if further reduction is impracticable or grossly disproportionate in cost), and the broadly acceptable region at the bottom. The arrows map capacity, tolerance and appetite onto these levels.'],
                 exam=[at(mcq('In the ALARP diagram, a risk in the middle band is tolerable when:', ['Reducing it further costs grossly more than the gain', 'It has never been assessed', 'The board has not reviewed it', 'It sits above the risk capacity line in the intolerable region'], 0, 'ALARP: as low as reasonably practicable.'), 0)], weight=2),
        14: dict(notes=['Understand the system before any risk assessment. A security risk profile gathers information about a resource to rate its sensitivity, independent of particular threats or vulnerabilities.']),
        15: dict(notes=['Architecture risk analysis: 1 system profiling, 2 requirements, 3 control selection (architect); 4 risk exposure analysis and 5 control validation (optional, information security; failing validation returns to step 2); 6 document (architect and infosec); 7 implement (resource custodian); 8 assessment (infosec); 9 monitoring and audit (business owner and infosec).'],
                 exam=[at(mcq('Who implements the system with the specified controls in step 7 of the architecture risk analysis?', ['Resource custodian', 'Architect', 'Business owner', 'Internal audit manager'], 0, 'Step 7 belongs to the resource custodian.'), 1)], weight=2),
        16: dict(notes=['Risk averse: prefers lower returns with known risks. Risk neutral: indifferent to risk when investing. Risk loving: prefers risk.'],
                 exam=[at(mcq('An organization that is indifferent to risk when making an investment decision is:', ['Risk neutral', 'Risk averse', 'Risk loving', 'Risk tolerant'], 0, 'Risk neutral organizations ignore risk in the decision.'), 2)], weight=3),
        17: dict(notes=['Class announcement only: no new content.']),
    }


class policies:
    AUTO_SLIDES = True
    DECK = deck('d09', 'Cybersecurity Policies', 'Chapter 9',
                'Information security governance and its five outcomes, policies vs. standards vs. practices, the EISP, '
                'ISSP and SysSP, policy management, the security blueprint, ISO 27000 and its Plan-Do-Check-Act cycle, '
                'NIST SP 800-14 principles and practices, levels of controls, spheres of security, defense in depth, '
                'the security perimeter and SETA.')
    ANN = {
        2: dict(notes=['A security program begins with creating or reviewing policies, standards and practices; then comes the security architecture and a detailed blueprint.']),
        3: dict(notes=['Governance: responsibilities and practices exercised by the board and executives to give strategic direction, ensure objectives are met, manage risk and use resources responsibly.']),
        4: dict(notes=['Five governance outcomes: strategic alignment, risk management, resource management, performance measures and value delivery.'],
                exam=[short('List the five information security governance outcomes.', 'Strategic alignment, risk management, resource management, performance measures and value delivery.')], weight=3),
        5: dict(notes=['Governance framework: executives direct, monitor, evaluate and report to stakeholders; auditors oversee; managers run information security management in a PDCA cycle.']),
        6: dict(notes=['Policies are the basis of all security efforts and must never contradict law. They are the least expensive controls to execute but the most difficult to implement properly.'],
                exam=[tf('Security policies are the most expensive controls to execute.', False, 'They are the least expensive to execute but the hardest to implement properly.')], weight=3),
        7: dict(notes=['Policy = management\'s instructions, the organization\'s laws. Standards = detailed statements of what must be done to comply. Practices, procedures and guidelines = how to comply. A policy must be disseminated, read, understood, agreed to and uniformly enforced.'],
                exam=[at(mcq('Which describes the role of practices, procedures and guidelines?', ['They explain how to comply with policy', 'They replace policy when laws change', 'They set the strategic tone for security', 'They list the penalties for violations'], 0, 'Standards say what must be done; practices explain how.'), 3)], weight=3),
        8: dict(notes=['Figure 5-1: policies at the top drive standards, which drive practices, procedures and guidelines.']),
        9: dict(notes=['Three policy types: EISP (enterprise), ISSP (issue-specific) and SysSP (systems-specific).']),
        10: dict(notes=['EISP: strategic direction, scope and tone; executive-level, drafted by or with the CIO. Covers compliance: meeting program requirements and specified penalties and disciplinary action.']),
        11: dict(notes=['EISP elements: corporate philosophy on security, structure of the security organization, responsibilities shared by everyone, and responsibilities unique to each role.']),
        12: dict(notes=['ISSP: specific technology areas, frequent updates, the organization\'s position on an issue. Three approaches: independent documents, one comprehensive document, or a modular document.'],
                 exam=[at(mcq('Which is one of the three approaches to creating ISSPs?', ['A modular ISSP document', 'A board-signed EISP appendix', 'A firewall rule set per issue', 'A single annual audit report'], 0, 'Independent, comprehensive or modular ISSP documents.'), 0)], weight=2),
        13: dict(notes=['ISSP components: statement of policy, authorized access and usage, prohibited use, systems management, violations of policy, policy review and modification, limitations of liability.']),
        14: dict(notes=['SysSPs act as standards and procedures for configuring systems. Two groups: managerial guidance and technical specifications (ACLs, configuration rules, combinations).']),
        15: dict(notes=['Figure 5-4: a firewall policy editor, a real example of a technical SysSP (configuration rules).']),
        16: dict(notes=['To stay viable a policy needs a policy administrator, a review schedule, a method for recommending reviews, issuance and revision dates, and ideally automated policy management.'],
                 exam=[at(mcq('The individual responsible for keeping a policy current is the:', ['Policy administrator', 'Security technician', 'Internal auditor', 'Data custodian'], 0, 'Every viable policy names a policy administrator.'), 1)], weight=2),
        17: dict(notes=['The blueprint is the basis for all policies, training and controls: a detailed security framework stating tasks and their order, scalable and upgradeable for years ahead.']),
        18: dict(notes=['ISO 27000: one of the most referenced models; policy gives management direction and support; a common basis for organizational security.']),
        19: dict(notes=['PDCA Plan (steps 1-8): define ISMS scope and policy, define the risk assessment approach, identify and assess risks, evaluate treatment options, select control objectives and controls, prepare the statement of applicability.']),
        20: dict(notes=['Do (9-15): risk treatment plan, implement it and the controls, training and awareness, manage operations and resources, incident detection and response procedures.']),
        21: dict(notes=['Check: monitoring procedures, regular reviews of ISMS effectiveness, review residual and acceptable risk, internal ISMS audits, management reviews, record actions and events.'],
                 exam=[at(mcq('Reviewing the level of residual and acceptable risk happens in which ISO 27001 phase?', ['Check', 'Plan', 'Do', 'Act'], 0, 'It is a Check-phase activity.'), 0)], weight=2),
        22: dict(notes=['Act: implement identified improvements, corrective or preventive action, apply lessons learned, communicate results, ensure improvements achieve objectives.']),
        23: dict(notes=['Figure 5-6: the BS 7799:2 process steps arranged around Plan, Do, Check, Act.']),
        24: dict(notes=['Table 5-5: the current and planned ISO 27000 series standards (27001 requirements, 27002 code of practice, 27005 risk management, and so on).']),
        25: dict(notes=['NIST documents: SP 800-12 handbook, 800-14 principles and practices, 800-18 security plans, 800-26 self-assessment, 800-30 risk management guide.'],
                 exam=[at(mcq('Which NIST publication is the Risk Management Guide for IT Systems?', ['SP 800-30', 'SP 800-12', 'SP 800-18', 'SP 800-26'], 0, 'SP 800-30.'), 2)], weight=2),
        26: dict(notes=['SP 800-14 gives a baseline to establish and review IT security programs, for management, auditors, users, developers and practitioners: 8 principles and 14 practices.']),
        27: dict(notes=['The eight principles: supports the mission; integral to sound management; cost-effective; owners have responsibilities outside their organization; explicit responsibility and accountability; comprehensive, integrated approach; periodic reassessment; constrained by societal factors.'],
                 exam=[tf('One SP 800-14 principle is that computer security should be periodically reassessed.', True, 'Listed among the eight principles.')], weight=2),
        28: dict(notes=['The 14 practices tree: policy, program management, risk management, life cycle planning, personnel, contingencies, incident handling, awareness and training, support and operations, physical security, identification and authentication, logical access, audit trails, cryptography.']),
        29: dict(notes=['Design principles (part 1): policy as the foundation, security integral to design, clear boundaries, reduce risk to an acceptable level, assume external systems are insecure, layered security, simplicity, resilience, minimize trusted elements, limit vulnerabilities.']),
        30: dict(notes=['Design principles (part 2): isolate public systems from mission-critical resources, boundary mechanisms, open standards, audit mechanisms, unique identities, least privilege, protect data in processing, transit and storage, contingency procedures, secure disposal, train developers.'],
                 exam=[at(mcq('Using unique identities in a system design mainly supports:', ['Accountability', 'Portability', 'Ease of use', 'Lower licensing costs'], 0, 'Use unique identities to ensure accountability.'), 3)], weight=2),
        31: dict(notes=['Baselining and best practices give less detail than a full methodology, but let you work backwards to a design. FASP offers best practices for public agencies, easily adapted by private ones.']),
        32: dict(notes=['Levels of controls: management (governance, risk management, policy), operational (IRP, DRP, BIA, BCP) and technical (ACLs, AAA, configuration).'],
                 exam=[at(mcq('An access control list is which level of control?', ['Technical', 'Management', 'Operational', 'Strategic'], 0, 'ACLs, AAA and configuration are technical controls.'), 1)], weight=3),
        33: dict(notes=['Spheres of security: information sits at the core, reached through systems, networks and the Internet. The sphere of protection places controls (technology and people) between each layer.']),
        34: dict(notes=['Defense in depth: layers of controls so an intruder faces several barriers. The security perimeter is where protection ends and the outside world begins; it does not cover insiders or on-site physical threats.'],
                 exam=[short('Explain the difference between defense in depth and the security perimeter.', 'Defense in depth implements security in multiple layers so an attacker must defeat several controls. The security perimeter is the boundary where the organization\'s protection ends and the outside world begins; it does not protect against internal employee threats or on-site physical threats.')], weight=3),
        35: dict(notes=['Figure 5-9: untrusted network → external filtering router → dual-homed host firewall → internal filtering router → trusted network, watched by network IDS and host IDPS.']),
        36: dict(notes=['Figure 5-10: security perimeters around the trusted network and around high-value areas inside it.']),
        37: dict(notes=['Figure 5-11: firewalls, proxy servers and a DMZ between the untrusted network and the trusted internal network.']),
        38: dict(notes=['SETA follows the general security policy: a control to reduce accidental breaches. It consists of security education, training and awareness.']),
        39: dict(notes=['Everyone needs training and awareness, but not everyone needs a formal degree or certificate in security.']),
        40: dict(notes=['Training gives detailed information and hands-on instruction to perform duties securely; it can be in-house or outsourced, or via conferences and professional organizations.']),
        41: dict(notes=['Awareness keeps security at the front of users\' minds; it need not be complicated or expensive. Without it, employees tune out and accidents increase.'],
                 exam=[tf('A security awareness program must be complicated and expensive to work.', False, 'It need not be complicated or expensive.')], weight=2),
    }


class framework:
    AUTO_SLIDES = True
    DECK = deck('d10', 'Policies Framework: IRP, DRP and BCP', 'Chapter 10',
                'The main policies and procedures (information, security, computer usage, Internet, e-mail, backup), '
                'how to create, deploy and use policy, user management and system administration procedures, and the '
                'incident response plan from detection to recovery, damage assessment, testing and planning for the worst.')
    ANN = {
        2: dict(notes=['Policies and procedures: information, security, computer usage, Internet usage, e-mail, backup; procedures for user management, system administration and incident response.']),
        3: dict(notes=['Information policy: what is sensitive and how to protect it, based on the organization\'s needs and culture (a company: payroll, medical insurance, financials; a university: student records, exam questions, teaching records).']),
        4: dict(notes=['Data classes: public, private, confidential. Data states: at rest, in motion, in use. For each level define labeling, storage and access control (e.g. passwords or encryption).'],
                exam=[at(mcq('Which of these is a data state rather than a data class?', ['In motion', 'Confidential', 'Private', 'Public'], 0, 'States: at rest, in motion, in use. Classes: public, private, confidential.'), 2)], weight=3),
        5: dict(notes=['Hardcopies sent out need a signed receipt; shred sensitive paper; delete stored data so it cannot be recovered. Specify encryption for e-mailed files, attachments or message bodies.']),
        6: dict(notes=['Security policy, user control: how admins configure systems securely; how users are identified (user IDs) and authenticated; for passwords, minimum length, maximum and minimum age and content rules.']),
        7: dict(notes=['File control: user-defined access control for each file (read, write, execute) tied to authentication, plus default permissions for new files for the owner vs. other users.'],
                exam=[at(mcq('The rule deciding what permissions a newly created file receives belongs to the security policy\'s:', ['Default configuration for new files', 'Audit record retention', 'Signature update requirements for antivirus', 'Network access control'], 0, 'File control has two parts: user-defined access control and defaults for new files.'), 3)], weight=2),
        8: dict(notes=['Audit: log logins and logouts, failed file access, remote access, privileged actions and system events. Define audit record retention and how often audits are reviewed.'],
                exam=[tf('Only successful logins need to be audited.', False, 'Both successful and failed logins are audited.')], weight=3),
        9: dict(notes=['Network: temporary connections need stronger authentication, encryption and an authorization procedure; permanent connections are protected by a firewall with a defined access control policy.']),
        10: dict(notes=['Antivirus: installation locations (file and e-mail servers), file scanning requirements (on open or scheduled), signature update requirements (periodic).']),
        11: dict(notes=['Data security: acceptable encryption algorithms for sensitive data, and procedures for encryption key management.']),
        12: dict(notes=['Computer usage: organization-owned PCs, use within job scope, onboarding and offboarding, BYOD. Data on company computers belongs to the organization; business use only; no unauthorized software, and who may load authorized software.']),
        13: dict(notes=['The most important part: employees have no expectation of privacy on company computers; administrators may examine information and monitor all activity, including websites visited.'],
                 exam=[short('What is the most important statement in a computer usage policy, and why?', 'That employees have no expectation of privacy for anything stored, sent or received on organization computers. Employees must understand that administrators and security staff may examine their information and monitor all computer activity, including websites visited.')], weight=3),
        14: dict(notes=['Internet usage: appropriate uses (business sites, e-mail) and inappropriate ones (non-business sites, copyrighted downloads, music trading, chain letters); social media, download and conflict-of-interest policies.']),
        15: dict(notes=['E-mail: conditions for sending sensitive information out (refer to the information policy), disclaimers on outgoing mail, virus testing of inbound attachments, and HR rules on jokes and harassment.']),
        16: dict(notes=['A sample confidentiality disclaimer appended to outgoing e-mail.']),
        17: dict(notes=['Backup policy: frequency (full backup one day a week, incremental the other days), record retention per the information policy, and secure off-site storage of media.'],
                 exam=[at(mcq('Backup media should be stored:', ['In a secure off-site location', 'Next to the server it backs up', 'On each employee\'s desk', 'In the help desk office'], 0, 'Off-site storage protects backups from the same disaster.'), 0)], weight=2),
        18: dict(notes=['Creating policy: pick the relevant policies, decide acceptable behavior (culture dependent), and involve stakeholders, especially those affected, so they understand and support it.']),
        19: dict(notes=['Deploying policy: get every affected department and management to support it, educate employees through awareness training, and change gradually rather than radically.'],
                 exam=[tf('Radical, sudden changes are the best way to deploy a new security policy.', False, 'Gradual, well-planned transitions work better.')], weight=2),
        20: dict(notes=['Using policy: follow it in new projects and identify security requirements early; check existing systems for compliance; internal audit checks periodically; review every policy yearly (IRP and DRP more often).']),
        21: dict(notes=['User management: temporary accounts with an expiration date, change rights when staff move, disable accounts on the last day; when an administrator leaves, change every password they used or managed.'],
                 exam=[at(mcq('When a system administrator leaves the organization, the procedure must also:', ['Change all passwords they used or managed', 'Keep their account active for one more month', 'Transfer their account to a new hire', 'Delete all system logs they created'], 0, 'Admin termination needs its own documented procedure.'), 1)], weight=3),
        22: dict(notes=['System administration: how often to check for patches and how to test them, periodic vulnerability scans and fixes, pre-audit compliance checks, and log review with exception handling.']),
        23: dict(notes=['IRP covers identifying, classifying and responding to incidents. An attack is an incident if it targets information assets, has a realistic chance of success and threatens CIA. IR is reactive, except for the planning.'],
                 exam=[short('List the three conditions for classifying an attack as an incident.', 'It is directed against information assets, it has a realistic chance of success, and it could threaten the confidentiality, integrity or availability of information resources.')], weight=3),
        24: dict(notes=['IR planning comes first: predefined responses work if there is an IR team and the incident can be detected; planners write guidelines for reacting and recovering.']),
        25: dict(notes=['Detection: most often a complaint to the help desk. Careful training is needed to identify and classify incidents quickly.']),
        26: dict(notes=['Reaction: stop the incident, mitigate the impact, inform recovery. Quick actions: notify key personnel and document the incident. Containment starts by finding the affected areas.'],
                 exam=[at(mcq('What is the first step of an incident containment strategy?', ['Determine the areas affected', 'Restore data from backups', 'Inform the press', 'Assess total financial damage'], 0, 'First determine what is affected, then stop the incident.'), 2)], weight=2),
        27: dict(notes=['Recovery: after containment, assign the people needed, assess the full damage, repair vulnerabilities, fix safeguards and restore data and services.']),
        28: dict(notes=['Damage assessment draws on system, IDS and configuration logs, IR documentation and detailed system assessment. Evidence must be collected, documented and maintained carefully; assessors need special training.']),
        29: dict(notes=['Automated response can act on its own, but downsides may outweigh benefits: legal liability of a counterattack and ethical issues.']),
        30: dict(notes=['IRP defines authority and objectives: investigate before declaring an incident, escalate (activate the IR team) as facts emerge, and control released information to protect customers and reputation.']),
        31: dict(notes=['Also define who may act (take a system offline, contact customers, press or police) and how the team documents its actions and data, for later analysis and possible prosecution.']),
        32: dict(notes=['IR takes practice: hold walkthroughs of a scenario, test in realistic simulated attacks, and fix the holes the team finds.'],
                 exam=[at(mcq('After writing an IRP, the team should first:', ['Hold walkthroughs of a scenario', 'Wait for a real attack', 'Publish it to customers', 'Buy an automated response system'], 0, 'Walkthroughs and simulations reveal holes in the procedure.'), 3)], weight=2),
        33: dict(notes=['Titled IRP, but this is disaster recovery thinking: expect the worst. Plan to operate when some or all systems are down, for single systems, data centers and whole sites (e.g. a hot site).']),
        34: dict(notes=['A computer incident reporting form: drill or not, general information (date, time, point of contact) and initial detection (incident type, who detected it, systems involved, where evidence is).']),
    }


class contingencies:
    AUTO_SLIDES = True
    DECK = deck('d11', 'Planning for Contingencies', 'Chapter 11',
                'Contingency planning and its components (IRP, DRP, BCP), the six planning steps and four teams, '
                'disasters and their classification, crisis management, business continuity and site options, off-site '
                'data storage, the CP team, combining the DRP and BCP, testing strategies and continuous improvement.')
    ANN = {
        2: dict(notes=['Objectives: the need for CP, its components, building plans from a BIA, testing them, and the combined plan approach.']),
        3: dict(notes=['CP plans for the unexpected event that brings operations near a standstill. Over 40% of businesses without a disaster plan go out of business after a major loss.']),
        4: dict(notes=['Contingency planning prepares for, detects, reacts to and recovers from events that threaten information assets. Main goal: return to normal operations with minimum cost and disruption.'],
                exam=[at(mcq('The main goal of contingency planning is to:', ['Return to normal at minimum cost and disruption', 'Prevent every possible incident from ever happening', 'Replace the risk assessment process', 'Transfer all risk to an insurer'], 0, 'CP is about restoration after an unexpected event.'), 1)], weight=3),
        5: dict(notes=['IRP = immediate response. DRP = restore operations at the primary site. BCP = establish operations at an alternate site.'],
                exam=[short('Name the three components of contingency planning and the focus of each.', 'Incident response planning focuses on the immediate response; disaster recovery planning restores operations at the primary site; business continuity planning establishes operations at an alternate site.')], weight=3),
        6: dict(notes=['Six steps: identify mission-critical functions, identify supporting resources, anticipate contingencies, select strategies, implement the strategy, test and revise.']),
        7: dict(notes=['Four teams: the CP team, the incident response team, the disaster recovery team and the business continuity team.'],
                exam=[tf('Contingency operations involve exactly two teams: IR and DR.', False, 'Four teams: CP, IR, DR and BC.')], weight=2),
        8: dict(notes=['NIST: contingency, business interruption and continuity plans must be coordinated with the backup and recovery plans of general support systems, including networks.']),
        9: dict(notes=['Figure 3-1: contingency planning splits into incident response, disaster recovery and business continuity, all informed by the BIA.']),
        10: dict(notes=['Videos only: no new content.']),
        11: dict(notes=['Discussion: is CP part of security governance, and how does risk management relate to CP? (CP plans for the residual risk RM accepts.)']),
        12: dict(notes=['Figure 3-3: a single denial-of-service attack is an incident; a distributed attack from many zombies may be big enough to be a disaster.']),
        13: dict(notes=['DRP: preparing for and recovering from natural or man-made disasters. An incident becomes a disaster when it cannot be contained or controlled, OR the damage is so severe recovery cannot be quick. DRP reestablishes operations at the usual location.'],
                 exam=[at(mcq('Disaster recovery planning focuses on reestablishing operations at:', ['The primary site', 'An alternate site', 'A mobile site', 'A service bureau'], 0, 'DRP restores the primary site; BCP uses the alternate site.'), 2)], weight=3),
        14: dict(notes=['Classify disasters as natural vs. man-made, or by speed: rapid onset (sudden, no warning) vs. slow onset.']),
        15: dict(notes=['Scenario development and impact analysis rate each disaster. Test the DRP regularly. Key points: roles, alert roster, priorities, documentation, mitigation steps, alternative implementations.']),
        16: dict(notes=['Crisis management deals mainly with people during and after a disaster: support staff and families, judge the business impact, declare the disaster, inform the public and outside parties. Two key tasks: verify personnel status and activate the alert roster.'],
                 exam=[at(mcq('Crisis management deals primarily with:', ['The people involved', 'Restoring servers', 'Filing insurance claims', 'Backup schedules'], 0, 'Crisis management is people-focused.'), 3)], weight=3),
        17: dict(notes=['Plans must be flexible. Restore on site if the facility is intact; otherwise take alternative actions. When a disaster threatens the primary site, the DRP becomes a BCP.']),
        18: dict(notes=['BCP keeps critical functions running: managed by the CEO, run concurrently with the DRP, reestablishes functions at an alternate site, relies on knowing critical functions and their resources.']),
        19: dict(notes=['Continuity strategies, chosen mostly on cost: exclusive use (hot, warm, cold sites) and shared use (timeshare, service bureaus, mutual agreements).']),
        20: dict(notes=['Hot site: fully configured with all services. Warm site: like a hot site but applications not fully prepared. Cold site: only basic services and facilities.'],
                 exam=[at(mcq('A site with only elementary services and facilities kept in readiness is a:', ['Cold site', 'Warm site', 'Hot site', 'Timeshare'], 0, 'Cold sites are the most basic and cheapest.'), 0)], weight=3),
        21: dict(notes=['Timeshare: like an exclusive site but leased. Service bureau: an agency providing facilities. Mutual agreement: two organizations agree to help each other. Specialized: rolling mobile sites, externally stored resources.']),
        22: dict(notes=['Off-site data: electronic vaulting (bulk batch transfer), remote journaling (live transactions), database shadowing (duplicate online transaction data, often to several sites).'],
                 exam=[at(mcq('Bulk batch-transfer of data to an off-site facility is called:', ['Electronic vaulting', 'Remote journaling', 'Database shadowing', 'Mutual agreement'], 0, 'Vaulting moves data in batches; journaling sends live transactions.'), 1)], weight=3),
        23: dict(notes=['Figure 3-4: staff carry out the DRP; business continuity moves operations to the alternate site, and disaster recovery works to reestablish the primary site.']),
        24: dict(notes=['Figure 3-5: IRP (detection, reaction, recovery); if it is a disaster, DRP (disaster reaction, recovery at the primary site); if off-site operations are needed, BCP (continuity reaction, alternate site operations), over hours to days.']),
        25: dict(notes=['CP team: a champion, a project manager, and members from business, IT and information security management.'],
                 exam=[tf('The contingency planning team should include a champion and a project manager.', True, 'Plus business, IT and infosec managers.')], weight=2),
        26: dict(notes=['Figure 3-6: BIA (threat identification, business unit analysis, scenarios, damage assessment, subordinate plans) feeds incident response, disaster recovery and business continuity planning.']),
        27: dict(notes=['DRP and BCP are often combined in one document that supports operations at two locations: immediately at the alternate site, eventually back at the primary site. One team can plan it, but execution needs separate teams.']),
        28: dict(notes=['Sample DRP contents: agency name, completion and test dates, staff to call, emergency services, in-house and off-site equipment sources, salvage priority list, recovery procedures, follow-up assessment.']),
        29: dict(notes=['Five testing strategies, from least to most disruptive: desk check, structured walkthrough, simulation, parallel testing, full interruption.'],
                 exam=[short('List the five strategies for testing contingency plans, from least to most disruptive.', 'Desk check, structured walkthrough, simulation, parallel testing, full interruption.')], weight=3),
        30: dict(notes=['Figure 3-8: one binder holds the whole plan: incident response, disaster recovery and business continuity sections, with tabs by prioritized incident.']),
        31: dict(notes=['Continuous process improvement (CPI): improve the plan each time it is rehearsed.']),
        32: dict(notes=['Summary of the chapter.']),
    }


class cobit5:
    AUTO_SLIDES = True
    DECK = deck('d12', 'COBIT 5 Introduction', 'Chapter 12',
                'Why information and IT need governance, the evolution from COBIT 1 to COBIT 5, the five principles, '
                'the goals cascade, the seven enablers and their dimensions, separating governance from management, '
                'the process reference model and the seven-phase implementation life cycle.')
    ANN = {
        2: dict(notes=['Information is a key resource: created, used, retained, disclosed and destroyed, with technology pervasive at every stage.']),
        3: dict(notes=['Enterprises want quality information for decisions, business value from IT investments, operational excellence, IT risk at an acceptable level and optimized IT cost.'],
                exam=[at(mcq('Which is one of the enterprise benefits COBIT 5 targets?', ['Maintaining IT-related risk at an acceptable level', 'Eliminating all IT-related risk across the whole enterprise', 'Outsourcing every IT function', 'Maximizing total IT spending'], 0, 'COBIT aims for acceptable risk and optimized cost, not zero risk.'), 2)], weight=2),
        4: dict(notes=['Stakeholder value needs good governance and management of IT; boards must embrace IT like any other part of the business. COBIT 5 is a comprehensive framework for governance and management of enterprise IT.']),
        5: dict(notes=['Evolution: COBIT 1 audit (1996), 2 control (1998), 3 management (2000), 4.0/4.1 IT governance (2005/7, with Val IT 2.0 and Risk IT), COBIT 5 governance of enterprise IT (2012).'],
                exam=[at(mcq('The scope of COBIT 3 (2000) was:', ['Management', 'Audit', 'Control', 'IT governance'], 0, 'Audit → control → management → IT governance → governance of enterprise IT.'), 3)], weight=3),
        6: dict(notes=['In summary: five principles plus a holistic set of seven enablers.']),
        7: dict(notes=['The five principles: meeting stakeholder needs, covering the enterprise end-to-end, applying a single integrated framework, enabling a holistic approach, separating governance from management.']),
        8: dict(notes=['Principle 1: enterprises exist to create value. Value creation = benefits realization, risk optimization and resource optimization.']),
        9: dict(notes=['Stakeholders want different, even conflicting things; governance negotiates among them. Ask: who receives the benefits, who bears the risk, what resources are required?'],
                exam=[short('According to principle 1, which three questions should be asked for each governance decision?', 'Who receives the benefits? Who bears the risk? What resources are required?')], weight=3),
        10: dict(notes=['Goals cascade: stakeholder drivers influence stakeholder needs, which cascade to enterprise goals, IT-related goals and enabler goals.'],
                 exam=[at(mcq('In the goals cascade, enterprise goals cascade directly to:', ['IT-related goals', 'Enabler goals', 'Stakeholder drivers', 'Audit goals'], 0, 'Needs → enterprise → IT-related → enabler goals.'), 0)], weight=3),
        11: dict(notes=['Principle 2: governance of enterprise IT is integrated into enterprise governance and covers all functions and processes, not just the IT function.']),
        12: dict(notes=['Governance system: the objective (value creation) links enablers and scope, carried out through roles, activities and relationships: owners delegate to the governing body, which sets direction for management, which instructs operations; reports flow back up.']),
        13: dict(notes=['Principle 3: COBIT 5 aligns with COSO, ISO 31000, ISO 38500, ITIL, ISO 27000, TOGAF, PMBOK/PRINCE2 and CMMI, acting as an overarching integrator.']),
        14: dict(notes=['Principle 4: enablers are factors that influence whether governance and management will work; driven by the goals cascade.']),
        15: dict(notes=['Seven enablers: principles/policies/frameworks; processes; organizational structures; culture, ethics and behavior; information; services, infrastructure and applications; people, skills and competencies. The last three are resources.'],
                 exam=[tf('People, skills and competencies are one of the COBIT 5 enablers.', True, 'It is the seventh enabler, part of the resources group.')], weight=3),
        16: dict(notes=['Culture, ethics and behavior is very often underestimated as a success factor; information is pervasive and often the key product itself.']),
        17: dict(notes=['Principle 5: governance evaluates, directs and monitors; management plans (APO), builds (BAI), runs (DSS) and monitors (MEA). COBIT 5 is not prescriptive.'],
                 exam=[at(mcq('In COBIT 5, "Run" activities belong to which domain?', ['DSS', 'BAI', 'APO', 'EDM'], 0, 'Plan = APO, Build = BAI, Run = DSS, Monitor = MEA.'), 1)], weight=3),
        18: dict(notes=['The seven enablers again, in the COBIT 5 enabler figure.']),
        19: dict(notes=['Enabler dimensions: stakeholders, goals (intrinsic quality, contextual quality, accessibility and security), life cycle and good practices. Goals are measured with lag indicators, practices with lead indicators.']),
        20: dict(notes=['Process reference model: governance EDM01-05; management APO01-13, BAI01-10, DSS01-06, MEA01-03. 37 processes in all.'],
                 exam=[at(mcq('How many governance (EDM) processes does COBIT 5 define?', ['Five', 'Three', 'Six', 'Thirteen'], 0, 'EDM01 to EDM05.'), 2)], weight=2),
        21: dict(notes=['Implementation life cycle: 1 what are the drivers, 2 where are we now, 3 where do we want to be, 4 what needs to be done, 5 how do we get there, 6 did we get there, 7 how do we keep the momentum going. Rings: programme management, change enablement, continual improvement.']),
    }


class cobit:
    AUTO_SLIDES = True
    DECK = deck('d13', 'COBIT Framework and Processes', 'Chapter 13',
                'What COBIT is and its traits, the control cycle, its evolution and benefits, the framework cycle of '
                'business requirements, IT resources and IT processes, the five IT resources, the seven information '
                'criteria, the COBIT cube and the 34 processes in Plan and Organise, Acquire and Implement, Deliver and '
                'Support, and Monitoring.')
    ANN = {
        2: dict(notes=['Objectives (IT aligned with the business, resources used responsibly, risks managed) feed control: plan, do, check, correct mapped to plan & organize, acquire & implement, deliver & support, monitor & evaluate. Aims: manage risk (security, reliability, compliance) and realize benefits.']),
        3: dict(notes=['COBIT = Control Objectives for Information and related Technology: accepted good practice, management-oriented, tools and training, evolving, maps to major standards; a reference, not an off-the-shelf cure.'],
                exam=[tf('COBIT is an off-the-shelf solution an organization can install as-is.', False, 'It is a reference set of best practices.')], weight=3),
        4: dict(notes=['Evolution: audit → control → management → IT governance (with Val IT, Risk IT, BMIS 2010) → governance of enterprise IT (COBIT 5, 2012).']),
        5: dict(notes=['Benefits: fits governance standards and regulations, a common language for IT and business, a holistic view, and a starting point based on stakeholder needs.']),
        6: dict(notes=['Framework cycle: business requirements drive investment in IT resources, used by IT processes, to deliver enterprise information, which responds to business requirements.'],
                exam=[at(mcq('In the COBIT cycle, IT resources are used by:', ['IT processes', 'Business requirements', 'Enterprise information', 'External auditors'], 0, 'Requirements → resources → processes → information.'), 3)], weight=3),
        7: dict(notes=['The same cycle without labels: business requirements → IT resources → IT processes.']),
        8: dict(notes=['What you need (business processes and their information criteria) vs. what you get (information from IT resources): do they match?']),
        9: dict(notes=['IT resources: data (all objects, structured and unstructured), application systems, technology (hardware, OS, DBMS, networking), facilities, and people (skills, awareness, productivity).'],
                exam=[at(mcq('Hardware, operating systems and database management systems belong to which IT resource?', ['Technology', 'Facilities', 'Application systems', 'Data'], 0, 'Technology covers hardware, OS, DBMS, networking and multimedia.'), 0)], weight=3),
        10: dict(notes=['Events (business objectives and opportunities, external requirements, regulations, risks) feed the IT resources, which produce information meeting seven criteria: effectiveness, efficiency, confidentiality, integrity, availability, compliance, reliability.']),
        11: dict(notes=['The COBIT cube: information criteria (quality, fiduciary, security) × IT resources × IT processes (domains → processes → activities).'],
                 exam=[at(mcq('In the COBIT cube, IT processes break down into domains, processes and:', ['Activities', 'Criteria', 'Resources', 'Controls'], 0, 'Domains → processes → activities.'), 1)], weight=2),
        12: dict(notes=['Business objectives feed COBIT, which manages information and IT resources through the four domains in a cycle.']),
        13: dict(notes=['Plan and Organize, PO1-PO11: strategic IT plan, information architecture, technological direction, IT organization, IT investment, management aims, human resources, external compliance, assess risks (PO9), manage projects, manage quality.'],
                 exam=[at(mcq('Which process is PO8?', ['Ensure compliance with external requirements', 'Manage quality', 'Define the IT organization and relationships', 'Manage projects'], 0, 'PO4 is the IT organization, PO8 external compliance, PO10 projects, PO11 quality.'), 2)], weight=2),
        14: dict(notes=['Acquire and Implement, AI1-AI6: identify automated solutions, application software, technology infrastructure, procedures, install and accredit systems, manage changes.']),
        15: dict(notes=['Deliver and Support, DS1-DS13: service levels, third parties, performance and capacity, continuous service, systems security (DS5), cost allocation, user training, customer assistance, configuration, problems and incidents, data, facilities, operations.'],
                 exam=[short('Name the COBIT process for each: (a) training users, (b) managing incidents, (c) ensuring systems security.', '(a) DS7 Educate and train users; (b) DS10 Manage problems and incidents; (c) DS5 Ensure systems security.')], weight=3),
        16: dict(notes=['Monitoring, M1-M4: monitor the processes, assess internal control adequacy, obtain independent assurance, provide for independent audit.'],
                 exam=[at(mcq('Which process is M2?', ['Assess internal control adequacy', 'Communicate management aims and direction', 'Obtain independent assurance', 'Provide for independent audit'], 0, 'M2 internal control, M3 assurance, M4 audit; communicating management aims is PO6.'), 3)], weight=2),
    }


class program:
    AUTO_SLIDES = True
    DECK = deck('d14', 'Developing the Security Program', 'Chapter 14',
                'What shapes an information security program, staffing in very large, large, medium and small '
                'organizations, where infosec can report (Wood\'s options), program components, roles and titles, the '
                'help desk, and SETA: training methods, delivery, the seven-step methodology and awareness techniques.')
    ANN = {
        1: dict(notes=['Petronius\'s quote warns that constant reorganizing creates the illusion of progress while causing confusion and inefficiency.']),
        2: dict(notes=['Objectives: organizational approaches to security, program components, planning and staffing by size, influencing factors.']),
        3: dict(notes=['More objectives: typical job titles and functions, and how to build and run SETA programs.']),
        4: dict(notes=['Information security program: the structure and organization of the effort that contains risks to the organization\'s information assets.']),
        5: dict(notes=['Structure depends on culture, size, security personnel budget and security capital budget. Spending per user and per machine falls exponentially as organizations grow.'],
                exam=[at(mcq('Which is one of the variables that determine how to structure a security program?', ['Security capital budget', 'Number of firewalls installed', 'Help desk hours', 'Vendor contracts'], 0, 'Culture, size, personnel budget and capital budget.'), 0)], weight=3),
        6: dict(notes=['Large organizations form and re-form groups and split functions; small ones may have one general group of specialists.']),
        7: dict(notes=['Very large (10,000+ computers): security budgets grow faster than IT budgets, yet only about $300 per user, 1/18 of small organizations\' $5,000+. Good at policy and resources, but only a third handled incidents per an IR plan.'],
                exam=[tf('Very large organizations spend more on security per user than small organizations.', False, 'About $300 per user vs. more than $5,000.')], weight=3),
        8: dict(notes=['Large (1,000-10,000): a matured approach with planning and policy in the culture, but proportionally less spending.']),
        9: dict(notes=['Four areas of functions: non-technology business units, IT groups outside infosec, infosec as customer service, infosec as compliance.']),
        10: dict(notes=['The CISO must see that functions are done somewhere. Full-time staffing depends on information sensitivity, industry regulations and profitability.'],
                 exam=[at(mcq('Whose responsibility is it to see that security functions are adequately performed somewhere in a large organization?', ['The CISO', 'The CIO', 'The help desk', 'Internal audit'], 0, 'It remains the CISO\'s responsibility.'), 1)], weight=2),
        11: dict(notes=['Figure 5-1, large: CISO over technical security (firewall/IDS, malware and servers) and risk management and policy.']),
        12: dict(notes=['Figure 5-2, very large: CISO over technical services (vulnerability assessment, malware, technical consulting) and compliance (risk assessment, risk management).']),
        13: dict(notes=['Medium (100-1,000): smaller budget, small-organization staff for a bigger need, relies on IT staff; the worst at setting policy, handling incidents and allocating resources.'],
                 exam=[at(mcq('Medium-sized organizations must rely on whom for security plans and practices?', ['IT staff', 'External auditors', 'The board', 'Law enforcement'], 0, 'They have small security staffs for a larger need.'), 2)], weight=2),
        14: dict(notes=['Medium organizations may use a multi-tiered approach with fewer groups, and tend to ignore some security functions.']),
        15: dict(notes=['Figure 5-3: a security manager with a security administrator and technician; one full-time manager plus partial support staff.']),
        16: dict(notes=['Small (10-100): simple centralized IT, spend disproportionately more, often a single security administrator, little formal policy, outsourced web presence, one-on-one training.']),
        17: dict(notes=['Small organizations: issue-specific policies, planning inside IT planning, fewer insider threats because everyone knows everyone.']),
        18: dict(notes=['Figure 5-4: a full- or part-time manager with part-time support staff.']),
        19: dict(notes=['Infosec often sits in IT under a CISO reporting to the CIO, but its goals can clash with IT\'s.']),
        20: dict(notes=['Because CIO and CISO goals conflict, there is a move to separate infosec from IT; the reporting structure must balance the communities of interest.'],
                 exam=[short('Why is there a movement to separate information security from the IT division?', 'Because the goals and objectives of the CIO and the CISO may conflict: an infosec program is sometimes at odds with the IT department\'s goals, so placing it outside IT avoids that conflict and balances the needs of the communities of interest.')], weight=3),
        21: dict(notes=['Wood\'s Option 1 (Figure 5-5): infosec reports to the IT department.']),
        22: dict(notes=['Option 2 (Figure 5-6): infosec reports to a broadly defined security department.']),
        23: dict(notes=['Option 3 (Figure 5-7): infosec reports to administrative services.']),
        24: dict(notes=['Option 4 (Figure 5-8): infosec reports to insurance and risk management.']),
        25: dict(notes=['Option 5 (Figure 5-9): infosec reports to strategy and planning.']),
        26: dict(notes=['Option 6 (Figure 5-10): infosec reports to the legal department.'],
                 exam=[at(mcq('In Wood\'s Option 6, information security reports to:', ['Legal', 'Strategy and planning', 'Administrative services', 'Insurance and risk management'], 0, 'Options 3-6: administrative services, insurance and risk management, strategy and planning, legal.'), 3)], weight=2),
        27: dict(notes=['Options 7-12: internal audit, help desk, accounting and finance through IT, human resources, facilities management, operations.']),
        28: dict(notes=['Needs are unique to culture, size and budget. The program\'s level depends on the strategic plan; the CIO and CISO derive the program\'s mission statement from the vision and mission statements.']),
        29: dict(notes=['Definers (policy, risk assessment, architectures; broad knowledge), builders (create and install solutions), administrators (operate tools and monitoring, improve processes).'],
                 exam=[at(mcq('Senior people with broad knowledge who write policy and do risk assessment are:', ['Definers', 'Builders', 'Administrators', 'Technicians'], 0, 'Definers, builders and administrators.'), 0)], weight=3),
        30: dict(notes=['Typical titles: CISO, security managers, security administrators and analysts, security technicians, security staff.']),
        31: dict(notes=['Figure 5-11: CISO with a consultant and a security officer/investigator; the security manager over technicians, administrators/analysts and staffers.']),
        32: dict(notes=['The help desk spots problems: a user complaint may reveal a hacker, DoS attack or virus, so help desk technicians need specialized training.']),
        33: dict(notes=['SETA reduces accidental breaches. Benefits: better employee behavior and the ability to hold employees accountable. Elements: education, training, awareness.']),
        34: dict(notes=['SETA builds in-depth knowledge to design and run programs, skills to use IT securely, and awareness of the need to protect resources.']),
        35: dict(notes=['Awareness: what, information, recognition, media, true/false and MCQ tests, short-term. Training: how, knowledge, skill, practical instruction, problem solving, intermediate. Education: why, insight, understanding, theory, essays, long-term.'],
                 exam=[at(mcq('Which SETA element has a long-term impact and is tested by essay?', ['Education', 'Training', 'Awareness', 'Orientation'], 0, 'Education = why, insight, long-term.'), 1)], weight=3),
        36: dict(notes=['Training gives detailed, hands-on instruction. Customize by functional background (general, managerial, technical user) or skill level (novice, intermediate, advanced).']),
        37: dict(notes=['The wrong method hinders learning and wastes money. Good programs use current technology, more on-site training, train one or a few people at a time and use short, task-oriented modules.']),
        38: dict(notes=['Delivery choice often follows budget, scheduling and needs: one-on-one, formal class, CBT, distance learning, user support group, on-the-job training, self-study.'],
                 exam=[tf('Training delivery methods are chosen purely for the best trainee outcome.', False, 'Budget, scheduling and organizational needs often come first.')], weight=2),
        39: dict(notes=['Training staff: local programs, continuing education, external agencies, professional trainers or consultants, or in-house employees.']),
        40: dict(notes=['Seven steps: scope, goals and objectives; training staff; target audiences; motivate management and employees; administer; maintain; evaluate.'],
                 exam=[at(mcq('Which step comes right after identifying target audiences?', ['Motivate management and employees', 'Identify training staff', 'Administer the program to all staff', 'Evaluate the program'], 0, 'Scope → staff → audiences → motivate → administer → maintain → evaluate.'), 2)], weight=3),
        41: dict(notes=['Awareness: one of the least implemented but most effective methods; it changes attitudes to set the stage for training and reminds users of procedures.']),
        42: dict(notes=['Best practices: focus on people, avoid jargon, use every venue, clear objectives, keep it light, don\'t overload, explain roles, use in-house media, make it formal, good information early beats perfect information late.']),
        43: dict(notes=['Ten commandments: a people issue, speak their language, show it, make points clear, keep humor, point-support-conclude, show how it affects them, ride the tame horses, formalize, be timely.']),
        44: dict(notes=['Awareness and training change risky behavior, but they fail if management does not set a good example.'],
                 exam=[at(mcq('What most easily undermines security training and awareness?', ['Management not setting a good example', 'Using posters', 'Using short, task-oriented training modules', 'Using in-house media'], 0, 'Leadership example matters.'), 3)], weight=2),
        45: dict(notes=['Programs make employees accountable, ease policy enforcement, and show due care and due diligence against lawsuits.']),
        46: dict(notes=['Different audiences need different forms. People tune out (acclimation), so techniques must be creative and change often.']),
        47: dict(notes=['Components: videos, posters and banners, lectures and conferences, CBT, newsletters, brochures and flyers, trinkets, bulletin boards.']),
        48: dict(notes=['Newsletter: cost-effective (hard copy, e-mail, intranet) to keep security top of mind: threats, class schedules, new security staff.']),
        49: dict(notes=['Newsletter contents: key policy and news summaries, a calendar of events, announcements, how-to\'s.']),
        50: dict(notes=['Posters: cheap if made in-house. Vary and update content, keep simple but interesting, make the message clear, and explain how to report violations.']),
        51: dict(notes=['Figure 5-15: example security posters.']),
        52: dict(notes=['Trinkets are cheap per unit but costly to distribute: pens, mouse pads, mugs, cups, hats, T-shirts.']),
        53: dict(notes=['Figure 5-16: example security trinkets.']),
        54: dict(notes=['An awareness website must be updated often to stay fresh.']),
        55: dict(notes=['Website tips: see what exists, plan ahead, fast loading, seek feedback, check everything, promote the site.']),
        56: dict(notes=['Guest speakers or a mini-conference, e.g. on National Computer Security Day, November 30.']),
        57: dict(notes=['Summary of the chapter.']),
    }


DECKS_HERE = [governance, fundamentals, threats, lifecycle, approaches, performing, control,
              profiling, policies, framework, contingencies, cobit5, cobit, program]
