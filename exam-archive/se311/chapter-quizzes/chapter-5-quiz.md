# SE311 - Chapter 5: Requirements Analysis Exam

Course: SE311  
Source: docs/academics/software-engineering/se311/exams/chapter-5-quiz.html

## Paper

### SE311 - Software Requirements Engineering

 Chapter 5: Requirements Analysis (Domain Modeling & Use Case Modeling)

Total Points: 25 | Time: Open

 Question 1
 EXTRACTED DOMAIN MODEL

 In domain modeling, which of the following should NOT be included as a class?

 ( )
Business objects (e.g., orders, accounts)

 ( )
Real-world objects (e.g., suppliers, customers)

 ( )
Operations or actions (e.g., generates, browses)

 ( )
Events (e.g., aircraft arrival/departure)

 Question 2
 GENERATED DOMAIN MODEL

 When identifying classes from user requirements, which statement is TRUE?

 ( )
Classes appear as verbs/verb phrases

 ( )
Classes appear as nouns/noun phrases

 ( )
Classes appear as adjectives

 ( )
Classes should represent transient data

 Question 3
 GENERATED DOMAIN MODEL

 Which of the following is a common error in domain modeling?

 ( )
Using association classes for quantity sold

 ( )
Using "ids" to relate classes instead of associations

 ( )
Showing multiplicity constraints

 ( )
Identifying persistent data requirements

 Question 4
 GENERATED USE CASE

 A use case actor is always a person having a role that different people may play.

 ( )
True

 ( )
False

 Question 5
 GENERATED USE CASE

 Which of the following is a common error in use case modeling?

 ( )
Representing input/output devices as actors

 ( )
Identifying stakeholder roles as actors

 ( )
Grouping related functionality into use cases

 ( )
Showing actors interacting with use cases

 Question 6
 GENERATED USE CASE

 In use case modeling, "Login" should be represented as:

 ( )
A primary use case

 ( )
A non-functional (security) requirement via administration use case

 ( )
An actor

 ( )
A functional requirement

 Question 7
 GENERATED DOMAIN MODEL

 Object identifiers should be included as attributes in the domain model.

 ( )
True

 ( )
False

 Question 8
 EXTRACTED DOMAIN MODEL

 For the Movie Shop system, identify at least FIVE classes and THREE associations that should be included in the domain model. For each class, mention at least one attribute. Explain why these classes represent persistent data.

____

 Question 9
 EXTRACTED USE CASE

 For the Movie Shop system, identify at least FOUR actors and explain their roles. Then identify at least THREE use cases and explain what functionality each provides.

____

 Question 10
 GENERATED DOMAIN MODEL

 Explain the difference between an association and an association class. Provide an example from a real-world domain (not the Movie Shop) where an association class would be more appropriate than a simple association, and explain why.

____

 Question 11
 GENERATED DOMAIN MODEL

 List and briefly explain FOUR common errors to avoid when creating a domain model.

____

 Question 12
 EXTRACTED USE CASE

 For the "Reserve Movie" use case in the Movie Shop system: Write a brief description, identify the precondition and postcondition, and describe the basic flow of activities between the actor and system (at least 4 steps).

____

 ____ 0/0

## Answer key

- 1: 
  - correct: c
  - explanation: 
    - en: Operations-or-actions-should-NOT-be-included-as-classes-in-domain-modeling.-Classes-should-represent-things/concepts-that-exist,-not-operations.-Operations-are-represented-as-methods/behaviors-of-classes,-not-as-classes-themselves.
    - ar: لا-يجب-تضمين-العمليات-أو-الإجراءات-كأصناف-في-نمذجة-المجال.-يجب-أن-تمثل-الأصناف-الأشياء/المفاهيم-الموجودة،-وليس-العمليات.-تمثل-العمليات-كطرق/سلوكيات-للأصناف،-وليس-كأصناف-بحد-ذاتها.
- 2: 
  - correct: b
  - explanation: 
    - en: Classes naturally appear as nouns or noun phrases in user requirements. For example, 'customer,' 'movie,' 'rental'-are-all-nouns-that-become-classes.-Associations-appear-as-verbs/verb-phrases.
    - ar: تظهر الأصناف بشكل طبيعي كأسماء أو عبارات اسمية في متطلبات المستخدم. على سبيل المثال، 'عميل'، 'فيلم'، 'إيجار'-كلها-أسماء-تصبح-أصنافا.-تظهر-الارتباطات-كأفعال/عبارات-فعلية.
- 3: 
  - correct: b
  - explanation: 
    - en: Using 'ids' to relate classes is a common error. Instead of using IDs as attributes, you should use proper associations to show relationships between classes. IDs are implementation details and should not appear in the domain model.
    - ar: استخدام 'المعرفات' لربط الأصناف هو خطأ شائع. بدلا من استخدام المعرفات كخصائص، يجب استخدام الارتباطات المناسبة لإظهار العلاقات بين الأصناف. المعرفات هي تفاصيل التنفيذ ولا يجب أن تظهر في نموذج المجال.
- 4: 
  - correct: b
  - explanation: 
    - en: False. An actor is not always a person. An actor represents a role (which can be played by people, systems, or devices) that interacts with the system. For example, an external payment system can be an actor.
    - ar: خاطئ. الممثل ليس دائما شخصا. يمثل الممثل دورا (يمكن أن يلعبه أشخاص أو أنظمة أو أجهزة) يتفاعل مع النظام. على سبيل المثال، يمكن أن يكون نظام الدفع الخارجي ممثلا.
- 5: 
  - correct: a
  - explanation: 
    - en: Representing-input/output-devices-(like-web,-phone,-terminals)-as-actors-is-a-common-error.-These-are-communication-methods-(how-something-is-done),-not-actors.-Actors-should-be-roles-that-interact-with-the-system.
    - ar: تمثيل-أجهزة-الإدخال/الإخراج-(مثل-الويب،-الهاتف،-الأجهزة-الطرفية)-كممثلين-هو-خطأ-شائع.-هذه-طرق-اتصال-(كيف-يتم-القيام-بشيء-ما)،-وليست-ممثلين.-يجب-أن-يكون-الممثلون-أدوارا-تتفاعل-مع-النظام.
- 6: 
  - correct: b
  - explanation: 
    - en: Login is not a functional requirement but a non-functional (security) requirement. It should be represented via an administration use case, not as a primary use case. It's a common error to create a separate 'Login' use case.
    - ar: تسجيل الدخول ليس متطلبا وظيفيا ولكنه متطلب غير وظيفي (أمني). يجب تمثيله عبر حالة استخدام إدارية، وليس كحالة استخدام رئيسية. من الأخطاء الشائعة إنشاء حالة استخدام منفصلة ل'تسجيل الدخول'.
- 7: 
  - correct: b
  - explanation: 
    - en: False. Object identifiers should NOT be included as attributes in the domain model. They are implementation details and do not represent business concepts. The domain model focuses on business objects and their relationships, not how they're stored.
    - ar: خاطئ. لا يجب تضمين معرفات الكائنات كخصائص في نموذج المجال. إنها تفاصيل التنفيذ ولا تمثل المفاهيم التجارية. يركز نموذج المجال على كائنات العمل وعلاقاتها، وليس كيفية تخزينها.
- 8: 
  - keywords: 
    - classes: customer | member | movie | rentalcopy | review | purchase | rental | عميل | عضو | فيلم | نسخة | مراجعة | شراء | إيجار
    - attributes: name | address | email | title | price | rating | quantity | اسم | عنوان | بريد | عنوان | سعر | تقييم | كمية
    - associations: purchases | rents | reserves | reviews | has | يشتري | يستأجر | يحجز | يراجع | لديه
    - persistent: persistent | database | store | save | record | دائم | قاعدة | حفظ | تسجيل
  - explanation: 
    - en: Good answers identify classes like Customer, Member, Movie, RentalCopy, Review, Purchase, Rental with relevant attributes (name, email, title, price, rating, etc.). Associations should include Purchases, Rents, Reserves, Reviews, HasPhysical. Persistent data explanation should mention that this information must be stored in a database and maintained over time.
    - ar: الإجابات الجيدة تحدد أصنافا مثل العميل، العضو، الفيلم، نسخة الإيجار، المراجعة، الشراء، الإيجار مع خصائص ذات صلة (الاسم، البريد الإلكتروني، العنوان، السعر، التقييم، إلخ). يجب أن تشمل الارتباطات: يشتري، يستأجر، يحجز، يراجع، لديه_نسخة_مادية. يجب أن يذكر شرح البيانات الدائمة أن هذه المعلومات يجب تخزينها في قاعدة بيانات والحفاظ عليها بمرور الوقت.
- 9: 
  - keywords: 
    - actors: customer | member | sales clerk | manager | عميل | عضو | بائع | مدير
    - usecases: buy | rent | reserve | manage | review | report | شراء | إيجار | حجز | إدارة | مراجعة | تقرير
    - roles: role | interact | system | دور | تفاعل | نظام
    - functionality: functionality | allow | enable | provide | وظيفة | يسمح | يمكن | يوفر
  - explanation: 
    - en: Good-answers-identify-actors:-Customer-(enters/browses-reviews,-receives-notices),-Member-(buys/rents-movies,-reserves,-updates-info),-Sales-Clerk-(sells/rents-movies,-manages-customer-info),-Manager-(generates-reports).-Use-cases:-Buy-Movie-(purchase-movies),-Rent-Movie-(rent-physical/digital-movies),-Reserve-Movie-(reserve-physical-movies),-Manage-Reviews-(enter/browse-reviews),-Generate-Reports-(sales/rental-reports).
    - ar: الإجابات-الجيدة-تحدد-الممثلين:-العميل-(يدخل/يتصفح-المراجعات،-يستلم-إشعارات)،-العضو-(يشتري/يستأجر-أفلام،-يحجز،-يحدث-المعلومات)،-موظف-المبيعات-(يبيع/يؤجر-أفلام،-يدير-معلومات-العملاء)،-المدير-(ينشئ-التقارير).-حالات-الاستخدام:-شراء-فيلم-(شراء-أفلام)،-استئجار-فيلم-(استئجار-أفلام-مادية/رقمية)،-حجز-فيلم-(حجز-أفلام-مادية)،-إدارة-المراجعات-(إدخال/تصفح-المراجعات)،-إنشاء-التقارير-(تقارير-المبيعات/الإيجارات).
- 10: 
  - keywords: 
    - difference: association | class | attribute | relationship | ارتباط | صنف | خاصية | علاقة
    - example: example | student | course | enrollment | employee | project | مثال | طالب | مقرر | تسجيل | موظف | مشروع
    - appropriate: appropriate | better | needed | depends | مناسب | أفضل | يحتاج | يعتمد
    - why: because | reason | since | لأن | سبب | حيث
  - explanation: 
    - en: Good answers explain that a simple association connects two classes, while an association class is used when the association itself has attributes that depend on the existence of the relationship. Example: Student enrolls in Course - Enrollment is an association class with attributes like enrollmentDate, grade, status. These attributes only exist when a student is enrolled in a specific course.
    - ar: الإجابات الجيدة تشرح أن الارتباط البسيط يربط بين صنفين، بينما يستخدم صنف الارتباط عندما يكون للارتباط نفسه خصائص تعتمد على وجود العلاقة. مثال: الطالب يسجل في المقرر - التسجيل هو صنف ارتباط له خصائص مثل تاريخ التسجيل، الدرجة، الحالة. هذه الخصائص موجودة فقط عندما يكون الطالب مسجلا في مقرر معين.
- 11: 
  - keywords: 
    - error1: id | identifier | معرف | معرف
    - error2: operation | action | verb | generates | عملية | إجراء | فعل | ينشئ
    - error3: implementation | system | web | phone | تنفيذ | نظام | ويب | هاتف
    - error4: generalization | aggregation | composition | incorrect | overuse | تعميم | تجميع | تكوين | خاطئ | إفراط
  - explanation: 
    - en: Common-errors-include:-(1)-Using-IDs-to-relate-classes-instead-of-associations-(2)-Representing-operations/actions-as-classes-(3)-Including-implementation-constructs-like-System,-Web,-Phone-(4)-Incorrect/overuse-of-generalization-or-aggregation/composition.-Good-answers-explain-why-each-is-problematic.
    - ar: الأخطاء-الشائعة-تشمل:-(١)-استخدام-المعرفات-لربط-الأصناف-بدلا-من-الارتباطات-(٢)-تمثيل-العمليات/الإجراءات-كأصناف-(٣)-تضمين-تراكيب-التنفيذ-مثل-النظام،-الويب،-الهاتف-(٤)-الاستخدام-الخاطئ/الإفراط-في-استخدام-التعميم-أو-التجميع/التكوين.-الإجابات-الجيدة-تشرح-لماذا-كل-منها-إشكالي.
- 12: 
  - keywords: 
    - description: reserve | movie | member | physical | rental | حجز | فيلم | عضو | مادي | إيجار
    - precondition: precondition | member | account | login | شرط مسبق | عضو | حساب | دخول
    - postcondition: postcondition | reserved | confirmed | message | شرط لاحق | محجوز | مؤكد | رسالة
    - flow: login | available | choose | confirm | system | دخول | متاح | اختيار | تأكيد | نظام
  - explanation: 
    - en: Good-answers-include:-Description-allows-member/clerk-to-reserve-up-to-5-physical-movies.-Precondition-member-must-have-account.-Postcondition-reservation-confirmed.-Flow:-1)-Member-logs-in-2)-System-shows-available-movies-3)-Member-chooses-movie-4)-System-confirms-reservation.-Should-mention-the-5-movie-limit-constraint.
    - ar: الإجابات-الجيدة-تشمل:-الوصف-يسمح-للعضو/الموظف-بحجز-ما-يصل-إلى-5-أفلام-مادية.-الشرط-المسبق-يجب-أن-يكون-للعضو-حساب.-الشرط-اللاحق-تأكيد-الحجز.-التدفق:-١)-العضو-يسجل-الدخول-٢)-النظام-يعرض-الأفلام-المتاحة-٣)-العضو-يختار-الفيلم-٤)-النظام-يؤكد-الحجز.-يجب-ذكر-قيد-حد-ال5-أفلام.
