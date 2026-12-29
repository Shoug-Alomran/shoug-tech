// Finance study plan (135 credits), from ../university-offical-plans/finance.pdf.
// Course rows: [code, English name, credits, prerequisites, Arabic name].
window.FINANCE_PLAN = {
  title: "Bachelor of Science in Finance",
  source: "Official finance study plan PDF (dated 29 December 2026)",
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
        ["BUS101", "Introduction to Business", 3, [], "مقدمة في إدارة الأعمال"],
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
        ["MATH101", "Finite Mathematics", 3, ["MATH002"], "الرياضيات المحدودة"],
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
          "ISC103",
          "Islamic Economic System",
          2,
          [],
          "النظام الاقتصادي في الإسلام",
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
          "ECON102",
          "Principles of Macroeconomics",
          3,
          [],
          "مبادئ الاقتصاد الكلي",
        ],
        [
          "ENG103",
          "Research Writing Techniques",
          3,
          ["ENG101"],
          "تقنيات الكتابة البحثية",
        ],
      ],
    },
    {
      number: 3,
      courses: [
        ["COM201", "Communication Skills", 3, [], "مهارات الاتصال"],
        [
          "ACC222",
          "Foundations in Managerial Accounting",
          3,
          [],
          "أساسيات المحاسبة الإدارية",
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
        [
          "SCI101",
          "Introduction to Physical Science",
          3,
          [],
          "مقدمة في العلوم الفيزيائية",
        ],
        [
          "STAT101",
          "Introduction to Statistics and Probability Theory",
          3,
          ["MATH101"],
          "مقدمة في الإحصاء ونظرية الاحتمالات",
        ],
      ],
    },
    {
      number: 4,
      courses: [
        ["ARAB203", "Arabic Grammar", 2, [], "قواعد اللغة العربية"],
        [
          "ISC203",
          "Contemporary Financial Transactions",
          2,
          [],
          "المعاملات المالية المعاصرة",
        ],
        [
          "FIN250",
          "Financial Markets and Institutions",
          3,
          ["FIN210"],
          "الأسواق والمؤسسات المالية",
        ],
        [
          "MATH211",
          "Calculus for Business",
          3,
          ["MATH101"],
          "التفاضل والتكامل للأعمال",
        ],
        [
          "BUS231",
          "Legal Environment of Business",
          3,
          ["BUS101"],
          "البيئة القانونية للأعمال",
        ],
        ["MKT301", "Principles of Marketing", 3, ["BUS101"], "مبادئ التسويق"],
        ["STAT271", "Statistical Analysis", 3, ["STAT101"], "التحليل الإحصائي"],
      ],
    },
    {
      number: 5,
      courses: [
        ["FIN310", "Corporate Finance", 3, ["FIN210"], "مالية الشركات"],
        [
          "FIN320",
          "Principles of Investment",
          3,
          ["FIN210", "FIN250"],
          "مبادئ الاستثمار",
        ],
        [
          "FIN340",
          "Real Estate Principles",
          3,
          ["FIN210"],
          "مبادئ إدارة العقارات",
        ],
        [
          "FIN351",
          "Ethics in Finance and the Codes of Trust",
          3,
          ["FIN210", "FIN250"],
          "الأخلاقيات في المالية والميثاق الأخلاقي",
        ],
        ["BUS201", "Organizational Behavior", 3, ["BUS101"], "السلوك التنظيمي"],
        ["ETHC301", "Business Ethics", 3, ["BUS101"], "أخلاقيات العمل"],
      ],
    },
    {
      number: 6,
      courses: [
        [
          "FIN315",
          "Financial Statement Analysis and Reporting",
          3,
          ["ACC111", "FIN210"],
          "تحليل القوائم المالية وإعداد التقارير",
        ],
        [
          "FIN321",
          "International Finance",
          3,
          ["FIN310"],
          "الإدارة المالية والدولية",
        ],
        [
          "FIN462",
          "Financial Modeling and Securities Valuation",
          3,
          ["FIN310", "FIN320"],
          "النمذجة المالية وتقييم الأسهم",
        ],
        [
          "BUS351",
          "International Business Management",
          3,
          ["BUS101"],
          "إدارة الأعمال الدولية",
        ],
        [
          "BUS373",
          "Management Information Systems",
          3,
          ["BUS101", "MATH101", "STAT101"],
          "نظم المعلومات الإدارية",
        ],
      ],
    },
    {
      number: 7,
      courses: [
        [
          "ISC105",
          "Studies of the Holy Qur'an",
          2,
          [],
          "دراسات في القرآن الكريم",
        ],
        [
          "FIN420",
          "Investment Portfolio Management",
          3,
          ["FIN320"],
          "إدارة محفظة الاستثمار",
        ],
        [
          "FIN472",
          "Applied Finance Lab",
          2,
          ["FIN310", "FIN320"],
          "مختبر التمويل التطبيقي",
        ],
        [
          "BUS495",
          "Strategic Management and Business Policy",
          3,
          ["BUS201", "FIN210", "MKT301"],
          "الإدارة الاستراتيجية وسياسة الأعمال",
        ],
      ],
    },
    {
      number: 8,
      courses: [["FIN492", "Cooperative Training", 10, [], "التدريب التعاوني"]],
    },
  ],
  // The PDF lists electives without a semester. `options` groups them by the
  // semester this site suggests, the first one their prerequisites allow.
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
        },
      ],
    },
    {
      key: "B",
      label: "Finance Electives - choose 2",
      credits: 6,
      count: 2,
      options: [
        {
          semester: 6,
          courses: [
            [
              "FIN335",
              "Financial Data Analysis",
              3,
              ["FIN310", "STAT271"],
              "تحليل البيانات المالية",
            ],
            [
              "FIN365",
              "Fixed Income Securities Valuation",
              3,
              ["FIN310"],
              "تقييم الأوراق المالية ذات الدخل الثابت",
            ],
            [
              "FIN440",
              "Real Estate Appraisal",
              3,
              ["FIN340"],
              "تقييم العقارات",
            ],
          ],
        },
        {
          semester: 7,
          courses: [
            [
              "FIN432",
              "Finance of Artificial Intelligence and Fintech",
              3,
              ["FIN320", "FIN335"],
              "تمويل الذكاء الاصطناعي والتقنيات المالية (فينتك)",
            ],
            [
              "FIN445",
              "Real Estate Finance and Investment",
              3,
              ["FIN340"],
              "التمويل والاستثمار العقاري",
            ],
            [
              "FIN465",
              "Financial Derivative Securities Valuation",
              3,
              ["FIN320"],
              "تقييم المشتقات المالية",
            ],
          ],
        },
      ],
    },
    {
      key: "C",
      label: "Free Elective - choose 1",
      credits: 3,
      count: 1,
      options: [
        {
          semester: 7,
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
            ["ELP203", "The Language of Advertising", 3, [], "لغة الإعلان"],
            [
              "ELP205",
              "Language and Digital Media",
              3,
              [],
              "اللغة والوسائط الرقمية",
            ],
            ["ISC205", "Family in Islam", 2, [], "الأسرة في الإسلام"],
            [
              "JWL101",
              "Jewelry Design Foundations",
              3,
              [],
              "أساسيات تصميم المجوهرات",
            ],
            ["MATH111", "Calculus I", 3, ["MATH002"], "التفاضل والتكامل 1"],
            ["PEDXXX", "Physical Education (any course)", 1, [], "تربية بدنية"],
            [
              "ASIA101",
              "Introduction to Japanese",
              3,
              [],
              "مقدمة في اليابانية",
            ],
            ["AVN291", "Air Transport Geography", 3, [], "جغرافيا النقل الجوي"],
            ["AVN292", "Aviation and Tourism", 3, [], "الطيران والسياحة"],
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
            ["ETRA251", "General Translation", 3, [], "الترجمة العامة"],
            ["EUR101", "European Language I", 3, [], "لغة أوروبية 1"],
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
            ["PHY105", "Physics I", 4, [], "فيزياء 1"],
            [
              "LAW172",
              "Fundamentals of Jurisprudence",
              3,
              ["LAW101"],
              "أصول الفقه",
            ],
          ],
        },
      ],
    },
  ],
};

// The flat list the Classic, Old School, Roadmap and Stacks themes read.
window.FINANCE_PLAN.checklistCourses = function () {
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
