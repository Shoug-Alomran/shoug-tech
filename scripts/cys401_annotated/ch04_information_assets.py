"""CYS401 annotated slides — Chapter 4: Protection of Information Assets.
See ch01_introduction.py for AUTO_SLIDES and the ANN keys."""
from .common import mcq, past, scen, see, short, tf, tip, trap, trick

AUTO_SLIDES = True

DECK = {
    'key': 'ch4',
    'slug': '04-protection-of-information-assets',
    'file': 'protection-of-information-assets',
    'title': 'Protection of Information Assets',
    'chapter': 'Chapter 4',
    'pdf': '/academics/cybersecurity/cys401/slides/chapter-4-protection-of-information-assets/',
    'lede': ('Information assets, security governance vs. management, third parties and ASPs, due care vs. due '
             'diligence, classification (government and commercial) and its criteria, marking and handling, data '
             'at rest/in transit/in use, retention and destruction (erasing, clearing, purging, destruction), '
             'privacy laws (GDPR, CCPA, PDPL), ownership roles, and strategic/tactical/operational plans. Majors '
             'A, B and C each had a due-care question and a destruction or classification question from here.'),
}

CARE = ('Due care = DOING the right thing (the protective action: training, patching, responding to a breach). '
        'Due diligence = RESEARCHING and checking (risk assessments, investigating threats, auditing vendors before access).')
SANITIZE = 'Weakest → strongest: erasing (delete, recoverable) · formatting · clearing/overwriting (beats normal recovery tools) · purging (degaussing, crypto-erase) · destruction (shred, incinerate, disintegrate, pulverize).'

ANN = {
    1: dict(kind='title', title='Protection of Information Assets', body=[], sub='CYS401 · Chapter 4', tips=[tip(CARE)]),
    2: dict(notes=['Assets → governance → due care/diligence → classification → handling → destruction → laws → ownership → planning.']),
    3: dict(notes=['An information asset = any information of value to the organization, in any form (records, IP, financial data).']),
    4: dict(notes=['Primary assets (the information and business processes) vs. supporting assets (hardware, software, networks, people, sites).']),
    5: dict(notes=['Protect assets because information drives operations and decisions, and loss means financial, legal and reputational damage.']),
    6: dict(notes=['Asset security domain: protect information through its whole lifecycle; first step = classify by value.']),
    7: dict(notes=['Security governance defines how assets are protected: accountability, alignment with business, compliance, risk-based decisions.']),
    8: dict(notes=['Governance = supporting, defining and directing security efforts; tied to corporate and IT governance.']),
    9: dict(notes=['Governance = “doing the right things” (direction, oversight). Management = “doing things right” (tactical, operational execution).'],
            tips=[trick('Governance decides WHAT and WHY; management does HOW.')],
            exam=[mcq('Which describes cybersecurity MANAGEMENT rather than governance?', ['Implementing and operating controls and incident response', 'Board-level oversight of the security program', 'Setting direction aligned with business goals', 'Ensuring accountability of senior leadership'], 0, '')], weight=3),
    10: dict(notes=['Cybersecurity governance is part of corporate governance.']),
    11: dict(notes=['Governance: strategic oversight; senior leadership, board, committees.']),
    12: dict(notes=['Management: operations; CISO, security managers, analysts.']),
    13: dict(notes=['Governance vs. management compared.']),
    14: dict(notes=['Global organizations face conflicting laws across countries; governance gives direction and oversight.']),
    15: dict(notes=['Security is a business operations issue, not only an IT issue.']),
    16: dict(notes=['**ASP** (Application Service Provider): delivers applications over the internet from its own servers. The organization stays accountable for its data → review the provider’s security and set an SLA with security requirements, responsibilities and breach notification.'],
             past=[past('mC', 'B · what is an ASP and what to do to protect data')],
             exam=[short('What is an ASP, and what should be done to protect data when using one? (Major C)', 'An Application Service Provider hosts and maintains software on its own servers and delivers it to customers over the internet. The organization remains accountable for its data, so it must review the provider’s security (due diligence) before engaging, and sign an SLA covering security requirements, responsibilities and breach notification, then audit the provider’s controls.')],
             weight=3),
    17: dict(notes=['**Due care**: the reasonable steps taken to protect assets (enforce passwords, patch, train). **Due diligence**: the research and assessment that finds what is needed (risk assessments, audits).'],
             tips=[tip(CARE)],
             past=[past('mA', 'D · due care or due diligence'), past('mB', 'E · due care or due diligence'), past('mC', 'E · due care, diligence or both')],
             exam=[mcq('A company runs workshops on security practices to comply with NCA standards. This is:', ['Due care', 'Due diligence', 'Both', 'Neither'], 0, 'Major A and B.'),
                   mcq('A company conducts risk assessments every two months to identify threats. This is:', ['Due diligence', 'Due care', 'Both', 'Neither'], 0, 'Major B.'),
                   mcq('A company requires vendors to sign a data protection agreement and pass security audits before access. This is:', ['Due diligence', 'Due care', 'Neither', 'Accountability'], 0, 'Major C.'),
                   scen('Ransomware encrypts a company’s files. It had not updated its antivirus for a year and ignored its vendors’ security advice. Which failures does this show? (Major C)', 'Both: not updating the antivirus is a failure of due care (the protective action), and ignoring the vendors’ security examination advice is a failure of due diligence (the investigation).')],
             weight=3),
    18: dict(notes=['Due care shows responsible operation; due diligence shows proactive risk management.']),
    19: dict(notes=['Classification organizes assets by sensitivity and impact so the right controls are applied.']),
    20: dict(notes=['Government/military: top secret, secret, confidential, unclassified. Commercial: restricted (confidential/private), confidential, internal (sensitive), public.'],
             past=[past('f221a', 'MCQ · governmental classes except'), past('f221b', 'match · top secret + engineering label = MAC', related=True)],
             exam=[mcq('Which is NOT a government classification level?', ['Proprietary', 'Top secret', 'Secret', 'Unclassified'], 0, 'Final 221 A.')], weight=3),
    21: dict(notes=['Top secret: exceptionally grave damage if disclosed. Secret: serious damage. Confidential: damage. Unclassified: none.'],
             exam=[mcq('Unauthorized disclosure that could cause “exceptionally grave damage” to national security defines:', ['Top secret', 'Secret', 'Confidential', 'Sensitive'], 0, '')], weight=3),
    22: dict(notes=['Commercial systems: no standard, simpler than government, more complex in regulated industries.']),
    23: dict(notes=['Criteria: business value, legal/regulatory impact, sensitivity, impact if disclosed/altered/lost, age/useful life.'],
             tips=[trap('Strategic/tactical/operational are kinds of PLANS, not classification criteria.')],
             past=[past('mC', 'C · three commercial classification criteria')],
             exam=[short('Give three criteria used to classify information in commercial systems. (Major C)', 'Business value; legal and regulatory requirements; damage or impact if the information is disclosed, altered or lost (also age/useful life and personal association).')],
             weight=3),
    24: dict(notes=['The four common commercial levels.']),
    25: dict(notes=['Restricted data example: PII (name, ID number, date of birth, mother’s maiden name, biometrics…).']),
    26: dict(notes=['Class exercise: classify credit cards, supplier contracts, marketing material, education records.']),
    27: dict(notes=['Asset classification should match the data it holds.']),
    28: dict(notes=['Security requirements for each data class.']),
    29: dict(notes=['Marking (labeling): physical and electronic labels so users recognise the classification.']),
    30: dict(notes=['Examples of marking: a physical label, a labelled document header, and an email confidentiality footer.']),
    31: dict(notes=['Handling aims to prevent data breaches (any unauthorised view or access).']),
    32: dict(notes=['Data at rest: encryption, access control, backups.']),
    33: dict(notes=['Data in transit: encrypted channels (TLS, VPN), secure protocols, monitoring.']),
    34: dict(notes=['Data in use: access control, endpoint security, memory protection.'], seen=[see('ch1', 19, 'Information states')]),
    35: dict(notes=['Retention: keep records as long as needed for business and law, then destroy.']),
    36: dict(notes=['Deleting is not enough: secure destruction prevents recovery and breaches.']),
    37: dict(notes=['Paper: cross-cut shredding. Digital: depends on the media.']),
    38: dict(notes=['Erasing = delete (recoverable). Formatting = new file structure (mostly recoverable). Clearing/overwriting = beats normal recovery tools (media can be reused). Purging = stronger (degaussing, crypto-erase). Destruction = most secure.'],
             tips=[tip(SANITIZE)],
             past=[past('mC', 'A · clearing, erasing, most secure method'), past('mA', 'written · ways to sanitize media')],
             exam=[mcq('Overwriting media so traditional recovery tools can’t recover the data, allowing reuse, is:', ['Clearing', 'Erasing', 'Degaussing', 'Formatting'], 0, 'Major C.'),
                   mcq('Simply performing a delete operation against files is:', ['Erasing', 'Clearing', 'Purging', 'Destruction'], 0, 'Major C.'),
                   mcq('The most secure method of sanitizing media is:', ['Destruction', 'Clearing', 'Erasing', 'Formatting'], 0, 'Major C.')],
             weight=3),
    39: dict(notes=['A degausser realigns magnetic fields on HDDs and tapes. It does NOT work on SSDs.'],
             exam=[tf('Degaussing reliably removes data from SSDs.', False, 'SSDs are not magnetic.')], weight=3),
    40: dict(notes=['Destruction machines (shredders, disintegrators).']),
    41: dict(notes=['Section start: data protection laws.']),
    42: dict(notes=['Laws require organizations to protect personal data, report breaches and respect rights.']),
    43: dict(notes=['**GDPR** (EU): applies to anyone processing EU residents’ data, wherever the site is based; heavy fines.'],
             exam=[mcq('The GDPR applies to:', ['Any organization processing personal data of people in the EU', 'Only companies headquartered in the EU', 'Only governments', 'Only US companies'], 0, '')], weight=2),
    44: dict(notes=['US: no single federal law; sector laws (HIPAA, GLBA…) and state laws (CCPA/CPRA).']),
    45: dict(notes=['**PDPL** (Saudi Arabia): in force since 14 September 2023; aligned with GDPR principles.'],
             exam=[mcq('Saudi Arabia’s comprehensive personal data law is the:', ['PDPL', 'GDPR', 'CCPA', 'HIPAA'], 0, '')], weight=2),
    46: dict(notes=['Information ownership: clear responsibility and authority for an asset; the owner decides classification, access and protection.']),
    47: dict(notes=['Ownership gives accountability and consistent protection.']),
    48: dict(notes=['The CISO is accountable for protecting organizational data; information owners are business/department heads.']),
    49: dict(notes=['University example: student records owned by the Registrar.']),
    50: dict(notes=['Library example: director = owner, IT = custodian, staff = users.']),
    51: dict(notes=['Everyone must know who owns each asset; owners are primarily responsible for protecting it.']),
    52: dict(notes=['NIST SP 800-18 data owner: sets rules for use and protection, decides WHO gets access and with what privileges.'],
             tips=[trap('The data OWNER decides access; the CUSTODIAN only implements it.')],
             past=[past('mA', 'A · who decides access and privileges (data owner)')],
             exam=[mcq('According to NIST SP 800-18, who decides who has access to an information system and with what privileges?', ['The data (information) owner', 'The custodian', 'The user', 'The auditor'], 0, 'Major A.')],
             weight=3),
    53: dict(notes=['System owner: owns the system that processes the data; writes the system security plan.']),
    54: dict(notes=['Best practices: classify correctly, least privilege, strong authentication, encryption, monitoring, training.']),
    55: dict(notes=['Align the security function with business strategy, goals, mission and objectives.']),
    56: dict(notes=['Business/mission owner (program manager) may overlap with the system owner.']),
    57: dict(notes=['Security management planning creates, implements and enforces policy, aligned with the business.']),
    58: dict(notes=['Top-down approach: senior management initiates and approves policy; it flows down.'],
             exam=[mcq('In the top-down approach, security policy is initiated by:', ['Senior management', 'IT staff', 'End users', 'External auditors'], 0, '')], weight=2),
    59: dict(notes=['The InfoSec team should be autonomous; the CISO reports directly to senior management.']),
    60: dict(notes=['Three plans: strategic, tactical, operational.']),
    61: dict(notes=['The three plans, continued.']),
    62: dict(notes=['Strategic: long-term (~5 years), high-level direction, includes risk assessment.'],
             past=[past('mA', 'B · T/F strategic plan is short-term and detailed (false)')],
             exam=[tf('A strategic plan is a short-term plan with many details.', False, 'Major A. It is long-term and high-level; operational plans hold the detail.')], weight=3),
    63: dict(notes=['Tactical: mid-term (~1 year): project plans, acquisition plans, hiring, budget.']),
    64: dict(notes=['Operational: short-term, highly detailed: daily procedures, updated often.'],
             exam=[mcq('Which plan is short-term, highly detailed and updated often?', ['Operational', 'Tactical', 'Strategic', 'Business continuity'], 0, '')], weight=3),
    65: dict(notes=['Planning levels vs. asset protection table.']),
    66: dict(notes=['Online banking example.']),
    67: dict(notes=['Strategic (WHY): protect customer trust and comply.']),
    68: dict(notes=['Tactical (WHAT): projects for the year (MFA rollout, SOC).']),
    69: dict(notes=['Operational (HOW): daily procedures (log review, patching).']),
    70: dict(notes=['WHY → WHAT → HOW.'], tips=[trick('Strategic = WHY, Tactical = WHAT, Operational = HOW.')]),
    71: dict(notes=['End of chapter.']),
}

# Extra practice MCQs (scripts/cys401_annotated/practice.py), spread evenly over A-D.
from .common import add_practice  # noqa: E402
from .practice import PRACTICE  # noqa: E402
add_practice(ANN, PRACTICE[DECK['key']])

# Extra explanations and examples (scripts/cys401_annotated/explain.py).
from .common import add_notes  # noqa: E402
from .explain import EXPLAIN  # noqa: E402
add_notes(ANN, EXPLAIN.get(DECK['key'], {}))
