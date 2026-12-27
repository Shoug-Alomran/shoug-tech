window.ARCH_PLAN = {
  title: "Bachelor of Architecture",
  source: "Official architecture study plan PDF (dated 27 December 2026)",
  preparatory: [
    { term: "prep1", courses: [
      ["PE001", "Preparatory Physical Education I", 1], ["PDS001", "Preparatory Development Skills I", 1], ["MATH001", "Preparatory Math I", 3, [], true], ["ENG020", "Preparatory English I (L&S)", 4, [], true], ["ENG010", "Preparatory English I (R&W)", 4, [], true], ["CMP011", "Computer Fundamentals I", 1, [], true]
    ]},
    { term: "prep2", courses: [
      ["PE002", "Preparatory Physical Education II", 1, ["PE001"]], ["PDS002", "Preparatory Development Skills II", 1, ["PDS001"]], ["MATH002", "Preparatory Math II", 3, ["MATH001"], true], ["ENG040", "Preparatory English II (L&S)", 4, ["ENG020"], true], ["ENG030", "Preparatory English II (R&W)", 4, ["ENG010"], true], ["CMP012", "Computer Fundamentals II", 1, ["CMP011"], true]
    ]},
  ],
  semesters: [
    { number: 1, courses: [
      ["ARCH 140", "Human and Built Environmental Factors", 2],
      ["ARCH 111", "Design Foundations I: Two Dimensional", 3],
      ["ARCH 131", "Principles of Engineering Drawing I", 2],
      ["ID 131", "Freehand Drawing Foundations", 2],
      ["MATH 103", "Descriptive Geometry", 3],
      ["ARAB 101", "Arabic Writing", 2], ["ENG 101", "Intensive Writing", 3], ["ISC 101", "Islamic Ethics", 2]
    ]},
    { number: 2, courses: [
      ["ARCH 122", "History and Theory of Architecture", 3],
      ["ARCH 112", "Design Foundations II", 3, ["ARCH 111"]],
      ["ARCH 132", "Principles of Engineering Drawing II", 2, ["ARCH 131"]],
      ["MMGD 231", "Computer Aided Design I", 3, ["ARCH 131"]],
      ["PHY 105", "Physics for Architecture", 4, ["MATH 103"]], ["COM 201", "Communication Skills", 3]
    ]},
    { number: 3, courses: [
      ["ARCH 211", "Architectural Design I", 4, ["ARCH 112", "ARCH 140", "ID 131", "ARCH 122", "ARCH 131", "MATH 103", "PHY 105"]],
      ["ARCH 223", "History and Theory of Islamic Architecture", 2, ["ARCH 122"]],
      ["ARCH 251", "Construction Technology I", 3, ["ARCH 131"]],
      ["ARCH 261", "Structural Analysis and Design I", 2, ["ARCH 131", "MATH 103", "PHY 105"]],
      ["MMGD 232", "Computer Aided Design II", 3, ["MMGD 231"]],
      ["ARAB 103", "Professional and Literary Arabic Writing", 2, ["ARAB 101"]], ["ISC 103", "Islamic Economic System", 2]
    ]},
    { number: 4, courses: [
      ["ARCH 212", "Architectural Design II", 4, ["ARCH 211", "ARCH 223", "ARCH 251", "ARCH 132", "ARCH 261"]],
      ["ARCH 224", "History and Theory of Modern and Contemporary Architecture", 3, ["ARCH 122"]],
      ["ARCH 252", "Construction Technology II", 2, ["ARCH 212", "ARCH 251"]],
      ["ARCH 260", "Building Surveying", 2, ["ARCH 132"]], ["ARCH 262", "Structural Analysis and Design II", 2, ["ARCH 212", "ARCH 261"]],
      ["ARAB 203", "Arabic Language Grammar", 2, ["ARAB 103"]], ["ISC 105", "The Holy Quran and Its Sciences", 2]
    ]},
    { number: 5, courses: [
      ["ARCH 311", "Architectural Design III", 4, ["ARCH 212", "ARCH 262"]],
      ["ARCH 341", "Housing Theory", 2, ["ARCH 122"]], ["ARCH 346", "Saudi Heritage and Conservation Policies", 2, ["ARCH 212", "ARCH 260"]],
      ["ARCH 353", "Construction Technology III", 3, ["ARCH 252"]], ["ARCH 364", "Environmental Control I", 2, ["ARCH 251"]],
      ["ENG 301", "Technical Writing and Translation", 3], ["PSY 101", "Introduction to Psychology", 3]
    ]},
    { number: 6, courses: [
      ["ARCH 343", "Landscape Architecture", 2, ["ARCH 252", "ARCH 260"]], ["ARCH 344", "Urban Design Theory", 2, ["ARCH 341"]],
      ["ARCH 354", "Specifications and Quantity Surveying", 2, ["ARCH 353"]], ["ARCH 365", "Environmental Control II", 2, ["ARCH 364"]],
      ["ARCH 411", "Architectural Design V", 5, ["ARCH 311"]], ["ARCH 498", "Graduation Project I", 1], ["ISC 203", "Contemporary Islamic Financial Transactions", 2]
    ]},
    { number: 7, courses: [
      ["ARCH 412", "Urban Design Studio", 4, ["ARCH 411"]], ["ARCH 451", "Professional Practice and Design Management", 2, ["ARCH 354"]],
      ["ARCH 499", "Graduation Project II", 5, ["ARCH 498"]],
      ["ARCH 367", "Salmani Architecture and Contemporary Practices", 3], ["ARCH 401", "Special Topics in Architecture", 3], ["ARCH 431", "Principles of Form", 3]
    ], choice: "The official plan lists ARCH 367, ARCH 401, and ARCH 431 as the 9 credit major elective group."},
    { number: 8, courses: [["ARCH 492", "Cooperative Training", 10]]}
  ]
};
