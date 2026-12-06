"""Slide diagrams shown inside the CYS403 breakdowns.

chapter -> [(slide page, crop box, section number, caption)]
The crop box is (left, top, right, bottom) as fractions of the slide; it keeps the
title and the university footer band out, and extract_cys403_figures.py trims the
white margin left over. Section numbers are 1-based positions in chNN.SECTIONS.

    python3 scripts/extract_cys403_figures.py      # render + crop into figures/
    python3 scripts/build_cys403_study_tools.py    # place them in the pages
"""

FIGURES = {
    1: [
        (5, (.55, .28, 1, .9), 1, "IT's business focus: business requirements drive IT resources and processes, which deliver the organisation's information (adapted from COBIT)."),
        (10, (.47, .22, 1, .9), 2, "Risk IT, Val IT and COBIT overlap: risk management, value management and IT process management meet around IT-related events."),
        (11, (.45, .22, .97, .9), 2, "Where IT risk fits in: existing frameworks were either generic enterprise-risk or IT-security oriented, leaving the gap Risk IT fills."),
        (13, (.02, .22, .98, .9), 3, "The business-driven security lifecycle: a security strategy that aligns with business needs."),
        (14, (.03, .03, .97, .9), 3, "IT security requirements structure: corporate governance at the top, security solutions at the base."),
        (17, (.55, .28, 1, .9), 4, "Cybersecurity management spans people, process and technology."),
        (18, (.38, .27, .98, .9), 4, "Strategic policies and frameworks feed the tactical guidelines, baselines and procedures."),
        (19, (0, .45, .98, .9), 4, "Governance (evaluate, direct, monitor) versus management (plan, build, run, monitor)."),
        (20, (0, .03, 1, .9), 4, "Where the CISO and CRO sit in the organisation chart."),
        (23, (.02, .2, .98, .9), 5, "The policy environment: regulations, laws, goals, objectives and shareholder interests shape the overarching policy."),
        (24, (.08, .25, .95, .9), 5, "Policy hierarchy: the overarching policy drives functional policies, carried out through standards, baselines, procedures and guidelines."),
        (26, (.6, .35, .95, .9), 6, "The four supporting documents: standards, procedures, baselines and guidelines."),
        (33, (.05, .22, .99, .9), 8, "Governance, risk and compliance as one continuous cycle."),
    ],
    2: [
        (7, (0, .2, .95, .9), 1, "Risk lives where threats meet the vulnerabilities in your assets."),
        (14, (.02, .2, .98, .9), 2, "A threat agent gives rise to a threat that exploits a vulnerability, creating risk to an asset that safeguards counter."),
        (15, (.02, .18, 1, .9), 2, "Risk management concept flow: owners, safeguards, vulnerabilities, threat agents, threats, risk and assets."),
        (11, (.6, .35, 1, .9), 3, "Controls filter risk down; whatever drips through is residual risk."),
        (21, (0, .15, 1, .9), 4, "The risk equation, and the activities under assessment, mitigation and evaluation."),
        (20, (.02, .02, .98, .9), 5, "The components of risk management: identification, assessment and control."),
        (46, (.05, .15, .95, .9), 6, "The risk management process: identify, assess, control, review."),
        (27, (0, .2, 1, .9), 6, "A sample risk register."),
        (32, (0, .2, 1, .9), 7, "Worked quantitative example: asset value and exposure factor give SLE, ARO gives ALE, then the control's cost/benefit."),
        (38, (.05, .05, .95, .9), 8, "Techniques used in qualitative and quantitative risk analysis."),
        (36, (.02, .2, 1, .9), 8, "AS/NZS 4360 risk levels: likelihood against consequence."),
        (39, (.1, .22, .95, .9), 8, "Quantitative versus qualitative risk analysis compared."),
    ],
    3: [
        (3, (.1, .05, .95, .9), 1, "Common types of attack against an organisation's systems."),
        (6, (.05, .12, 1, .9), 1, "The seven IT infrastructure domains threats can come from (Kim and Solomon)."),
        (7, (0, .15, 1, .9), 2, "Threats against the network, the host and the application."),
        (26, (.05, .2, .95, .9), 7, "STRIDE: the question each threat category asks."),
        (27, (.02, .2, .98, .9), 7, "Each STRIDE threat mapped to the security property it violates."),
        (29, (.1, .15, .95, .9), 8, "The seven stages of PASTA."),
        (30, (.4, .6, 1, .9), 8, "LINDDUN's six steps, from the problem space to the solution space."),
        (34, (.02, .2, .98, .9), 8, "CVSS v3.0 base score metrics."),
        (36, (.05, .3, .98, .9), 8, "Attack tree in graph notation: the goal \"read file\" decomposed into approaches."),
        (44, (.1, .05, .95, .9), 9, "Quantitative TMM: a component attack tree, then CVSS scores for its nodes."),
        (48, (.05, .15, .98, .9), 9, "The OCTAVE process in three phases."),
        (49, (.02, .2, .95, .9), 10, "The five DREAD rating questions."),
        (50, (.02, .14, .98, .9), 10, "DREAD scoring example: cookie theft by eavesdropping versus XSS."),
    ],
    4: [
        (6, (.58, .25, 1, .9), 1, "The risk management cycle."),
        (7, (.1, .18, .9, .9), 3, "Risk management action points: from threat source to acceptance or control."),
        (9, (.1, .19, .9, .9), 3, "The risk identification process, top to bottom."),
        (11, (.02, .2, .98, .9), 4, "IT system components mapped to risk management components."),
        (19, (.08, .05, .9, .9), 5, "An example classification of information assets."),
        (22, (.02, .22, .98, .9), 6, "Weighted criteria analysis for valuing assets."),
        (24, (.18, .4, .98, .9), 7, "Threats ranked by weighted score."),
        (25, (.05, .15, .9, .9), 7, "Vulnerability assessment: each threat with its possible vulnerabilities."),
        (27, (.05, .25, .95, .9), 7, "Summary of threat and vulnerability analysis."),
        (29, (.05, .2, .95, .9), 8, "The TVA worksheet: assets across the top, threats down the side."),
    ],
    5: [
        (25, (.02, .2, .98, .9), 6, "Probability and impact scales."),
        (26, (.05, .2, .98, .9), 6, "Probability versus impact matrix."),
        (27, (.1, .35, .95, .9), 6, "Qualitative survey results: risk level = probability x impact."),
        (36, (0, .2, 1, .9), 8, "A ranked risk worksheet."),
        (37, (0, .05, 1, .9), 8, "The deliverables of risk identification and what each is for."),
        (38, (.02, .05, .98, .9), 8, "Where the process stands: identification and assessment done, risk control next."),
    ],
    6: [
        (4, (.02, .2, .98, .9), 2, "Operational characteristics and system mission for an email server."),
        (14, (.1, .02, .9, .9), 8, "Control classes and their control families."),
    ],
    7: [
        (5, (.08, .2, .75, .9), 3, "The four ways to handle a risk: reduce, transfer, accept or avoid."),
        (8, (.5, .3, .92, .9), 5, "The project triangle: time, cost and scope/quality pull against each other."),
        (9, (.25, .18, .95, .9), 6, "The risk mitigation cycle: assess risk, decision support (ranked risk list, POAM), implement controls, measure effectiveness."),
        (11, (.38, 0, .98, .91), 7, "COBIT: business and governance objectives, the information criteria and IT resources, and the four domains with their processes."),
        (34, (.5, .2, .82, .8), 16, "The four objectives of a BIA, with input from owners and experts."),
        (35, (.03, .33, .99, .8), 16, "From web server functions to critical business functions, by interviewing experts and stakeholders."),
        (37, (0, .29, 1, .95), 16, "Critical impact levels with their MAO, and the MAO and impact of specific resources."),
        (39, (.78, .17, 1, .9), 16, "RPO looks back from the incident to the last usable data; RTO runs forward to recovery."),
    ],
    8: [
        (7, (.39, .48, .99, .89), 2, "Risk sensitivity levels from very low to high, with two example resources: a drug research server (high) and a mail-room printer (low)."),
        (9, (.17, .22, .79, .89), 3, "Table 4.2: the qualitative risk sensitivity scale with criteria for low, moderate and high."),
        (11, (.22, .57, .82, .81), 4, "A probability × impact matrix: the acceptable range of risk exposure for a resource."),
        (12, (.39, .62, .95, .88), 4, "Table 4.1: risk sensitivity, tolerance range and threshold for two example resources."),
        (13, (.19, .21, .96, .89), 5, "The ALARP diagram: intolerable, ALARP and broadly acceptable regions mapped to risk capacity, tolerance and appetite."),
        (15, (.35, .03, .97, .95), 6, "The nine-step security architecture risk analysis process, with the owner of each step."),
    ],
    9: [
        (5, (.31, .3, .92, .85), 2, "The framework of information security governance: direct, monitor, evaluate and report between executives, managers, auditors and stakeholders."),
        (23, (.07, .02, .48, .92), 7, "Figure 5-6: BS 7799:2 major process steps around the Plan, Do, Check, Act cycle."),
        (28, (.05, .19, .57, .93), 8, "NIST SP 800-14 general information system security practices and their sub-practices."),
        (33, (.16, .39, .95, .86), 10, "Spheres of security: the sphere of use and the sphere of protection, with technology and people controls."),
        (35, (.09, .11, .93, .68), 10, "Figure 5-9: defense in depth, with filtering routers, a dual-homed host, host IDPS and network IDS."),
    ],
    10: [
        (34, (.1, .19, .68, .92), 8, "A computer incident reporting form: general incident information and initial detection details."),
    ],
    11: [
        (9, (.05, .2, .94, .75), 2, "Figure 3-1: contingency planning and its components, incident response, disaster recovery and business continuity, informed by the BIA."),
        (12, (.07, .2, .92, .93), 4, "Figure 3-3: a denial-of-service attack is an incident; a distributed attack from zombies may be classified as a disaster."),
        (23, (.08, .2, .92, .96), 7, "Figure 3-4: disaster recovery reestablishes operations at the primary site while business continuity moves operations to an alternate site."),
        (24, (.07, .2, .9, .95), 7, "Figure 3-5: the contingency plan implementation timeline from IRP to DRP to BCP."),
        (26, (.08, .2, .92, .95), 7, "Figure 3-6: the major tasks in BIA, incident response, disaster recovery and business continuity planning."),
        (30, (.05, .2, .94, .96), 8, "Figure 3-8: a single contingency plan format in one binder, with IR, DR and BC sections."),
    ],
    12: [
        (5, (.16, .22, .88, .88), 2, "COBIT's evolution of scope from audit (1996) to governance of enterprise IT (COBIT 5, 2012)."),
        (7, (.17, .16, .81, .91), 2, "The five COBIT 5 principles."),
        (10, (.62, .17, .96, .93), 3, "The goals cascade: stakeholder drivers and needs cascade to enterprise, IT-related and enabler goals."),
        (12, (.2, .7, .96, .94), 4, "Roles, activities and relationships: owners delegate to the governing body, which sets direction for management, which instructs operations."),
        (15, (.1, .23, .91, .93), 6, "The seven COBIT 5 enablers, with information, services and people as resources."),
        (19, (.08, .2, .98, .94), 6, "Enabler dimensions (stakeholders, goals, life cycle, good practices) and enabler performance management."),
        (17, (.18, .38, .93, .92), 7, "Governance (evaluate, direct, monitor) separated from management (plan, build, run, monitor)."),
        (20, (.08, .17, .95, .94), 7, "The COBIT 5 process reference model: EDM governance processes and APO, BAI, DSS and MEA management processes."),
        (21, (.04, .18, .96, .96), 8, "The seven-phase implementation life cycle with programme management, change enablement and continual improvement rings."),
    ],
    13: [
        (2, (.05, .24, .92, .89), 1, "COBIT objectives feed control: plan, do, check, correct mapped to the four domains, to manage risk and realise benefits."),
        (4, (.1, .28, .91, .942), 2, "COBIT evolution from audit to governance of enterprise IT."),
        (6, (.09, .38, .9, .95), 3, "The COBIT framework cycle: business requirements, IT resources, IT processes and enterprise information."),
        (10, (.02, .4, .98, .8), 3, "IT resources and delivery of services: events go into IT resources, which produce information meeting the criteria."),
        (11, (.04, .265, 1, .86), 6, "The COBIT cube: information criteria, IT resources and IT processes (domains, processes, activities)."),
    ],
    14: [
        (11, (.05, .2, .94, .93), 2, "Figure 5-1: information security staffing in a large organisation."),
        (12, (.05, .2, .94, .965), 2, "Figure 5-2: information security staffing in a very large organisation."),
        (15, (.05, .2, .95, .81), 3, "Figure 5-3: information security staffing in a medium-sized organisation."),
        (18, (.05, .2, .95, .8), 3, "Figure 5-4: information security staffing in a smaller organisation."),
        (21, (.06, .2, .94, .965), 4, "Figure 5-5: Wood's Option 1, information security reporting to the IT department."),
        (31, (.06, .2, .94, .95), 6, "Figure 5-11: information security roles under the CISO."),
        (35, (.05, .21, .94, .92), 7, "The comparative SETA framework: awareness, training and education."),
    ],
}


def image_name(page: int) -> str:
    return f"slide-{page:02d}.png"
