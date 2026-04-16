// ── Full bilingual translation dictionary ─────────────────────────
// All UI strings live here. No text is hardcoded in components.
// Hebrew: original content
// English: professional, fluent, premium real estate tone

export const translations = {
  he: {
    // ── Navbar ───────────────────────────────────────────────────
    nav: {
      home:       'בית',
      about:      'אודות',
      projects:   'פרויקטים',
      process:    'תהליך',
      contact:    'צור קשר',
      ctaButton:  'צור קשר',
    },

    // ── Hero ─────────────────────────────────────────────────────
    hero: {
      overline:   'חברת ייזום ובנייה',
      line1:      'בונים',
      line2:      'מציאות',
      line3:      'חדשה',
      body:       'ניסיון רחב בבנייה ויזום נדל״ן — מחויבות מלאה לאיכות, לדיוק ולפרטים הקטנים שעושים את ההבדל.',
      btnProjects:'הפרויקטים שלנו',
      btnContact: 'דברו איתנו',
    },

    // ── Marquee ──────────────────────────────────────────────────
    marquee: {
      items: ['יזום נדל״ן', 'בנייה איכותית', 'ניהול פרויקטים', 'ליווי אישי', 'פרויקטים מורכבים', 'מקצועיות', 'אמינות', 'חזון'],
    },

    // ── About ────────────────────────────────────────────────────
    about: {
      overline:   'אודות החברה',
      title:      'בונים עם משמעות',
      subtitle:   'כל פרויקט מתחיל בשאלה — מה הוא יהיה עבור מי שיחיה בו?',
      btnContact: 'דברו איתנו',
      btnProjects:'הפרויקטים שלנו',
      stat1value: '10+',
      stat1label: 'שנות ניסיון',
      stat2value: '50+',
      stat2label: 'פרויקטים',
      stat3value: '100%',
      stat3label: 'מחויבות',
    },

    // ── Advantages ───────────────────────────────────────────────
    advantages: {
      overline: 'היתרונות שלנו',
      title:    'למה לבחור בנו',
      cards: [
        { icon: '◈', title: 'ניסיון מוכח',       body: 'שנים של ניסיון בפרויקטים מורכבים, עם תוצאות שמדברות בעד עצמן.' },
        { icon: '◇', title: 'איכות ללא פשרות',   body: 'כל פרויקט מתוכנן ומבוצע תוך הקפדה על כל פרט ופרט.' },
        { icon: '○', title: 'ליווי אישי',         body: 'לקוח שלנו מקבל ליווי צמוד לאורך כל שלבי הפרויקט.' },
        { icon: '△', title: 'ניהול מקצועי ומוקפד', body: 'כל שלב בפרויקט מנוהל בקפידה, עם תיאום מדויק בין כל הגורמים המקצועיים.' },
        { icon: '□', title: 'שקיפות מלאה',        body: 'תקשורת פתוחה ושקיפות מלאה בכל שלב — אין הפתעות.' },
        { icon: '✦', title: 'חזון לטווח ארוך',   body: 'אנו בונים לא רק מבנים, אלא עתיד.' },
      ],
      quote:     '"האיכות היא לא מקרית — היא תמיד תוצאה של מאמץ, כוונה חכמה ואומנות מיומנת."',
      ctaTitle:  'מוכנים להתחיל?',
      ctaBody:   'בואו נדבר על הפרויקט הבא שלכם.',
      ctaBtn:    'צרו קשר',
    },

    // ── Projects ─────────────────────────────────────────────────
    projects: {
      overline:   'הפרויקטים שלנו',
      title:      'עבודות נבחרות',
      viewProject:'לפרויקט',
      noProjects: 'פרויקטים יתעדכנו בקרוב',
    },

    // ── Process ──────────────────────────────────────────────────
    process: {
      overline: 'הדרך שלנו',
      title:    'תהליך העבודה',
      subtitle: 'שלבים ברורים, תוצאות מוכחות',
      ctaBtn:   'בואו נדבר',
      steps: [
        { num: '01', title: 'היכרות ואפיון',  body: 'הכל מתחיל בשיחה. מקשיבים, מבינים ומגדירים יחד את היעד.' },
        { num: '02', title: 'תכנון ועיצוב',   body: 'בניית תוכנית מפורטת — אדריכלות, הנדסה ועיצוב משולבים.' },
        { num: '03', title: 'אישורים ורישוי', body: 'מטפלים בכל האישורים מול הרשויות — מקצועי ויעיל.' },
        { num: '04', title: 'ביצוע ובנייה',   body: 'עבודה שיטתית עם פיקוח צמוד וניהול מדויק של כל שלבי הפרויקט.' },
        { num: '05', title: 'מסירה וליווי',   body: 'מסירה מסודרת עם כל המסמכים, ליווי גם לאחר האכלוס.' },
      ],
    },

    // ── Contact ──────────────────────────────────────────────────
    contact: {
      overline:       'צרו קשר',
      title:          'נשמח לשמוע מכם',
      subtitle:       'השאירו פרטים ונחזור אליכם בהקדם',
      form: {
        namePlaceholder:    'שם מלא',
        phonePlaceholder:   'טלפון',
        messagePlaceholder: 'ספרו לנו על הפרויקט / הצורך שלכם...',
        submit:             'שליחה',
        sending:            'שולח...',
        successTitle:       '✓ הפנייה התקבלה',
        successBody:        'נחזור אליך בהקדם האפשרי.',
        anotherMsg:         'שליחת פנייה נוספת',
      },
      labels: {
        phone:   'טלפון',
        email:   'אימייל',
        address: 'כתובת',
        navigate:'נווט',
      },
    },

    // ── Footer ───────────────────────────────────────────────────
    footer: {
      tagline:   'בונים את העתיד, עם מחויבות לכל פרט',
      navTitle:  'ניווט',
      nav: {
        home:     'בית',
        about:    'אודות',
        projects: 'פרויקטים',
        process:  'תהליך',
        contact:  'צור קשר',
      },
      contactTitle: 'יצירת קשר',
      ctaTitle:     'מוכנים להתחיל?',
      ctaBody:      'צרו קשר ונחזור אליכם בהקדם.',
      ctaBtn:       'שלחו פנייה',
      addressBtn:   'נווט',
      legal: {
        accessibility: 'הצהרת נגישות',
        terms:         'תנאי שימוש',
        privacy:       'מדיניות פרטיות',
        cookies:       'מדיניות עוגיות',
      },
      copyright: `© ${new Date().getFullYear()} בראשית ל.ש. יזום ובניה בע״מ. כל הזכויות שמורות.`,
    },

    // ── Sound Modal ──────────────────────────────────────────────
    sound: {
      title:  'חוויה קולית',
      body:   'האתר מגיע עם מוסיקת רקע. תרצו להפעיל?',
      enable: 'הפעל סאונד',
      skip:   'המשך ללא סאונד',
    },

    // ── Cookie Popup ─────────────────────────────────────────────
    cookies: {
      text:    'אנו משתמשים בעוגיות לשיפור חוויית הגלישה שלך.',
      accept:  'הבנתי',
      more:    'מדיניות עוגיות',
    },

    // ── Project Detail ────────────────────────────────────────────
    projectDetail: {
      backBtn:     'כל הפרויקטים',
      sidebarTitle:'פרטי פרויקט',
      notFound:    'הפרויקט לא נמצא',
      backHome:    'חזרה לדף הבית',
      gallery:     'גלריה',
      moreProjects:'פרויקטים נוספים',
      contactCta:  'מעוניינים בפרויקט דומה?',
      contactBtn:  'דברו איתנו',
    },

    // ── Accessibility Panel ───────────────────────────────────────
    accessibility: {
      title:        'נגישות',
      fontSize:     'גודל טקסט',
      contrast:     'ניגודיות',
      contrastNorm: 'רגיל',
      contrastHigh: 'גבוהה',
      contrastInv:  'הפוכה',
      grayscale:    'גוני אפור',
      highlightLinks:'הדגשת קישורים',
      readableFont: 'פונט קריא',
      textSpacing:  'ריווח טקסט',
      reduceMotion: 'עצירת אנימציות',
      reset:        'איפוס',
    },

    // ── Legal Pages ───────────────────────────────────────────────
    legal: {
      back:        '→ חזרה',
      companyName: 'בראשית ל.ש. יזום ובניה בע״מ',
      copyright:   `© ${new Date().getFullYear()} בראשית ל.ש. יזום ובניה בע״מ. כל הזכויות שמורות.`,
      accessibility: {
        title: 'הצהרת נגישות',
        sections: [
          {
            paragraphs: [
              'החברה רואה חשיבות רבה בהנגשת שירותיה לכלל הציבור, לרבות אנשים עם מוגבלויות, ופועלת ככל הניתן להנגשת האתר בהתאם להוראות הדין במדינת ישראל ולתקנים הרלוונטיים.',
              'האתר נבנה תוך ניסיון לעמוד בהוראות תקן ישראלי 5568 המבוסס על הנחיות WCAG 2.0 ברמה AA, וזאת בכפוף ליכולות הטכנולוגיות הקיימות ולמגבלות מערכת.',
              'יחד עם זאת, ייתכן כי חלקים מסוימים באתר אינם נגישים באופן מלא, לרבות תכנים שהועלו על ידי צדדים שלישיים או רכיבים טכנולוגיים חיצוניים.',
              'החברה ממשיכה לפעול לשיפור הנגישות באתר באופן שוטף.',
              'במידה ונתקלתם בקושי בגלישה באתר, נשמח לקבל פנייה ולסייע ככל הניתן.',
            ],
          },
        ],
      },
      terms: {
        title: 'תנאי שימוש',
        sections: [
          {
            paragraphs: [
              'השימוש באתר זה, לרבות גלישה בו, עיון בתכנים או שימוש בשירותים המוצעים בו, כפוף לתנאי שימוש אלו ומהווה הסכמה מלאה מצד המשתמש להם.',
              'החברה שומרת לעצמה את הזכות לשנות, לעדכן או למחוק כל חלק מהאתר, לרבות תוכן, מבנה, עיצוב או תנאי שימוש, בכל עת וללא הודעה מוקדמת.',
              'המידע המוצג באתר הינו כללי בלבד, נועד לצרכי התרשמות ואינו מהווה הצעה, התחייבות, ייעוץ מקצועי, תכנוני, הנדסי או משפטי מכל סוג שהוא.',
              'אין להסתמך על המידע באתר לצורך קבלת החלטות מכל סוג, לרבות החלטות השקעה, התקשרות או ביצוע עבודות.',
              'החברה אינה מתחייבת לדיוק, שלמות או עדכניות המידע, ולא תישא בכל אחריות לנזק ישיר או עקיף, לרבות הפסדים, הוצאות או אובדן רווח, הנובעים מהשימוש באתר או מהסתמכות על המידע בו.',
              'כל זכויות הקניין הרוחני באתר, לרבות טקסטים, עיצובים, תמונות, קוד, סימנים מסחריים ותוכן, הינן בבעלות החברה בלבד או בשימוש מורשה.',
              'אין להעתיק, לשכפל, להפיץ, לפרסם או לעשות כל שימוש מסחרי בתוכן האתר ללא אישור מראש ובכתב מהחברה.',
            ],
          },
        ],
      },
      privacy: {
        title: 'מדיניות פרטיות',
        sections: [
          {
            paragraphs: [
              'החברה מכבדת את פרטיות המשתמשים ופועלת בהתאם להוראות הדין במדינת ישראל, לרבות חוק הגנת הפרטיות.',
              'בעת השימוש באתר, עשוי להיאסף מידע אודות המשתמש, לרבות מידע שנמסר ביוזמתו וכן מידע טכני הנאסף באופן אוטומטי.',
            ],
          },
          {
            heading: 'המידע עשוי לכלול, בין היתר:',
            bullets: ['פרטים אישיים שהוזנו בטפסים', 'כתובת IP', 'נתוני גלישה', 'מידע טכני אודות המכשיר והדפדפן'],
          },
          {
            heading: 'המידע נאסף לצורך:',
            bullets: ['תפעול האתר', 'שיפור חוויית המשתמש', 'יצירת קשר', 'ניתוח נתונים'],
          },
          {
            paragraphs: ['החברה רשאית לעשות שימוש במידע לצרכים תפעוליים, שיווקיים וסטטיסטיים, בכפוף להוראות הדין.'],
          },
          {
            heading: 'החברה לא תעביר מידע אישי לצדדים שלישיים, אלא במקרים הבאים:',
            bullets: ['כאשר נדרש על פי חוק', 'לצורך מתן שירות', 'במסגרת שימוש בשירותים חיצוניים (כגון מערכות טכנולוגיות)'],
          },
          {
            paragraphs: [
              'החברה נוקטת באמצעי אבטחה סבירים לשמירה על המידע, אך אינה יכולה להבטיח הגנה מוחלטת.',
              'המשתמש מודע לכך שהשימוש באתר כרוך בסיכונים מסוימים.',
            ],
          },
        ],
      },
      cookiesPage: {
        title: 'מדיניות עוגיות (Cookies)',
        sections: [
          {
            paragraphs: [
              'האתר עושה שימוש בקובצי Cookies ובטכנולוגיות דומות לצורך תפעולו התקין, שיפור חוויית המשתמש, ניתוח שימוש והתאמת תכנים.',
              'Cookies הם קבצי טקסט הנשמרים במכשיר המשתמש ומאפשרים זיהוי, שמירת העדפות ואיסוף נתונים סטטיסטיים.',
              'השימוש באתר מהווה הסכמה לשימוש בקובצי Cookies.',
              'ייתכן והאתר יעשה שימוש בשירותי צד שלישי (כגון Google Analytics או שירותים דומים), אשר עושים שימוש בקובצי Cookies בהתאם למדיניות שלהם.',
              'המשתמש יכול לשנות את הגדרות הדפדפן ולחסום או למחוק Cookies, אולם פעולה זו עשויה לפגוע בחוויית השימוש באתר.',
            ],
          },
        ],
      },
    },
  },

  en: {
    // ── Navbar ───────────────────────────────────────────────────
    nav: {
      home:      'Home',
      about:     'About',
      projects:  'Projects',
      process:   'Process',
      contact:   'Contact',
      ctaButton: 'Get in Touch',
    },

    // ── Hero ─────────────────────────────────────────────────────
    hero: {
      overline:   'Development & Construction',
      line1:      'Building',
      line2:      'a New',
      line3:      'Reality',
      body:       'Deep expertise in real estate development and construction — unwavering commitment to quality, precision, and the details that define excellence.',
      btnProjects:'Our Projects',
      btnContact: 'Talk to Us',
    },

    // ── Marquee ──────────────────────────────────────────────────
    marquee: {
      items: ['Real Estate Development', 'Premium Construction', 'Project Management', 'Personal Guidance', 'Complex Projects', 'Expertise', 'Integrity', 'Vision'],
    },

    // ── About ────────────────────────────────────────────────────
    about: {
      overline:   'About Us',
      title:      'Building with Purpose',
      subtitle:   'Every project begins with a question — what will this become for the people who live in it?',
      btnContact: 'Talk to Us',
      btnProjects:'Our Projects',
      stat1value: '10+',
      stat1label: 'Years of Experience',
      stat2value: '50+',
      stat2label: 'Projects Completed',
      stat3value: '100%',
      stat3label: 'Commitment',
    },

    // ── Advantages ───────────────────────────────────────────────
    advantages: {
      overline: 'Why Choose Us',
      title:    'Our Strengths',
      cards: [
        { icon: '◈', title: 'Proven Experience',      body: 'Years of delivering complex projects — with results that speak for themselves.' },
        { icon: '◇', title: 'Uncompromising Quality', body: 'Every project is planned and executed with meticulous attention to every detail.' },
        { icon: '○', title: 'Personal Guidance',      body: 'Our clients receive dedicated, hands-on support at every stage of the project.' },
        { icon: '△', title: 'Precise Management',      body: 'Every project stage is managed with care and precise coordination across all professional parties.' },
        { icon: '□', title: 'Full Transparency',      body: 'Open communication and complete transparency at every step — no surprises.' },
        { icon: '✦', title: 'Long-Term Vision',       body: 'We don\'t just build structures — we build futures.' },
      ],
      quote:    '"Quality is never an accident — it is always the result of intelligent effort, sincere intention, and skilled execution."',
      ctaTitle: 'Ready to Begin?',
      ctaBody:  'Let\'s talk about your next project.',
      ctaBtn:   'Get in Touch',
    },

    // ── Projects ─────────────────────────────────────────────────
    projects: {
      overline:   'Our Portfolio',
      title:      'Selected Works',
      viewProject:'View Project',
      noProjects: 'Projects coming soon',
    },

    // ── Process ──────────────────────────────────────────────────
    process: {
      overline: 'How We Work',
      title:    'Our Process',
      subtitle: 'Clear steps. Proven results.',
      ctaBtn:   'Let\'s Talk',
      steps: [
        { num: '01', title: 'Discovery',         body: 'It starts with a conversation. We listen, understand, and define the goal together.' },
        { num: '02', title: 'Design & Planning', body: 'A detailed plan is crafted — integrating architecture, engineering, and design.' },
        { num: '03', title: 'Permits & Approval',body: 'We handle all regulatory approvals and permits — professionally and efficiently.' },
        { num: '04', title: 'Construction',      body: 'Systematic execution with close supervision and meticulous management of every project stage.' },
        { num: '05', title: 'Handover & Support',body: 'A thorough handover with full documentation, and continued support after occupancy.' },
      ],
    },

    // ── Contact ──────────────────────────────────────────────────
    contact: {
      overline:       'Contact Us',
      title:          'We\'d Love to Hear from You',
      subtitle:       'Leave your details and we\'ll be in touch shortly',
      form: {
        namePlaceholder:    'Full Name',
        phonePlaceholder:   'Phone Number',
        messagePlaceholder: 'Tell us about your project or inquiry...',
        submit:             'Send Message',
        sending:            'Sending...',
        successTitle:       '✓ Message Received',
        successBody:        'We\'ll get back to you as soon as possible.',
        anotherMsg:         'Send Another Message',
      },
      labels: {
        phone:   'Phone',
        email:   'Email',
        address: 'Address',
        navigate:'Navigate',
      },
    },

    // ── Footer ───────────────────────────────────────────────────
    footer: {
      tagline:   'Building the future, committed to every detail',
      navTitle:  'Navigation',
      nav: {
        home:     'Home',
        about:    'About',
        projects: 'Projects',
        process:  'Process',
        contact:  'Contact',
      },
      contactTitle: 'Contact',
      ctaTitle:     'Ready to Begin?',
      ctaBody:      'Get in touch and we\'ll respond promptly.',
      ctaBtn:       'Send a Message',
      addressBtn:   'Navigate',
      legal: {
        accessibility: 'Accessibility',
        terms:         'Terms of Use',
        privacy:       'Privacy Policy',
        cookies:       'Cookie Policy',
      },
      copyright: `© ${new Date().getFullYear()} Bereshit L.S. Development & Construction Ltd. All rights reserved.`,
    },

    // ── Sound Modal ──────────────────────────────────────────────
    sound: {
      title:  'Audio Experience',
      body:   'This site features ambient background music. Would you like to enable it?',
      enable: 'Enable Sound',
      skip:   'Continue without Sound',
    },

    // ── Cookie Popup ─────────────────────────────────────────────
    cookies: {
      text:   'We use cookies to enhance your browsing experience.',
      accept: 'Got it',
      more:   'Cookie Policy',
    },

    // ── Project Detail ────────────────────────────────────────────
    projectDetail: {
      backBtn:     'All Projects',
      sidebarTitle:'Project Details',
      notFound:    'Project not found',
      backHome:    'Back to Home',
      gallery:     'Gallery',
      moreProjects:'More Projects',
      contactCta:  'Interested in a similar project?',
      contactBtn:  'Talk to Us',
    },

    // ── Accessibility Panel ───────────────────────────────────────
    accessibility: {
      title:         'Accessibility',
      fontSize:      'Font Size',
      contrast:      'Contrast',
      contrastNorm:  'Default',
      contrastHigh:  'High',
      contrastInv:   'Inverted',
      grayscale:     'Grayscale',
      highlightLinks:'Highlight Links',
      readableFont:  'Readable Font',
      textSpacing:   'Text Spacing',
      reduceMotion:  'Reduce Motion',
      reset:         'Reset',
    },

    // ── Legal Pages ───────────────────────────────────────────────
    legal: {
      back:        '← Back',
      companyName: 'Bereshit L.S. Development & Construction Ltd.',
      copyright:   `© ${new Date().getFullYear()} Bereshit L.S. Development & Construction Ltd. All rights reserved.`,
      accessibility: {
        title: 'Accessibility Statement',
        sections: [
          {
            paragraphs: [
              'We are committed to making our services accessible to all users, including people with disabilities, in accordance with applicable law and relevant accessibility standards.',
              'This website was built to comply with Israeli Standard 5568, based on WCAG 2.0 Level AA guidelines, subject to existing technical capabilities and system limitations.',
              'Certain sections of the site may not be fully accessible, including content uploaded by third parties or external technological components.',
              'We continue to actively improve the accessibility of this site on an ongoing basis.',
              'If you encounter any difficulty browsing this site, please contact us and we will be happy to assist.',
            ],
          },
        ],
      },
      terms: {
        title: 'Terms of Use',
        sections: [
          {
            paragraphs: [
              'Use of this website — including browsing, reviewing content, or using any services offered — constitutes full acceptance of these Terms of Use.',
              'We reserve the right to modify, update, or remove any part of the website — including content, structure, design, or terms — at any time and without prior notice.',
              'The information on this website is general in nature and is intended for informational purposes only. It does not constitute an offer, commitment, or professional advice of any kind.',
              'You should not rely on any information on this website when making decisions of any kind, including investment, contracting, or construction decisions.',
              'We make no warranty as to the accuracy, completeness, or timeliness of the information on this site, and accept no liability for direct or indirect damages arising from its use.',
              'All intellectual property rights on this website — including text, designs, images, code, trademarks, and content — are the sole property of the company or used under license.',
              'No content may be copied, reproduced, distributed, published, or used commercially without prior written permission from the company.',
            ],
          },
        ],
      },
      privacy: {
        title: 'Privacy Policy',
        sections: [
          {
            paragraphs: [
              'We respect the privacy of our users and operate in accordance with applicable law, including Israeli privacy protection legislation.',
              'When using this website, certain information about you may be collected — including information you provide voluntarily and technical data collected automatically.',
            ],
          },
          {
            heading: 'This may include:',
            bullets: ['Personal details submitted through forms', 'IP address', 'Browsing data', 'Technical information about your device and browser'],
          },
          {
            heading: 'Data is collected for the purpose of:',
            bullets: ['Operating the website', 'Improving user experience', 'Communication', 'Statistical analysis'],
          },
          {
            paragraphs: ['We may use the information for operational, marketing, and statistical purposes, subject to applicable law.'],
          },
          {
            heading: 'We will not share personal information with third parties except in the following cases:',
            bullets: ['When required by law', 'To provide a service', 'When using external service providers (e.g. technology platforms)'],
          },
          {
            paragraphs: [
              'We take reasonable security measures to protect your data, but cannot guarantee absolute protection.',
              'Users acknowledge that use of the website involves inherent risks.',
            ],
          },
        ],
      },
      cookiesPage: {
        title: 'Cookie Policy',
        sections: [
          {
            paragraphs: [
              'This website uses cookies and similar technologies to ensure proper operation, enhance user experience, analyse usage, and personalise content.',
              'Cookies are text files stored on your device that enable identification, preference storage, and statistical data collection.',
              'By using this website, you consent to the use of cookies.',
              'We may use third-party services (such as Google Analytics or similar platforms) that use cookies in accordance with their own policies.',
              'You can modify your browser settings to block or delete cookies; however, doing so may affect your experience on this site.',
            ],
          },
        ],
      },
    },
  },
}
