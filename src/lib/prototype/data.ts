import type { SampleEmployee } from "@/types/portal";

export const sampleCeo = {
  nameEn: "Mohammed Bin Faihan",
  nameAr: "محمد بن فيحان",
  titleEn: "Chief Executive Officer",
  titleAr: "الرئيس التنفيذي",
  imageSrc: "/brand/ceo-portrait.png",
} as const;

export const sampleEmployee: SampleEmployee = {
  employeeId: "EMP-10482",
  fullNameEn: "Sara Al-Harbi",
  fullNameAr: "سارة الحربي",
  workEmail: "sara.alharbi@naqsh.example",
  phone: "+966 50 123 4567",
  companyCode: "DEG",
  companyNameEn: "degrees",
  companyNameAr: "ديغريز",
  departmentCode: "PX",
  departmentNameEn: "People Experience",
  departmentNameAr: "تجربة الموظفين",
  jobTitleEn: "Onboarding Specialist",
  jobTitleAr: "أخصائية تهيئة الموظفين",
  managerNameEn: "Omar Nasser",
  managerNameAr: "عمر ناصر",
  managerTitleEn: "People Experience Manager",
  managerTitleAr: "مدير تجربة الموظفين",
  departmentHeadNameEn: "Lina Farouk",
  departmentHeadNameAr: "لينا فاروق",
  departmentHeadTitleEn: "Head of People",
  departmentHeadTitleAr: "رئيسة شؤون الموظفين",
  joiningDate: "12 Jan 2026",
  officeLocationEn: "Riyadh — King Abdullah Financial District",
  officeLocationAr: "الرياض — مركز الملك عبدالله المالي",
  employeeStatus: "Active",
  employeeType: "Full-time",
  permissions: ["hr", "content", "system"],
};

export const sampleCompanies = [
  {
    code: "DEG",
    nameEn: "degrees",
    nameAr: "ديغريز",
    categoryEn: "Creative",
    categoryAr: "إبداعي",
    summaryEn: "A degrees group company focused on brand, experience, and creative delivery.",
    summaryAr: "شركة ضمن مجموعة نقش تركز على الهوية والتجربة والتسليم الإبداعي.",
    locationEn: "Riyadh — King Abdullah Financial District",
    locationAr: "الرياض — مركز الملك عبدالله المالي",
    website: "https://degrees.example",
    mapsUrl: "https://maps.example/riyadh-kafd",
    socials: {
      linkedin: "https://www.linkedin.com/company/degrees-example",
      x: "https://x.com/degrees_example",
      instagram: "https://www.instagram.com/degrees.example",
    },
    team: [
      {
        nameEn: "Noura Al-Qahtani",
        nameAr: "نورة القحطاني",
        titleEn: "Managing Director",
        titleAr: "المديرة التنفيذية",
        email: "noura.alqahtani@degrees.example",
      },
      {
        nameEn: "Faisal Al-Mutairi",
        nameAr: "فيصل المطيري",
        titleEn: "Head of Creative",
        titleAr: "رئيس الإبداع",
        email: "faisal.almutairi@degrees.example",
      },
      {
        nameEn: "Hana Al-Rashid",
        nameAr: "هناء الراشد",
        titleEn: "People Partner",
        titleAr: "شريكة الموارد البشرية",
        email: "hana.alrashid@degrees.example",
      },
      {
        nameEn: "Majed Al-Harbi",
        nameAr: "ماجد الحربي",
        titleEn: "Brand Strategist",
        titleAr: "خبير استراتيجية العلامة",
        email: "majed.alharbi@degrees.example",
      },
      {
        nameEn: "Lina Al-Faris",
        nameAr: "لينا الفارس",
        titleEn: "Client Lead",
        titleAr: "قائدة العملاء",
        email: "lina.alfaris@degrees.example",
      },
      {
        nameEn: "Rami Al-Dosari",
        nameAr: "رامي الدوسري",
        titleEn: "Production Manager",
        titleAr: "مدير الإنتاج",
        email: "rami.aldosari@degrees.example",
      },
      {
        nameEn: "Jana Al-Otaibi",
        nameAr: "جنى العتيبي",
        titleEn: "Studio Coordinator",
        titleAr: "منسقة الاستوديو",
        email: "jana.alotaibi@degrees.example",
      },
    ],
  },
  {
    code: "PROM-EFF",
    nameEn: "Promotion Efficiency",
    nameAr: "بروموشن إفيشنسي",
    categoryEn: "Campaigns",
    categoryAr: "حملات",
    summaryEn: "Supports promotional operations, efficiency programs, and campaign delivery.",
    summaryAr: "تدعم العمليات الترويجية وبرامج الكفاءة وتنفيذ الحملات.",
    locationEn: "Riyadh",
    locationAr: "الرياض",
    website: "https://promotion-efficiency.example",
    mapsUrl: "https://maps.example/riyadh",
    socials: {
      linkedin: "https://www.linkedin.com/company/promotion-efficiency-example",
      x: "https://x.com/prom_eff_example",
      instagram: "https://www.instagram.com/prom.efficiency.example",
    },
    team: [
      {
        nameEn: "Yousef Al-Harbi",
        nameAr: "يوسف الحربي",
        titleEn: "General Manager",
        titleAr: "المدير العام",
        email: "yousef.alharbi@promotion-efficiency.example",
      },
      {
        nameEn: "Maha Al-Otaibi",
        nameAr: "مها العتيبي",
        titleEn: "Operations Lead",
        titleAr: "قائدة العمليات",
        email: "maha.alotaibi@promotion-efficiency.example",
      },
    ],
  },
  {
    code: "EFF-CTR",
    nameEn: "Efficiency Center",
    nameAr: "مركز الكفاءة",
    categoryEn: "Operations",
    categoryAr: "عمليات",
    summaryEn: "Delivers operational excellence and shared efficiency services across the group.",
    summaryAr: "يقدم التميز التشغيلي وخدمات الكفاءة المشتركة عبر المجموعة.",
    locationEn: "Riyadh",
    locationAr: "الرياض",
    website: "https://efficiency-center.example",
    mapsUrl: "https://maps.example/riyadh",
    socials: {
      linkedin: "https://www.linkedin.com/company/efficiency-center-example",
      x: "https://x.com/effcenter_example",
      instagram: "https://www.instagram.com/efficiency.center.example",
    },
    team: [
      {
        nameEn: "Sami Al-Dosari",
        nameAr: "سامي الدوسري",
        titleEn: "Center Director",
        titleAr: "مدير المركز",
        email: "sami.aldosari@efficiency-center.example",
      },
      {
        nameEn: "Reem Al-Shammari",
        nameAr: "ريم الشمري",
        titleEn: "Service Excellence Lead",
        titleAr: "قائدة تميز الخدمة",
        email: "reem.alshammari@efficiency-center.example",
      },
    ],
  },
  {
    code: "BRJ-AIR",
    nameEn: "Burooj Air",
    nameAr: "بروج للطيران",
    categoryEn: "Aviation",
    categoryAr: "طيران",
    summaryEn: "Aviation and mobility services connected to the Burooj portfolio.",
    summaryAr: "خدمات الطيران والتنقل المرتبطة بمحفظة بروج.",
    locationEn: "Riyadh",
    locationAr: "الرياض",
    website: "https://burooj-air.example",
    mapsUrl: "https://maps.example/riyadh",
    socials: {
      linkedin: "https://www.linkedin.com/company/burooj-air-example",
      x: "https://x.com/buroojair_example",
      instagram: "https://www.instagram.com/burooj.air.example",
    },
    team: [
      {
        nameEn: "Turki Al-Ghamdi",
        nameAr: "تركي الغامدي",
        titleEn: "Aviation Director",
        titleAr: "مدير الطيران",
        email: "turki.alghamdi@burooj-air.example",
      },
      {
        nameEn: "Lama Al-Shehri",
        nameAr: "لمى الشهري",
        titleEn: "Fleet Coordinator",
        titleAr: "منسقة الأسطول",
        email: "lama.alshehri@burooj-air.example",
      },
    ],
  },
  {
    code: "BRJ",
    nameEn: "Burooj",
    nameAr: "بروج",
    categoryEn: "Real Estate",
    categoryAr: "عقارات",
    summaryEn: "Property and title management for the Burooj real-estate portfolio.",
    summaryAr: "إدارة الأملاك والعنوان لمحفظة بروج العقارية.",
    locationEn: "Riyadh",
    locationAr: "الرياض",
    website: "https://burooj.example",
    mapsUrl: "https://maps.example/riyadh",
    socials: {
      linkedin: "https://www.linkedin.com/company/burooj-example",
      x: "https://x.com/burooj_example",
      instagram: "https://www.instagram.com/burooj.example",
    },
    team: [
      {
        nameEn: "Abdullah Al-Anzi",
        nameAr: "عبدالله العنزي",
        titleEn: "Property Director",
        titleAr: "مدير الأملاك",
        email: "abdullah.alanzi@burooj.example",
      },
      {
        nameEn: "Dana Al-Zahrani",
        nameAr: "دانة الزهراني",
        titleEn: "Client Relations Lead",
        titleAr: "قائدة علاقات العملاء",
        email: "dana.alzahrani@burooj.example",
      },
    ],
  },
  {
    code: "DEETS",
    nameEn: "Deets",
    nameAr: "ديتس",
    categoryEn: "Digital",
    categoryAr: "رقمي",
    summaryEn: "Builds digital products and platforms used across the group companies.",
    summaryAr: "يبني المنتجات والمنصات الرقمية المستخدمة عبر شركات المجموعة.",
    locationEn: "Riyadh",
    locationAr: "الرياض",
    website: "https://deets.example",
    mapsUrl: "https://maps.example/riyadh",
    socials: {
      linkedin: "https://www.linkedin.com/company/deets-example",
      x: "https://x.com/deets_example",
      instagram: "https://www.instagram.com/deets.example",
    },
    team: [
      {
        nameEn: "Omar Al-Subaie",
        nameAr: "عمر السبيعي",
        titleEn: "Product Director",
        titleAr: "مدير المنتج",
        email: "omar.alsubaie@deets.example",
      },
      {
        nameEn: "Alya Al-Naimi",
        nameAr: "علياء النعيمي",
        titleEn: "Engineering Lead",
        titleAr: "قائدة الهندسة",
        email: "alya.alnaimi@deets.example",
      },
    ],
  },
] as const;

export const sampleGuides = [
  {
    id: "malachite",
    titleEn: "Malachite CRM",
    titleAr: "نظام مالاكيت لإدارة العلاقات",
    logo: "/brand/tools/malachite.png",
    summaryEn:
      "Your client workspace — track leads, handoffs, and day-to-day account work in one place.",
    summaryAr:
      "مساحة عملك مع العملاء — تتبّع الفرص والتسليمات وأعمال الحسابات اليومية في مكان واحد.",
    benefitEn:
      "Gives you a live view of customers, tasks, and handoffs so you can work without chasing updates across chats and spreadsheets.",
    benefitAr:
      "يمنحك رؤية مباشرة للعملاء والمهام والتسليمات لتعمل دون مطاردة التحديثات عبر المحادثات والجداول.",
    stepsEn: [
      "Ask your reporting manager to confirm that you need Malachite access for your role.",
      "Submit the access request to IT with your employee ID, company, and department.",
      "Install the app, open the invitation, and sign in with your registered work email.",
      "Complete your profile, set your time zone, and review the home workspace.",
      "If sign-in fails, contact the IT help desk before creating a second account.",
    ],
    stepsAr: [
      "اطلب من مديرك المباشر تأكيد حاجتك إلى صلاحية مالاكيت حسب دورك.",
      "قدّم طلب الصلاحية إلى تقنية المعلومات مع رقم الموظف والشركة والإدارة.",
      "ثبّت التطبيق وافتح الدعوة وسجّل الدخول ببريدك الوظيفي المسجّل.",
      "أكمل ملفك واضبط المنطقة الزمنية وراجع مساحة العمل الرئيسية.",
      "إذا فشل تسجيل الدخول فتواصل مع مكتب دعم تقنية المعلومات قبل إنشاء حساب ثانٍ.",
    ],
    appStoreUrl: "https://apps.apple.com/search?term=Malachite%20CRM",
    playStoreUrl:
      "https://play.google.com/store/search?q=Malachite%20CRM&c=apps",
  },
  {
    id: "opennow",
    titleEn: "Open Now door access",
    titleAr: "فتح الأبواب عبر Open Now",
    logo: "/brand/tools/opennow.png",
    summaryEn:
      "Your office key in your pocket — unlock assigned doors from your phone.",
    summaryAr:
      "مفتاح مكتبك في جيبك — افتح الأبواب المخصصة من هاتفك.",
    benefitEn:
      "Lets you enter the floors and rooms assigned to you without waiting on a badge reprint or a front-desk escort.",
    benefitAr:
      "يتيح لك دخول الطوابق والغرف المخصصة لك دون انتظار إعادة طباعة البطاقة أو مرافقة الاستقبال.",
    stepsEn: [
      "Install Open Now from the official App Store or Google Play listing.",
      "Sign in with the work email or employee ID issued by HR.",
      "Allow Bluetooth and location only when the app asks for door access.",
      "Register this device, then test an unlock at a designated office entrance.",
      "If a door does not open, restart the app, confirm permissions, and contact Facilities.",
    ],
    stepsAr: [
      "ثبّت Open Now من صفحة التطبيق الرسمية في آب ستور أو جوجل بلاي.",
      "سجّل الدخول بالبريد الوظيفي أو رقم الموظف الصادر من الموارد البشرية.",
      "اسمح بالبلوتوث والموقع فقط عندما يطلب التطبيق صلاحية فتح الباب.",
      "سجّل هذا الجهاز ثم اختبر فتح أحد مداخل المكتب المحددة.",
      "إذا لم يُفتح الباب فأعد تشغيل التطبيق وتأكد من الصلاحيات وتواصل مع المرافق.",
    ],
    appStoreUrl: "https://apps.apple.com/search?term=Open%20Now",
    playStoreUrl:
      "https://play.google.com/store/search?q=Open%20Now&c=apps",
  },
  {
    id: "whatsapp",
    titleEn: "WhatsApp groups",
    titleAr: "مجموعات واتساب",
    logo: "/brand/tools/whatsapp-mark.png",
    summaryEn:
      "Your day-to-day pulse — announcements, quick asks, and team coordination.",
    summaryAr:
      "نبض يومك — الإعلانات والطلبات السريعة وتنسيق الفريق.",
    benefitEn:
      "Keeps you on the official company and team channels so you catch updates fast and know who to ping.",
    benefitAr:
      "يبقيك على القنوات الرسمية للشركة والفريق لتصلك التحديثات بسرعة وتعرف من تتواصل معه.",
    stepsEn: [
      "Join only the official WhatsApp group shared through this portal or by HR.",
      "Use your work number if your manager asks you to keep work chats separate.",
      "Do not forward the internal group link outside the company.",
      "Mute noisy threads if needed, but keep notifications on for pinned announcements.",
      "Report unofficial or unknown groups to your manager before joining them.",
    ],
    stepsAr: [
      "انضم فقط إلى مجموعة واتساب الرسمية المشتركة عبر هذه البوابة أو من الموارد البشرية.",
      "استخدم رقم العمل إذا طلب منك مديرك فصل محادثات العمل.",
      "لا تُعد توجيه رابط المجموعة الداخلية خارج الشركة.",
      "اكتم المحادثات الصاخبة عند الحاجة، وأبقِ الإشعارات مفعّلة للإعلانات المثبّتة.",
      "أبلغ مديرك عن أي مجموعة غير رسمية أو غير معروفة قبل الانضمام إليها.",
    ],
    whatsappGroupUrl: "https://chat.whatsapp.com/NaqshWelcomeGroup",
  },
] as const;

export const samplePolicies = [
  {
    id: "handbook",
    titleEn: "Employee handbook",
    titleAr: "دليل الموظف",
    required: true,
    bodyEn: [
      "This handbook sets out the working relationship between you and the Naqsh group. It covers your role, working hours, leave, pay administration, and the standards expected of every employee.",
      "You are expected to read the handbook in full, follow HR instructions, and ask your manager or People Experience if any rule is unclear. Updates issued by HR replace earlier versions.",
      "By accepting these rules you confirm that you will follow the handbook and any later policy published through this portal.",
    ],
    bodyAr: [
      "يوضح هذا الدليل علاقة العمل بينك وبين مجموعة نقش. ويشمل دورك وساعات العمل والإجازات وإدارة الرواتب والمعايير المتوقعة من كل موظف.",
      "يُتوقع منك قراءة الدليل كاملاً واتباع تعليمات الموارد البشرية وسؤال مديرك أو تجربة الموظفين إذا لم تكن أي قاعدة واضحة. التحديثات الصادرة عن الموارد البشرية تحل محل النسخ السابقة.",
      "بقبول هذه القواعد فإنك تؤكد الالتزام بالدليل وبأي سياسة لاحقة تُنشر عبر هذه البوابة.",
    ],
  },
  {
    id: "conduct",
    titleEn: "Workplace conduct",
    titleAr: "سلوك بيئة العمل",
    required: true,
    bodyEn: [
      "Treat colleagues, clients, and visitors with respect. Harassment, discrimination, bullying, and threatening behaviour are not permitted in any office, site, or work channel.",
      "Keep a professional standard in dress, language, and communication. Personal disputes must not disrupt work, and concerns should be raised with your manager or HR.",
      "You must not work under the influence of alcohol or illegal substances, and you must follow site safety instructions at all times.",
    ],
    bodyAr: [
      "عامل الزملاء والعملاء والزوار باحترام. لا يُسمح بالتحرش أو التمييز أو التنمر أو السلوك المهدد في أي مكتب أو موقع أو قناة عمل.",
      "حافظ على مستوى مهني في المظهر واللغة والتواصل. يجب ألا تعطل الخلافات الشخصية العمل، وينبغي رفع المخاوف إلى مديرك أو الموارد البشرية.",
      "يُمنع العمل تحت تأثير الكحول أو المواد غير المشروعة، ويجب اتباع تعليمات السلامة في الموقع في جميع الأوقات.",
    ],
  },
  {
    id: "attendance",
    titleEn: "Attendance and punctuality",
    titleAr: "الحضور والانضباط",
    required: true,
    bodyEn: [
      "Attend work according to your assigned schedule and be ready to start at the agreed time. Record attendance through the approved system.",
      "If you will be late or absent, notify your manager as early as possible. Unapproved absence may be treated as a disciplinary matter.",
      "Leave must be requested and approved in advance, except in genuine emergencies, which must still be reported promptly to your manager and HR.",
    ],
    bodyAr: [
      "احضر العمل وفق الجدول المحدد لك وكن مستعداً للبدء في الوقت المتفق عليه. سجّل الحضور عبر النظام المعتمد.",
      "إذا كنت ستتأخر أو تتغيب فأبلغ مديرك في أقرب وقت ممكن. قد يُعامل الغياب غير المعتمد كمسألة تأديبية.",
      "يجب طلب الإجازة والموافقة عليها مسبقاً، إلا في حالات الطوارئ الحقيقية، على أن يتم إبلاغ المدير والموارد البشرية فوراً.",
    ],
  },
  {
    id: "security",
    titleEn: "IT and information security",
    titleAr: "تقنية المعلومات وأمن المعلومات",
    required: true,
    bodyEn: [
      "Use only approved accounts, devices, and applications. Do not share passwords, leave sessions unlocked, or install unapproved software.",
      "Protect company data, client information, and internal documents. Report suspected phishing, lost devices, or security incidents to the IT help desk immediately.",
      "Access is granted for work duties only. Attempting to access systems, files, or accounts without authorisation is prohibited.",
    ],
    bodyAr: [
      "استخدم فقط الحسابات والأجهزة والتطبيقات المعتمدة. لا تشارك كلمات المرور ولا تترك الجلسات مفتوحة ولا تثبّت برامج غير معتمدة.",
      "احمِ بيانات الشركة ومعلومات العملاء والمستندات الداخلية. أبلغ مكتب دعم تقنية المعلومات فوراً عن أي تصيد مشتبه به أو جهاز مفقود أو حادث أمني.",
      "تُمنح الصلاحيات لمهام العمل فقط. يُحظر محاولة الوصول إلى الأنظمة أو الملفات أو الحسابات دون تفويض.",
    ],
  },
  {
    id: "confidentiality",
    titleEn: "Confidentiality",
    titleAr: "السرية",
    required: true,
    bodyEn: [
      "Information you receive through your role is confidential unless the company has published it. This includes commercial, employee, client, and project information.",
      "Do not copy, forward, or discuss confidential material outside approved work channels. Return or delete confidential copies when your assignment ends.",
      "Confidentiality continues after your employment ends. If you are unsure whether information may be shared, ask your manager before disclosing it.",
    ],
    bodyAr: [
      "المعلومات التي تصل إليك بحكم دورك سرية ما لم تنشرها الشركة. ويشمل ذلك المعلومات التجارية ومعلومات الموظفين والعملاء والمشاريع.",
      "لا تنسخ المواد السرية ولا تُعد توجيهها ولا تناقشها خارج قنوات العمل المعتمدة. أعد النسخ السرية أو احذفها عند انتهاء مهمتك.",
      "يستمر الالتزام بالسرية بعد انتهاء العمل. إذا لم تكن متأكداً مما إذا كان يجوز مشاركة معلومة فاسأل مديرك قبل الإفصاح عنها.",
    ],
  },
  {
    id: "property",
    titleEn: "Company property",
    titleAr: "ممتلكات الشركة",
    required: true,
    bodyEn: [
      "Devices, access cards, vehicles, tools, documents, and other company property are issued for work use. Keep them secure and report loss or damage immediately.",
      "Do not use company property for personal business, and do not allow others to use your access card or assigned equipment.",
      "Return all company property when requested, when you change role, or when your employment ends.",
    ],
    bodyAr: [
      "تُصرف الأجهزة وبطاقات الدخول والمركبات والأدوات والمستندات وسائر ممتلكات الشركة لاستخدام العمل. حافظ عليها وأبلغ فوراً عن الفقد أو التلف.",
      "لا تستخدم ممتلكات الشركة لأعمال شخصية، ولا تسمح للآخرين باستخدام بطاقة دخولك أو المعدات المسندة إليك.",
      "أعد جميع ممتلكات الشركة عند الطلب أو عند تغيير دورك أو عند انتهاء العمل.",
    ],
  },
  {
    id: "violations",
    titleEn: "Violations and disciplinary procedures",
    titleAr: "المخالفات والإجراءات التأديبية",
    required: true,
    bodyEn: [
      "Breaches of these rules may lead to coaching, a written warning, suspension, or termination, depending on the seriousness of the case and any previous record.",
      "HR will investigate reported violations fairly. You may be asked to provide information, and you will be informed of the outcome.",
      "Serious misconduct, including theft, violence, fraud, or a serious security breach, may result in immediate suspension pending investigation.",
    ],
    bodyAr: [
      "قد تؤدي مخالفة هذه القواعد إلى التوجيه أو الإنذار الكتابي أو الإيقاف أو إنهاء العمل، بحسب جسامة الحالة وأي سجل سابق.",
      "تحقق الموارد البشرية في المخالفات المبلّغ عنها بعدالة. قد يُطلب منك تقديم معلومات، وسيتم إبلاغك بالنتيجة.",
      "قد تؤدي المخالفات الجسيمة، بما في ذلك السرقة أو العنف أو الاحتيال أو الخرق الأمني الجسيم، إلى إيقاف فوري لحين انتهاء التحقيق.",
    ],
  },
] as const;

export const sampleAnnouncements = [
  {
    id: "welcome-2026",
    titleEn: "Welcome to the 2026 onboarding programme",
    titleAr: "مرحباً بكم في برنامج التهيئة لعام 2026",
    date: "8 Dec 2026",
  },
  {
    id: "security-refresh",
    titleEn: "Updated information security acknowledgement",
    titleAr: "تحديث إقرار أمن المعلومات",
    date: "2 Dec 2026",
  },
] as const;

export const sampleResources = [
  {
    id: "org-chart",
    titleEn: "Group organisation overview",
    titleAr: "نظرة عامة على هيكل المجموعة",
    updated: "10 Dec 2026",
  },
  {
    id: "it-help",
    titleEn: "IT help desk contacts",
    titleAr: "جهات اتصال مكتب دعم تقنية المعلومات",
    updated: "4 Dec 2026",
  },
  {
    id: "brand",
    titleEn: "Brand and document templates",
    titleAr: "قوالب الهوية والمستندات",
    updated: "28 Nov 2026",
  },
] as const;

export const requiredPolicyIds = samplePolicies
  .filter((policy) => policy.required)
  .map((policy) => policy.id);
