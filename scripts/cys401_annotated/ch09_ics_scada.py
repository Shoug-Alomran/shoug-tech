"""CYS401 annotated slides — Chapter 9: ICS/SCADA System Security for CPS (slides/chapter-9-systems-architecture-security,
which holds this deck despite the folder name). See ch01_introduction.py for AUTO_SLIDES and the ANN keys."""
from .common import mcq, past, scen, see, short, tf, tip, trap, trick

AUTO_SLIDES = True

DECK = {
    'key': 'ch9',
    'slug': '10-ics-and-scada-system-security',
    'file': 'ics-and-scada-system-security',
    'title': 'ICS/SCADA System Security',
    'chapter': 'Chapter 9',
    'pdf': '/academics/cybersecurity/cys401/slides/chapter-9-systems-architecture-security/',
    'lede': ('Cyber-physical systems and industrial control: IT vs. OT, the Purdue model, the ICS/SCADA '
             'architecture (control center, HMI, MTU, PLCs and RTUs, communication network, field instruments), '
             'SCADA protocols, vulnerabilities, threats, the security objectives (availability first), security '
             'requirements, policies, and governance. (The Slides page lists this PDF under “Systems '
             'Architecture Security”; its content is ICS/SCADA.)'),
}

ANN = {
    1: dict(kind='title', title='ICS/SCADA System Security for CPS', body=[], sub='CYS401 · Chapter 9'),
    2: dict(notes=['Overview: CPS → ICS/SCADA architecture → vulnerabilities and threats → objectives → requirements → governance.']),
    3: dict(notes=['Cyber-physical systems (CPS): ICT + embedded processors controlling physical processes (smart grid, water, transport, health).']),
    4: dict(notes=['More CPS: water treatment, oil and gas, manufacturing.']),
    5: dict(notes=['ICS monitors and controls critical infrastructure; it includes SCADA and DCS.'],
            exam=[mcq('Which term is the umbrella that includes SCADA and DCS?', ['ICS', 'CPS', 'PLC', 'HMI'], 0, '')], weight=2),
    6: dict(notes=['IT vs. OT: IT protects data (confidentiality first); OT controls physical processes (availability and safety first, legacy, long life).'],
            tips=[trap('In OT/ICS the priority is AVAILABILITY, then integrity, then confidentiality (A-I-C), the reverse of typical IT.')],
            exam=[mcq('In ICS/SCADA, the top security objective is usually:', ['Availability', 'Confidentiality', 'Non-repudiation', 'Anonymity'], 0, '')], weight=3),
    7: dict(notes=['ICS/SCADA = computers, networks and embedded devices monitoring and controlling industrial processes.']),
    8: dict(notes=['Purdue model: level 0 physical process, 1 sensors and actuators, 2 PLCs and RTUs, 3 SCADA and HMI, 4 enterprise IT, 5 cloud and external networks.'],
            exam=[mcq('In the Purdue model, sensors and actuators sit at:', ['Level 1', 'Level 4', 'Level 3', 'Level 5'], 0, '')], weight=2),
    9: dict(notes=['Example: a smart grid’s field instruments controlled remotely through SCADA.']),
    10: dict(notes=['The smart grid: generation and consumers connected and controlled through ICS/SCADA.']),
    11: dict(notes=['Four main components: control center, communication network, PLCs/RTUs, field instruments.']),
    12: dict(notes=['Control center: servers (OPC, historian/database), HMI. Communication networks link the control room, PLCs, RTUs and field devices.']),
    13: dict(notes=['PLCs: rugged industrial computers running stored logic; inputs/outputs to sensors, actuators, valves, pumps.']),
    14: dict(notes=['MTU (Master Terminal Unit): the heart of SCADA; polls RTUs and lets operators control field devices.'],
             exam=[mcq('The “heart” of a SCADA system that polls RTUs is the:', ['Master Terminal Unit (MTU)', 'Sensor', 'Actuator', 'Firewall'], 0, '')], weight=3),
    15: dict(notes=['Sample SCADA master: a water SCADA HMI and a control center.']),
    16: dict(notes=['PLCs and RTUs again.']), 17: dict(notes=['Hardware examples: a modular PLC and an intelligent electronic device (IED).']),
    18: dict(notes=['RTUs gather data from field sites and send it to the MTU.'],
             exam=[mcq('Which device collects data from field sensors at remote sites and sends it to the MTU?', ['RTU', 'HMI', 'Historian', 'Router'], 0, '')], weight=3),
    19: dict(notes=['Sample RTUs: radio, cellular and serial.']), 20: dict(notes=['RTUs store data and wait for the MTU to request it; PLCs can act as RTUs.']),
    21: dict(notes=['A GSM RTU linking detectors and controlled devices to a monitor center.']), 22: dict(notes=['Communication: wired or wireless links between RTUs and the MTU.']),
    23: dict(notes=['Gas-pipeline SCADA: MTU in the control center, RTUs along the pipeline.']), 24: dict(notes=['Wireless SCADA: redundant servers, long-haul wireless, PLC/RTU gateways, field sensors.']),
    25: dict(notes=['Field instruments: sensors (measure) and actuators (act).']),
    26: dict(notes=['Actuators act on the environment (valves, motors) when commanded.']),
    27: dict(notes=['SCADA software presents data to operators and lets them intervene.']),
    28: dict(notes=['A real HMI screen for an injection-moulding machine.']), 29: dict(notes=['Control center, communication links and remote substation.']),
    30: dict(notes=['Smart-grid SCADA: substations send real-time data to the control room via PLCs/RTUs.']),
    31: dict(notes=['SCADA protocols (Modbus port 502, DNP3, IEC 61850…) were designed without authentication or encryption.'],
             exam=[tf('Classic SCADA protocols such as Modbus include strong authentication by default.', False, '')], weight=3),
    32: dict(notes=['Vulnerabilities: legacy systems, connection to IT networks/internet, weak protocols, poor patching.']),
    33: dict(notes=['Attacks come through many steps: reconnaissance, initial access, lateral movement, manipulation.']),
    34: dict(notes=['Threats: unintentional (negligent staff, accidents) and intentional (hackers, insiders, nation states).']),
    35: dict(notes=['Video links on real ICS attacks.']),
    36: dict(notes=['Challenges: old designs without security, 24/7 availability needs, hard to patch.']),
    37: dict(notes=['Management, operational and technical challenges: vulnerability tracking, skills, budgets.']),
    38: dict(notes=['Objectives: keep the system functioning even in the worst conditions.']),
    39: dict(notes=['Graceful (systematic) degradation from normal to emergency operation; detect security events.']),
    40: dict(notes=['Three objectives with availability at the top, then integrity, then confidentiality.'], weight=2),
    41: dict(notes=['Countermeasures reduce a threat, vulnerability or attack.']),
    42: dict(notes=['Protect field instruments (sensors, actuators, PLCs, RTUs): choose compliant devices.']),
    43: dict(notes=['Protect control-room servers from logical and physical attacks; redundancy for availability.']),
    44: dict(notes=['Server countermeasures: MFA, application whitelisting, patching, hardening.']),
    45: dict(notes=['Electronic and physical security perimeters control who enters and exits.']),
    46: dict(notes=['Unified physical security: CCTV, access control, perimeter detection, integrated with an HMI.']),
    47: dict(notes=['A mantrap that admits one authorized person at a time.']),
    48: dict(notes=['Network communication security: segment, encrypt, authenticate all links.']),
    49: dict(notes=['Old remote access (leased lines, dial-up modems) lacks authentication and encryption.']),
    50: dict(notes=['Monitoring: NSM, NDR and SIEM to detect intrusions.'],
             exam=[mcq('A system that collects and correlates security events from many sources is a:', ['SIEM', 'PLC', 'RTU', 'HMI'], 0, '')], weight=2),
    51: dict(notes=['Evaluate and certify products and software; harden them.']),
    52: dict(notes=['Security policy gives management direction and assigns responsibilities.']),
    53: dict(notes=['ISO 27001 policies: clear desk/clear screen, access control, backup, mobile devices…']),
    54: dict(notes=['AI-enabled SCADA vs. traditional SCADA.']),
    55: dict(notes=['Governance and compliance.']),
    56: dict(notes=['Poor planning and weak governance leave ICS exposed.']),
    57: dict(notes=['OT vs IT responsibilities and where they overlap.']),
    58: dict(notes=['Use standards and frameworks (NIST, IEC 62443, ISO 27001).']),
    59: dict(notes=['Standards bodies and regulators publish ICS security guidance.']),
    60: dict(notes=['Plan a comprehensive ICS security program.']),
    61: dict(notes=['References.']),
}

# Extra practice MCQs (scripts/cys401_annotated/practice.py), spread evenly over A-D.
from .common import add_practice  # noqa: E402
from .practice import PRACTICE  # noqa: E402
add_practice(ANN, PRACTICE[DECK['key']])

# Extra explanations and examples (scripts/cys401_annotated/explain.py).
from .common import add_notes  # noqa: E402
from .explain import EXPLAIN  # noqa: E402
add_notes(ANN, EXPLAIN.get(DECK['key'], {}))
