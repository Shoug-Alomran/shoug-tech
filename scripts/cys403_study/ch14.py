"""CYS403 Chapter 14 content, built by scripts/build_cys403_study_tools.py (added with scripts/add_cys403_chapter.py)."""
from cys403_study.blocks import defs, flow, h3, key, mnemonic, p, table, tip, ul, vs
from cys403_study.blocks import steps as _steps


def steps(*items: str) -> str:
    return _steps(*[(item, "") for item in items])

NUMBER = 14
TITLE = "Developing the Security Program"
SLUG = "developing-the-security-program"
SUMMARY = "how organisations structure an information security program by size (very large, large, medium, small), where to place infosec in the organisation (Wood's twelve options), the components of the program, security roles and titles, integrating the help desk, and how to implement security education, training and awareness (SETA), including training methods, delivery, the seven-step methodology and awareness techniques."
HOOK = "Building the Team:"
GRADIENT = "Developing the Security Program"
SUB = "What shapes an information security program, how staffing changes from very large to small organisations, where infosec can report, the definers, builders and administrators who staff it, and how to run SETA: training customisation, delivery methods, the seven-step methodology, awareness best practices, newsletters, posters, trinkets and websites."
CHIPS = ["Organizing for Security", "Staffing by Size", "Wood's Placement Options", "Roles & Titles", "SETA Framework", "Awareness Techniques"]

SECTIONS = [
    ("Introduction", "The Information Security Program", [
        p("Some organisations use <strong>security program</strong> to describe the entire set of personnel, plans, policies and initiatives related to information security."),
        defs(("Information security program", "The <strong>structure and organisation of the effort</strong> that contains risks to the information assets of the organisation.")),
        h3("Organizing for security", "b"),
        p("Variables that determine how to structure an information security program:"),
        ul("<strong>Organisational culture</strong>", "<strong>Size</strong>", "<strong>Security personnel budget</strong>", "<strong>Security capital budget</strong>"),
        p("As organisations grow, their security departments do not keep up with increasingly complex infrastructures: <strong>security spending per user and per machine declines exponentially</strong> as organisations grow."),
    ]),
    ("Large", "Security in Very Large and Large Organisations", [
        p("Infosec departments in large organisations <strong>form and re-form internal groups</strong> to meet long-term challenges while handling day-to-day operations; functions are likely to be <strong>split into groups</strong>. Smaller organisations create fewer groups, perhaps only one general group of specialists."),
        table(["Size", "Computers", "Characteristics"],
              ["<strong>Very large</strong>", "More than 10,000", "Security budgets often grow faster than IT budgets; yet spending per user is the <strong>smallest of any size</strong> (about $300 per user, roughly 1/18 of small organisations' $5,000+). Better at policy and resource management, but <strong>only 1/3 handled incidents according to an IR plan</strong>."],
              ["<strong>Large</strong>", "1,000 to 10,000", "Approach has often <strong>matured</strong>, integrating planning and policy into the culture; but does not always put large resources into security and <strong>spends proportionally less</strong>."]),
        h3("Four areas of security functions in large organisations", "b"),
        steps("Functions performed by <strong>non-technology business units</strong> outside IT",
              "Functions performed by <strong>IT groups outside the infosec area</strong>",
              "Functions performed within the infosec department as <strong>customer service</strong>",
              "Functions performed within the infosec department as <strong>compliance</strong>"),
        p("It remains the <strong>CISO's responsibility</strong> to see that infosec functions are adequately performed <strong>somewhere</strong> in the organisation. Full-time security staffing depends on the <strong>sensitivity of information</strong>, <strong>industry regulations</strong> and <strong>general profitability</strong>: the more money for personnel, the larger the security staff."),
        h3("Staffing figures", "b"),
        table(["Figure", "Structure", "Staff"],
              ["5-1 Large", "CISO → Technical Security (Firewall/IDS; Malware and Servers) and Risk Management and Policy", "1–2 FT managers, 3–4 FT admins/technicians, 3–4 PT managers, 10–12 PT admins/technicians"],
              ["5-2 Very large", "CISO → Technical Services (Vulnerability Assessment, Malware, Technical Consulting) and Compliance (Risk Assessment, Risk Management)", "4–5 FT managers, 10–15 FT admins/technicians, 5–10 PT managers, 30–35 FT admins/technicians"]),
    ]),
    ("Medium & Small", "Security in Medium-sized and Small Organisations", [
        table(["Size", "Computers", "Characteristics"],
              ["<strong>Medium</strong>", "100 to 1,000", "Smaller total budget; same-sized security staff as a small organisation but a larger need; must <strong>rely on IT staff</strong> for plans and practices; ability to set policy, handle incidents and allocate resources is <strong>worse than any other size</strong>. May use a multi-tiered approach with fewer groups and more functions each; <strong>tends to ignore some security functions</strong>."],
              ["<strong>Small</strong>", "10 to 100", "Simple, centralised IT model; <strong>spends disproportionately more</strong> on security; often a <strong>single security administrator</strong>; little formal policy, planning or measures; commonly outsources web presence or e-commerce; training and awareness <strong>one-on-one</strong>; policies often <strong>issue-specific</strong>; formal planning is part of IT planning; <strong>insider threats less likely</strong> because everyone knows everyone."]),
        p("<strong>Figure 5-3 (medium)</strong>: a security manager with a security administrator and security technician, <strong>1 full-time manager and partial support staff</strong>. <strong>Figure 5-4 (smaller)</strong>: the same shape with <strong>a full-time or part-time manager and part-time support staff</strong>."),
        tip("exam", "Who spends what", "Small organisations spend the most per user; very large spend the least per user. Medium organisations are worst at policy, incidents and resource allocation."),
    ]),
    ("Placement", "Placing Information Security Within an Organisation", [
        p("In large organisations infosec is often <strong>within the IT department</strong>, headed by a <strong>CISO who reports to the CIO</strong>. But an infosec program is sometimes <strong>at odds with the goals of the IT department</strong>, and because CIO and CISO goals may conflict, there is a movement to <strong>separate infosec from the IT division</strong>."),
        p("The challenge: design a reporting structure that <strong>balances the needs of each community of interest</strong>."),
        h3("Wood's options: where infosec can report", "b"),
        table(["Option", "Infosec reports to"],
              ["1", "<strong>Information Technology</strong> department (Figure 5-5)"],
              ["2", "<strong>Broadly defined Security</strong> department (Figure 5-6)"],
              ["3", "<strong>Administrative Services</strong> department (Figure 5-7)"],
              ["4", "<strong>Insurance and Risk Management</strong> department (Figure 5-8)"],
              ["5", "<strong>Strategy and Planning</strong> department (Figure 5-9)"],
              ["6", "<strong>Legal</strong> department (Figure 5-10)"],
              ["7–12", "Internal Audit; Help Desk; Accounting and Finance through IT; Human Resources; Facilities Management; Operations"]),
        p("In each figure, departments unrelated to infosec are omitted; the board and audit committee sit at the top, with an <strong>Information Security Management Committee</strong> linked to the infosec function."),
    ]),
    ("Components", "Components of the Security Program", [
        p("Infosec needs are <strong>unique to the culture, size and budget</strong> of each organisation. The level the program operates at depends on the organisation's <strong>strategic plan</strong>, especially its <strong>vision and mission statements</strong>."),
        p("The <strong>CIO and CISO</strong> should use these two documents to formulate the <strong>mission statement for the infosec program</strong>."),
    ]),
    ("Roles", "Information Security Roles and Titles", [
        p("Infosec positions fall into <strong>three types</strong>:"),
        table(["Type", "What they do"],
              ["<strong>Definers</strong>", "Provide policies, guidelines and standards; consulting and risk assessment; develop product and technical architectures. Senior, broad knowledge, often not much depth."],
              ["<strong>Builders</strong>", "The real techies who <strong>create and install</strong> security solutions."],
              ["<strong>Administrators</strong>", "Operate and administer security tools and the monitoring function, and continuously improve processes."]),
        mnemonic("Define → Build → Administer", f"{key('Definers write the rules, builders install the tools, administrators run them')}."),
        h3("Typical titles", "b"),
        ul("<strong>Chief Information Security Officer (CISO)</strong>", "<strong>Security managers</strong>", "<strong>Security administrators and analysts</strong>", "<strong>Security technicians</strong>", "<strong>Security staff</strong>"),
        p("<strong>Figure 5-11</strong>: the CISO sits at the top, with a <strong>security consultant</strong> (dotted line) and a <strong>security officer/investigator</strong>; below is the <strong>security manager</strong>, over the security technician, security administrator/analyst and security staffer."),
        h3("Integrating security and the help desk", "b"),
        p("The <strong>help desk</strong> is an important part of the infosec team, improving the ability to <strong>identify potential problems</strong>: a user's complaint about a computer, network or Internet connection may reveal a bigger problem such as a <strong>hacker, denial-of-service attack or virus</strong>. Help desk technicians therefore need <strong>specialised training</strong>."),
    ]),
    ("SETA", "Security Education, Training and Awareness (SETA)", [
        p("A <strong>SETA program</strong> is designed to <strong>reduce accidental security breaches</strong>. It has three elements: <strong>security education, security training and security awareness</strong>, offering two major benefits:"),
        ul("<strong>Improve employee behaviour</strong>", "Enable the organisation to <strong>hold employees accountable</strong> for their actions"),
        p("SETA enhances security by: building <strong>in-depth knowledge</strong> to design, implement or operate security programs; developing <strong>skills and knowledge</strong> so users work more securely; and improving <strong>awareness</strong> of the need to protect system resources."),
        h3("Comparative SETA framework", "b"),
        table(["", "Awareness", "Training", "Education"],
              ["Attribute", "\"What\"", "\"How\"", "\"Why\""],
              ["Level", "Information", "Knowledge", "Insight"],
              ["Objective", "Recognition", "Skill", "Understanding"],
              ["Teaching method", "Media: videos, newsletters, posters", "Practical instruction: lecture, case study workshop, hands-on practice", "Theoretical instruction: discussion seminar, background reading"],
              ["Test measure", "True/false, multiple choice (identify learning)", "Problem solving (apply learning)", "Essay (interpret learning)"],
              ["Impact timeframe", "Short-term", "Intermediate", "Long-term"]),
        tip("exam", "What, How, Why", "Awareness = what (short-term), training = how (intermediate), education = why (long-term)."),
    ]),
    ("Training", "Security Training", [
        p("<strong>Security training</strong> provides detailed information and <strong>hands-on instruction</strong> so users can perform their duties securely. Two ways to customise it:"),
        vs(("By functional background", "General user, managerial user, technical user.", "a"),
           ("By skill level", "Novice, intermediate, advanced.", "c")),
        h3("Training techniques", "b"),
        p("Using the <strong>wrong method</strong> can hinder transfer of knowledge and lead to unnecessary expense and frustrated, poorly trained employees. Good programs:"),
        ul("Use the <strong>latest learning technologies and best practices</strong>",
           "Rely less on centralised public courses and more on <strong>on-site training</strong>",
           "Often train <strong>one or a few individuals</strong>; waiting for a large-enough group costs productivity",
           "Use <strong>short, task-oriented modules</strong> available during the normal work week"),
        h3("Delivery methods", "b"),
        p("Choice is <strong>not always based on the best outcome for the trainee</strong>: budget, scheduling and organisational needs often come first."),
        ul("One-on-one", "Formal class", "Computer-based training (CBT)", "Distance learning / web seminars", "User support group", "On-the-job training", "Self-study (non-computerised)"),
        h3("Selecting the training staff", "b"),
        ul("Local training program", "Continuing education department", "External training agency", "Professional trainer, consultant or accredited institution for on-site training", "In-house training using the organisation's own employees"),
        h3("Seven-step methodology for implementing training", "b"),
        steps("Identify program <strong>scope, goals and objectives</strong>", "Identify <strong>training staff</strong>", "Identify <strong>target audiences</strong>", "<strong>Motivate</strong> management and employees", "<strong>Administer</strong> the program", "<strong>Maintain</strong> the program", "<strong>Evaluate</strong> the program"),
        mnemonic("Scope, Staff, Audience, Motivate, Administer, Maintain, Evaluate", f"{key('S-S-A-M-A-M-E')}."),
    ]),
    ("Awareness", "Security Awareness", [
        p("A <strong>security awareness program</strong> is one of the <strong>least frequently implemented but most effective</strong> security methods. It sets the stage for training by <strong>changing organisational attitudes</strong> about the importance of security and the consequences of failure, and <strong>reminds users of procedures</strong>."),
        h3("SETA best practices for awareness", "b"),
        ul("Focus on people", "Refrain from technical jargon", "Use every available venue", "Define learning objectives clearly with sufficient detail and coverage", "Keep things light", "Don't overload the users", "Help users understand their roles in infosec", "Use in-house communications media", "Make the program formal; plan and document all actions", "<strong>Provide good information early, rather than perfect information late</strong>"),
        h3("The ten commandments of infosec awareness training", "b"),
        steps("Infosec is a <strong>people, rather than a technical, issue</strong>", "If you want them to understand, <strong>speak their language</strong>", "If they cannot see it, they will not learn it", "Make your point so that you can identify it and so can they", "Never lose your sense of humour", "Make your point, support it and conclude it", "Always let recipients know how the requested behaviour will <strong>affect them</strong>", "<strong>Ride the tame horses</strong>", "Formalise your training methodology", "Always be <strong>timely</strong>, even if it means slipping schedules to include urgent information"),
        h3("Behaviour and accountability", "b"),
        ul("Awareness and training are designed to <strong>modify employee behaviour</strong> that endangers security, but can be undermined if <strong>management does not set a good example</strong>.",
           "Effective programs make employees <strong>accountable</strong>; dissemination and enforcement of policy become easier.",
           "Demonstrating <strong>due care and due diligence</strong> can help indemnify the institution against lawsuits."),
        p("People tune messages out over time (<strong>acclimation</strong>), so awareness techniques should be <strong>creative and frequently changed</strong>."),
    ]),
    ("Awareness Tools", "Awareness Components", [
        p("Many components cost little or nothing; others are expensive if bought externally: <strong>videos, posters and banners, lectures and conferences, computer-based training, newsletters, brochures and flyers, trinkets, bulletin boards</strong>."),
        table(["Component", "Key points"],
              ["<strong>Security newsletter</strong>", "Cost-effective; hard copy, e-mail or intranet. Goal: keep security uppermost in users' minds. Can include summaries of key policies and news articles, a calendar of security events, announcements and how-to's."],
              ["<strong>Security poster</strong>", "Simple and inexpensive; professional posters are costly, so in-house may be best. Keys: vary content and keep updated, simple but visually interesting, clear message, information on <strong>reporting violations</strong>."],
              ["<strong>Trinket program</strong>", "Cheap per unit but <strong>expensive to distribute</strong> organisation-wide: pens and pencils, mouse pads, coffee mugs, plastic cups, hats, T-shirts."],
              ["<strong>Awareness website</strong>", "Challenge: updating often enough to stay fresh. Tips: see what's already out there, plan ahead, minimise page loading time, seek feedback, assume nothing and check everything, spend time promoting the site."],
              ["<strong>Conference / presentation</strong>", "A guest speaker or mini-conference, perhaps on <strong>National Computer Security Day, November 30</strong>."]),
    ]),
]

TIPS = [
    ("Program structure", "Driven by culture, size, security personnel budget and security capital budget."),
    ("Spending", "Per-user spending falls as organisations grow: small spend $5,000+ per user, very large about $300."),
    ("Medium organisations", "Worst at setting policy, handling incidents and allocating resources; rely on IT staff."),
    ("Placement", "Often under the CIO in IT, but CIO/CISO goals can conflict; Wood lists 12 placement options."),
    ("Roles", "Definers (policy, risk), builders (install solutions), administrators (operate and monitor)."),
    ("SETA", "Reduces accidental breaches; improves behaviour and enables accountability."),
    ("Awareness / training / education", "What / how / why; short-term / intermediate / long-term."),
    ("Training steps", "Scope, staff, audiences, motivate, administer, maintain, evaluate."),
]

QUICK = [
    ["Information security program", "Structure and organisation of the effort that contains risks to information assets."],
    ["Structuring variables", "Culture, size, security personnel budget, security capital budget."],
    ["Very large organisation", "More than 10,000 computers; about $300 per user; only 1/3 used an IR plan."],
    ["Large organisation", "1,000–10,000 computers; matured approach; spends proportionally less."],
    ["Medium organisation", "100–1,000 computers; relies on IT staff; worst at policy and incidents."],
    ["Small organisation", "10–100 computers; single security administrator; spends disproportionately more."],
    ["CISO responsibility", "Ensure infosec functions are performed somewhere in the organisation."],
    ["CIO vs CISO", "Goals may conflict, driving separation of infosec from IT."],
    ["Wood's option 1", "Infosec reports to the IT department."],
    ["Program mission statement", "Formed by CIO and CISO from the organisation's vision and mission statements."],
    ["Definers", "Policies, guidelines, standards, risk assessment, architectures."],
    ["Builders", "Create and install security solutions."],
    ["Administrators", "Operate security tools and monitoring; improve processes."],
    ["Help desk", "Can spot hacker, DoS or virus problems from user complaints; needs specialised training."],
    ["SETA purpose", "Reduce accidental security breaches."],
    ["Awareness", "\"What\": information, recognition, media, short-term."],
    ["Training", "\"How\": knowledge, skill, practical instruction, intermediate."],
    ["Education", "\"Why\": insight, understanding, theoretical instruction, long-term."],
    ["Acclimation", "People tune out repeated messages, so awareness must change frequently."],
    ["National Computer Security Day", "November 30."],
]

BRANCHES = [
    ("Organizing for Security", "", [
        ("Structuring Variables", "Checklist", "Culture, size, security personnel budget, security capital budget."),
        ("Very Large and Large", "Comparison", "Groups split by function; lowest per-user spend; CISO ensures functions are covered."),
        ("Medium and Small", "Comparison", "Medium relies on IT staff and ignores functions; small has one admin and spends more per user."),
        ("Staffing Figures", "Figure", "5-1 to 5-4: from CISO-led teams down to one manager with part-time support."),
    ]),
    ("Placement", "", [
        ("Within IT", "Option", "CISO reports to CIO; goals may conflict."),
        ("Wood's Options 2–6", "Option", "Broadly defined security, administrative services, insurance and risk management, strategy and planning, legal."),
        ("Options 7–12", "Option", "Internal audit, help desk, accounting and finance, HR, facilities, operations."),
    ]),
    ("Roles and Titles", "", [
        ("Definers, Builders, Administrators", "Model", "Policy and risk; install solutions; operate and monitor."),
        ("Titles", "Checklist", "CISO, security managers, administrators and analysts, technicians, staff."),
        ("Help Desk", "Concept", "Spots bigger problems from user complaints; needs specialised training."),
    ]),
    ("SETA", "", [
        ("Framework", "Comparison", "Awareness (what), training (how), education (why)."),
        ("Training", "Process", "Customise by background or skill; delivery methods; seven-step methodology."),
        ("Awareness", "Practice", "Best practices, ten commandments, accountability, acclimation."),
        ("Components", "Checklist", "Newsletters, posters, trinkets, websites, conferences."),
    ]),
]

QUIZ = {
    "mcq": [
        ("Which organisations spend the most on security per user?",
         ["Very large", "Large", "Medium", "Small"], 3,
         "Small organisations spend more than $5,000 per user; very large about $300.", "Large"),
        ("In this chapter, which size of organisation is worst at setting policy, handling incidents and allocating resources?",
         ["Very large", "Medium", "Large", "Small"], 1, "Medium-sized organisations (100–1,000 computers).", "Medium & Small"),
        ("In Wood's Option 1, information security reports to which department?",
         ["Legal", "Administrative Services", "Information Technology", "Human Resources"], 2,
         "Option 1: infosec reports to IT.", "Placement"),
        ("Which security role creates and installs security solutions?",
         ["Builders", "Definers", "Administrators", "Auditors"], 0, "Builders are the techies who create and install solutions.", "Roles"),
        ("In the comparative SETA framework, education answers which question?",
         ["What", "How", "When", "Why"], 3, "Awareness = what, training = how, education = why.", "SETA"),
        ("Which test measure fits security training?",
         ["Essay", "Problem solving", "True/false", "Oral interview panel"], 1, "Training is tested by problem solving (applying learning).", "SETA"),
        ("What is step 4 of the seven-step training methodology?",
         ["Identify target audiences", "Administer the program to all employees", "Motivate management and employees", "Evaluate the program"], 2,
         "Scope, staff, audiences, motivate, administer, maintain, evaluate.", "Training"),
        ("Why should awareness techniques be creative and frequently changed?",
         ["Acclimation makes people tune out", "Regulations require monthly updates", "Old posters are unsafe", "Trinkets wear out"], 0,
         "People practise a tuning-out process (acclimation).", "Awareness"),
    ],
    "tf": [
        ("Security spending per user declines as organisations grow.", True, "It declines exponentially with size.", "Introduction"),
        ("A SETA program is designed mainly to stop external hackers.", False, "SETA is designed to reduce accidental security breaches.", "SETA"),
        ("Security awareness is one of the most frequently implemented security methods.", False, "It is one of the least frequently implemented but most effective.", "Awareness"),
        ("Insider threats are less likely in small organisations where every employee knows every other.", True, "Stated for small organisations.", "Medium & Small"),
        ("Training delivery methods are always chosen for the best outcome for the trainee.", False, "Budget, scheduling and organisational needs often come first.", "Training"),
    ],
    "fill": [
        ("The CIO and CISO use the organisation's vision and ________ statements to form the infosec program's mission statement.", "mission", ["mission"], "Vision and mission statements.", "Components"),
        ("Awareness has a ________-term impact timeframe.", "short", ["short"], "Awareness is short-term; training intermediate; education long-term.", "SETA"),
        ("National Computer Security Day is on November ________.", "30", ["30", "30th", "thirty"], "November 30.", "Awareness Tools"),
    ],
    "match": [
        ("Match each organisation size to its number of computers.", "Large", [
            ("Very large", "More than 10,000"),
            ("Large", "1,000 to 10,000"),
            ("Medium", "100 to 1,000"),
            ("Small", "10 to 100"),
        ]),
        ("Match each SETA element to its objective.", "SETA", [
            ("Awareness", "Recognition"),
            ("Training", "Skill"),
            ("Education", "Understanding"),
        ]),
    ],
    "short": [
        ("List the four variables that determine how to structure an information security program.",
         ["culture", "size", "personnel budget", "capital budget"],
         "Organisational culture, size, security personnel budget, security capital budget.",
         "Introduction"),
        ("Explain why the help desk is an important part of the information security team.",
         ["problem", "user", "hacker", "virus", "training"],
         "Users report computer, network or Internet problems to the help desk, and these may turn out to be signs of a bigger problem such as a hacker, a denial-of-service attack or a virus. The help desk therefore helps identify potential problems early, which is why its technicians need specialised security training.",
         "Roles"),
        ("Scenario: a company's CISO reports to the CIO, and the CIO keeps blocking security controls that slow down IT projects. Explain the problem and a possible fix.",
         ["conflict", "goals", "separate"],
         "The CIO's and CISO's goals conflict: infosec is sometimes at odds with IT's objectives. A fix is to separate infosec from the IT division, having it report elsewhere (e.g. administrative services, risk management, legal or strategy and planning) with a structure that balances the communities of interest.",
         "Placement"),
    ],
}
