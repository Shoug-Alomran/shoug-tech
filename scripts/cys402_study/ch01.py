"""CYS402 Chapter 1 content, built by scripts/build_cys402_study_tools.py."""
from cys402_study.blocks import defs, flow, formula, h3, key, mnemonic, p, steps, table, tip, ul, vs

NUMBER = 1
TITLE = "Introduction to Software Security and the Secure SDLC"
SLUG = "introduction-to-software-security-and-the-secure-sdlc"
SUMMARY = ("policy vs mechanism, the CIA triad, threat, vulnerability, exploit, risk and control, security as risk management, "
           "control types, software security vs security software, the trinity of trouble, threat actors, the security perimeter, "
           "the attack surface, defense in depth, the five Secure SDLC phases, shift left and the cost of fixing flaws.")
HOOK = "Build It In, Don't Bolt It On:"
GRADIENT = "Software Security and the Secure SDLC"
SUB = ("The vocabulary every later chapter assumes, why software is now the weakest link, how to frame what you are protecting, "
       "and the five-phase Secure SDLC that maps the whole course.")
CHIPS = ["Policy vs Mechanism", "CIA Triad", "Threat · Vulnerability · Risk", "Controls", "Trinity of Trouble",
         "Attack Surface", "Defense in Depth", "Secure SDLC", "Shift Left"]

SECTIONS = [
    ("Map", "The Chapter at a Glance", [
        p("Chapter 1 is the vocabulary chapter. Everything later in CYS402 (requirements, threat modeling, secure coding, testing, "
          "deployment) assumes you can use these words precisely. It has four parts:"),
        table(["Part", "Big question", "What you must be able to do"],
              ["1 · Security fundamentals", "What do we mean by security?", "Define policy vs mechanism, the CIA triad, threat/vulnerability/exploit/risk/control, and control types."],
              ["2 · Software security", "Why is secure software so hard?", "Distinguish software security from security software; explain the trinity of trouble and threat actors."],
              ["3 · What are we securing?", "Where are the system's edges?", "Analyze a security perimeter and attack surface; explain defense in depth."],
              ["4 · The Secure SDLC", "How is security built in?", "Describe the five phases and their security work; justify shifting left with the cost curve."]),
        h3("Learning objectives", "b"),
        p("The slides tie the chapter to two course learning outcomes. <strong>CLO1</strong>: identify common threats, risks and attack "
          "vectors. <strong>CLO2</strong>: develop functional and non-functional security requirements."),
        ul("<strong>Define</strong> software security and distinguish it from security software (CLO1).",
           "<strong>Explain</strong> the CIA triad and security as the management of risk (CLO1).",
           "<strong>Differentiate</strong> threat, vulnerability, risk, exploit and control (CLO1).",
           "<strong>Analyze</strong> a system's security perimeter and attack surface (CLO1).",
           "<strong>Describe</strong> the Secure SDLC phases and the security work in each (CLO2).",
           "<strong>Justify</strong> shifting security left using the cost-of-fixing argument (CLO2)."),
    ]),
    ("Fundamentals", "What Do We Mean by \"Security\"? Policy vs Mechanism", [
        p("The slides define security as <strong>the enforcement of policies through mechanisms over data and resources</strong>. "
          "That one sentence contains the two words you must keep apart:"),
        vs(("Policy: the WHAT", "States <strong>what we want to be true</strong>. A goal, independent of how it is achieved.<br>"
            "Example: <em>\"Only the account owner may view their balance.\"</em>", "a"),
           ("Mechanism: the HOW", "The <strong>concrete implementation</strong> that enforces a policy.<br>"
            "Example: <em>login with a password plus a check on every request.</em>", "c")),
        h3("The house analogy", "b"),
        p("\"Keep strangers out\" is the <strong>policy</strong>. The lock, the fence and the alarm are the <strong>mechanisms</strong>. "
          "The two fail in different ways:"),
        ul("A <strong>perfect policy fails if the mechanism is weak</strong>: the lock can be picked.",
           "The <strong>strongest mechanism is useless if the policy is incomplete</strong>: nobody said to lock the back door."),
        tip("exam", "How to answer \"policy or mechanism?\"", "Ask: does the statement say <em>what must be true</em> (policy) or <em>how it is enforced</em> "
            "(mechanism)? \"Students may only see their own grades\" is a policy. \"The server checks the session's student ID before returning a grade\" is a mechanism."),
    ]),
    ("CIA", "The CIA Triad: the Three Goals of Security", [
        p("Every security control ultimately protects one or more of three goals:"),
        table(["Goal", "Meaning", "Protected by", "Attack that breaks it"],
              ["<strong>Confidentiality</strong>", "Information is available <strong>only to those authorized</strong> to see it.", "Encryption, access control, passwords", "Reading another user's records; sniffing traffic"],
              ["<strong>Integrity</strong>", "Data is <strong>accurate and trustworthy</strong>; no unauthorized change.", "Hashing, checksums, digital signatures", "Changing a price or a bank balance"],
              ["<strong>Availability</strong>", "Systems and data are <strong>usable when authorized users need them</strong>.", "Redundancy, backups, DDoS protection", "Flooding a site until it goes offline"]),
        tip("warn", "One attack, several goals", "The slide warns that <strong>one attack can break more than one goal at once</strong>. Ransomware "
            "both reads data (confidentiality, if exfiltrated) and locks it (availability). Always name each goal separately; examiners "
            "penalize treating the triad as one idea."),
        mnemonic("C-I-A", f"{key('C-I-A')}: <strong>C</strong>an they <em>see</em> it? <strong>I</strong>s it <em>still correct</em>? "
                          "<strong>A</strong>re we <em>able to use</em> it?"),
    ]),
    ("Vocabulary", "Threat, Vulnerability, Exploit, Risk and Control", [
        p("These five terms are the most-tested vocabulary in the chapter. Learn the definitions and, more importantly, how they connect."),
        defs(("Threat", "A <strong>potential cause of harm</strong>: who or what could attack (a hacker, malware, even a flood)."),
             ("Vulnerability", "A <strong>weakness</strong> that a threat can exploit (an unpatched bug, a weak password)."),
             ("Exploit", "The <strong>actual technique or code</strong> that takes advantage of a vulnerability."),
             ("Risk", "The <strong>chance</strong> a threat exploits a vulnerability <strong>× the harm</strong> if it does."),
             ("Control", "A <strong>safeguard that reduces risk</strong> (a patch, encryption, a firewall).")),
        h3("How they fit together", "b"),
        flow("THREAT (thief)", "uses an EXPLOIT (lock-picking)", "against a VULNERABILITY (weak lock)", "RISK = how likely × how damaging", "CONTROL (better lock) reduces risk"),
        p("Read it as a sentence: <em>a threat uses an exploit against a vulnerability to cause harm; risk is how likely and how damaging "
          "that is; a control reduces the risk.</em>"),
        tip("exam", "Spot the term", "\"An attacker on the café Wi-Fi\" is a <strong>threat</strong>. \"The site sends passwords in plaintext\" is the "
            "<strong>vulnerability</strong>. \"A packet-sniffing tool\" is the <strong>exploit</strong>. \"High chance, high damage\" is the "
            "<strong>risk</strong>. \"Enforce TLS\" is the <strong>control</strong>."),
        tip("warn", "Common mistake", "Blurring threat, vulnerability and risk. A <strong>threat exploits</strong> a vulnerability; a vulnerability is a "
            "<strong>weakness</strong> you own; <strong>risk = likelihood × impact</strong>. A weak password is not a threat; the person guessing it is."),
    ]),
    ("Myths", "Four Myths About Security", [
        table(["Myth", "Reality"],
              ["\"Security is <strong>absolute</strong>.\"", "No system is ever perfectly secure: we <strong>reduce</strong> risk, we don't eliminate it."],
              ["\"Security is a <strong>destination</strong>.\"", "It is not a box to tick once; threats evolve, so security is <strong>ongoing work</strong>."],
              ["\"Security is <strong>static</strong>.\"", "Yesterday's secure configuration can be <strong>tomorrow's vulnerability</strong>."],
              ["\"Security needs a <strong>special budget/tool</strong>.\"", "Most gains come from <strong>good practice and mindset</strong>, not a single purchase."]),
        mnemonic("The four myths", f"{key('A-D-S-B')}: security is not <strong>A</strong>bsolute, not a <strong>D</strong>estination, not <strong>S</strong>tatic, "
                                   "and not something you <strong>B</strong>uy."),
    ]),
    ("Risk", "Security Is Really About Managing Risk", [
        p("Because risk can never be zero, the goal is to <strong>lower risk to a level the organization can accept</strong>: the point where "
          "<strong>the cost of more protection outweighs the harm it prevents</strong>."),
        formula("Risk = Likelihood of an attack × Impact if it succeeds"),
        p("The formula gives three levers, each matching the slide's three boxes:"),
        table(["Lever", "How", "Examples"],
              ["<strong>Reduce likelihood</strong>", "Fewer weaknesses, stronger controls", "Input validation, patching, least privilege"],
              ["<strong>Reduce impact</strong>", "Contain the blast radius", "Encryption, backups, segmentation, monitoring"],
              ["<strong>Accept / transfer</strong>", "Live with low residual risk, or move it to someone else", "Accepting a minor risk; buying insurance"]),
        tip("exam", "Exam wording", "The slide's own exam tip: write <strong>\"minimize risk\"</strong>, never <strong>\"eliminate risk\"</strong>."),
        tip("info", "Worked intuition", "A bug that is <em>easy to find</em> but only lets an attacker change their own avatar is high likelihood × low impact. "
            "A bug that is <em>hard to find</em> but exposes every customer's card number is low likelihood × very high impact. Both need "
            "attention; the formula tells you why, and which lever fits each."),
    ]),
    ("Controls", "Types of Security Controls", [
        p("Controls can be classified two ways: by <strong>what they do</strong> (function) and by <strong>what they are</strong> (nature). "
          "Every control has one of each, so a firewall is <em>preventive + technical</em>, and security training is <em>preventive + administrative</em>."),
        h3("By function: when it acts", "a"),
        table(["Function", "Purpose", "Examples"],
              ["<strong>Preventive</strong>", "<strong>Stop</strong> an attack before it happens", "Access control, input validation, encryption"],
              ["<strong>Detective</strong>", "<strong>Notice</strong> an attack in progress or after", "Logging, monitoring, intrusion detection"],
              ["<strong>Corrective</strong>", "<strong>Recover</strong> and limit damage after", "Backups, patching, incident response"]),
        h3("By nature: what it is made of", "c"),
        table(["Nature", "What it is", "Examples"],
              ["<strong>Administrative</strong>", "People and paperwork", "Policies, procedures, training, background checks"],
              ["<strong>Technical (logical)</strong>", "Software and hardware", "Firewalls, encryption, authentication"],
              ["<strong>Physical</strong>", "Things you can touch", "Locks, guards, cameras, secure facilities"]),
        mnemonic("Two axes", f"{key('Prevent → Detect → Correct')} is the timeline of an attack (before, during, after). "
                             f"{key('A-T-P')}: <strong>A</strong>dministrative (paper), <strong>T</strong>echnical (code), <strong>P</strong>hysical (concrete)."),
    ]),
    ("Software Security", "Software Security ≠ Security Software", [
        vs(("Software security", "Engineering software so that it <strong>keeps working correctly even while under deliberate attack</strong>. "
            "It is about <strong>how we build</strong> software: a property of the whole product.", "a"),
           ("Security software", "<strong>Products whose job is security</strong>: antivirus, firewalls, password managers. Useful, but "
            "<strong>bolting on a security product does not make insecure code secure</strong>.", "e")),
        p("The key idea: software security <strong>integrates security practices into the way we build software</strong>, not just adding "
          "security features to the code. <strong>Build it in; don't bolt it on.</strong>"),
        tip("warn", "The most common Chapter 1 mistake", "Confusing the two. One is <em>how you build</em>; the other is <em>a product you buy</em>. "
            "Installing antivirus on a server does nothing about a SQL injection flaw in the application running on it."),
    ]),
    ("Why Hard", "Why the Risk Keeps Growing: the Trinity of Trouble", [
        p("Three trends, rising together, push the risk of security violations up. The slides call them the <strong>trinity of trouble</strong>:"),
        defs(("Complexity", "Millions of lines, many layers, countless dependencies. <strong>More code means more places for bugs</strong>, and bugs are where vulnerabilities live."),
             ("Connectivity", "Almost everything is networked. <strong>Each connection is a potential path</strong> for an attacker to reach the system from anywhere in the world."),
             ("Extensibility", "Systems accept plug-ins, updates and downloaded code. <strong>Every extension point is another way</strong> for untrusted code or input to enter.")),
        p("The result: as complexity, connectivity and extensibility all rise, so does risk. This is why <strong>security can no longer be an afterthought</strong>."),
        mnemonic("Trinity of trouble", f"{key('C-C-E')}: <strong>C</strong>omplexity (more code), <strong>C</strong>onnectivity (more paths), "
                                       "<strong>E</strong>xtensibility (more doors)."),
    ]),
    ("Weakest Link", "Software Is the Weakest Link", [
        p("Attackers take the easiest way in. Networks and operating systems have had <strong>decades of hardening</strong>, so increasingly "
          "the easiest way in is <strong>the application itself</strong>."),
        table(["Figure on the slide", "What it means"],
              ["<strong>~75%</strong>", "of attacks target the <strong>application layer</strong>, not the network."],
              ["<strong>3 of 4</strong>", "web applications carry at least one exploitable weakness."],
              ["<strong>Design</strong>", "many vulnerabilities are <strong>design flaws</strong>, not just coding bugs."]),
        p("<em>The slide notes these are widely cited industry estimates, used for scale.</em>"),
        h3("Three root causes: why it gets so little attention", "b"),
        steps(("Security is a secondary concern", "Software's primary goal is to deliver a function; managing risk is derived and secondary. When security trades off "
               "against features, convenience or deadlines, <strong>security usually loses</strong>, unless the process forces the balance."),
              ("Weakness in depth", "Software runs on a huge stack (hardware, OS, browsers, libraries, APIs) built with complex languages (SQL, HTML, XML) and "
               "tools (compilers, IDEs). <strong>Any layer can hold a hole</strong>, or make it easy to introduce one."),
              ("Lack of awareness and knowledge", "Most engineers are not trained in security; secure development is rarely taught, so teams "
               "<strong>repeat well-known mistakes</strong>. Education is the direct remedy.")),
        mnemonic("Root causes", f"{key('S-W-L')}: <strong>S</strong>econdary concern, <strong>W</strong>eakness in depth, <strong>L</strong>ack of awareness."),
    ]),
    ("Requirements", "What Developing Secure Software Requires", [
        p("Two ingredients, and the slide is explicit that <strong>either alone is not enough</strong>:"),
        vs(("Security-aware people", "Know common vulnerability types · know how common attacks work · <strong>\"think like an attacker\"</strong> · "
            "understand that the devil is in the details.", "a"),
           ("Adequate processes", "Methods to elicit security requirements · security in specification, architecture and design · secure coding "
            "guidelines and patterns · assurance (reviews, static analysis, fuzzing) · <strong>a lifecycle that carries security end to end</strong>.", "c")),
        tip("good", "Course map", "The \"adequate processes\" list is literally the course outline: requirements (Ch2), architecture and design (Ch3), "
            "secure coding (Ch4), assurance and testing (Ch5), and the lifecycle (Ch6)."),
    ]),
    ("Attackers", "Who Are the Attackers? Threat Actors", [
        p("\"Think like an attacker\" is easier when you know the attackers. Different actors have <strong>different motives, skills and "
          "resources</strong>, and defenses should match the threats you actually face."),
        table(["Threat actor", "Skill / resources", "Motive and typical activity"],
              ["<strong>Script kiddies</strong>", "Low skill; ready-made tools", "Thrills or vandalism"],
              ["<strong>Malicious insiders</strong>", "Legitimate access", "Employees/partners abusing access; <strong>hard to detect</strong>"],
              ["<strong>Organized crime</strong>", "Skilled", "<strong>Profit</strong>: ransomware, fraud, data theft for sale"],
              ["<strong>Nation-states</strong>", "Very well-resourced", "Espionage and sabotage; <strong>advanced persistent threats (APTs)</strong>"],
              ["<strong>Hacktivists</strong>", "Varies", "<strong>Ideology</strong>: defacement, leaks, denial of service"],
              ["<strong>Automated malware/bots</strong>", "Non-human", "Worms and botnets that <strong>scan and exploit at scale</strong>"]),
        tip("exam", "Match the actor", "Look for the motive word: <em>profit</em> → organized crime; <em>ideology/cause</em> → hacktivist; <em>espionage, APT</em> → "
            "nation-state; <em>legitimate access</em> → insider; <em>ready-made tools, low skill</em> → script kiddie; <em>at scale, non-human</em> → bots."),
    ]),
    ("Perimeter", "The Security Perimeter", [
        p("The <strong>security perimeter</strong> is the <strong>border between the assets you protect and the outside world</strong>: "
          "where you place your first line of defense. Inside sit the protected assets (web, app and DB servers); outside is untrusted "
          "(users, other apps, external databases)."),
        h3("Why the perimeter is dissolving", "b"),
        ul("VPNs and extranets extend the network.", "Remote and mobile workers are everywhere.",
           "Web apps are opened to the public.", "Cloud services have no fixed \"edge\"."),
        tip("exam", "Golden rule", "The application must <strong>trust nothing outside its perimeter</strong>: validate <strong>all</strong> incoming data. "
            "This rule returns as \"never trust input\" in Chapter 4."),
    ]),
    ("Attack Surface", "The Attack Surface", [
        p("The <strong>attack surface</strong> is the set of <strong>all points where an attacker could get data or commands in or out</strong>: "
          "every entry point, plus the code and data behind them. It includes:"),
        ul("All <strong>paths</strong> for data and commands in and out.",
           "The <strong>code guarding those paths</strong> (authentication, validation, logging).",
           "All <strong>valuable data</strong>: secrets, keys, PII, business data.",
           "The <strong>code that protects that data</strong> (crypto, access control).",
           "Even <strong>people</strong>, who are susceptible to social engineering."),
        p("<strong>Smaller surface = safer.</strong> The more entry points exposed, the more chances an attacker has. A core strategy is "
          "<strong>attack-surface reduction</strong>: expose only what is truly needed."),
        tip("info", "Who the attacker is matters", "External attackers usually reach only <strong>public, unauthenticated</strong> features; a "
            "<strong>malicious insider</strong> sees far more of the surface."),
        h3("Worked example: an online store", "c"),
        vs(("1 · Identify entry points", "Login and registration forms · product search box · URL parameters and <strong>hidden form fields</strong> · "
            "cookies and session tokens · file/image upload for reviews · payment and admin APIs.", "a"),
           ("2 · Reduce the surface", "Remove the file upload if reviews don't need it · restrict the admin API to the internal network · validate every "
            "field, <strong>including hidden ones</strong> · disable unused endpoints and debug features · mark cookies <strong>HttpOnly + Secure</strong>.", "d")),
        tip("warn", "Hidden is not safe", "Hidden fields, cookies and headers are all <strong>attacker-controllable input</strong>. Ignoring them is a listed common mistake."),
    ]),
    ("Defense in Depth", "Defense in Depth", [
        p("No single control is perfect, so <strong>layer several</strong>; if one fails, another still stands. Start from your most valuable "
          "assets and build protective layers <strong>outward</strong>."),
        table(["Layer (outside → in)", "Controls on the slide"],
              ["<strong>Network</strong>", "Firewalls, segmentation"],
              ["<strong>Host / OS</strong>", "Patching, hardening, least privilege"],
              ["<strong>Application</strong>", "Input validation, authentication, authorization"],
              ["<strong>Data</strong>", "Encryption at rest, access control, backups"]),
        tip("info", "The slide's example", "If a flaw in the browser's JavaScript engine is exploited, the <strong>OS still isolates processes</strong>, and the "
            "<strong>data is still encrypted</strong>: the attacker is slowed at every layer."),
        mnemonic("Layers", f"{key('Network → Host → App → Data')}: like a castle with a moat, walls, guards and a locked vault. Breaching one does not open the vault."),
    ]),
    ("SDLC", "The Secure SDLC at a Glance", [
        p("Every project moves through the same five phases. The <strong>Secure SDLC adds security activity to each one</strong>, rather than "
          "tacking it on at the end. <strong>Security is not a phase; it runs through every phase.</strong>"),
        table(["#", "Phase", "Signature security work", "Course chapter"],
              ["1", "<strong>Requirements</strong>", "Abuse cases and security requirements", "Ch2"],
              ["2", "<strong>Architecture &amp; Design</strong>", "Threat modeling and secure design", "Ch3"],
              ["3", "<strong>Implementation</strong>", "Secure coding and static analysis", "Ch4"],
              ["4", "<strong>Testing</strong>", "Security testing and fuzzing", "Ch5"],
              ["5", "<strong>Release &amp; Maintenance</strong>", "Monitoring and incident response", "Ch6"]),
        p("Chapter 7 covers advanced topics (AI-assisted secure development and usable security)."),
        h3("Two ways to build: only one works", "b"),
        vs(("The flawed approach", "Design and build first; ignore security · add security only once features work · treat it as a final "
            "<strong>\"penetrate and patch\"</strong> · result: costly rework and design flaws that can never be fully fixed.", "e"),
           ("The better approach", "Build security in from the very start · security-minded thinking in every phase · <strong>prevent the disease, "
            "don't bandage symptoms</strong> · result: fewer flaws, lower cost, security on par with functionality.", "d")),
        mnemonic("Five phases", f"{key('R-D-I-T-R')}: <strong>R</strong>equire, <strong>D</strong>esign, <strong>I</strong>mplement, <strong>T</strong>est, "
                                "<strong>R</strong>elease. Security work: abuse cases → threat model → secure code → fuzz → monitor."),
    ]),
    ("Cost", "The Cost of Fixing a Flaw, and Shift Left", [
        p("Studies from <strong>NIST, IBM and Gartner</strong> find that a vulnerability fixed in design can cost <strong>30–60× less</strong> "
          "than the same flaw fixed in production. The slide's relative cost chart:"),
        table(["Phase found", "Relative cost to fix"],
              ["Requirements", "1×"], ["Design", "2×"], ["Implementation", "10×"], ["Testing", "25×"], ["Production", "60×"]),
        h3("Why late fixes cost so much", "b"),
        ul("A design flaw found late may require <strong>re-architecting</strong>.",
           "Fixes <strong>ripple</strong> through code, tests, docs and deployed systems.",
           "A breach adds <strong>brand damage</strong> that can't easily be measured."),
        h3("\"Shift left\": move security earlier", "c"),
        p("If problems cost more the later you find them, look for them earlier. <strong>Shifting left</strong> means starting each security "
          "check <strong>as early in the lifecycle as it can run</strong> (earlier = cheaper and safer). The slide's four-step adoption path:"),
        steps(("Getting started", "Review SDL methodologies and pick one that fits."),
              ("Mind the gap", "Compare current practice to the method; find the gaps."),
              ("Prioritize and train", "Cover the gaps by priority; train the team on threats."),
              ("Shift left and automate", "Run each check as early as possible; automate what you can.")),
        tip("good", "Advice on the slide", "Automate everything you can, and don't hesitate to bring in <strong>outside experts</strong> where the team lacks depth."),
        tip("exam", "Justify shift left in one line", "\"A flaw costs about 1× to fix in requirements but about 60× in production, so finding it earlier is "
            "30–60× cheaper and avoids re-architecture and breach damage.\""),
    ]),
    ("Phases", "Security Activities in Each Phase", [
        p("For each phase the slides give a <em>why it matters</em> and five activities. Learn them as a table; exams ask \"which phase does X belong to?\""),
        table(["Phase", "Why it matters", "Security activities"],
              ["<strong>1 · Requirements</strong>", "Security decided here shapes everything downstream; a missed requirement is an expensive gap later.",
               "Define security &amp; compliance objectives · elicit security requirements (technical and regulatory, <strong>testable</strong>) · identify assets &amp; assess the environment · "
               "<strong>use cases and abuse cases</strong> (surface anti-requirements) · security training"],
              ["<strong>2 · Architecture &amp; Design</strong>", "<strong>The single most critical phase</strong>: good decisions guide later phases; design flaws can never be fully fixed later.",
               "<strong>Threat modeling</strong> · secure design principles &amp; patterns (least privilege, defense in depth, fail-safe defaults) · design security review · "
               "define execution environment, actors and <strong>trust boundaries</strong> · document the design"],
              ["<strong>3 · Implementation</strong>", "Where people picture \"security bugs\"; disciplined coding eliminates whole classes of trivial vulnerabilities.",
               "Follow secure coding standards (e.g. <strong>CERT</strong>) · <strong>static analysis (SAST)</strong> · manual code review · version control &amp; repositories · unit testing"],
              ["<strong>4 · Testing</strong>", "Verify the designed and coded security holds up against attack, before real attackers try.",
               "<strong>Dynamic analysis (DAST)</strong> · <strong>fuzz testing</strong> · penetration testing (often third-party) · risk-based &amp; security test plans · continuous integration testing"],
              ["<strong>5 · Release &amp; Maintenance</strong>", "The software now faces real users and attackers; security continues for its whole life.",
               "Secure configuration &amp; deployment (safe defaults, protected pipeline) · continuous monitoring · patch management (track components with an <strong>SBOM</strong>) · "
               "incident response plan · regression &amp; periodic security testing"]),
        tip("warn", "SAST vs DAST placement", "<strong>SAST</strong> reads source code, so it lives in <strong>Implementation</strong>. <strong>DAST</strong> probes the running "
            "application, so it lives in <strong>Testing</strong>. Mixing them up is a classic trap."),
        h3("Security training: the thread through every phase", "d"),
        table(["", "Training"],
              ["<strong>Who</strong>", "All developers, testers and technical team members, <strong>not just a security team</strong>."],
              ["<strong>What</strong>", "From basic threat awareness to in-depth secure-development skills for each role."],
              ["<strong>When</strong>", "At onboarding and <strong>refreshed regularly</strong>, because threats keep changing."]),
        p("Payoff: consistent secure practices across teams, fewer trivial vulnerabilities, and a security culture that scales."),
    ]),
    ("Methodologies", "Established Methodologies and Why Adopt a Secure SDLC", [
        p("You don't have to invent a Secure SDLC. Mature frameworks exist (studied in depth in Chapter 6):"),
        table(["Methodology", "In one line"],
              ["<strong>Microsoft SDL</strong>", "A <strong>prescriptive</strong> process of practices (training, threat modeling, SAST/DAST, incident response) Microsoft uses to build products securely."],
              ["<strong>McGraw's Touchpoints</strong>", "<strong>Seven touchpoints</strong> that attach security to standard artifacts: abuse cases, architectural risk analysis, code review and more."],
              ["<strong>SAFECode</strong>", "<strong>Industry-led</strong> fundamental practices, including guidance for agile and cloud."],
              ["<strong>SAMM &amp; BSIMM</strong>", "<strong>Descriptive maturity models</strong> that measure how mature an organization's practices are, so you can improve over time."]),
        h3("Six benefits of a Secure SDLC", "b"),
        table(["Benefit", "Why"],
              ["<strong>Higher security</strong>", "Continuous attention to vulnerabilities raises quality and lowers business risk."],
              ["<strong>Lower cost</strong>", "Catching flaws early avoids the 30–60× cost of fixing them in production."],
              ["<strong>Compliance</strong>", "Builds in a conscientious attitude to security laws and regulations."],
              ["<strong>Trust</strong>", "Customers see that their security is taken seriously."],
              ["<strong>Consistency</strong>", "Security approaches become uniform across teams and projects."],
              ["<strong>Better teams</strong>", "Developers get continuous training in secure practices."]),
    ]),
    ("Case Study", "Case Study: Equifax, 2017", [
        steps(("Known vulnerability", "A known flaw in an open-source web component (<strong>Apache Struts</strong>) had a <strong>patch available</strong>."),
              ("Patch not applied", "The patch was not applied everywhere in time."),
              ("Undetected movement", "Attackers exploited the gap and <strong>moved through the network for weeks</strong>."),
              ("Massive breach", "About <strong>147 million</strong> people's personal data was exposed; estimated cost <strong>well over $1 billion</strong> in settlements, fixes and lost trust.")),
        h3("The lifecycle lessons", "b"),
        table(["Lesson", "Phase it maps to"],
              ["<strong>Know your ingredients</strong>: an SBOM tells you instantly which apps use a flawed component.", "Release &amp; Maintenance"],
              ["<strong>Patch as maintenance</strong>: release and maintenance is a security phase, not the end.", "Release &amp; Maintenance"],
              ["<strong>Monitor</strong>: weeks of undetected access point to missing monitoring and response.", "Release &amp; Maintenance"]),
        tip("exam", "Use it in an essay", "Equifax is the go-to example that <strong>security does not end at release</strong>: a patch existed, but without an SBOM, "
            "patch management and monitoring, the organization neither fixed nor noticed the breach."),
    ]),
]

TIPS = [
    ("Policy vs mechanism", "Policy = WHAT must be true (only owners see balances). Mechanism = HOW it is enforced (login + per-request check)."),
    ("Minimize, never eliminate", "Risk = likelihood × impact. Security lowers risk to an acceptable level; the slide's tip is to write \"minimize risk\"."),
    ("The five-term chain", "A threat uses an exploit against a vulnerability; risk is how likely × how damaging; a control reduces the risk."),
    ("Software security ≠ security software", "Software security is how you build (a property of the product). Security software is a product you buy (antivirus)."),
    ("Trinity of trouble", "Complexity, connectivity, extensibility. All three rising together is why security can't be an afterthought."),
    ("Attack surface", "All points where data/commands get in or out, plus the code and data behind them, and even people. Hidden fields count."),
    ("Design is the critical phase", "Of the five SDLC phases, architecture & design is the single most critical: design flaws can never be fully fixed later."),
    ("Cost curve numbers", "1× requirements, 2× design, 10× implementation, 25× testing, 60× production: fixing early is 30–60× cheaper."),
]

QUICK = [
    ["Security", "The enforcement of policies through mechanisms over data and resources."],
    ["Policy / mechanism", "What is wanted (the goal) / the implementation that enforces it (the how)."],
    ["Confidentiality", "Only authorized people see information; encryption, access control, passwords."],
    ["Integrity", "Data accurate and trustworthy, no unauthorized change; hashing, checksums, signatures."],
    ["Availability", "Usable when authorized users need it; redundancy, backups, DDoS protection."],
    ["Threat", "A potential cause of harm (hacker, malware, flood)."],
    ["Vulnerability", "A weakness a threat can exploit (unpatched bug, weak password)."],
    ["Exploit", "The technique or code that takes advantage of a vulnerability."],
    ["Risk", "Likelihood of an attack × impact if it succeeds."],
    ["Control", "A safeguard that reduces risk (patch, encryption, firewall)."],
    ["Four myths", "Security is not absolute, not a destination, not static, and not a single purchase."],
    ["Risk levers", "Reduce likelihood, reduce impact, or accept/transfer (insurance)."],
    ["Controls by function", "Preventive (stop), detective (notice), corrective (recover)."],
    ["Controls by nature", "Administrative (policy, training), technical (firewall, crypto), physical (locks, guards)."],
    ["Software security", "Engineering software to keep working correctly under deliberate attack; how we build."],
    ["Security software", "A product whose job is security (antivirus, firewall, password manager)."],
    ["Trinity of trouble", "Complexity, connectivity, extensibility."],
    ["Weakest link figures", "~75% of attacks hit the application layer; 3 of 4 web apps have an exploitable weakness."],
    ["Three root causes", "Security is secondary, weakness in depth, lack of awareness and knowledge."],
    ["Threat actors", "Script kiddies, insiders, organized crime, nation-states, hacktivists, automated bots."],
    ["Security perimeter", "Border between protected assets and the outside world; dissolving (VPN, remote, web, cloud)."],
    ["Attack surface", "All points where data/commands enter or leave, plus guarding code, valuable data and people."],
    ["Defense in depth", "Layered, independent controls: network, host/OS, application, data."],
    ["Secure SDLC phases", "Requirements, architecture & design, implementation, testing, release & maintenance."],
    ["Cost of fixing", "1× req, 2× design, 10× impl, 25× test, 60× production (NIST, IBM, Gartner)."],
    ["Shift left", "Run each security check as early in the lifecycle as it can run."],
    ["Methodologies", "Microsoft SDL, McGraw's Touchpoints, SAFECode (prescriptive); SAMM, BSIMM (maturity)."],
    ["Equifax 2017", "Unpatched Apache Struts flaw, weeks undetected, ~147M records, >$1B; lessons: SBOM, patching, monitoring."],
]

BRANCHES = [
    ("Security Fundamentals", "The vocabulary the rest of the course is built on.", [
        ("Policy vs Mechanism", "Definition", "Security is the enforcement of <strong>policies</strong> (what) through <strong>mechanisms</strong> (how) over data and resources.",
         "House analogy: \"keep strangers out\" is the policy; the lock, fence and alarm are mechanisms."),
        ("CIA Triad", "Goals", "<strong>Confidentiality</strong> (only the authorized see it), <strong>integrity</strong> (accurate, unaltered), <strong>availability</strong> (usable when needed).",
         "One attack can break more than one goal at once."),
        ("Five Core Terms", "Vocabulary", "<strong>Threat</strong> (cause of harm), <strong>vulnerability</strong> (weakness), <strong>exploit</strong> (technique), <strong>risk</strong> (likelihood × impact), <strong>control</strong> (safeguard).",
         "A threat uses an exploit against a vulnerability; a control reduces the risk."),
        ("Four Myths", "Misconceptions", "Security is not absolute, not a destination, not static, and does not need a special budget or tool."),
    ]),
    ("Risk and Controls", "Security is really about managing risk.", [
        ("Risk Formula", "Formula", "Risk = likelihood of an attack × impact if it succeeds. Lower risk to an acceptable level; never \"eliminate\" it."),
        ("Three Levers", "Strategy", "Reduce likelihood (validation, patching, least privilege), reduce impact (encryption, backups, segmentation), accept or transfer (insurance)."),
        ("Controls by Function", "Classification", "<strong>Preventive</strong> stops, <strong>detective</strong> notices, <strong>corrective</strong> recovers."),
        ("Controls by Nature", "Classification", "<strong>Administrative</strong> (policies, training), <strong>technical</strong> (firewalls, crypto, auth), <strong>physical</strong> (locks, guards, cameras)."),
    ]),
    ("Software Security", "Why building secure software is hard.", [
        ("Software Security vs Security Software", "Distinction", "Software security is how we build software to resist attack; security software is a product whose job is security.",
         "Build it in; don't bolt it on."),
        ("Trinity of Trouble", "Trend", "Complexity, connectivity and extensibility all rise together, and so does risk."),
        ("Weakest Link", "Key Fact", "~75% of attacks target the application layer; 3 of 4 web apps have an exploitable weakness; many flaws are design flaws."),
        ("Three Root Causes", "Cause", "Security is a secondary concern; weakness in depth (huge stack); lack of awareness and knowledge."),
        ("People + Process", "Requirement", "Security-aware people (think like an attacker) plus adequate processes (requirements, design, coding, assurance, lifecycle)."),
    ]),
    ("Threat Actors", "Defenses should match the threats you actually face.", [
        ("Script Kiddies", "Actor", "Low skill, ready-made tools, thrills or vandalism."),
        ("Malicious Insiders", "Actor", "Abuse legitimate access; hard to detect."),
        ("Organized Crime", "Actor", "Skilled and profit-driven: ransomware, fraud, data theft."),
        ("Nation-States", "Actor", "Very well-resourced espionage and sabotage; advanced persistent threats."),
        ("Hacktivists and Bots", "Actor", "Hacktivists: ideology (defacement, leaks, DoS). Bots: worms and botnets exploiting at scale."),
    ]),
    ("What Are We Securing?", "Know the system's edges before defending it.", [
        ("Security Perimeter", "Concept", "Border between protected assets and the untrusted outside world. Dissolving due to VPNs, remote work, public web apps and cloud.",
         "Golden rule: trust nothing outside the perimeter; validate all incoming data."),
        ("Attack Surface", "Concept", "All points where data or commands get in or out, the code guarding them, valuable data, the code protecting it, and people.",
         "Smaller surface = safer: expose only what is needed."),
        ("Online Store Example", "Worked Example", "Entry points: forms, search, URL params, hidden fields, cookies, uploads, payment/admin APIs. Reduce: drop uploads, restrict admin API, validate hidden fields, HttpOnly + Secure cookies."),
        ("Defense in Depth", "Principle", "Layered independent controls: network, host/OS, application, data. If one layer fails, the next still stands."),
    ]),
    ("The Secure SDLC", "Security is not a phase; it runs through every phase.", [
        ("Five Phases", "Lifecycle", "Requirements → architecture &amp; design → implementation → testing → release &amp; maintenance (Chapters 2–6)."),
        ("Phase Activities", "Activities", "Abuse cases &amp; requirements → threat modeling &amp; secure design → secure coding &amp; SAST → DAST, fuzzing &amp; pen testing → monitoring, patching (SBOM) &amp; incident response.",
         "Architecture &amp; design is the single most critical phase."),
        ("Cost of Fixing", "Key Fact", "1× requirements, 2× design, 10× implementation, 25× testing, 60× production: early fixes are 30–60× cheaper."),
        ("Shift Left", "Practice", "Run each check as early as it can run: get started, mind the gap, prioritize and train, shift left and automate."),
        ("Methodologies and Benefits", "Frameworks", "Microsoft SDL, McGraw's Touchpoints, SAFECode, SAMM/BSIMM. Benefits: higher security, lower cost, compliance, trust, consistency, better teams."),
        ("Equifax 2017", "Case Study", "Unpatched Apache Struts flaw, weeks of undetected access, ~147M people, >$1B. Lessons: SBOM, patch as maintenance, monitor."),
    ]),
]

QUIZ = {
    "mcq": [
        ("\"Only the account owner may view their balance\" is an example of a security:",
         ["Policy", "Mechanism", "Exploit", "Control type"], 0,
         "A policy states what we want to be true, independent of how it is achieved. The login check that enforces it is the mechanism.", "Policy vs mechanism"),
        ("Which goal of the CIA triad is protected mainly by hashing, checksums and digital signatures?",
         ["Confidentiality", "Integrity", "Availability", "Accountability"], 1,
         "Hashing, checksums and digital signatures detect unauthorized change, which protects integrity.", "CIA triad"),
        ("An unpatched bug in a web server is best classified as a:",
         ["Threat", "Exploit", "Vulnerability", "Control"], 2,
         "A vulnerability is a weakness a threat can exploit. The person or malware using it is the threat; the code that abuses it is the exploit.", "Vocabulary"),
        ("According to the slides, what is the correct goal of security work?",
         ["Eliminate every risk", "Lower risk to an acceptable level", "Buy the best security product", "Finish security before release"], 1,
         "Risk can't be made zero; the goal is to lower it to a level the organization can accept, where more protection costs more than the harm it prevents.", "Risk"),
        ("Logging, monitoring and intrusion detection are examples of which control function?",
         ["Preventive", "Corrective", "Administrative", "Detective"], 3,
         "Detective controls notice an attack in progress or after it happens.", "Controls"),
        ("Background checks and security training are which kind of control by nature?",
         ["Technical", "Physical", "Administrative", "Corrective"], 2,
         "Administrative controls are policies, procedures, training and background checks.", "Controls"),
        ("Which statement best describes software security?",
         ["Installing antivirus software on every company server", "Building software that keeps working correctly under attack", "Buying a firewall that protects the network edge", "Adding a password manager feature to the product"], 1,
         "Software security is how we build software so it resists deliberate attack; antivirus, firewalls and password managers are security software.", "Software security"),
        ("Which of the following is NOT part of the \"trinity of trouble\"?",
         ["Complexity", "Connectivity", "Extensibility", "Confidentiality"], 3,
         "The trinity of trouble is complexity, connectivity and extensibility. Confidentiality is a CIA goal.", "Trinity of trouble"),
        ("A skilled group runs ransomware campaigns and sells stolen data. Which threat actor fits best?",
         ["Hacktivists", "Organized crime", "Script kiddies", "Nation-states"], 1,
         "Organized crime is skilled and profit-driven: ransomware, fraud and data theft for sale.", "Threat actors"),
        ("Which phase do the slides call the single most critical phase for security?",
         ["Requirements", "Implementation", "Architecture and design", "Release and maintenance"], 2,
         "Good design decisions guide later phases, and design flaws can never be fully fixed later.", "Secure SDLC"),
        ("Static analysis (SAST) belongs mainly to which Secure SDLC phase?",
         ["Implementation", "Requirements", "Testing", "Release and maintenance"], 0,
         "SAST scans source code without running it, so it sits in implementation; DAST probes the running app in testing.", "Phase activities"),
        ("On the slides' cost chart, how much does a flaw found in production cost relative to one found in requirements?",
         ["2×", "10×", "25×", "60×"], 3,
         "The chart shows 1× requirements, 2× design, 10× implementation, 25× testing and 60× production.", "Cost of fixing"),
        ("Which lesson from the Equifax 2017 breach do the slides link to the SBOM?",
         ["Encrypt all traffic between users and servers", "Know which apps use a flawed component", "Write abuse cases before every release", "Train help-desk staff on phishing calls"], 1,
         "An SBOM (software bill of materials) tells you instantly which applications use a flawed component such as Apache Struts.", "Case study"),
    ],
    "tf": [
        ("One attack can break more than one goal of the CIA triad at once.", True, "The slide warns that a single attack can hit several goals, so keep all three in mind.", "CIA triad"),
        ("Bolting a security product onto insecure code makes the code secure.", False, "Security software does not fix insecure code; security must be built in.", "Software security"),
        ("Many software vulnerabilities are design flaws, not just coding bugs.", True, "The weakest-link slide says many vulnerabilities are design flaws.", "Weakest link"),
        ("Hidden form fields are safe from attackers because users cannot see them.", False, "Hidden fields, cookies and headers are all attacker-controllable input.", "Attack surface"),
        ("A smaller attack surface is generally safer.", True, "Fewer exposed entry points give attackers fewer chances; attack-surface reduction is a core strategy.", "Attack surface"),
        ("In the Secure SDLC, security is handled as a separate final phase before release.", False, "Security is not a phase; the Secure SDLC weaves it through every phase.", "Secure SDLC"),
        ("Security training should be given only to the dedicated security team.", False, "Training covers all developers, testers and technical team members.", "Training"),
        ("SAMM and BSIMM are maturity models that measure how mature an organization's security practices are.", True, "The slides list SAMM and BSIMM as descriptive maturity models.", "Methodologies"),
    ],
    "fill": [
        ("Security is the enforcement of policies through ________ over data and resources.", "mechanisms", ["mechanism"], "Policy is the what; mechanisms are the how.", "Fundamentals"),
        ("Risk = likelihood of an attack × ________ if it succeeds.", "impact", ["impact"], "The slide's risk formula.", "Risk"),
        ("The set of all points where an attacker could get data or commands in or out is the attack ________.", "surface", ["surface"], "Attack surface definition.", "Attack surface"),
        ("Layering several independent controls so one failure is not fatal is called defense in ________.", "depth", ["depth"], "Defense in depth.", "Defense in depth"),
        ("Starting each security check as early in the lifecycle as it can run is called shifting ________.", "left", ["left"], "Shift left.", "Shift left"),
    ],
    "match": [
        ("Match each term to its definition.", "Vocabulary", [
            ("Threat", "A potential cause of harm"),
            ("Vulnerability", "A weakness that can be exploited"),
            ("Exploit", "The technique that abuses a weakness"),
            ("Risk", "Likelihood multiplied by impact"),
            ("Control", "A safeguard that reduces risk"),
        ]),
        ("Match each Secure SDLC phase to its signature security activity.", "Secure SDLC", [
            ("Requirements", "Abuse cases and security requirements"),
            ("Architecture and design", "Threat modeling"),
            ("Implementation", "Secure coding and static analysis"),
            ("Testing", "Dynamic analysis and fuzzing"),
            ("Release and maintenance", "Monitoring and incident response"),
        ]),
    ],
    "short": [
        ("Distinguish a security policy from a security mechanism, giving one example of each.",
         ["what", "how", "policy", "mechanism", "enforce"],
         "A policy states what we want to be true, independent of how (e.g. only the account owner may view their balance). A mechanism is the concrete implementation that enforces it (e.g. a password login plus a check on every request).",
         "Policy vs mechanism"),
        ("Using the cost-of-fixing argument, justify shifting security left in the SDLC.",
         ["cost", "early", "production", "design", "60"],
         "Fixing a flaw costs about 1× in requirements, 2× in design, 10× in implementation, 25× in testing and 60× in production, so a flaw fixed in design is 30–60× cheaper. Late fixes may require re-architecting, ripple through code, tests and deployed systems, and a breach adds brand damage. So each check should run as early as it can.",
         "Shift left"),
        ("Scenario: an online store exposes a review-image upload, an admin API reachable from the Internet, and hidden price fields. Identify the attack-surface problem and give two ways to reduce it.",
         ["entry", "surface", "remove", "restrict", "validate", "hidden"],
         "Each of these is an entry point that enlarges the attack surface. Reduce it by removing the upload if reviews don't need it, restricting the admin API to the internal network, and validating every field on the server, including hidden ones (also disable unused endpoints and mark cookies HttpOnly and Secure).",
         "Attack surface"),
    ],
}
