window.LAW_PLAN = {
  title: "Prince Sultan University · Bachelor of Laws",
  source: "Official College of Law study plan (2023 PDF)",
  semesters: [
    { year: 1, term: 1, courses: [
      ["LAW 101", "Principles of Law", 3], ["LAW 150", "Administrative Law I", 3], ["LAW 170", "Family Law", 2], ["IR 101", "Information Resources", 3], ["ISC 101", "Islamic Ethics", 2], ["ISC 103", "Islamic Economic System", 2], ["ENG 101", "English Writing", 3]
    ]},
    { year: 1, term: 2, courses: [
      ["LAW 111", "Sources of Obligation", 3, ["LAW 101"]], ["LAW 112", "Tort Liability", 3, ["LAW 101"]], ["LAW 152", "Constitutional Law", 3, ["LAW 101"]], ["LAW 172", "Principles of Islamic Jurisprudence", 3, ["LAW 101"]], ["ARAB 101", "Arabic Writing I", 2], ["ISC 105", "The Holy Quran and Its Sciences", 2], ["HIST 151", "History of Legal Systems (elective)", 3], ["HIST 153", "Comparative Political Systems (elective)", 3]
    ], choice: "Choose one of HIST 151 or HIST 153."},
    { year: 2, term: 1, courses: [
      ["LAW 213", "Law of Obligations", 3, ["LAW 112"]], ["LAW 221", "Judicial Organization and Procedures", 3, ["LAW 111"]], ["LAW 223", "Contract Law I: Sale and Lease", 2, ["LAW 111"]], ["LAW 230", "Legal Drafting in Arabic", 3, ["LAW 101"]], ["LAW 255", "Public International Law", 3, ["LAW 101"]], ["LAW 262", "Criminal Law I", 3, ["LAW 101"]], ["PSY 101", "Introduction to Psychology", 3]
    ]},
    { year: 2, term: 2, courses: [
      ["LAW 231", "Legal Drafting in English", 3, ["LAW 112"]], ["LAW 263", "Criminal Law II", 3, ["LAW 262"]], ["LAW 243", "Commercial Law I", 4, ["LAW 213"]], ["LAW 273", "Administrative Law II", 2, ["LAW 150"]], ["COM 201", "Communication Skills", 3], ["ISC 203", "Contemporary Islamic Financial Transactions", 2], ["ARAB 103", "Arabic Writing II", 2, ["ARAB 101"]]
    ]},
    { year: 3, term: 1, courses: [
      ["LAW 313", "Real and Personal Securities", 3, ["LAW 213"]], ["LAW 320", "Labor and Social Insurance Law", 3, ["LAW 111"]], ["LAW 342", "Commercial Law II", 4, ["LAW 243"]], ["LAW 340", "Criminal Procedure", 3, ["LAW 263"]], ["LAW 374", "Inheritance, Wills and Endowments", 3, ["LAW 172"]], ["ARAB 203", "Arabic Writing III", 2, ["ARAB 101", "ARAB 103"]], ["ECON 102", "Principles of Economics (elective)", 3]
    ], choice: "The official plan marks ECON 102 as an elective choice."},
    { year: 3, term: 2, courses: [
      ["LAW 316", "Property and Real Rights", 3, ["LAW 213"]], ["LAW 352", "Commercial Contracts II", 3, ["LAW 243"]], ["LAW 357", "Zakat and Tax Law", 3, ["LAW 243"]], ["LAW 359", "Administrative Judiciary", 3, ["LAW 150"]], ["LAW 369", "Conflict of Laws", 2, ["LAW 101"]], ["ETHC 351", "Legal Professional Ethics", 3]
    ]},
  ],
  tracks: [
    { name: "Commercial Law", courses: [["LAW 402", "Commercial Organizations", 3, ["LAW 342"]], ["LAW 403", "Arbitration Law", 3, ["LAW 243"]], ["LAW 405", "Capital Markets Law", 3, ["LAW 342"]], ["LAW 407", "Intellectual Property Law", 3, ["LAW 243"]], ["LAW 409", "Banking Law", 3, ["LAW 243"]]] },
    { name: "International Law", courses: [["LAW 461", "International Trade Law", 3, ["LAW 243"]], ["LAW 462", "International Environmental Law", 3, ["LAW 255"]], ["LAW 464", "Human Rights Law", 3, ["LAW 255"]], ["LAW 466", "International Humanitarian Law", 3, ["LAW 255"]], ["LAW 468", "International Dispute Resolution", 3, ["LAW 255"]]] },
    { name: "Advanced Saudi Law", courses: [["LAW 431", "Enforcement of Judicial Judgments", 3, ["LAW 221"]], ["LAW 432", "Insurance Law", 3, ["LAW 223"]], ["LAW 435", "Evidence Law", 3, ["LAW 221"]], ["LAW 436", "Criminology and Punishment", 3, ["LAW 340"]], ["LAW 437", "Principles of Islamic Jurisprudence", 3, ["LAW 172"]]] }
  ],
  coop: ["LAW 429", "Cooperative Training", 10]
};

window.LAW_PLAN.tracks.push({
  name: "General Track",
  courses: window.LAW_PLAN.tracks.flatMap((track) => track.courses),
});
