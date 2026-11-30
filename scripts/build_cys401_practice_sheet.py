#!/usr/bin/env python3
"""Build the CYS401 Term 261 final practice sheet (calculations) on the shared quiz engine.

    PYTHONUTF8=1 python3 scripts/build_cys401_practice_sheet.py

Writes docs/academics/cybersecurity/cys401/exams/20-final-practice-sheet-term-261/:
  final-practice-sheet-term-261.html  the sheet (docs/javascripts/practice-quiz.js engine,
                                      head copied from an SE423 practice quiz)
  index.html                          the site wrapper, copied once from Final Exam 221 (Version B)
Every answer below was recomputed in Python. Matrices are written row by row: [11 8; 3 7].
The listing tile, sidebar entry and folder count are added by hand (see the Final folder page).
"""
import html
import json
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / "scripts"))
from build_se423_quizzes import SECTIONS, LABELS, check, walk  # noqa: E402

EXAMS = ROOT / "docs/academics/cybersecurity/cys401/exams"
SLUG = "20-final-practice-sheet-term-261"
PAGE = "final-practice-sheet-term-261.html"
HEAD_SRC = ROOT / "docs/academics/software-engineering/se423/exams/01-change-management-quiz/01-change-management-quiz.html"
WRAP_SRC = EXAMS / "11-final-exam-221-version-b" / "index.html"
URL = "https://shoug-tech.com/academics/cybersecurity/cys401/exams/%s/" % SLUG
TITLE = "CYS401 | Final Practice Sheet: Calculations (Term 261)"
NAME = "Final Practice Sheet: Calculations (Term 261)"
DESC = ("CYS401 Term 261 final practice sheet: Hill cipher encryption and decryption with K and K⁻¹, "
        "finding K⁻¹, RSA keys (n, φ(n), calculating e, d with the Euclid table), encryption, decryption, "
        "signatures, Bob and Alice key scenarios, Caesar, one-time pad and Diffie-Hellman, graded instantly.")


def mcq(q, options, why, tag):
    return {"type": "mcq", "q": q, "options": options, "why": why, "tag": tag, "wrong": []}


def tf(q, a, why, tag):
    return {"type": "tf", "q": q, "a": a, "why": why, "tag": tag}


def num(q, answer, work, tag, pts=1, unit=""):
    return {"type": "num", "q": q, "answer": answer, "unit": unit, "work": work, "tol": 0, "tag": tag, "pts": pts}


def letters(q, answer, work, tag, pts=2):
    a = answer.lower()
    keys = [a, " ".join(a[i:i + 2] for i in range(0, len(a), 2))]
    return {"type": "short", "q": q, "rubric": [["Answer: " + answer, keys]], "model": answer + ". " + work,
            "pts": pts, "need": 1, "tag": tag, "rows": 2}


HILL, RSA, KEYS, OTHER = "Hill cipher", "RSA", "Public/private keys", "Other ciphers"
K1 = "K = [11 8; 3 7] (the slide key)"

ITEMS = [
    # ---------------- multiple choice (options[0] is correct; the engine shuffles and spreads A–D)
    mcq("When φ(n) = 60, which of these is NOT a valid RSA public exponent e?",
        ["e = 9", "e = 7", "e = 11", "e = 13"],
        "gcd(9, 60) = 3, so 9 shares a factor with φ(n). 7, 11 and 13 all have gcd 1 with 60.", RSA),
    mcq("Which 2×2 matrix cannot be used as a Hill cipher key?",
        ["[2 4; 1 3]", "[3 3; 2 5]", "[11 8; 3 7]", "[5 8; 17 3]"],
        "det [2 4; 1 3] = 6 − 4 = 2, which is even, so it has no inverse mod 26. The others have det 9, 1 and 9.", HILL),
    mcq("In the slide method (row vector × K), the first ciphertext number of the pair (p1, p2) is:",
        ["p1·k11 + p2·k21", "p1·k11 + p2·k12", "p1·k21 + p2·k22", "p1·k12 + p2·k22"],
        "Row × matrix: the pair multiplies the FIRST COLUMN of K, i.e. k11 and k21. Slide 37: (9, 20) gives 9·11 + 20·3.", HILL),
    mcq("Alice's public key is {e = 7, n = 77}. To send her M = 9 secretly, Bob computes:",
        ["9^7 mod 77", "9^43 mod 77", "7^9 mod 77", "9^7 mod 60"],
        "C = M^e mod n with the RECEIVER's public key: 9^7 mod 77 = 37.", RSA),
    mcq("Alice receives a message M with Bob's RSA signature S. How does she check it?",
        ["S^e mod n with Bob's e", "S^d mod n with Bob's d", "S^e mod n with Alice's e", "S^d mod n with Alice's d"],
        "A signature is made with the signer's private d and checked with the signer's public e. She compares S^e mod n with M.", KEYS),
    mcq("A 2×2 Hill cipher must encrypt the plaintext CAT. What do you do first?",
        ["Pad with X: CA TX", "Drop T: CA only", "Pad with A: CA TA", "Encrypt T alone"],
        "Blocks must be full pairs, so a filler letter (X on the slides) is added: CA TX.", HILL),
    mcq("The RSA private exponent d is the number that satisfies:",
        ["e·d mod φ(n) = 1", "e·d mod n = 1", "e + d = φ(n)", "d·n mod e = 1"],
        "d = e⁻¹ mod φ(n). Working mod n instead of φ(n) is the classic slip.", RSA),
    mcq("In the slide's Extended Euclidean table for finding d, the two columns start with:",
        ["φ(n), e and φ(n), 1", "n, e and n, 1", "φ(n), d and φ(n), 1", "p, q and n, 1"],
        "Left column φ(n) and e, right column φ(n) and 1. When the left reaches 1, the right holds d.", RSA),

    # ---------------- true / false (3 true, 3 false)
    tf("e = 2 can never be a valid RSA public exponent.", True,
       "φ(n) = (p − 1)(q − 1) is always even, so gcd(2, φ(n)) is at least 2.", RSA),
    tf("In RSA, d is calculated modulo n.", False, "d is calculated modulo φ(n), not n.", RSA),
    tf("e and d can be the same number: with p = 5 and q = 7, e = 5 gives d = 5.", True,
       "φ = 24 and 5 × 5 = 25 = 24 + 1, so d = 5.", RSA),
    tf("A 2×2 Hill key can be used only if its determinant has an inverse mod 26.", True,
       "K⁻¹ = det⁻¹ × adj(K), so det must be odd and not 13.", HILL),
    tf("To decrypt a Hill ciphertext, you multiply it by the transpose of K.", False,
       "You multiply by the INVERSE K⁻¹ (mod 26), not the transpose.", HILL),
    tf("To sign a message, Bob raises it to the power of his public exponent e.", False,
       "Signing uses the private exponent: S = M^d mod n. Anyone verifies with e.", KEYS),

    # ---------------- matching and ordering
    {"type": "match", "q": "Match each RSA value to how it is calculated.",
     "pairs": [["n", "p × q"], ["φ(n)", "(p − 1)(q − 1)"], ["Ciphertext C", "M^e mod n"],
               ["Decrypted M", "C^d mod n"], ["Signature S", "M^d mod n"], ["d", "e⁻¹ mod φ(n)"]],
     "why": "", "extra": ["e · d mod n"], "tag": RSA, "each": 0.5},
    {"type": "order", "q": "Put the RSA key generation steps in order.",
     "items": ["Choose two different primes p and q", "Calculate n = p × q", "Calculate φ(n) = (p − 1)(q − 1)",
               "Pick a prime e with gcd(e, φ(n)) = 1", "Find d = e⁻¹ mod φ(n) with the Euclid table",
               "Publish {e, n} and keep {d, n} private"], "why": "", "tag": RSA, "pts": 2},

    # ---------------- calculations
    num("Warm-up: what is 212 mod 26?", 4, "212 − 8 × 26 = 212 − 208 = 4.", "Mod arithmetic"),
    num("Warm-up: what is −51 mod 60? (A negative value in the Euclid table.)", 9, "−51 + 60 = 9.", "Mod arithmetic"),
    num("Hill, %s. The plaintext pair GO = (6, 14). What is the FIRST ciphertext number after mod 26?" % K1, 4,
        "6·11 + 14·3 = 66 + 42 = 108, and 108 − 4·26 = 4 (E).", HILL),
    num("Same pair GO with %s. What is the SECOND ciphertext number after mod 26?" % K1, 16,
        "6·8 + 14·7 = 48 + 98 = 146, and 146 − 5·26 = 16 (Q). So GO → EQ.", HILL),
    num("Hill: what is det K mod 26 for K = [3 3; 2 5]?", 9, "3·5 − 3·2 = 15 − 6 = 9.", HILL),
    num("What is the inverse of 9 mod 26? (The number x with 9x mod 26 = 1.)", 3, "9 × 3 = 27 = 26 + 1.", HILL),
    num("What is the inverse of 7 mod 26?", 15, "7 × 15 = 105 = 4·26 + 1.", HILL),
    num("Hill: K = [5 8; 17 3]. What is the TOP-RIGHT entry of K⁻¹ (mod 26)?", 2,
        "det = 15 − 136 = −121 ≡ 9, det⁻¹ = 3. adj = [3 −8; −17 5], so top-right = 3 × (−8) = −24 ≡ 2. K⁻¹ = [9 2; 1 15].",
        HILL, pts=2),
    num("RSA with p = 5, q = 11: what is the smallest valid prime e?", 3,
        "φ = 4 × 10 = 40 = 2³ · 5. 2 ✗, 3 ✓ (gcd(3, 40) = 1).", RSA),
    num("RSA with p = 5, q = 11 and e = 3: find d.", 27,
        "Euclid: (40,3 | 40,1) q=13 → 1 | 40 − 13 = 27. Check 3 × 27 = 81 = 2·40 + 1.", RSA, pts=2),
    num("RSA with φ(n) = 72 (p = 7, q = 13): what is the smallest valid prime e?", 5,
        "72 = 2³ · 3². 2 ✗ 3 ✗ 5 ✓.", RSA),
    num("Alice's private exponent is d = 103 with p = 11 and q = 13. Calculate her public exponent e.", 7,
        "φ = 120. Euclid with 103: (120,103 | 120,1) q=1 → 17 | 119; (103,17 | 1,119) q=6 → 1 | 1 − 714 = −713 → 7. "
        "Check 7 × 103 = 721 = 6·120 + 1.", RSA, pts=2),
    num("Slide Example 2: PR = {d = 3, n = 33}. Decrypt C = 29.", 2,
        "29 ≡ −4 (mod 33). (−4)³ = −64 ≡ −64 + 66 = 2.", RSA),
    num("RSA with p = 5, q = 13, e = 5. Encrypt M = 6.", 41,
        "n = 65. 6² = 36, 6⁴ = 36² = 1296 ≡ 61, 6⁵ = 61 · 6 = 366 ≡ 366 − 325 = 41.", RSA, pts=2),
    num("Past final (221 B): p = 5, q = 7, e = 5. Sign M = 2. What is S?", 32,
        "n = 35, φ = 24, d = 5 (25 = 24 + 1). S = 2⁵ mod 35 = 32.", RSA, pts=2),
    num("Bob signs M = 4 with p = 3, q = 11, e = 3. What is the signature S?", 16,
        "n = 33, φ = 20, d = 7 (21 = 20 + 1). 4² = 16, 4⁴ = 256 ≡ 25, 4⁷ = 25·16·4 = 1600 ≡ 16. Verify 16³ = 4096 ≡ 4.",
        KEYS, pts=2),
    num("Slide signature example: Bob's public key is {e = 5, n = 91}. Alice receives S = 33. What message does "
        "verification give?", 24, "33² = 1089 ≡ 88 ≡ −3. 33⁴ ≡ 9. 33⁵ ≡ 9 · 33 = 297 ≡ 297 − 273 = 24.", KEYS, pts=2),

    # ---------------- scenarios
    {"type": "scenario", "title": "RSA from scratch", "tag": RSA,
     "text": "Bob builds an RSA key pair with p = 7 and q = 11, then Alice sends him M = 9.",
     "parts": [num("n = ?", 77, "7 × 11 = 77.", RSA),
               num("φ(n) = ?", 60, "6 × 10 = 60.", RSA),
               num("Smallest valid prime e = ?", 7, "60 = 2² · 3 · 5, so 2, 3, 5 fail and 7 is the first prime that works.", RSA),
               num("d = ? (use the Euclid table)", 43,
                   "(60,7 | 60,1) q=8 → 4 | 52; (7,4 | 1,52) q=1 → 3 | −51 → 9; (4,3 | 52,9) q=1 → 1 | 43.", RSA, pts=2),
               num("Ciphertext C for M = 9?", 37, "9² ≡ 4, 9⁴ ≡ 16, 9⁷ = 16 · 4 · 9 = 576 ≡ 576 − 539 = 37.", RSA, pts=2)]},
    {"type": "scenario", "title": "Hill decryption with K⁻¹ given", "tag": HILL,
     "text": "K = [5 8; 17 3] and K⁻¹ = [9 2; 1 15] are given. Decrypt the ciphertext XQGQ using row × K⁻¹, mod 26.",
     "parts": [num("Check the inverse: top-left entry of K × K⁻¹, mod 26?", 1, "5·9 + 8·1 = 53 = 2·26 + 1.", HILL),
               num("XQ = (23, 16). First number of (23, 16) × K⁻¹ BEFORE mod 26?", 223, "23·9 + 16·1 = 207 + 16 = 223.", HILL),
               num("That number after mod 26?", 15, "223 − 8·26 = 15 (P).", HILL),
               letters("Write the full plaintext.", "PASS",
                       "XQ: (223, 286) → (15, 0) = PA. GQ: (6·9 + 16·1, 6·2 + 16·15) = (70, 252) → (18, 18) = SS.", HILL)]},
    {"type": "scenario", "title": "Bob's tender offer", "tag": KEYS,
     "text": "Bob sends Alice a tender offer. Competitors must not read it, and Alice must be able to prove Bob sent it.",
     "parts": [mcq("Bob signs the offer with:", ["Bob's private key", "Bob's public key", "Alice's public key", "Alice's private key"],
                   "Sign as yourself with your own private key.", KEYS),
               mcq("Bob then encrypts it with:", ["Alice's public key", "Alice's private key", "Bob's private key", "Bob's public key"],
                   "Encrypt to someone with their public key.", KEYS),
               mcq("Alice decrypts it with:", ["Alice's private key", "Alice's public key", "Bob's public key", "Bob's private key"],
                   "Only the matching private key opens what her public key locked.", KEYS),
               mcq("Alice verifies the signature with:", ["Bob's public key", "Bob's private key", "Alice's private key", "Alice's public key"],
                   "Anyone checks Bob's signature with Bob's public key.", KEYS)]},
    {"type": "scenario", "title": "A stolen private key", "tag": KEYS,
     "text": "An attacker steals Alice's RSA private key.",
     "parts": [mcq("Which messages can the attacker now read?",
                   ["Those encrypted with Alice's public key", "Those encrypted with Bob's public key",
                    "Those signed with Bob's private key", "Only messages Alice wrote herself"],
                   "Alice's private key opens anything that was encrypted to her with her public key.", KEYS),
               mcq("What else can the attacker do?",
                   ["Forge Alice's digital signature", "Forge Bob's digital signature",
                    "Read Bob's private messages", "Change the CA's root key"],
                   "Signing needs the private key, so the attacker can now sign as Alice.", KEYS),
               mcq("What should the CA do with Alice's certificate?",
                   ["Revoke it and list it on the CRL", "Renew it with the same keys",
                    "Let it run until it expires", "Send it again to the RA"],
                   "A compromised private key means revocation. The CRL lists revoked certificates by serial number.", KEYS)]},
    {"type": "scenario", "title": "Diffie-Hellman (past finals, not in the current slides)", "tag": "Past papers",
     "text": "The 221 finals asked Diffie-Hellman. Public values p = 23 and g = 5. Alice's secret a = 6, Bob's secret b = 15.",
     "parts": [num("Alice's public value A = g^a mod p?", 8, "5² = 25 ≡ 2, 5⁴ ≡ 4, 5⁶ = 4 · 2 = 8.", "Past papers"),
               num("Bob's public value B = g^b mod p?", 19, "5⁸ ≡ 16, 5¹⁵ = 5⁸ · 5⁴ · 5² · 5 = 16·4·2·5 = 640 ≡ 640 − 621 = 19.", "Past papers"),
               num("Shared key K = B^a mod p (Bob gets the same with A^b)?", 2, "19 ≡ −4, (−4)⁶ = 4096 ≡ 4096 − 4094 = 2.", "Past papers")]},

    # ---------------- written answers (letters)
    letters("Hill: encrypt HELP with %s, using P × K mod 26." % K1, "LGKL",
            "HE = (7, 4) → (89, 84) → (11, 6) = LG. LP = (11, 15) → (166, 193) → (10, 11) = KL.", HILL),
    letters("Hill: decrypt GXYI. K = [3 3; 2 5] and K⁻¹ = [15 17; 20 9] are given.", "EXAM",
            "GX = (6, 23) → (550, 309) → (4, 23) = EX. YI = (24, 8) → (520, 480) → (0, 12) = AM.", HILL),
    letters("Hill: encrypt CYBER with %s. (Odd length.)" % K1, "QCXKWL",
            "Pad to CYBERX. CY → (94, 184) → QC. BE → (23, 36) → XK. RX → (256, 297) → WL.", HILL),
    letters("Hill: decrypt SEGG with the slide key's inverse K⁻¹ = [7 18; 23 11].", "KEYS",
            "SE = (18, 4) → (218, 368) → (10, 4) = KE. GG = (6, 6) → (180, 174) → (24, 18) = YS.", HILL),
    letters("Hill: encrypt TEST with K = [5 8; 17 3].", "HIXT",
            "TE = (19, 4) → (163, 164) → (7, 8) = HI. ST = (18, 19) → (413, 201) → (23, 19) = XT.", HILL),
    {"type": "short", "q": "Hill: find K⁻¹ for K = [3 3; 2 5]. Write it row by row.",
     "rubric": [["Top row 15 17", ["15 17", "15, 17", "15,17"]], ["Bottom row 20 9", ["20 9", "20, 9", "20,9"]]],
     "model": "det = 9, det⁻¹ = 3. adj = [5 −3; −2 3]. K⁻¹ = 3 × adj = [15 −9; −6 9] ≡ [15 17; 20 9] (mod 26).",
     "pts": 2, "need": 2, "tag": HILL, "rows": 2},
    letters("Caesar cipher: encrypt PSU with a shift of 3.", "SVX", "P(15)+3 = 18 S, S(18)+3 = 21 V, U(20)+3 = 23 X.", OTHER, pts=1),
    letters("One-time pad as shifts: encrypt HI with the key shifts (3, 7).", "KP", "H(7)+3 = 10 K, I(8)+7 = 15 P.", OTHER, pts=1),
]

QUIZ = {"minutes": 90, "items": ITEMS}


def body():
    counts = {}
    for it in ITEMS:
        counts[it["type"]] = counts.get(it["type"], 0) + 1
    fmt = " · ".join(f"{counts[k]} {LABELS[k]}" for k, *_ in SECTIONS if k in counts)
    sections = []
    for kind, title, short, note in SECTIONS:
        items = [it for it in ITEMS if it["type"] == kind]
        if kind == "short":
            note = "Type the letters (or matrix). Show your pairs on paper first, then compare with the working."
        if items:
            sections.append({"title": title, "short": short, "note": note, "items": items})
    data = {"id": "cys401-final-practice-sheet-261", "minutes": QUIZ["minutes"], "sections": sections}
    data_json = json.dumps(data, ensure_ascii=False).replace("</", "<\\/")
    e = html.escape
    return f"""  <body data-theme="dark">
    <div class="topbar">
      <div class="topbar-inner">
        <div class="brand">
          <span class="course">CYS401 · Term 261</span>
          <span class="title">Final Practice Sheet: Calculations</span>
        </div>
        <div class="controls">
          <div class="timer" id="timer">{QUIZ['minutes']:02d}:00</div>
          <button class="toggle-btn" id="themeToggle" aria-label="Toggle dark and light mode" title="Toggle dark/light">☀️</button>
        </div>
      </div>
    </div>

    <div class="exam-header">
      <div class="stamp-row"><span class="dot"></span> Term 261 · Self-Graded Final Practice</div>
      <h1>Final practice sheet: everything you solve</h1>
      <p>Hill cipher with K and K⁻¹ given, finding K⁻¹, RSA keys including calculating e, d with the Euclid table,
        encryption, decryption and signatures, the Bob and Alice key scenarios, plus Caesar, one-time pad and the
        Diffie-Hellman questions from past finals. Work each one on paper first, then type the answer. Submit for instant
        grading: every question shows the full working.</p>
      <div class="meta-strip">
        <span>Total: <b><span data-total>…</span> points</b></span>
        <span>Time limit: <b>{QUIZ['minutes']} minutes</b></span>
        <span>Questions: <b>{len(ITEMS)}</b></span>
        <span>Format: <b>{e(fmt)}</b></span>
      </div>
      <div class="coverage-strip">
        <b>Conventions:</b> A = 0 … Z = 25. Matrices are written row by row, so [11 8; 3 7] has first row 11 8 and
        second row 3 7. Hill uses the slide example's row × K (slide 37); some past papers use K × column instead (Major Exam D), so on the real exam pick the one that gives a real word. Numeric answers must be exact; you can type the
        calculation (like 576-539) instead of the result.
      </div>
    </div>

    <main>
      <hr class="rule-line" />
      <div id="pq-root"></div>

      <div class="submit-zone">
        <button class="submit-btn" id="submitBtn">Submit Practice Sheet</button>
        <button class="reset-link" id="resetBtn" style="display: none">Reset and try again</button>
      </div>

      <div class="score-panel" id="scorePanel">
        <div class="big-score" id="bigScore">0</div>
        <div class="score-sub" id="scoreSub"></div>
        <div class="score-breakdown" id="scoreBreakdown"></div>
      </div>
    </main>

    <footer>CYS401 Term 261 final practice sheet · <b>Shoug Alomran</b></footer>

    <script type="application/json" id="quiz-data">{data_json}</script>
    <script src="/javascripts/practice-quiz.js?v=1"></script>
    <script src="/javascripts/quiz-mistakes.js" defer></script>
  </body>
</html>
"""


def head():
    src = HEAD_SRC.read_text(encoding="utf-8")
    h = src[: src.index("</head>")]
    old_url = "https://shoug-tech.com/academics/software-engineering/se423/exams/01-change-management-quiz/"
    h = h.replace(old_url, URL).replace("SE423 exam visual enhancement", "Practice sheet visual enhancement")
    h = re.sub(r"<title>.*?</title>", "<title>%s</title>" % html.escape(TITLE), h, count=1, flags=re.S)
    for attr in ('name="description"', 'property="og:description"', 'name="twitter:description"'):
        h = re.sub(r'(<meta\s+%s\s+content=")[^"]*(")' % re.escape(attr), lambda m: m.group(1) + html.escape(DESC) + m.group(2), h)
    for attr in ('property="og:title"', 'name="twitter:title"'):
        h = re.sub(r'(<meta\s+%s\s+content=")[^"]*(")' % re.escape(attr), lambda m: m.group(1) + html.escape(TITLE) + m.group(2), h)
    h = re.sub(r'"name": "[^"]*"', '"name": "%s"' % TITLE, h, count=1)
    h = re.sub(r'"description": "[^"]*"', '"description": "%s"' % html.escape(DESC[:150]), h, count=1)
    assert "se423" not in h.lower(), "SE423 reference left in head"
    return h + "</head>\n\n"


def wrapper():
    w = WRAP_SRC.read_text(encoding="utf-8")
    w = w.replace("11-final-exam-221-version-b", SLUG).replace("final-exam-221-version-b.html", PAGE)
    w = w.replace("CYS401 | Final Exam 221 (Version B) study material from Shoug&#x27;s Digital Garden.", html.escape(DESC))
    w = w.replace("Final Exam 221 (Version B)", NAME)
    w = re.sub(r"ITEM_\d+ // EXAMS", "TERM 261 // EXAMS", w, count=1)
    # prev → Version B, next → none
    w = re.sub(r'<a\s+href="[^"]*"\s+class="nav-link prev"', '<a\n            href="/academics/cybersecurity/cys401/exams/11-final-exam-221-version-b/"\n            class="nav-link prev"', w, count=1)
    w = re.sub(r'<a\s+href="[^"]*"\s+class="nav-link next"\s*>(.*?)</a\s*>', r'<span class="nav-link next disabled">\1</span>', w, count=1, flags=re.S)
    return w


def main():
    check(SLUG, QUIZ)
    folder = EXAMS / SLUG
    folder.mkdir(exist_ok=True)
    (folder / PAGE).write_text(head() + body(), encoding="utf-8", newline="\n")
    wrap = folder / "index.html"
    if not wrap.exists():
        wrap.write_text(wrapper(), encoding="utf-8", newline="\n")
    n = sum(1 for _ in walk(ITEMS))
    print(f"{SLUG}: {len(ITEMS)} questions ({n} with scenario parts)")


if __name__ == "__main__":
    main()
