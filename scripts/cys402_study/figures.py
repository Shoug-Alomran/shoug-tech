"""Slide diagrams shown inside the CYS402 breakdowns.

chapter -> [(slide page, crop box, section number, caption)]
The crop box is (left, top, right, bottom) as fractions of the slide; it keeps the
title and the footer band out, and extract_cys402_figures.py trims the white margin
left over. Section numbers are 1-based positions in chNN.SECTIONS.

    python3 scripts/extract_cys402_figures.py      # render + crop into figures/
    python3 scripts/build_cys402_study_tools.py    # place them in the pages
"""

BODY = (0, .17, 1, .93)

FIGURES = {
    1: [
        (6, BODY, 3, "The CIA triad: confidentiality, integrity and availability, with the controls that protect each."),
        (19, BODY, 13, "The security perimeter separates protected assets from the untrusted outside world, and why it is dissolving."),
        (22, BODY, 15, "Defense in depth: network, host/OS, application and data layers around the most valuable assets."),
        (24, BODY, 16, "The five Secure SDLC phases, with security woven through every one."),
        (26, BODY, 17, "Relative cost of fixing a flaw: 1× in requirements rising to 60× in production."),
    ],
    2: [
        (23, BODY, 11, "Misuse-case diagram: \"sniff password\" threatens the login; encrypting traffic (TLS) mitigates it."),
        (27, BODY, 13, "The nine SQUARE steps; step 6, eliciting the requirements, is the heart of the method."),
        (31, BODY, 14, "Reading a CORAS threat diagram: threat → vulnerability → threat scenario → unwanted incident → asset."),
    ],
    3: [
        (10, BODY, 4, "Attack tree: the AND root needs the password and the 2FA code; each OR branch needs any one leaf."),
        (15, BODY, 7, "Data-flow diagram with trust boundaries between the browser, the web app and the database."),
        (17, BODY, 8, "STRIDE per element: which threats typically apply to entities, processes, flows and stores."),
    ],
    4: [
        (23, (0, .31, .5, .93), 12, "Stack layout during a buffer overflow: the copy into buf[128] runs upward over the saved frame pointer and return address."),
    ],
    6: [
        (5, BODY, 2, "Deployment sits between build/test and operations: the final checkpoint before real users."),
        (12, BODY, 6, "An automated security gate at every CI/CD stage, from pre-commit secrets scanning to production monitoring."),
    ],
}


def image_name(page: int) -> str:
    return f"slide-{page:02d}.png"
