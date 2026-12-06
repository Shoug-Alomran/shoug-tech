"""CYS403 Chapter 8 content, built by scripts/build_cys403_study_tools.py (added with scripts/add_cys403_chapter.py)."""
from cys403_study.blocks import defs, flow, h3, key, mnemonic, p, steps, table, tip, ul, vs

NUMBER = 8
TITLE = "Risk Profiling"
SLUG = "risk-profiling"
SUMMARY = "risk sensitivity and how to rate it, risk appetite, tolerance, capacity and threshold, the ALARP regions, the security risk profile and the architecture risk analysis process, and risk preferences (averse, neutral, loving)."
HOOK = "How Much Risk Can We Take?"
GRADIENT = "Risk Profiling"
SUB = "Before any risk assessment, know your resources: how sensitive each one is, how much risk the organization wants, can bear and will accept, and how a security risk profile captures all of that independently of any particular threat."
CHIPS = ["Risk Sensitivity", "Appetite · Tolerance · Capacity", "Risk Threshold", "ALARP", "Risk Profile", "Risk Preferences"]

SECTIONS = [
    ("Recall", "Where Chapter 8 Fits", [
        p("Chapter 8 serves <strong>CLO 2</strong>: synthesize the principles of cyber security risk management and a framework of components: identification, protection, detection, response and recovery."),
        p("Quick recall from risk mitigation (Chapter 7): of the four techniques (accept, avoid, transfer, reduce), <strong>risk acceptance depends on risk appetite</strong>. This chapter defines that appetite precisely, along with the related terms."),
        p("Covered here: <strong>risk sensitivity</strong>, <strong>risk profile</strong>, <strong>risk capacity</strong> and <strong>risk appetite</strong> (plus tolerance, threshold and risk preferences)."),
    ]),
    ("Sensitivity", "Risk Sensitivity", [
        p("Are all resources equally important? No, and a risk manager determines their importance through <strong>risk sensitivity analysis</strong>."),
        defs(("Risk sensitivity", "The measure of a resource's <strong>importance to the organization</strong>: a <strong>relative measurement of the resource's tolerance for risk exposures</strong>, similar to an evaluation of criticality, <strong>independent of any particular threat or vulnerability</strong>.")),
        p("A resource's sensitivity should reflect the <strong>potential impact of a compromise</strong> to the organization for that class of resource. Gather at least this information for each resource or class:"),
        table(["Information to gather", "Why it matters"],
              ["General description", "What the resource is"],
              ["Function and features", "What it does for the business"],
              ["<strong>Information classification</strong>", "How sensitive the data it holds or processes is"],
              ["<strong>Criticality to organization</strong>", "What happens to the business if it fails"],
              ["Applicable regulations", "Legal obligations attached to it"],
              ["User community", "Who uses it and how widely"]),
        tip("exam", "Independent of threats", "Sensitivity describes the <em>resource</em>, not the threats against it. It is rated before you look at any threat or vulnerability."),
    ]),
    ("Scale", "Rating Sensitivity: the Qualitative Scale", [
        table(["Level", "Criteria (Table 4.2)"],
              ["<strong>Low</strong>", "A compromise would be <strong>limited and generally acceptable</strong>: minimal monetary, productivity or reputational losses; only minimal impact on normal operations."],
              ["<strong>Moderate</strong>", "A compromise would be <strong>marginally acceptable</strong>: certain monetary, productivity or reputational losses; operations noticeably impaired, possibly including breaches of contractual obligations."],
              ["<strong>High</strong>", "A compromise would be <strong>unacceptable</strong>: significant losses; the ability to continue normal operations greatly impaired, possibly noncompliance with legal or regulatory requirements or loss of public confidence."]),
        h3("Example: rough classes are not enough", "b"),
        p("Roughly assigning <strong>printers low</strong>, <strong>PCs moderate</strong> and <strong>servers high</strong> sensitivity is not enough: you must know the <strong>data class and purpose of each asset</strong>. A printer in the <strong>Human Resources</strong> department has a higher sensitivity for confidentiality than the general network printer; a <strong>drug research server</strong> is high while the <strong>printer in the mail room</strong> is low."),
    ]),
    ("Definitions", "Appetite, Tolerance, Capacity and Threshold", [
        defs(("Risk appetite", "The <strong>amount and type of risk</strong> an organization is <strong>willing to pursue or retain</strong>."),
             ("Risk tolerance", "The organization's or stakeholder's <strong>readiness to bear the risk after risk treatment</strong> in order to achieve its objectives; for a resource, an <strong>acceptable range of risk exposure</strong>."),
             ("Risk capacity", "The <strong>maximum amount of risk</strong> an organization is <strong>able</strong> to tolerate."),
             ("Risk threshold", "The <strong>maximum amount of risk</strong> an organization or individual is <strong>willing to accept</strong>.")),
        p("<strong>The risk threshold is always inversely proportional to the risk sensitivity level</strong>: if you have a high sensitivity to risk, you should have a low threshold for risk."),
        table(["Information resource", "Risk sensitivity", "Risk tolerance", "Risk threshold"],
              ["Drug research server", "High", "Negligible–Low", "Low"],
              ["Printer in mail room", "Low", "Negligible–High", "High"]),
        p("The slide's probability × impact matrix shows the same idea: risk levels range from very low to critical as probability and impact rise, and the tolerance for a resource is the acceptable band within that grid."),
        mnemonic("Want · Bear · Able · Max", f"{key('Appetite = what we want to take')}; {key('Tolerance = what we will bear after treatment')}; {key('Capacity = the most we are able to absorb')}; {key('Threshold = the most we accept')}."),
        tip("warn", "Inverse relationship", "High sensitivity → low threshold. Exams often flip it: a highly sensitive server does NOT get a high threshold."),
    ]),
    ("ALARP", "Risk Tolerance and Threshold: the ALARP Diagram", [
        p("The diagram stacks three regions by level of risk, with risk magnitude widening upwards:"),
        table(["Region", "Meaning", "Boundary"],
              ["<strong>Intolerable region</strong>", "Risk cannot be justified except in extraordinary circumstances", "Above <strong>risk capacity</strong>"],
              ["<strong>ALARP</strong> (As Low As Reasonably Practicable)", "Tolerable only if further reduction is impracticable, or its cost is grossly disproportionate to (or would exceed) the improvement gained", "The band of <strong>risk tolerance</strong>"],
              ["<strong>Broadly acceptable region</strong>", "Necessary only to maintain assurance that the risk stays at this level", "Within <strong>risk appetite</strong>"]),
        flow("Appetite (broadly acceptable)", "Tolerance (ALARP)", "Capacity (limit of intolerable)"),
        tip("exam", "Order from low to high", "Appetite ≤ tolerance ≤ capacity. Above capacity is the intolerable region."),
    ]),
    ("Profile", "The Security Risk Profile", [
        p("<strong>Before conducting any risk assessment, understand the system.</strong> A <strong>security risk profile</strong> gathers information about the resource to help <strong>rate its sensitivity to security risks</strong>, considered <strong>independently of any particular threats or vulnerabilities</strong> for that asset."),
        h3("Where profiling fits: the security architecture risk analysis process", "b"),
        steps(("System profiling", "Identify information flows and rate risk sensitivity (architect)."),
              ("Requirements", "Determine baseline security levels and enhancements (architect)."),
              ("Control selection", "Select security controls (architect)."),
              ("Risk exposure analysis (optional)", "Calculate current risk exposure for flows (information security)."),
              ("Control validation", "Validate control design and placement; if it fails, return to step 2 (information security)."),
              ("Document", "Document risk decisions, including exceptions (architect and information security)."),
              ("Implement", "Implement the system with the specified controls (resource custodian)."),
              ("Assessment", "Test that actual risk exposure matches the documented levels (information security)."),
              ("Monitoring and audit", "Track changes that may affect the risk profile and audit regularly (business owner and information security).")),
        tip("info", "Profiling comes first", "System profiling is step 1: everything after it (requirements, controls, validation) depends on the sensitivity rating it produces."),
    ]),
    ("Preferences", "Risk Preferences", [
        p("People and organizations differ in their preference toward risk:"),
        table(["Preference", "Meaning"],
              ["<strong>Risk averse</strong>", "Prefers <strong>lower returns with known risks</strong> rather than higher returns with unknown risks"],
              ["<strong>Risk neutral</strong>", "<strong>Indifferent to risk</strong> when making an investment decision"],
              ["<strong>Risk loving</strong> (risk seeking)", "Has a <strong>preference for risk</strong>"]),
        tip("info", "Link to appetite", "A risk-averse organization has a small appetite and accepts few risks; a risk-loving one accepts more in pursuit of higher returns."),
    ]),
]

TIPS = [
    ("Risk sensitivity", "A resource's importance: its relative tolerance for risk exposure, independent of any threat or vulnerability."),
    ("What to gather", "Description, function and features, information classification, criticality, regulations, user community."),
    ("Sensitivity scale", "Low = limited and acceptable; moderate = marginally acceptable; high = unacceptable (operations greatly impaired, legal noncompliance, loss of confidence)."),
    ("Four terms", "Appetite = willing to pursue/retain; tolerance = readiness to bear after treatment; capacity = maximum able to tolerate; threshold = maximum willing to accept."),
    ("Threshold vs sensitivity", "Inversely proportional: high sensitivity → low threshold (drug research server); low sensitivity → high threshold (mail-room printer)."),
    ("ALARP", "Broadly acceptable (appetite) < ALARP (tolerance) < intolerable (above capacity)."),
    ("Risk profile", "Gathers information to rate a resource's sensitivity before any RA; system profiling is step 1 of the architecture risk analysis."),
    ("Risk preferences", "Averse (known risks, lower returns), neutral (indifferent), loving (prefers risk)."),
]

QUICK = [
    ["Risk sensitivity", "Relative measure of a resource's tolerance for risk exposure; independent of threats."],
    ["Sensitivity inputs", "Description, function, information classification, criticality, regulations, user community."],
    ["Low sensitivity", "Compromise limited and generally acceptable."],
    ["Moderate sensitivity", "Compromise marginally acceptable; operations noticeably impaired."],
    ["High sensitivity", "Compromise unacceptable; operations greatly impaired, possible noncompliance."],
    ["Risk appetite", "Amount and type of risk an organization is willing to pursue or retain."],
    ["Risk tolerance", "Readiness to bear risk after treatment; acceptable range of exposure."],
    ["Risk capacity", "Maximum risk the organization is able to tolerate."],
    ["Risk threshold", "Maximum risk an organization or individual is willing to accept."],
    ["Threshold rule", "Inversely proportional to sensitivity."],
    ["ALARP", "As Low As Reasonably Practicable: the tolerance band between acceptable and intolerable."],
    ["Intolerable region", "Above risk capacity; justified only in extraordinary circumstances."],
    ["Security risk profile", "Information gathered to rate a resource's sensitivity before an RA."],
    ["System profiling", "Step 1 of the architecture risk analysis: information flows and sensitivity."],
    ["Risk averse", "Prefers lower returns with known risks."],
    ["Risk neutral", "Indifferent to risk in investment decisions."],
    ["Risk loving", "Has a preference for risk."],
]

BRANCHES = [
    ("Risk Sensitivity", "How important is each resource?", [
        ("Definition", "Concept", "Relative measurement of a resource's tolerance for risk exposures, like criticality, independent of any threat or vulnerability."),
        ("Information to Gather", "Checklist", "General description, function and features, information classification, criticality, applicable regulations, user community."),
        ("Qualitative Scale", "Scale", "Low (limited, acceptable), moderate (marginally acceptable), high (unacceptable; operations greatly impaired)."),
        ("Example", "Example", "Printers low, PCs moderate, servers high is not enough: an HR printer is more sensitive than the general printer; a drug research server is high."),
    ]),
    ("Risk Levels", "Appetite, tolerance, capacity, threshold.", [
        ("Risk Appetite", "Term", "The amount and type of risk the organization is willing to pursue or retain."),
        ("Risk Tolerance", "Term", "Readiness to bear risk after treatment; the acceptable range of exposure for a resource."),
        ("Risk Capacity", "Term", "The maximum amount of risk the organization is able to tolerate."),
        ("Risk Threshold", "Term", "The maximum risk willing to be accepted; inversely proportional to sensitivity."),
    ]),
    ("ALARP Regions", "", [
        ("Broadly Acceptable", "Region", "Within risk appetite; only maintain assurance that risk stays at this level."),
        ("ALARP", "Region", "Within risk tolerance; tolerable only if further reduction is impracticable or grossly disproportionate in cost."),
        ("Intolerable", "Region", "Above risk capacity; cannot be justified except in extraordinary circumstances."),
    ]),
    ("Risk Profile", "", [
        ("Security Risk Profile", "Concept", "Information about a resource used to rate its sensitivity, before any RA and independent of threats."),
        ("Architecture Risk Analysis", "Process", "System profiling, requirements, control selection, risk exposure analysis, control validation, document, implement, assess, monitor and audit."),
    ]),
    ("Risk Preferences", "", [
        ("Risk Averse", "Preference", "Lower returns with known risks rather than higher returns with unknown risks."),
        ("Risk Neutral", "Preference", "Indifferent to risk when making an investment decision."),
        ("Risk Loving", "Preference", "Has a preference for risk."),
    ]),
]

QUIZ = {
    "mcq": [
        ("Risk sensitivity is best described as a resource's:",
         ["Exposure to one specific threat", "Relative importance and tolerance for risk", "Annualized loss expectancy", "Number of known vulnerabilities in its systems"], 1,
         "Sensitivity is a relative measure of the resource's tolerance for risk, independent of threats or vulnerabilities.", "Sensitivity"),
        ("The maximum amount of risk an organization is ABLE to tolerate is its risk:",
         ["Appetite", "Threshold", "Capacity", "Tolerance"], 2, "Capacity is the maximum the organization is able to tolerate.", "Definitions"),
        ("In this chapter, the amount and type of risk an organization is willing to pursue or retain is its risk:",
         ["Capacity", "Appetite", "Sensitivity", "Threshold"], 1, "That is the definition of risk appetite.", "Definitions"),
        ("A resource has HIGH risk sensitivity. Its risk threshold should be:",
         ["Low", "High", "Equal to its capacity", "Unrelated to sensitivity"], 0,
         "The threshold is inversely proportional to sensitivity.", "Definitions"),
        ("On the sensitivity scale, a compromise that is marginally acceptable and noticeably impairs operations is rated:",
         ["Low", "Moderate", "High", "Critical"], 1, "Moderate = marginally acceptable, noticeable impairment.", "Scale"),
        ("In the ALARP diagram, the band between broadly acceptable and intolerable corresponds to risk:",
         ["Appetite", "Capacity", "Tolerance", "Sensitivity"], 2, "ALARP is the tolerance band; appetite is broadly acceptable, capacity bounds the intolerable region.", "ALARP"),
        ("Which is the FIRST step of the security architecture risk analysis process?",
         ["Control selection", "System profiling", "Control validation", "Monitoring and audit"], 1,
         "System profiling (information flows and sensitivity) comes first.", "Profile"),
        ("An organization prefers lower returns with known risks over higher returns with unknown risks. It is:",
         ["Risk neutral", "Risk loving", "Risk averse", "Risk tolerant"], 2, "That is the definition of risk averse.", "Preferences"),
    ],
    "tf": [
        ("Risk sensitivity is rated independently of any particular threat or vulnerability.", True, "The definition says so explicitly.", "Sensitivity"),
        ("Assigning every printer a low sensitivity is enough for a sensitivity analysis.", False, "You must know each asset's data class and purpose; an HR printer is more sensitive.", "Scale"),
        ("Risk acceptance depends on risk appetite.", True, "Quick recall from risk mitigation.", "Recall"),
        ("Risk in the intolerable region can be justified in ordinary circumstances.", False, "It cannot be justified except in extraordinary circumstances.", "ALARP"),
        ("A security risk profile is built after the risk assessment is finished.", False, "It is built before any RA, to understand the system.", "Profile"),
        ("A risk-neutral organization is indifferent to risk when making investment decisions.", True, "That is the slide's definition.", "Preferences"),
    ],
    "fill": [
        ("ALARP stands for As Low As ________ Practicable.", "Reasonably", ["reasonably"], "As Low As Reasonably Practicable.", "ALARP"),
        ("The risk threshold is always ________ proportional to the risk sensitivity level.", "inversely", ["inverse"], "High sensitivity means a low threshold.", "Definitions"),
        ("Risk ________ is the readiness to bear the risk after risk treatment.", "tolerance", ["tolerance"], "Risk tolerance.", "Definitions"),
    ],
    "match": [
        ("Match each term to its definition.", "Definitions", [
            ("Risk appetite", "Risk the organization is willing to pursue or retain"),
            ("Risk capacity", "Maximum risk the organization is able to tolerate"),
            ("Risk tolerance", "Readiness to bear risk after treatment"),
            ("Risk threshold", "Maximum risk an organization is willing to accept"),
            ("Risk sensitivity", "Relative measure of a resource's importance"),
        ]),
        ("Match each resource to its likely sensitivity.", "Scale", [
            ("Drug research server", "High"),
            ("Printer in the mail room", "Low"),
            ("Ordinary office PC", "Moderate"),
        ]),
    ],
    "short": [
        ("List four pieces of information you should gather about a resource to rate its risk sensitivity.",
         ["description", "function", "classification", "criticality", "regulations", "user community"],
         "Any four of: general description, function and features, information classification, criticality to the organization, applicable regulations, user community.",
         "Sensitivity"),
        ("Scenario: the drug research server and the mail-room printer are both being profiled. Compare their risk sensitivity, tolerance and threshold, and explain the rule that links sensitivity and threshold.",
         ["high", "low", "negligible", "threshold", "inversely"],
         "The drug research server has high sensitivity, a negligible–low tolerance and a low threshold; the mail-room printer has low sensitivity, a negligible–high tolerance and a high threshold. The threshold is inversely proportional to sensitivity: the more sensitive the resource, the less risk is accepted for it.",
         "Definitions"),
        ("Explain the three regions of the ALARP diagram and which risk level bounds each.",
         ["broadly acceptable", "appetite", "alarp", "tolerance", "intolerable", "capacity"],
         "Broadly acceptable region: within risk appetite; only maintain assurance the risk stays there. ALARP region: within risk tolerance; tolerable only if further reduction is impracticable or its cost grossly disproportionate to the improvement. Intolerable region: above risk capacity; cannot be justified except in extraordinary circumstances.",
         "ALARP"),
    ],
}
