window.LAW_PLAN = {
  title: "Bachelor of Laws",
  source: "Prince Sultan University College of Law study plan",
  preparatory: [
    { term: "prep1", courses: [
      ["PE001", "Preparatory Physical Education I", 1], ["PDS001", "Preparatory Development Skills I", 1], ["MATH001", "Preparatory Math I", 3, [], true], ["ENG020", "Preparatory English I (L&S)", 4, [], true], ["ENG010", "Preparatory English I (R&W)", 4, [], true], ["CMP011", "Computer Fundamentals I", 1, [], true]
    ]},
    { term: "prep2", courses: [
      ["PE002", "Preparatory Physical Education II", 1, ["PE001"]], ["PDS002", "Preparatory Development Skills II", 1, ["PDS001"]], ["MATH002", "Preparatory Math II", 3, ["MATH001"], true], ["ENG040", "Preparatory English II (L&S)", 4, ["ENG020"], true], ["ENG030", "Preparatory English II (R&W)", 4, ["ENG010"], true], ["CMP012", "Computer Fundamentals II", 1, ["CMP011"], true]
    ]},
  ],
  semesters: [
    { year: 1, term: 1, courses: [
      ["LAW 101", "Principles of Law", 3], ["LAW 150", "Administrative Law I", 3], ["LAW 170", "Family Law", 2], ["IR 101", "Information Resources", 3], ["ISC 101", "Islamic Ethics", 2], ["ISC 103", "Islamic Economic System", 2], ["ENG 101", "English Writing I", 3]
    ]},
    { year: 1, term: 2, courses: [
      ["LAW 111", "Sources of Obligation", 3, ["LAW 101"]], ["LAW 112", "Law of Tort", 3, ["LAW 101"]], ["LAW 152", "Constitutional Law", 2, ["LAW 101"]], ["LAW 172", "Fundamentals of Jurisprudence", 3, ["LAW 101"]], ["ARAB 101", "Arabic Writing I", 2], ["ISC 105", "Holy Quran Sciences", 2], ["HIST 151", "History of Law (elective)", 3], ["HIST 153", "Comparative Political Systems (elective)", 3]
    ], choice: "Choose one of HIST 151 or HIST 153."},
    { year: 2, term: 1, courses: [
      ["LAW 213", "Theories of Obligation Provisions", 3, ["LAW 112"]], ["LAW 221", "Judicial System and Pleadings", 3, ["LAW 111"]], ["LAW 223", "Law of Contracts I (Sales and Lease)", 2, ["LAW 111"]], ["LAW 230", "Arabic Legal Writing", 3, ["LAW 101"]], ["LAW 255", "Public International Law", 3, ["LAW 101"]], ["LAW 262", "Criminal Law I", 3, ["LAW 101"]], ["PSY 101", "Introduction to Psychology", 3]
    ]},
    { year: 2, term: 2, courses: [
      ["LAW 231", "English Legal Writing", 3, ["LAW 112"]], ["LAW 263", "Criminal Law II", 3, ["LAW 262"]], ["LAW 243", "Commercial Law I", 3, ["LAW 213"]], ["LAW 273", "Administrative Law II", 2, ["LAW 150"]], ["COM 201", "Communication Skills", 3], ["ISC 203", "New Financial Transactions", 2], ["ARAB 103", "Arabic Writing II", 2, ["ARAB 101"]]
    ]},
    { year: 3, term: 1, courses: [
      ["LAW 313", "Real and Personal Guarantees", 3, ["LAW 213"]], ["LAW 320", "Labor Law and Social Security", 3, ["LAW 111"]], ["LAW 342", "Commercial Law II", 3, ["LAW 243"]], ["LAW 340", "Criminal Law III", 3, ["LAW 263"]], ["LAW 374", "Succession, Wills and Endowments", 3, ["LAW 172"]], ["ARAB 203", "Arabic Writing III", 2, ["ARAB 101", "ARAB 103"]], ["ECON 102", "Principles of Macroeconomics (elective)", 3], ["BUS 101", "Introduction to Business (elective)", 3], ["LAW 380", "Moot Court (elective)", 3, ["LAW 221", "LAW 231"]], ["LAW 381", "Introduction to Corporate Governance (elective)", 3, ["LAW 243"]], ["LAW 382", "Artificial Intelligence, Technology and Law (elective)", 3, ["LAW 112"]]
    ], choice: "Choose one of ECON 102, BUS 101, LAW 380, LAW 381, or LAW 382."},
    { year: 3, term: 2, courses: [
      ["LAW 316", "Property and Assets", 3, ["LAW 213"]], ["LAW 352", "Law of Contracts II", 3, ["LAW 243"]], ["LAW 357", "Zakat and Taxation System", 3, ["LAW 243"]], ["LAW 359", "Administrative Law III", 3, ["LAW 150"]], ["LAW 369", "Conflict of Laws", 2, ["LAW 101"]], ["ETHC 351", "Legal Ethics", 3]
    ]},
  ],
  tracks: [
    { name: "Commercial Law", courses: [["LAW 402", "Commercial Organizations", 3, ["LAW 342"]], ["LAW 403", "Arbitration Law", 3, ["LAW 243"]], ["LAW 405", "Capital Market Law", 3, ["LAW 342"]], ["LAW 407", "Intellectual Property Law", 3, ["LAW 243"]], ["LAW 409", "Banking Law", 3, ["LAW 243"]]] },
    { name: "International Law", courses: [["LAW 461", "International Trade Law", 3, ["LAW 243"]], ["LAW 462", "International Environmental Law", 3, ["LAW 255"]], ["LAW 464", "Human Rights Law", 3, ["LAW 255"]], ["LAW 466", "International Humanitarian Law", 3, ["LAW 255"]], ["LAW 468", "Dispute Settlement", 3, ["LAW 255"]]] },
    { name: "Advanced Saudi Law", courses: [["LAW 431", "Execution of Judgments", 3, ["LAW 221"]], ["LAW 432", "Insurance", 3, ["LAW 223"]], ["LAW 435", "Evidence Law", 3, ["LAW 221"]], ["LAW 436", "Criminology", 3, ["LAW 340"]], ["LAW 437", "Principles of Islamic Jurisprudence", 3, ["LAW 172"]]] }
  ],
  coop: ["LAW 429", "Cooperative Training", 10],
  coopRequirement: "Departmental approval required.",
};

window.LAW_PLAN.tracks.push({
  name: "General Track",
  courses: window.LAW_PLAN.tracks.flatMap((track) => track.courses),
});
