// Marketing study plan (135 credits), from ../university-offical-plans/marketing.pdf.
// Course rows: [code, English name, credits, prerequisites, Arabic name].
window.MARKETING_PLAN = {
  title: "Bachelor of Science in Marketing",
  source: "Official marketing study plan PDF (dated 31 December 2026)",
  preparatory: [
    {
      term: "prep1",
      courses: [
        ["PE001", "Preparatory Physical Education I", 1],
        ["PDS001", "Preparatory Development Skills I", 1],
        ["MATH001", "Preparatory Math I", 3, [], true],
        ["ENG020", "Preparatory English I (L&S)", 4, [], true],
        ["ENG010", "Preparatory English I (R&W)", 4, [], true],
        ["CMP011", "Computer Fundamentals I", 1, [], true],
      ],
    },
    {
      term: "prep2",
      courses: [
        ["PE002", "Preparatory Physical Education II", 1, ["PE001"]],
        ["PDS002", "Preparatory Development Skills II", 1, ["PDS001"]],
        ["MATH002", "Preparatory Math II", 3, ["MATH001"], true],
        ["ENG040", "Preparatory English II (L&S)", 4, ["ENG020"], true],
        ["ENG030", "Preparatory English II (R&W)", 4, ["ENG010"], true],
        ["CMP012", "Computer Fundamentals II", 1, ["CMP011"], true],
      ],
    },
  ],
  semesters: [
    {
      number: 1,
      courses: [
        ["ARAB101", "Arabic Writing", 2, [], "الكتابة العربية"],
        ["ENG101", "Intensive Writing", 3, [], "الكتابة المكثفة"],
        ["ISC101", "Islamic Ethics", 2, [], "الأخلاقيات الإسلامية"],
        [
          "ISC103",
          "Islamic Economic System",
          2,
          [],
          "النظام الاقتصادي في الإسلام",
        ],
        ["MATH101", "Finite Mathematics", 3, ["MATH002"], "الرياضيات المحدودة"],
        [
          "SCI101",
          "Introduction to Physical Science",
          3,
          [],
          "مقدمة في العلوم الفيزيائية",
        ],
        ["BUS101", "Introduction to Business", 3, [], "مقدمة في إدارة الأعمال"],
      ],
    },
    {
      number: 2,
      courses: [
        [
          "ARAB103",
          "Professional and Literary Writing",
          2,
          [],
          "الكتابة المهنية والأدبية",
        ],
        [
          "ENG103",
          "Research Writing Techniques",
          3,
          ["ENG101"],
          "تقنيات الكتابة البحثية",
        ],
        ["PSY101", "Introduction to Psychology", 3, [], "مقدمة في علم النفس"],
        [
          "ACC111",
          "Foundations in Financial Accounting",
          3,
          [],
          "أساسيات المحاسبة المالية",
        ],
        [
          "ECON101",
          "Principles of Microeconomics",
          3,
          [],
          "مبادئ الاقتصاد الجزئي",
        ],
        [
          "IS101",
          "Introduction to Information Technology",
          2,
          [],
          "مقدمة في تقنية المعلومات",
        ],
      ],
    },
    {
      number: 3,
      courses: [
        ["ARAB203", "Arabic Grammar", 2, [], "قواعد اللغة العربية"],
        ["COM201", "Communication Skills", 3, [], "مهارات الاتصال"],
        [
          "STAT101",
          "Introduction to Statistics and Probability Theory",
          3,
          ["MATH101"],
          "مقدمة في الإحصاء ونظرية الاحتمالات",
        ],
        [
          "ACC222",
          "Foundations in Managerial Accounting",
          3,
          [],
          "أساسيات المحاسبة الإدارية",
        ],
        ["BUS201", "Organizational Behavior", 3, ["BUS101"], "السلوك التنظيمي"],
        ["ECON103", "Macroeconomics", 3, [], "الاقتصاد الكلي"],
      ],
    },
    {
      number: 4,
      courses: [
        ["ETHC301", "Business Ethics", 3, ["BUS101"], "أخلاقيات العمل"],
        [
          "BUS373",
          "Management Information Systems",
          3,
          ["BUS101", "MATH101", "STAT101"],
          "نظم المعلومات الإدارية",
        ],
        [
          "CS202",
          "Computer Applications in Business",
          3,
          [],
          "تطبيقات الحاسب في الأعمال",
        ],
        [
          "FIN210",
          "Principles of Finance",
          3,
          ["ACC111", "ECON101"],
          "مبادئ التمويل",
        ],
        ["MKT301", "Principles of Marketing", 3, ["BUS101"], "مبادئ التسويق"],
        ["STAT271", "Statistical Analysis", 3, ["STAT101"], "التحليل الإحصائي"],
      ],
    },
    {
      number: 5,
      courses: [
        ["MKT310", "Consumer Behavior", 3, ["MKT301"], "سلوك المستهلك"],
        ["MKT320", "Promotion Management", 3, ["MKT301"], "إدارة الترويج"],
        ["MKT340", "Marketing Channels", 3, ["MKT301"], "قنوات التسويق"],
        [
          "BUS351",
          "International Business Management",
          3,
          ["BUS101", "MKT301"],
          "إدارة الأعمال الدولية",
        ],
        ["ECON207", "Money and Banking", 3, ["ECON103"], "النقود والبنوك"],
      ],
    },
    {
      number: 6,
      courses: [
        [
          "ISC105",
          "Studies of the Holy Qur'an",
          2,
          [],
          "دراسات في القرآن الكريم",
        ],
        [
          "ISC203",
          "Contemporary Financial Transactions",
          2,
          [],
          "المعاملات المالية المعاصرة",
        ],
        [
          "MKT350",
          "Marketing Research",
          3,
          ["MKT301", "STAT271"],
          "بحوث التسويق",
        ],
        ["MKT470", "Strategic Marketing", 3, ["MKT301"], "التسويق الإستراتيجي"],
        [
          "BUS231",
          "Legal Environment of Business",
          3,
          ["BUS101"],
          "البيئة القانونية للأعمال",
        ],
        [
          "BUS371",
          "Production and Operations Management",
          3,
          ["BUS101", "MATH101", "STAT101"],
          "إدارة الإنتاج والعمليات",
        ],
      ],
    },
    {
      number: 7,
      courses: [
        [
          "BUS495",
          "Strategic Management and Business Policy",
          3,
          ["BUS371", "FIN210", "MKT301"],
          "الإدارة الاستراتيجية وسياسة الأعمال",
        ],
      ],
    },
    {
      number: 8,
      courses: [
        ["MKT492", "Cooperative Training", 10, ["MKT301"], "التدريب التعاوني"],
      ],
    },
  ],
  // The PDF lists electives without a semester. `options` groups them by the
  // semester this site suggests; `slots` is how many the grid places there.
  electives: [
    {
      key: "A",
      label: "Physical Education - choose 2",
      credits: 2,
      count: 2,
      options: [
        {
          semester: 1,
          courses: [
            [
              "HPE101",
              "Health & Physical Education I",
              1,
              [],
              "التربية الصحية والبدنية 1",
            ],
            ["PE101", "Beginner Badminton", 1, [], "الريشة الطائرة - مبتدئ"],
            ["PE103", "Beginner Basketball", 1, [], "كرة السلة - مبتدئ"],
            ["PE105", "Beginner Gymnastics", 1, [], "الجمباز - مبتدئ"],
            ["PE107", "Beginner Handball", 1, [], "كرة اليد - مبتدئ"],
            ["PE109", "Beginner Soccer", 1, [], "كرة القدم - مبتدئ"],
            ["PE111", "Beginner Squash", 1, [], "الاسكواش - مبتدئ"],
            ["PE113", "Beginner Swimming", 1, [], "السباحة - مبتدئ"],
            [
              "PE115",
              "Beginner Table Tennis",
              1,
              ["PE002"],
              "تنس الطاولة - مبتدئ",
            ],
            ["PE117", "Beginner Tennis", 1, [], "التنس - مبتدئ"],
            ["PE119", "Beginner Volleyball", 1, [], "الكرة الطائرة - مبتدئ"],
            [
              "PE121",
              "Beginner Weight Training",
              1,
              [],
              "تدريب الأثقال - مبتدئ",
            ],
          ],
          slots: 1,
        },
        {
          semester: 2,
          courses: [
            [
              "HPE102",
              "Health & Physical Education II",
              1,
              [],
              "التربية الصحية والبدنية 2",
            ],
            [
              "PE201",
              "Intermediate Badminton",
              1,
              [],
              "الريشة الطائرة - متوسط",
            ],
            ["PE203", "Intermediate Basketball", 1, [], "كرة السلة - متوسط"],
            ["PE205", "Intermediate Gymnastics", 1, [], "الجمباز - متوسط"],
            ["PE207", "Intermediate Handball", 1, [], "كرة اليد - متوسط"],
            ["PE209", "Intermediate Soccer", 1, [], "كرة القدم - متوسط"],
            ["PE211", "Intermediate Squash", 1, [], "الاسكواش - متوسط"],
            ["PE213", "Intermediate Swimming", 1, [], "السباحة - متوسط"],
            [
              "PE215",
              "Intermediate Table Tennis",
              1,
              [],
              "تنس الطاولة - متوسط",
            ],
            ["PE217", "Intermediate Tennis", 1, [], "التنس - متوسط"],
            [
              "PE219",
              "Intermediate Volleyball",
              1,
              [],
              "الكرة الطائرة - متوسط",
            ],
            [
              "PE221",
              "Intermediate Weight Training",
              1,
              [],
              "تدريب الأثقال - متوسط",
            ],
          ],
          slots: 1,
        },
      ],
    },
    {
      key: "B",
      label: "Marketing Electives - choose 3",
      credits: 9,
      count: 3,
      options: [
        {
          semester: 6,
          slots: 1,
          courses: [
            [
              "MKT330",
              "Professional Selling and Sales Management",
              3,
              ["MKT301"],
              "البيع وإدارة المبيعات",
            ],
            ["MKT360", "Retail Management", 3, ["MKT301"], "إدارة التجزئة"],
            [
              "MKT370",
              "Business-to-Business Marketing",
              3,
              ["MKT301"],
              "التسويق بين منشآت الأعمال",
            ],
          ],
        },
        {
          semester: 7,
          slots: 2,
          courses: [
            [
              "MKT410",
              "Global Marketing",
              3,
              ["BUS351", "MKT301"],
              "التسويق العالمي",
            ],
            ["MKT420", "Direct Marketing", 3, ["MKT301"], "التسويق المباشر"],
            [
              "MKT430",
              "Marketing on the Internet",
              3,
              ["IS101", "MKT301"],
              "التسويق عبر الإنترنت",
            ],
            ["MKT440", "Service Marketing", 3, ["MKT301"], "تسويق الخدمات"],
            [
              "MKT450",
              "Marketing in Non-Profit Organizations",
              3,
              ["MKT301"],
              "التسويق في المنظمات غير الربحية",
            ],
            [
              "MKT460",
              "Export Marketing and Management",
              3,
              ["BUS351", "MKT301"],
              "تسويق وإدارة الصادرات",
            ],
          ],
        },
      ],
    },
    {
      key: "C",
      label: "Free Electives (11 credits) - choose 4",
      credits: 11,
      count: 4,
      options: [
        { semester: 5, slots: 1, courses: [] },
        {
          semester: 7,
          slots: 3,
          courses: [
            [
              "ACT101",
              "The Basics of Stage Acting",
              3,
              [],
              "أساسيات التمثيل المسرحي",
            ],
            ["ALM305", "Saudi Theater", 3, [], "المسرح السعودي"],
            ["ART100", "Drawing", 2, [], "الرسم"],
            ["ART102", "Painting", 2, [], "التلوين"],
            ["ART103", "Handcrafting", 2, [], "الأشغال اليدوية"],
            [
              "ART104",
              "Aesthetics of Arabic Calligraphy",
              2,
              [],
              "جماليات الخط العربي",
            ],
            ["ART105", "Digital Media Design", 2, [], "تصميم الوسائط الرقمية"],
            [
              "ART106",
              "Introduction to Animation Techniques",
              2,
              [],
              "مقدمة في تقنيات التحريك",
            ],
            [
              "ART107",
              "Jewelry and Accessory Design",
              2,
              [],
              "تصميم الحلي والمجوهرات",
            ],
            [
              "ASIA103",
              "Elementary Korean Language",
              3,
              [],
              "الكورية الأساسية",
            ],
            [
              "ASIA104",
              "Elementary Chinese Language",
              3,
              [],
              "الصينية الأساسية",
            ],
            [
              "CULT101",
              "Saudi Folklore and Culture I",
              3,
              [],
              "الفولكلور والثقافة السعودية 1",
            ],
            [
              "CULT102",
              "Saudi Folklore and Culture II",
              3,
              [],
              "الفولكلور والثقافة السعودية 2",
            ],
            [
              "ELP202",
              "Oral Communication for Social and Professional Purposes",
              3,
              ["COM201"],
              "التواصل الشفوي للأغراض الاجتماعية والمهنية",
            ],
            ["ELP203", "The Language of Advertising", 3, [], "لغة الإعلان"],
            [
              "ELP205",
              "Language and Digital Media",
              3,
              [],
              "اللغة والوسائط الرقمية",
            ],
            ["EUR101", "European Language I", 3, [], "لغة أوروبية 1"],
            ["ISC205", "Family in Islam", 2, [], "الأسرة في الإسلام"],
            [
              "JWL101",
              "Jewelry Design Foundations",
              3,
              [],
              "أساسيات تصميم المجوهرات",
            ],
            ["MATH111", "Calculus I", 3, ["MATH002"], "التفاضل والتكامل 1"],
            [
              "ASIA101",
              "Introduction to Japanese",
              3,
              [],
              "مقدمة في اليابانية",
            ],
            ["AVN291", "Air Transport Geography", 3, [], "جغرافيا النقل الجوي"],
            ["CHM101", "General Chemistry", 4, [], "الكيمياء العامة"],
            [
              "COM301",
              "Professional and Technical Presentations",
              2,
              ["COM201"],
              "العروض التقديمية المهنية والتقنية",
            ],
            [
              "COM401",
              "Interpersonal Skills for Leaders & Managers",
              3,
              ["BUS101"],
              "المهارات الشخصية للقادة والمديرين",
            ],
            [
              "ELAN460",
              "Professional and Ethical Issues",
              3,
              [],
              "القضايا المهنية والأخلاقية",
            ],
            ["ELE103", "Stress Management", 3, [], "إدارة الضغوط"],
            ["ELE109", "Public Relations", 3, [], "العلاقات العامة"],
            ["ELE110", "Entrepreneurship", 3, [], "ريادة الأعمال"],
            [
              "ELP306",
              "English for Fashion Professionals",
              3,
              [],
              "الإنجليزية لمتخصصي الأزياء",
            ],
            ["ELP309", "Film Criticism", 3, [], "النقد السينمائي"],
            ["EM101", "Engineering Drawing", 2, [], "الرسم الهندسي"],
            [
              "ENG113",
              "Advanced Academic Reading",
              3,
              ["ENG103"],
              "القراءة الأكاديمية المتقدمة",
            ],
            [
              "ENG114",
              "Introduction to Journalism",
              3,
              ["ENG103"],
              "مقدمة في الصحافة",
            ],
            ["ENG207", "Critical Thinking", 3, ["ENG103"], "التفكير الناقد"],
            ["ENG208", "Elementary Spanish", 3, [], "الإسبانية الأساسية"],
            [
              "ENG209",
              "Intermediate Spanish",
              3,
              ["ENG208"],
              "الإسبانية المتوسطة",
            ],
            [
              "ENG301",
              "Technical Writing and Translation",
              3,
              ["ENG101"],
              "الكتابة التقنية والترجمة",
            ],
            [
              "ENG302",
              "English for Business Communication",
              3,
              ["ENG103"],
              "الإنجليزية للاتصال في بيئة الأعمال",
            ],
            ["FRN101", "Elementary French", 3, [], "الفرنسية الأساسية"],
            ["GER101", "Elementary German 1", 3, [], "الألمانية الأساسية 1"],
            ["HIST151", "History of Law", 3, [], "تاريخ القانون"],
            [
              "HIST153",
              "Comparative Political Systems",
              3,
              [],
              "الأنظمة السياسية المقارنة",
            ],
            ["IR101", "Information Resources", 3, [], "مصادر المعلومات"],
            ["LAW101", "Principles Of Law", 3, [], "مبادئ القانون"],
            ["LAW150", "Administrative Law I", 3, [], "القانون الإداري 1"],
            ["LAW170", "Family Law", 2, [], "قانون الأسرة"],
            [
              "MATH211",
              "Calculus for Business",
              3,
              ["MATH101"],
              "التفاضل والتكامل للأعمال",
            ],
            ["PHY105", "Physics I", 4, [], "فيزياء 1"],
            ["AVN292", "Aviation and Tourism", 3, [], "الطيران والسياحة"],
            ["PEDXXX", "Physical Education (any course)", 1, [], "تربية بدنية"],
          ],
        },
      ],
    },
  ],
};

// The flat list the Classic, Old School, Roadmap and Stacks themes read.
window.MARKETING_PLAN.checklistCourses = function () {
  const toCourse = ([id, name, hours, prereqs], level) => ({
    id,
    name,
    hours,
    level,
    prereqs: prereqs || [],
  });
  return [
    ...this.preparatory.flatMap(({ term, courses }) =>
      courses.map((row) => toCourse(row, term === "prep1" ? 0 : 0.5)),
    ),
    ...this.semesters.flatMap(({ number, courses }) =>
      courses.map((row) => toCourse(row, number)),
    ),
    ...this.electives.flatMap(({ key, count, options }) => {
      const codes = new Set(
        options.flatMap(({ courses }) => courses.map((row) => row[0])),
      );
      return options.flatMap(({ semester, courses }) =>
        courses.map((row) => {
          const course = { ...toCourse(row, semester), group: key };
          // With one pick, a prerequisite from the same list can never be
          // ticked here, so name it instead of locking the course for good.
          const sameList = course.prereqs.filter((code) => codes.has(code));
          if (count === 1 && sameList.length) {
            course.prereqs = course.prereqs.filter((code) => !codes.has(code));
            course.name += ` (needs ${sameList.join(", ")} first)`;
          }
          return course;
        }),
      );
    }),
  ];
};
