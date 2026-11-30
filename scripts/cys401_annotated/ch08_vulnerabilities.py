"""CYS401 annotated slides — Chapter 8: Security Vulnerabilities, Threats and Countermeasures (slides/chapter-8-computer-architecture-security).
See ch01_introduction.py for AUTO_SLIDES and the ANN keys."""
from .common import mcq, past, scen, see, short, tf, tip, trap, trick

AUTO_SLIDES = True

DECK = {
    'key': 'ch8',
    'slug': '09-security-vulnerabilities-threats-and-countermeasures',
    'file': 'security-vulnerabilities-threats-and-countermeasures',
    'title': 'Security Vulnerabilities, Threats and Countermeasures',
    'chapter': 'Chapter 8',
    'pdf': '/academics/cybersecurity/cys401/slides/chapter-8-computer-architecture-security/',
    'lede': ('Vulnerabilities layer by layer: hardware (processors, protection rings, operating and process '
             'states), memory protection (MMU, paging, ASLR), storage, I/O, firmware, client and server systems, '
             'databases, the cloud (shared responsibility), IoT, web, mobile (BYOD) and OS protection mechanisms. '
             'Major 181 and Final 221 B asked about rings, states and emanations.'),
}

ANN = {
    1: dict(kind='title', title='Security Vulnerabilities, Threats, and Countermeasures', body=[], sub='CYS401 · Chapter 8'),
    2: dict(notes=['Layers: hardware, memory, storage, I/O, firmware, client/server, database, cloud, IoT, web, mobile, OS.']),
    3: dict(notes=['CPU execution types: multitasking, multiprocessing, multiprogramming, multithreading.']),
    4: dict(notes=['Multithreading: several parts of a program run concurrently on one processor.'],
            exam=[mcq('Running multiple concurrent parts of one program on a single processor is:', ['Multithreading', 'Multiprocessing', 'Multiprogramming', 'Batch processing'], 0, '')], weight=2),
    5: dict(kind='section', title='Protection Mechanisms'),
    6: dict(notes=['Protection rings: ring 0 kernel (privileged) … ring 3 user applications.'], seen=[see('ch7', 23, 'Rings and authority levels')],
            past=[past('f221b', 'MCQ · ring 0 vs ring 3')], weight=3),
    7: dict(notes=['Operating states: supervisory (privileged, all access) vs. problem state (user mode, restricted).'],
            past=[past('f221b', 'MCQ · problem state = user mode')],
            exam=[mcq('The “problem state” of a processor is:', ['User mode with restricted access', 'Kernel mode', 'A crashed process', 'Ring 0'], 0, 'Final 221 B.')], weight=3),
    8: dict(notes=['Process states: ready, waiting, running, terminated; the scheduler moves processes between them.']),
    9: dict(kind='section', title='Memory Protection Mechanisms'),
    10: dict(notes=['ROM types: ROM, PROM, EPROM, EEPROM, flash.']),
    11: dict(notes=['Memory protection stops one process from reaching another’s memory.']),
    12: dict(notes=['Implemented by the MMU (virtual → physical addresses, access checks) and the OS.']),
    13: dict(notes=['Paging/segmentation with access rights; ASLR randomizes addresses; DEP/NX blocks executing data pages.'],
             exam=[mcq('Randomizing the memory addresses of processes to make exploits harder is:', ['ASLR', 'MMU', 'Paging', 'TEMPEST'], 0, '')], weight=3),
    14: dict(notes=['Secondary storage keeps data with power off → encrypt it, control access, sanitize before disposal.'], seen=[see('ch4', 38, 'Media sanitization')]),
    15: dict(notes=['I/O devices: keyboards, cameras, monitors, printers. Monitors leak emanations (TEMPEST).'],
             past=[past('m181', 'MCQ · device most susceptible to emanation monitoring')],
             exam=[mcq('Which device is most susceptible to monitoring of its electromagnetic emanations (TEMPEST)?', ['Monitor', 'Keyboard', 'Mouse', 'Printer'], 0, 'Major 181.')], weight=3),
    16: dict(notes=['I/O protection: physical security, port control (disable unused USB), device authentication, shielding.']),
    17: dict(notes=['Firmware (microcode) is software in ROM; firmware attacks survive reinstalls.']),
    18: dict(kind='section', title='Protecting Client and Server Based Systems'),
    19: dict(notes=['Client-side attacks harm the user endpoint (malicious applets, drive-by downloads).'],
             past=[past('q222', 'Q4 · attacker exploiting plug-ins to install malware', related=True)]),
    20: dict(notes=['Client protection: endpoint security (antivirus, EDR), patching, browser hardening.']),
    21: dict(notes=['Server-side security protects data and applications on servers.']),
    22: dict(notes=['Server protection: NGFWs and WAFs, hardening, patching, monitoring, backups.']),
    23: dict(kind='section', title='Database Systems Security'),
    24: dict(notes=['Database security protects the DBMS, apps, servers and network.']),
    25: dict(notes=['Threats: SQL/NoSQL injection, insiders, weak authentication, misconfiguration, unencrypted data.'],
             exam=[mcq('Inserting malicious code into queries to manipulate a database is:', ['SQL injection', 'Cross-site scripting', 'Phishing', 'Tailgating'], 0, '')], weight=3),
    26: dict(notes=['Best practices: least privilege, encryption, parameterized queries, auditing, patching.']),
    27: dict(kind='section', title='Cloud Computing'),
    28: dict(notes=['Cloud security: encryption, firewalls, IAM against breaches, misconfiguration and API flaws.']),
    29: dict(notes=['**Shared responsibility**: the provider secures the cloud itself; the customer secures what they put IN the cloud (data, IAM, configuration).'],
             tips=[trick('Provider = security OF the cloud. Customer = security IN the cloud.')],
             exam=[mcq('In the shared responsibility model, who secures the customer’s data and access settings?', ['The customer', 'The cloud provider', 'The ISP', 'Nobody'], 0, '')], weight=3),
    30: dict(notes=['Common cloud threats: misconfiguration (leading cause of breaches), account hijacking, insecure APIs.'], seen=[see('ch4', 16, 'ASPs and third parties')]),
    31: dict(kind='section', title='Internet of Things (IoT)'),
    32: dict(notes=['IoT security protects connected devices; threats include malware, data theft and botnets for DDoS.']),
    33: dict(notes=['Challenges: weak firmware, no encryption, default passwords, no updates.']),
    34: dict(notes=['Best practices: change default passwords, update firmware, segment IoT networks.'],
             exam=[mcq('The first thing to do with a new IoT camera is:', ['Change the default password', 'Disable encryption', 'Expose it to the internet', 'Turn off updates'], 0, '')], weight=2),
    35: dict(kind='section', title='Web-Based Security'),
    36: dict(notes=['Protect websites, web apps and APIs.']),
    37: dict(notes=['Assessment: review hosted pages and technologies.']),
    38: dict(notes=['Threats and defences: SQLi (parameterized queries), XSS (input validation, output encoding), CSRF (tokens)…'],
             past=[past('f221b', 'MCQ · not a technique to protect web apps', related=True)], weight=2),
    39: dict(kind='section', title='Mobile Devices Security'),
    40: dict(notes=['Device security features are useless unless enabled.']),
    41: dict(notes=['Features: full device encryption, remote wipe, lockout, screen lock, GPS, application control.']),
    42: dict(notes=['Application whitelisting: only approved apps run.']),
    43: dict(notes=['BYOD risks: unmanaged devices on the production network.']),
    44: dict(notes=['Data ownership issues when personal and business data mix.']),
    45: dict(kind='section', title='Operating System Security'),
    46: dict(notes=['OS protection mechanisms keep processes isolated and the environment stable.']),
    47: dict(notes=['Technical: layering, abstraction, data hiding, process isolation, hardware segmentation.']),
    48: dict(notes=['Policy: least privilege, separation of privilege, accountability.']),
    49: dict(notes=['OS hardening: remove unneeded services, patch, configure securely.']),
    50: dict(notes=['End.']),
}

# Extra practice MCQs (scripts/cys401_annotated/practice.py), spread evenly over A-D.
from .common import add_practice  # noqa: E402
from .practice import PRACTICE  # noqa: E402
add_practice(ANN, PRACTICE[DECK['key']])

# Extra explanations and examples (scripts/cys401_annotated/explain.py).
from .common import add_notes  # noqa: E402
from .explain import EXPLAIN  # noqa: E402
add_notes(ANN, EXPLAIN.get(DECK['key'], {}))
