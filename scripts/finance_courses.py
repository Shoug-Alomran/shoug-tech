"""Facts about the four finance courses, taken from each course's syllabus.pdf (Semester II 2026/27).

Used by build_finance_courses.py. `chapters` lists every chapter on the syllabus; those with a deck in
`decks` get slides, breakdown, mind map, quiz and annotated slides, the rest show NO SLIDES YET.
"""
import re

U = "/academics/business/"


def deck(source, slug, word, n, title, title_ar, pages):
    ar = {"Chapter": "الفصل", "Topic": "الموضوع"}[word]
    return {"tuple": (source, slug, "%s %d - %s" % (word, n, title), "%s %d - %s" % (ar, n, title_ar),
                      "%s %d" % ({"Chapter": "CH", "Topic": "TOPIC"}[word], n)),
            "n": n, "title": title, "pages": pages, "slug": slug,
            "study": "%02d-%s" % (n, re.sub(r"^(chapter|topic)-\d+-", "", slug))}


def course(code, name, name_ar, credits, prereqs, desc, desc_ar, outcomes, weights, word, chapters, decks, counts,
           scope, scope_ar, study_exams):
    return {
        "code": code, "url": U + code.lower() + "/", "section": "business", "name": name, "name_ar": name_ar,
        "credits": credits, "prereqs": prereqs, "prereqs_ar": prereqs, "file_id": "262-" + code, "syllabus": True,
        "description": desc, "description_ar": desc_ar, "outcomes": outcomes, "weights": weights,
        "word": word, "chapters": chapters, "deck_info": decks, "decks": [d["tuple"] for d in decks],
        "counts": counts, "scope": scope, "scope_ar": scope_ar, "study_exams": study_exams,
    }


COURSES = [
    course(
        "FIN340", "Real Estate Principles", "مبادئ إدارة العقارات", 3, "FIN210",
        "FIN340 develops an understanding of the decisions involved in real estate: terminology and legal concepts, "
        "ownership and the rights of the parties, appraisal and valuation, and the financing of residential and "
        "non-residential property. Textbook: Real Estate Principles by Ling and Archer, 6th Edition.",
        "ينمي مقرر FIN340 فهم القرارات المتعلقة بالعقارات: المصطلحات والمفاهيم القانونية، والملكية وحقوق الأطراف، "
        "وتقييم العقارات، وتمويل العقارات السكنية وغير السكنية. الكتاب المقرر: Real Estate Principles، الطبعة السادسة.",
        [("Recognize fundamentals of real estate legal concepts, appraisal, financing and investment.",
          "التعرف على أساسيات المفاهيم القانونية العقارية والتقييم والتمويل والاستثمار."),
         ("Differentiate between mortgage financing for residential and commercial properties.",
          "التمييز بين التمويل العقاري للعقارات السكنية والتجارية."),
         ("Interpret risks involved in real estate financing and investment.",
          "تفسير المخاطر المرتبطة بالتمويل والاستثمار العقاري."),
         ("Solve problems related to real estate appraisal and financing.",
          "حل المسائل المتعلقة بتقييم العقارات وتمويلها."),
         ("Communicate effectively through written work and oral presentation.",
          "التواصل بفاعلية كتابيًا وشفهيًا."),
         ("Collect and interpret data related to the real estate market.",
          "جمع بيانات السوق العقاري وتفسيرها.")],
        [("Class Activities", "الأنشطة الصفية", "5%"), ("Major 1", "الاختبار الفصلي الأول", "18%"),
         ("Major 2", "الاختبار الفصلي الثاني", "20%"), ("Project", "المشروع", "12%"),
         ("Attendance and Participation", "الحضور والمشاركة", "5%"), ("Final Examination", "الاختبار النهائي", "40%")],
        "Chapter",
        [(1, "Introduction to Real Estate", "مقدمة في العقارات", ["Major 1"]),
         (2, "Rights and Interests in Land", "الحقوق والمصالح في الأرض", ["Major 1"]),
         (3, "Conveying Real Property Interests", "نقل حقوق الملكية العقارية", ["Major 1"]),
         (7, "Sales Comparison and Cost Approaches", "منهج مقارنة المبيعات ومنهج التكلفة", ["Major 2"]),
         (8, "Income Approach", "منهج الدخل", ["Major 2"]),
         (9, "Mortgage Loans", "القروض العقارية", []),
         (15, "Residential Mortgage Types and Decisions", "أنواع وقرارات الرهن السكني", []),
         (16, "Non-Residential Mortgage Types and Decisions", "أنواع وقرارات الرهن غير السكني", []),
         (18, "Ratio Analysis", "تحليل النسب", [])],
        [deck("Ling_REP_6e_Chap001_PPT_edited_21664757ed87c59748198fd94c11ea71.pdf", "chapter-1-introduction-to-real-estate",
              "Chapter", 1, "Introduction to Real Estate", "مقدمة في العقارات", 24),
         deck("Ling_REP_6e_Chap002_PPT_edited_577a855efb11e1b0e479627c353161c9.pdf", "chapter-2-rights-and-interests-in-land",
              "Chapter", 2, "Rights and Interests in Land", "الحقوق والمصالح في الأرض", 46)],
        [("Major 1 — Chapters 1–3", "الاختبار الفصلي الأول — الفصول 1–3", [1, 2])],
        "SCOPE — Taken from the course syllabus: Major 1 covers Chapters 1, 2 and 3, Major 2 covers Chapters 7 and 8, and "
        "the Final is comprehensive. Only Chapters 1 and 2 have slides so far, so the count leaves out Chapter 3.",
        "النطاق مأخوذ من الخطة الدراسية: الاختبار الفصلي الأول يغطي الفصول 1 و2 و3، والاختبار الفصلي الثاني الفصلين 7 و8، "
        "والاختبار النهائي شامل. تتوفر شرائح الفصلين 1 و2 فقط حتى الآن، لذلك لا يشمل العدد الفصل 3.",
        [("major-1", "Major 1", (1, 2), "Covers Chapters 1 and 2. Major 1 also covers Chapter 3, which has no slides here yet.")]),
    course(
        "FIN420", "Investment Portfolio Management", "إدارة محفظة الاستثمار", 3, "FIN320",
        "FIN420 analyzes the factors that affect the value of financial securities, fundamental and technical approaches, "
        "valuation techniques, and modern portfolio theory: how portfolios are built and managed for individuals and "
        "institutions. Textbook: Essentials of Investments by Bodie, Kane and Marcus.",
        "يحلل مقرر FIN420 العوامل المؤثرة في قيمة الأوراق المالية، والتحليل الأساسي والفني، وأساليب التقييم، ونظرية المحفظة "
        "الحديثة وكيفية بناء المحافظ وإدارتها للأفراد والمؤسسات. الكتاب المقرر: Essentials of Investments.",
        [("Identify how to construct and manage a collection of investments.", "تحديد كيفية بناء مجموعة استثمارات وإدارتها."),
         ("Analyze the process of portfolio management and security valuation.", "تحليل عملية إدارة المحافظ وتقييم الأوراق المالية."),
         ("Evaluate equity by using fundamental and technical analysis in order to form an optimized portfolio.",
          "تقييم الأسهم بالتحليل الأساسي والفني لتكوين محفظة مثلى."),
         ("Apply a range of databases, financial portals and online simulations for portfolio management.",
          "استخدام قواعد البيانات والبوابات المالية والمحاكاة لإدارة المحافظ."),
         ("Demonstrate good communication and numerical skills through assignments, discussions and report writing.",
          "إظهار مهارات التواصل والمهارات العددية."),
         ("Appraise portfolios and fund manager performance.", "تقييم أداء المحافظ ومديري الصناديق.")],
        [("Major 1", "الاختبار الفصلي الأول", "20%"), ("Major 2", "الاختبار الفصلي الثاني", "20%"),
         ("Assignments", "الواجبات", "7%"), ("Project", "المشروع", "8%"), ("Attendance", "الحضور", "5%"),
         ("Final Examination", "الاختبار النهائي", "40%")],
        "Chapter",
        [(1, "Investments: Background and Issues", "الاستثمارات: خلفية وقضايا", ["Major 1"]),
         (6, "Efficient Diversification", "التنويع الكفء", ["Major 1"]),
         (13, "Equity Valuation", "تقييم الأسهم", ["Major 1"]),
         (9, "Behavioral Finance and Technical Analysis", "المالية السلوكية والتحليل الفني", ["Major 2"]),
         (11, "Managing Bond Portfolios", "إدارة محافظ السندات", ["Major 2"]),
         (7, "Capital Asset Pricing and Arbitrage Pricing Theory", "تسعير الأصول الرأسمالية ونظرية المراجحة", []),
         (18, "Portfolio Performance Evaluation", "تقييم أداء المحافظ", []),
         (22, "Investment Policy and Objectives", "سياسة الاستثمار وأهدافه", [])],
        [deck("../Bodie_Essentials_2024_Release_Chapter_01_PPT_effecbe3f066e861002f8728c740b69d.pdf",
              "chapter-1-investments-background-and-issues", "Chapter", 1, "Investments: Background and Issues",
              "الاستثمارات: خلفية وقضايا", 38)],
        [("Major 1 — Chapters 1, 6 and 13", "الاختبار الفصلي الأول — الفصول 1 و6 و13", [1])],
        "SCOPE — Taken from the course syllabus: Major 1 covers Chapters 1, 6 and 13, Major 2 covers Chapters 9 and 11, and "
        "the Final is comprehensive. Only Chapter 1 has slides so far.",
        "النطاق مأخوذ من الخطة الدراسية: الاختبار الفصلي الأول يغطي الفصول 1 و6 و13، والاختبار الفصلي الثاني الفصلين 9 و11، "
        "والاختبار النهائي شامل. تتوفر شرائح الفصل 1 فقط حتى الآن.",
        [("major-1", "Major 1", (1,), "Covers Chapter 1 only. Major 1 also covers Chapters 6 and 13, which have no slides here yet.")]),
    course(
        "FIN432", "Finance of Artificial Intelligence and Fintech", "تمويل الذكاء الاصطناعي والتقنيات المالية (فينتك)", 3,
        "FIN320, FIN335",
        "FIN432 introduces Artificial Intelligence and financial technology through the lens of finance theory: types of "
        "data and learning, finance and AI, data-driven finance, algorithmic trading, risk management, and Fintech topics "
        "such as crypto assets and central bank digital currencies. Textbooks: Artificial Intelligence in Finance (Hilpisch, "
        "2020) and Economics of Fintech (2021).",
        "يقدم مقرر FIN432 الذكاء الاصطناعي والتقنية المالية من منظور النظرية المالية: أنواع البيانات والتعلم، والتمويل والذكاء "
        "الاصطناعي، والتمويل المبني على البيانات، والتداول الخوارزمي، وإدارة المخاطر، والأصول المشفرة والعملات الرقمية للبنوك المركزية.",
        [("Explain the statistical concepts related to artificial intelligence (AI).", "شرح المفاهيم الإحصائية المرتبطة بالذكاء الاصطناعي."),
         ("Explain the theoretical concepts behind financial technology (Fintech).", "شرح المفاهيم النظرية للتقنية المالية."),
         ("Analyze the tools employed in AI-driven data used in Fintech.", "تحليل الأدوات المستخدمة في بيانات الذكاء الاصطناعي في التقنية المالية."),
         ("Distinguish how AI and Fintech can empower the financial service sector.", "تمييز كيف يمكّن الذكاء الاصطناعي والتقنية المالية قطاع الخدمات المالية."),
         ("Estimate the efficiency gained through AI-driven instruments used in Fintech.", "تقدير الكفاءة المكتسبة من أدوات الذكاء الاصطناعي."),
         ("Demonstrate responsibility through report writing and presentation.", "إظهار المسؤولية في كتابة التقارير والعرض."),
         ("Collect, analyze and interpret big financial data.", "جمع البيانات المالية الضخمة وتحليلها وتفسيرها.")],
        [("Major 1", "الاختبار الفصلي الأول", "20%"), ("Major 2", "الاختبار الفصلي الثاني", "20%"),
         ("Group Project", "المشروع الجماعي", "15%"), ("Attendance and Participation", "الحضور والمشاركة", "5%"),
         ("Final Examination", "الاختبار النهائي", "40%")],
        "Topic",
        [(1, "AI: Types of Data and Learning", "الذكاء الاصطناعي: أنواع البيانات والتعلم", ["Major 1"]),
         (2, "Finance and Artificial Intelligence", "التمويل والذكاء الاصطناعي", ["Major 1"]),
         (3, "Data-Driven Finance", "التمويل المبني على البيانات", ["Major 2"]),
         (4, "Algorithmic Trading", "التداول الخوارزمي", ["Major 2"]),
         (5, "Risk Management", "إدارة المخاطر", []),
         (6, "AI-Based Competition", "المنافسة المبنية على الذكاء الاصطناعي", []),
         (7, "Fintech: A Macroeconomic Perspective", "التقنية المالية: منظور اقتصادي كلي", []),
         (8, "Crypto Assets and Central Bank Digital Currencies", "الأصول المشفرة والعملات الرقمية للبنوك المركزية", []),
         (9, "Impact of Fintech on Financial Institutions", "أثر التقنية المالية على المؤسسات المالية", []),
         (10, "Reconciling AI and Fintech", "التوفيق بين الذكاء الاصطناعي والتقنية المالية", [])],
        [deck("Finance of AI - Topic 1 - AI -Types of Data  Learning_48b323cce5ab0974a2ebe8e0b3f51d83.pdf",
              "topic-1-ai-types-of-data-and-learning", "Topic", 1, "AI: Types of Data and Learning",
              "الذكاء الاصطناعي: أنواع البيانات والتعلم", 40),
         deck("Finance of AI - Topic 2 - Finance and AI_the latest_6d14c7115b287078c9563d7bfce511a0.pdf",
              "topic-2-finance-and-artificial-intelligence", "Topic", 2, "Finance and Artificial Intelligence",
              "التمويل والذكاء الاصطناعي", 34)],
        [("Major 1 — Topics 1–2", "الاختبار الفصلي الأول — الموضوعان 1–2", [1, 2])],
        "SCOPE — Taken from the course syllabus: Major 1 covers Topics 1 and 2, Major 2 covers Topics 3 and 4, and the Final "
        "comes last. The Topic 1 count includes 15 pages of typed class notes at the end of the PDF. Topics 3–10 have no slides yet.",
        "النطاق مأخوذ من الخطة الدراسية: الاختبار الفصلي الأول يغطي الموضوعين 1 و2، والاختبار الفصلي الثاني الموضوعين 3 و4. "
        "يشمل عدد الموضوع 1 خمس عشرة صفحة من ملاحظات المحاضرة في آخر الملف. لا توجد شرائح للموضوعات 3–10 بعد.",
        [("major-1", "Major 1", (1, 2), "Covers Topics 1 and 2, which is everything on Major 1.")]),
    course(
        "FIN472", "Applied Finance Lab", "مختبر التمويل التطبيقي", 2, "FIN310, FIN320",
        "FIN472 is a hands-on lab that applies financial theory to real markets with Excel, Bloomberg and AI tools: total, "
        "systematic and unsystematic risk, beta, portfolio optimization, volatility, value at risk, stock valuation, credit "
        "risk, forecasting and the cost of financing.",
        "مقرر FIN472 مختبر عملي يطبق النظرية المالية على الأسواق الفعلية باستخدام Excel وBloomberg وأدوات الذكاء الاصطناعي: "
        "المخاطر الكلية والمنتظمة وغير المنتظمة، وبيتا، وتحسين المحفظة، والتقلب، والقيمة المعرضة للخطر، وتقييم الأسهم، ومخاطر الائتمان.",
        [("Recognize the real-world importance of finance knowledge in an AI-driven financial environment.",
          "إدراك أهمية المعرفة المالية في بيئة مدفوعة بالذكاء الاصطناعي."),
         ("Analyze the risk profile of firms using AI-driven financial databases and advanced data analytics tools.",
          "تحليل مخاطر الشركات باستخدام قواعد البيانات وأدوات التحليل."),
         ("Discover real-world business solutions with AI-driven tools and financial databases to analyze, forecast and solve financial problems.",
          "إيجاد حلول واقعية باستخدام أدوات الذكاء الاصطناعي وقواعد البيانات المالية."),
         ("Demonstrate good communication and numerical skills through lab discussions, reports, models or code.",
          "إظهار مهارات التواصل والمهارات العددية."),
         ("Apply teamwork knowledge and skills for effective collaboration.", "تطبيق مهارات العمل الجماعي.")],
        [("Quiz 1", "الاختبار القصير الأول", "5%"), ("Major Exam", "الاختبار الفصلي", "20%"),
         ("Assignment", "الواجب", "5%"), ("Quiz 2", "الاختبار القصير الثاني", "5%"), ("Attendance", "الحضور", "5%"),
         ("Group Project", "المشروع الجماعي", "20%"), ("Final Examination", "الاختبار النهائي", "40%")],
        "Topic",
        [(1, "Risk, Beta and Time-Varying Beta", "المخاطر وبيتا وبيتا المتغيرة عبر الزمن", []),
         (2, "Portfolio Optimization", "تحسين المحفظة", []),
         (3, "Asset Price Volatility: Historical vs. Implied", "تقلب أسعار الأصول: التاريخي والضمني", []),
         (4, "Value at Risk and Expected Shortfall", "القيمة المعرضة للخطر والعجز المتوقع", []),
         (5, "Stock Valuation", "تقييم الأسهم", []),
         (6, "Credit Risk and Z-Score", "مخاطر الائتمان ودرجة Z", []),
         (7, "Forecasting and Financial Statements", "التنبؤ والقوائم المالية", []),
         (8, "Risk Parameters and the Cost of Financing", "معاملات المخاطر وتكلفة التمويل", [])],
        [deck("Topic 1_016112a6c823e454844c1145de34b267.pdf", "topic-1-risk-and-beta", "Topic", 1,
              "Risk, Beta and Time-Varying Beta", "المخاطر وبيتا وبيتا المتغيرة عبر الزمن", 19),
         deck("Topic 2- Portfolio Optimization_68329502b42ce090800c92db7b4ac7b7.pdf", "topic-2-portfolio-optimization", "Topic", 2,
              "Portfolio Optimization", "تحسين المحفظة", 15)],
        [("Major Exam — topics taught before Week 7", "الاختبار الفصلي — الموضوعات قبل الأسبوع 7", [1, 2])],
        "SCOPE — The syllabus gives exam weeks but not exam chapters: Quiz 1 is in Week 5 and the Major is in Week 7. Topics 1 "
        "and 2 are taught before both, and Topic 3 (volatility) starts in Week 6, so check with the instructor whether it is on "
        "the Major. Topics 3–8 have no slides yet.",
        "تذكر الخطة الدراسية أسابيع الاختبارات دون تحديد موضوعاتها: الاختبار القصير الأول في الأسبوع 5 والفصلي في الأسبوع 7. "
        "يُدرَّس الموضوعان 1 و2 قبلهما، ويبدأ الموضوع 3 في الأسبوع 6، فتأكد من الأستاذ إن كان ضمن الاختبار الفصلي.",
        [("quiz-1", "Quiz 1", (1, 2), "Covers Topics 1 and 2, taught before Week 5. The syllabus doesn't state the quiz's topics."),
         ("major", "Major Exam", (1, 2), "Covers Topics 1 and 2. Topic 3 starts in Week 6 and may also be on the Major; it has no slides here yet.")]),
]
BY_CODE = {c["code"]: c for c in COURSES}
