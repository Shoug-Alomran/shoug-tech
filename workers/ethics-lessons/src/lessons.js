// The lessons in slide order. [slug, video file, seconds, title, Arabic title, caption, Arabic caption]
// Captions describe the slides each recording covers.
const group = (folder, label, labelAr, breakdown, rows) => ({
  label, labelAr, breakdown,
  lessons: rows.map(([slug, file, seconds, title, titleAr, caption, captionAr]) => ({
    slug, seconds, title, titleAr, caption, captionAr, label, labelAr, breakdown,
    video: `/course-media/ethics/${folder}/${file}.mp4`,
    poster: `/course-media/ethics/${folder}/thumbnails/${file}.jpg`,
    captions: `/course-media/ethics/${folder}/captions/${file}.vtt`,
  })),
});
export const GROUPS = [
  group("network-security-and-privacy", "Chapter 6 · Network security and privacy", "الفصل 6 · أمن الشبكات والخصوصية", "07-network-security-and-privacy", [
    ["network-security-and-privacy-part-1", "01-network-security-and-privacy-part-1", 352, "Network Security and Privacy — Part 1", "أمن الشبكات والخصوصية — الجزء 1", "Why security breaches happen and how to secure network systems.", "أسباب الاختراقات الأمنية وكيفية تأمين أنظمة الشبكات."],
    ["network-attack-types", "02-types-of-network-attacks", 1563, "Types of Network Attacks", "أنواع هجمات الشبكات", "Unstructured and structured attacks, password and exploit attacks, spoofing, denial of service and backdoors.", "الهجمات المنظمة وغير المنظمة، وهجمات كلمات المرور والاستغلال، والانتحال، وحجب الخدمة، والأبواب الخلفية."],
    ["network-countermeasures", "03-countermeasures", 264, "Countermeasures", "الإجراءات المضادة", "Countermeasures against backdoors and unauthorized remote connections.", "الإجراءات المضادة للأبواب الخلفية والاتصالات البعيدة غير المصرح بها."],
    ["network-computer-fraud", "04-computer-fraud", 77, "Computer Fraud", "الاحتيال الحاسوبي", "Deception for personal gain in online business transactions.", "الخداع لتحقيق مكاسب شخصية في المعاملات التجارية عبر الإنترنت."],
    ["network-cyberterrorism", "05-cyberterrorism", 98, "Cyberterrorism", "الإرهاب السيبراني", "Cyberterrorism and information warfare.", "الإرهاب السيبراني وحرب المعلومات."],
    ["network-cybertrespass", "06-cybertrespass", 72, "Cybertrespass", "التعدي السيبراني", "Using information technology to gain unauthorized access.", "استخدام تقنية المعلومات للوصول غير المصرح به."],
    ["network-cyber-piracy", "07-cyber-piracy", 175, "Cyber-piracy", "القرصنة السيبرانية", "Software piracy and the unauthorized copying of proprietary work.", "قرصنة البرمجيات والنسخ غير المصرح به للأعمال المملوكة."],
    ["network-security-culture", "08-recommendations-for-a-security-culture", 782, "Recommendations for a Security Culture", "توصيات لبناء ثقافة أمنية", "Passwords, security software, smart cards, biometrics, ethical behaviour and resources.", "كلمات المرور وبرامج الحماية والبطاقات الذكية والقياسات الحيوية والسلوك الأخلاقي والموارد."],
  ]),
  group("network-security-and-privacy-in-the-cloud", "Chapter 7-2 · Cloud computing", "الفصل 7-2 · الحوسبة السحابية", "08-network-security-and-privacy-in-the-cloud", [
    ["cloud-computing-part-1", "01-cloud-computing-part-1", 258, "Cloud Computing — Part 1", "الحوسبة السحابية — الجزء 1", "What cloud computing is and its service models.", "مفهوم الحوسبة السحابية ونماذج خدماتها."],
    ["cloud-six-facts", "02-six-facts-about-cloud-computing", 277, "Six Facts About Cloud Computing", "ست حقائق عن الحوسبة السحابية", "Six facts about the cloud computing industry.", "ست حقائق عن قطاع الحوسبة السحابية."],
    ["cloud-advantages", "03-advantages-of-the-cloud", 558, "Advantages of the Cloud", "مزايا السحابة", "The advantages of cloud computing, from lower cost to automatic updates.", "مزايا الحوسبة السحابية من خفض التكلفة إلى التحديثات التلقائية."],
    ["cloud-disadvantages", "04-disadvantages-of-the-cloud", 80, "Disadvantages of the Cloud", "عيوب السحابة", "The disadvantages of cloud computing, including possible downtime.", "عيوب الحوسبة السحابية ومنها احتمال توقف الخدمة."],
    ["cloud-issues", "05-issues-of-cloud-computing", 206, "Issues of Cloud Computing", "مشكلات الحوسبة السحابية", "An introduction to cloud issues and data breaches.", "مقدمة عن مشكلات السحابة وتسرب البيانات."],
    ["cloud-account-hijacking", "06-hijacking-of-accounts", 142, "Hijacking of Accounts", "اختطاف الحسابات", "How stolen login information is used to access cloud data.", "كيف تُستخدم بيانات الدخول المسروقة للوصول إلى بيانات السحابة."],
    ["cloud-malware-injection", "07-malware-injection", 209, "Malware Injection", "حقن البرمجيات الخبيثة", "Abuse of cloud services and malware injection.", "إساءة استخدام الخدمات السحابية وحقن البرمجيات الخبيثة."],
    ["cloud-shared-vulnerabilities", "08-shared-vulnerabilities", 138, "Shared Vulnerabilities", "الثغرات المشتركة", "Why cloud security is shared between the provider and the client.", "لماذا يتشارك المزود والعميل مسؤولية أمن السحابة."],
    ["cloud-data-loss", "09-data-loss", 271, "Data Loss", "فقدان البيانات", "Losing cloud data through attacks, disasters or provider mistakes.", "فقدان بيانات السحابة بسبب الهجمات أو الكوارث أو أخطاء المزود."],
    ["cloud-ethical-issues", "10-ethical-issues-in-the-cloud", 428, "Ethical Issues in the Cloud", "القضايا الأخلاقية في السحابة", "Compliance, spiteful activity, customer interest, intellectual property and discrimination.", "الامتثال والنشاط الضار ومصلحة العملاء والملكية الفكرية والتمييز."],
    ["cloud-legal-issues", "11-legal-issues-in-the-cloud", 449, "Legal Issues in the Cloud", "القضايا القانونية في السحابة", "Where data is stored and who is responsible for it.", "مكان تخزين البيانات ومن المسؤول عنها."],
    ["cloud-social-issues", "12-social-issues-in-the-cloud", 151, "Social Issues in the Cloud", "القضايا الاجتماعية في السحابة", "The social costs that come with the benefits of cloud computing.", "التكاليف الاجتماعية المصاحبة لفوائد الحوسبة السحابية."],
  ]),
  group("social-media", "Chapter 8 · Social media", "الفصل 8 · وسائل التواصل الاجتماعي", "10-social-media-ethical-legal-and-security-issues", [
    ["social-media-facebook-marketing", "01-facebook-for-digital-marketing", 353, "Facebook for Digital Marketing", "فيسبوك للتسويق الرقمي", "How Facebook is used for digital marketing: business pages, promoted posts and Facebook Exchange.", "استخدام فيسبوك في التسويق الرقمي: صفحات الأعمال والمنشورات المروّجة وFacebook Exchange."],
    ["social-media-benefits", "02-benefits-of-social-media", 399, "Benefits of Social Media", "فوائد وسائل التواصل الاجتماعي", "The benefits of promoting a brand on social media.", "فوائد الترويج للعلامة التجارية عبر وسائل التواصل الاجتماعي."],
    ["social-media-drawbacks", "03-drawbacks-of-social-media", 208, "Drawbacks of Social Media", "عيوب وسائل التواصل الاجتماعي", "The drawbacks of promoting a brand on social media.", "عيوب الترويج للعلامة التجارية عبر وسائل التواصل الاجتماعي."],
    ["social-media-safety-tips", "04-tips-for-safer-social-networking", 218, "Tips for Safer Social Networking", "نصائح لتواصل اجتماعي أكثر أمانًا", "Practical tips for using social networks more safely.", "نصائح عملية لاستخدام شبكات التواصل بأمان أكبر."],
  ]),
];
export const LESSONS = GROUPS.flatMap((g) => g.lessons);

// Chapter numbers (from the course's Slides page) for the sections that already
// existed. Their page source is elsewhere, so the headings are renamed on the way out.
export const CHAPTERS = {
  "Ethical theories": ["Chapters 1–2", "الفصلان 1–2"],
  "Professional practice": ["Chapter 3", "الفصل 3"],
  "Social engineering": ["Chapter 9", "الفصل 9"],
  "Intellectual property": ["Chapter 10", "الفصل 10"],
  "Cyber law": ["Chapter 11", "الفصل 11"],
};
