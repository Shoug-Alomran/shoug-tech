"""CYS401 annotated slides — Chapter 5: Cryptography (classical ciphers, block ciphers, modes, attacks).
See ch01_introduction.py for AUTO_SLIDES and the ANN keys."""
from .common import mcq, past, scen, see, short, tf, tip, trap, trick

AUTO_SLIDES = True

DECK = {
    'key': 'ch5',
    'slug': '05-cryptography',
    'file': 'cryptography',
    'title': 'Cryptography',
    'chapter': 'Chapter 5',
    'pdf': '/academics/cybersecurity/cys401/slides/chapter-5-cryptography/',
    'lede': ('Terminology and Kerckhoffs’s principle, how ciphers are classified, the classical ciphers you must '
             'compute by hand (Caesar, keyword, Playfair, Vigenère, one-time pad, Hill, columnar transposition), '
             'block ciphers and padding, DES/3DES/AES, the modes (ECB, CBC, CFB, OFB, CTR) and the attacks. '
             'Every major exam had a cipher, a padding count and a modes figure from this deck.'),
}

CIPHERS = ('Hand-cipher rules: CAESAR C = (P + k) mod 26 · VIGENÈRE add the repeated key letter (subtract to decrypt) · '
           'PLAYFAIR pairs: same row → right, same column → below, rectangle → own row, other letter’s column; X between doubles · '
           'HILL row vector × K mod 26, decrypt with K⁻¹ (det must be coprime with 26) · TRANSPOSITION write in rows, read columns in key order.')
MODES = 'Modes: ECB C=E(P) · CBC C[i]=E(P[i] ⊕ C[i−1]), C[−1]=IV · CFB C[i]=E(C[i−1]) ⊕ P[i] · OFB keystream V[i]=E(V[i−1]) · CTR keystream E(counter).'

ANN = {
    1: dict(kind='title', title='Cryptography', body=[], sub='CYS401 · Chapter 5', tips=[tip(CIPHERS)]),
    2: dict(notes=['Encryption/decryption → foundations → classical ciphers → block ciphers → modes → attacks.']),
    3: dict(notes=['Cryptography = “secret writing”: the science and art of transforming messages to make them secure.']),
    4: dict(notes=['Encryption in a nutshell: plaintext + key → ciphertext → (key) → plaintext.']),
    5: dict(notes=['Encryption converts a message into a form unreadable by unauthorized people, giving confidential communication over an insecure channel.']),
    6: dict(notes=['Plaintext, ciphertext, cipher (algorithm), key, encipher/decipher, cryptanalysis, cryptology.']),
    7: dict(notes=['Notation: C = E_K(P), P = D_K(C).']),
    8: dict(notes=['Cryptography protects confidentiality and integrity, NOT availability.'],
            exam=[tf('Cryptography can protect availability.', False, 'Confidentiality and integrity only.')], weight=2),
    9: dict(hl=['secrecy'], notes=['**Kerckhoffs’s principle**: a cryptosystem must stay secure even if everything except the KEY is public. Assume Eve knows the algorithm.'],
            exam=[mcq('Kerckhoffs’s principle says the security of a cryptosystem should depend only on:', ['The secrecy of the key', 'The secrecy of the algorithm', 'The length of the message', 'The hardware used'], 0, '')], weight=3),
    10: dict(notes=['Three dimensions: operations used (substitution, transposition), number of keys (symmetric, asymmetric), how plaintext is processed (block, stream).']),
    11: dict(notes=['Same key for both = symmetric (conventional). Different keys = asymmetric (public-key).']),
    12: dict(notes=['Cipher classification tree.']),
    13: dict(notes=['Symmetric cryptosystems use substitution (replace) and transposition (rearrange).']),
    14: dict(notes=['Symmetric key: one shared key encrypts and decrypts.']),
    15: dict(notes=['Proof that decryption recovers the plaintext: Bob computes D_K(E_K(P)) = P.']), 16: dict(notes=['Same key locks and unlocks.']),
    17: dict(notes=['Symmetric needs: efficient E and D, and the ciphertext must be hard to invert without the key. Problem: secure key distribution.'],
             past=[past('m181', 'MCQ · problem with symmetric encryption = key distribution'), past('mC', 'D · why symmetric is preferred for bulk data')],
             exam=[mcq('The classic problem with symmetric encryption is:', ['Secure distribution of the secret key', 'It is slower than asymmetric', 'Algorithms are proprietary', 'Work factor ignores key size'], 0, 'Major 181.'),
                   short('Why is symmetric encryption preferred for large amounts of data? (Major C)', 'It uses one shared key and simple, fast operations (substitution, permutation, XOR), so it is far faster and lighter than asymmetric algorithms, which do heavy maths on huge numbers. Asymmetric is used only to exchange the symmetric key or to sign (hybrid encryption).')],
             weight=3),
    18: dict(notes=['**Caesar**: shift every letter by k: C = (P + k) mod 26.'], tips=[tip(CIPHERS)],
             past=[past('mA', 'A · find the Caesar key')],
             exam=[mcq('Plaintext GLOBAL… becomes QVYLKV…. What is the Caesar key?', ['10', '6', '16', '3'], 0, 'Major A: G(6) → Q(16).'),
                   mcq('Caesar with shift 3 encrypts HELLO as:', ['KHOOR', 'EBIIL', 'IFMMP', 'LIPPS'], 0, '')],
             weight=3),
    19: dict(notes=['Shift 3 example.']), 20: dict(notes=['Shift 1 example.']),
    21: dict(notes=['ROT13; a general substitution cipher has 26! keys.']),
    22: dict(notes=['Keyword cipher: write the keyword (no repeats) then the rest of the alphabet as the cipher alphabet.']),
    23: dict(notes=['Keyword example (“zebras”).']), 24: dict(notes=['Keyword example, continued.']),
    25: dict(notes=['Monoalphabetic ciphers fall to frequency analysis → encrypt pairs of letters (Playfair).']),
    26: dict(notes=['Playfair 5×5 matrix: keyword letters (no repeats), then the remaining letters; I/J share a cell.']),
    27: dict(notes=['Rules: pairs; X between doubled letters; same row → right; same column → below; rectangle → own row, other letter’s column.'],
             tips=[tip(CIPHERS)],
             past=[past('mB', 'B · Playfair COMMITTEES with EFFECTIVENESS'), past('mC', 'A · Playfair decryption'), past('mA', 'B · Playfair pairs', related=True)],
             exam=[short('Encrypt COMMITTEES with Playfair, keyword EFFECTIVENESS (I/J together). (Major B)', 'Matrix rows: E F C T I / V N S A B / D G H K L / M O P Q R / U W X Y Z. Pairs: CO MX MI TX TE ES → FP PU RE CY IF CV.'),
                   mcq('In Playfair, two letters in the same row are replaced by:', ['The letters to their right', 'The letters below them', 'The opposite corners', 'Themselves'], 0, '')],
             weight=3),
    28: dict(notes=['HELLO → HE LX LO.']),
    29: dict(notes=['26 × 26 = 676 digrams: much better than monoalphabetic, but still breakable with digram frequencies.'],
             exam=[short('In Playfair, what does cryptanalysis depend on? (Major C)', 'Recovering the 5×5 key square built from the keyword, usually through digram frequency analysis.')], weight=2),
    30: dict(notes=['**Vigenère**: repeat the key; C = (P + K) mod 26.'],
             past=[past('mB', 'C · decrypt with key RIYADH'), past('f221a', 'MCQ · Caesar with a keyword = Vigenère')],
             exam=[mcq('An advanced Caesar cipher that shifts each letter by a keyword letter is:', ['Vigenère', 'Playfair', 'Hill', 'Rail fence'], 0, 'Final 221 A.'),
                   short('Decrypt CMRUVLERMYOLRX with Vigenère key RIYADH. (Major B)', 'Subtract the repeated key RIYADHRIYADHRI letter by letter: LETUSENJOYLEAP (“let us enjoy LEAP”).')],
             weight=3),
    31: dict(notes=['Vigenère decryption: subtract the key letter.']),
    32: dict(notes=['Frequency analysis breaks substitution ciphers (E, T, A are most common in English).']),
    33: dict(notes=['**One-time pad** (Vernam/Mauborgne 1917): a truly random key as long as the message, used once → unbreakable.'],
             exam=[mcq('Which cipher is theoretically unbreakable?', ['One-time pad', 'Vigenère', 'Playfair', 'DES'], 0, '')], weight=3),
    34: dict(notes=['One-time pad example: SEND HELP plus a random pad gives ZNSFTFLV (this slide numbers A = 1).']),
    35: dict(notes=['**Hill** (1929): m letters at a time as a vector, multiplied by an m × m key matrix mod 26.'],
             past=[past('mA', 'C · Hill encrypt HELP'), past('mC', 'B · Hill key suitability and decryption')],
             exam=[short('Encrypt HE with a Hill key K = [[3, 3], [2, 5]] using the row approach. (Major A)', 'HE = (7, 4). (7, 4) × K = (7·3 + 4·2, 7·3 + 4·5) = (29, 41) mod 26 = (3, 15) → DP.'),
                   tf('Any 2 × 2 matrix can be used as a Hill cipher key.', False, 'Its determinant must have an inverse mod 26 (coprime with 26).')],
             weight=3),
    36: dict(notes=['Hill as equations: each ciphertext letter is a weighted sum of both plaintext letters, mod 26. In matrix form C = K × P, with P written as a column.']),
    37: dict(notes=['Worked example: “july” with K = [[11, 8], [3, 7]] encrypts to “DELW”, using the row approach C = P × K mod 26.']),
    38: dict(notes=['Decryption: P = K⁻¹ × C mod 26, using the inverse of the key matrix.']),
    39: dict(notes=['Inverse key: K⁻¹ = det⁻¹ × adj(K) mod 26.']),
    40: dict(kind='section', title='Transposition Cipher'),
    41: dict(notes=['Transposition keeps the letters but changes their positions: write in rows, permute/read columns by the key.'],
             past=[past('mA', 'B · columnar transposition')],
             exam=[mcq('A cipher that keeps the letters but rearranges their positions is a:', ['Transposition cipher', 'Substitution cipher', 'Stream cipher', 'Hash'], 0, '')], weight=3),
    42: dict(notes=['Columnar transposition: whole columns of the plaintext table are moved to new positions by the key.']), 43: dict(notes=['Tracing plaintext column 1 (A, F, I, T) to ciphertext column 3.']), 44: dict(notes=['Tracing plaintext column 4 (O, E, A, A) to ciphertext column 1.']), 45: dict(notes=['Full example: write row by row, reorder the 5 columns with key 3 1 4 5 2, read column by column.']),
    46: dict(notes=['Modern ciphers overview.']), 47: dict(notes=['A modern block cipher.']), 48: dict(notes=['Block ciphers.']),
    49: dict(notes=['Block cipher: fixed-length blocks of b bits (e.g., 128).']),
    50: dict(notes=['Plaintext length must be a multiple of b → pad the last block unambiguously.']),
    51: dict(notes=['Count characters as bytes; blocks = ceil(bytes / (b/8)); padding = blocks × (b/8) − bytes.'],
             past=[past('mA', 'D · blocks and padding for “Incomprehensibilities”'), past('mB', 'blocks and padding, b = 64')],
             exam=[short('b = 128 bits. Plaintext “Incomprehensibilities”. How many blocks and how many padded bits? (Major A)', '21 characters = 21 bytes. A block holds 16 bytes → 2 blocks (32 bytes). Padding = 32 − 21 = 11 bytes = 88 bits.'),
                   mcq('b = 64 bits, plaintext of 29 bytes. How many blocks?', ['4', '3', '5', '29'], 0, 'Major B: 8 bytes per block → 4 blocks, 3 bytes (24 bits) of padding.')],
             weight=3),
    52: dict(notes=['DES: IBM, adopted 1977, 56-bit key, 64-bit blocks; now broken by brute force.']),
    53: dict(notes=['3DES: three DES passes with three keys: C = E_K3(D_K2(E_K1(P))).']),
    54: dict(notes=['3DES decryption reverses it: P = D_K1(E_K2(D_K3(C))).'],
             past=[past('f221a', 'MCQ · 3DES decryption order'), past('mA', 'A · 3DES with K1≠K2≠K3')],
             exam=[mcq('3DES decryption order is:', ['Decrypt with K3, encrypt with K2, decrypt with K1', 'Encrypt with K1, decrypt with K2, encrypt with K3', 'Decrypt with K1, encrypt with K2, decrypt with K3', 'Encrypt with K3, decrypt with K2, encrypt with K1'], 0, 'Final 221 A and Major A.')],
             weight=3),
    55: dict(notes=['AES: NIST 2001 (Rijndael), 128-bit blocks, 128/192/256-bit keys.'],
             exam=[mcq('AES uses a block size of:', ['128 bits', '64 bits', '56 bits', '256 bits only'], 0, '')], weight=2),
    56: dict(notes=['A mode describes how a block cipher handles a sequence of blocks. ECB: each block alone (identical blocks → identical ciphertext).'], tips=[tip(MODES)]),
    57: dict(notes=['**CBC**: XOR each plaintext block with the previous ciphertext block (IV first), then encrypt. Decrypt: P[i] = D_K(C[i]) ⊕ C[i−1].'],
             past=[past('mA', 'D · identify the mode and write P[2]'), past('mB', 'D · identify the mode and write C[2]')],
             exam=[short('In CBC, write the decryption function for P[2]. (Major A)', 'P[2] = D_K(C[2]) ⊕ C[1] (with C[−1] = IV for the first block).'),
                   mcq('Which mode XORs each plaintext block with the previous ciphertext block before encryption?', ['CBC', 'ECB', 'CTR', 'OFB'], 0, '')],
             weight=3),
    58: dict(notes=['**CFB**: encrypt the previous ciphertext block, then XOR with the plaintext: C[i] = E_K(C[i−1]) ⊕ P[i].'],
             past=[past('mA', 'A · pick the CFB figure')],
             exam=[mcq('C[i] = E_K(C[i−1]) ⊕ P[i] describes:', ['CFB', 'CBC', 'ECB', 'CTR'], 0, 'Major A.')], weight=3),
    59: dict(notes=['**OFB**: keystream from repeatedly encrypting the IV; C[i] = V[i] ⊕ P[i].']),
    60: dict(notes=['**CTR**: keystream = E_K(counter); blocks can be processed in parallel.']),
    61: dict(notes=['Attacker’s objective: recover the KEY. Two approaches: cryptanalysis and brute force.']),
    62: dict(notes=['Cryptanalysis by attacker knowledge: ciphertext only, known plaintext, chosen plaintext, chosen ciphertext.']),
    63: dict(notes=['Ciphertext only: the attacker has only ciphertext (hardest for the attacker).']),
    64: dict(notes=['Known plaintext: has plaintext–ciphertext pairs.']),
    65: dict(notes=['Chosen plaintext: can encrypt texts of their choice.'],
             exam=[mcq('An attacker who can get any plaintext of their choice encrypted is performing a:', ['Chosen-plaintext attack', 'Ciphertext-only attack', 'Known-plaintext attack', 'Brute-force attack'], 0, '')], weight=2),
    66: dict(notes=['Chosen ciphertext: can get chosen ciphertexts decrypted.']),
    67: dict(notes=['Brute force: try every key; effort grows with key size.']),
    68: dict(notes=['End of chapter.'], seen=[see('ch6.1', 3, 'Asymmetric cryptography')]),
}

# Extra practice MCQs (scripts/cys401_annotated/practice.py), spread evenly over A-D.
from .common import add_practice  # noqa: E402
from .practice import PRACTICE  # noqa: E402
add_practice(ANN, PRACTICE[DECK['key']])

# Extra explanations and examples (scripts/cys401_annotated/explain.py).
from .common import add_notes  # noqa: E402
from .explain import EXPLAIN  # noqa: E402
add_notes(ANN, EXPLAIN.get(DECK['key'], {}))
