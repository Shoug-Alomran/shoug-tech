"""Facts about ELAN235, taken from the course syllabus (Semester II 2026/27, shared with ELAN335).

The syllabus lists weekly topics without chapter numbers. Its order follows the textbook (Jones 2019), so the topics
are numbered here in that order; the instructor's own files call the second one "Chapter 2". Major 1 is in Week 7 and
comes after topics 1-4. Used by scripts/build_elan235.py.
"""
from finance_courses import course, deck

M1, M2 = ["Major 1"], ["Major 2"]
COURSE = course(
    "ELAN235", "Analyzing English Discourse", "تحليل الخطاب باللغة الإنجليزية", 3, "ELAN130",
    "ELAN235 explores how language varies with subject, social setting, purpose, and the roles and identities of the people "
    "involved. You analyze conversations, interviews, public speaking, emails, texts and media articles. Taught with ELAN335. "
    "Textbook: Discourse Analysis by R. H. Jones, 2nd Edition.",
    "يدرس مقرر ELAN235 كيف تختلف اللغة باختلاف الموضوع والموقف الاجتماعي والغرض وأدوار المشاركين وهوياتهم، من خلال تحليل "
    "المحادثات والمقابلات والخطابة والرسائل والمقالات الإعلامية. يُدرَّس مع ELAN335. الكتاب المقرر: Discourse Analysis للمؤلف Jones، الطبعة الثانية.",
    [("Demonstrate understanding of key concepts in discourse analysis.", "إظهار فهم المفاهيم الأساسية في تحليل الخطاب."),
     ("Demonstrate familiarity with several approaches to discourse analysis.", "إظهار الإلمام بعدة مناهج لتحليل الخطاب."),
     ("Use different discourse analysis methods effectively.", "استخدام أساليب تحليل الخطاب المختلفة بفاعلية."),
     ("Communicate critical analyses of selected texts individually or collaboratively.",
      "عرض تحليلات نقدية لنصوص مختارة فرديًا أو جماعيًا.")],
    [("Major 1", "الاختبار الفصلي الأول", "20%"), ("Major 2", "الاختبار الفصلي الثاني", "20%"),
     ("Four Projects", "أربعة مشاريع", "20%"), ("Final Examination", "الاختبار النهائي", "40%")],
    "Chapter",
    [(1, "What Is Discourse Analysis?", "ما تحليل الخطاب؟", M1), (2, "Texts and Texture", "النصوص والنسيج النصي", M1),
     (3, "Texts and Their Social Functions", "النصوص ووظائفها الاجتماعية", M1), (4, "Discourse and Ideology", "الخطاب والأيديولوجيا", M1),
     (5, "Spoken Discourse", "الخطاب المنطوق", M2), (6, "Strategic Interaction", "التفاعل الاستراتيجي", M2),
     (7, "Context, Culture and Communication", "السياق والثقافة والتواصل", M2),
     (8, "Digital and Social Media Discourse", "خطاب الوسائط الرقمية والاجتماعية", M2),
     (9, "Multimodal Discourse Analysis", "تحليل الخطاب متعدد الوسائط", M2),
     (10, "Corpus-Assisted Discourse Analysis", "تحليل الخطاب بمساعدة المدونات اللغوية", []),
     (11, "Critical Media Literacy", "الوعي الإعلامي النقدي", []), (12, "Integrated Discourse Analysis", "تحليل الخطاب المتكامل", [])],
    [deck("chapter-1.pdf", "chapter-1-what-is-discourse-analysis", "Chapter", 1, "What Is Discourse Analysis?", "ما تحليل الخطاب؟", 17),
     deck("chapter-2.pdf", "chapter-2-texts-and-texture", "Chapter", 2, "Texts and Texture", "النصوص والنسيج النصي", 21)],
    [("Major Exam 1 — Chapters 1–4", "الاختبار الفصلي الأول — الفصول 1–4", [1, 2])],
    "SCOPE — The syllabus puts Major 1 in Week 7, after four topics, and Major 2 in Week 13, after five more. It doesn't list "
    "exam chapters, so check with your instructor. Only Chapters 1 and 2 have slides so far, so the count leaves out Chapters 3 and 4.",
    "تضع الخطة الدراسية الاختبار الفصلي الأول في الأسبوع 7 بعد أربعة موضوعات، والثاني في الأسبوع 13 بعد خمسة موضوعات أخرى. لا تحدد الخطة "
    "فصول الاختبارات، لذا تأكد من أستاذ المقرر. تتوفر شرائح الفصلين 1 و2 فقط حتى الآن، لذلك لا يشمل العدد الفصلين 3 و4.",
    [("major-1-mock-%s" % x.lower(), "Major 1 Mock Exam %s" % x, (1, 2),
      "Chapters 1 and 2. The real format isn't published, so this one is a best guess from the slides and handouts. Major 1 "
      "should also cover Chapters 3 and 4, which have no slides here yet.") for x in "ABC"])
COURSE.update(url="/academics/humanities/elan235/", section="humanities")
# (folder, title) in Study Material: the instructor's practice handouts, folder/folder.pdf next to the original .docx.
HANDOUTS = [("chapter-1-practice-handout", "Chapter 1 Practice Handout"), ("chapter-2-practice-handout", "Chapter 2 Practice Handout")]
