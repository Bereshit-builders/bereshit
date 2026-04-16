import ServicePage from '../ServicePage'

const service = {
  slug: 'avodot-gmar',
  titleHe: 'עבודות גמר',
  titleEn: 'Finishing Works',
  metaHe: 'בראשית ל.ש — עבודות גמר מקצועיות לכל סוגי הפרויקטים בישראל. ריצוף, טיח, צביעה, אינסטלציה וחשמל — לוילות, בניינים ופרויקטים מסחריים במרכז הארץ ותל אביב.',
  metaEn: 'Bereshit L.S. — Professional finishing works for all project types in Israel. Tiling, plastering, painting, plumbing, and electrical — for villas, buildings, and commercial projects across Tel Aviv and central Israel.',
  heroHe: 'חברת בראשית ל.ש מתמחה בעבודות גמר לכל סוגי הפרויקטים — בנייה פרטית, בנייני מגורים, פרויקטים מסחריים ושיפוץ נכסים קיימים. עבודות הגמר הן הביטוי הסופי של כל פרויקט בנייה, ואנו מתייחסים אליהן בהתאם — עם תשומת לב מלאה לפרטים, חומרים איכותיים, ותהליך ביצוע מוקפד.',
  heroEn: 'Bereshit L.S. specializes in finishing works for all project types — private construction, residential buildings, commercial projects, and renovation of existing properties. Finishing works are the final expression of every construction project, and we treat them accordingly — with full attention to detail, quality materials, and a meticulous execution process.',

  sectionsHe: [
    {
      heading: 'תחומי עבודות הגמר שלנו',
      body: [
        'ריצוף, אריחים וחיפויים',
        'טיח, יישור קירות וגבס',
        'צביעה ועיבוד משטחים',
        'התקנת מטבחים, ארונות ופיתרונות אחסון',
        'עבודות אינסטלציה ותברואה',
        'עבודות חשמל, תאורה ואוטומציה',
        'הרכבת דלתות, חלונות ומעקות',
        'גמר חוץ — חזיתות, מרפסות ושטחים משותפים',
      ],
    },
    {
      heading: 'תהליך עבודה מקצועי',
      body: 'ניהול עבודות גמר מורכב מדורש תיאום רב בין תחומים שונים — חשמל, אינסטלציה, ריצוף, צביעה ועוד. אנו מרכזים את כל הגורמים תחת ניהול אחד, מתזמנים את שלבי העבודה בצורה יעילה, ומפקחים על כל שלב עד למסירה הסופית. כל עבודת גמר עוברת בדיקת איכות לפני סיום.',
    },
    {
      heading: 'עבודות גמר לכל סקלת פרויקט',
      body: [
        'גמר לוילות ובתים פרטיים ברמה גבוהה',
        'גמר לדירות ובנייני מגורים',
        'גמר ייצוגי למשרדים ומרכזי מסחר',
        'גמר לשטחים ציבוריים ומוסדות',
        'שדרוג ועיצוב מחדש של נכסים קיימים',
        'גמר לפרויקטי התחדשות עירונית',
      ],
    },
    {
      heading: 'ניסיון בפרויקטים דורשי תיאום',
      body: 'חלק מפרויקטי הגמר שביצענו כללו עבודה בנכסים מורכבים — בניינים בפעילות חלקית, נכסים ציבוריים, ומבנים עם דרישות טכניות מיוחדות. ניסיוננו כולל תיאום מול גורמים מקצועיים רבים, עמידה בדרישות הנגישות, ועבודה לפי תקנות הבנייה הרלוונטיות.',
    },
    {
      heading: 'ליווי מלא ואחריות על העבודה',
      body: 'הלקוח מקבל מנהל פרויקט ייעודי לכל עבודות הגמר, שמתאם את כלל הצוותים ומספק דיווח שוטף. אנו עומדים מאחורי העבודה שלנו ומספקים אחריות על הביצוע. מסירת הפרויקט מתבצעת עם תיעוד מלא של כל העבודות שבוצעו.',
    },
  ],

  sectionsEn: [
    {
      heading: 'Our Finishing Work Disciplines',
      body: [
        'Tiling, ceramics, and cladding',
        'Plastering, wall leveling, and drywall',
        'Painting and surface treatment',
        'Kitchen, cabinet, and storage installation',
        'Plumbing and sanitation works',
        'Electrical, lighting, and automation',
        'Doors, windows, and railings installation',
        'Exterior finishing — facades, balconies, common areas',
      ],
    },
    {
      heading: 'A Professional Work Process',
      body: 'Managing complex finishing works requires coordination across multiple disciplines — electrical, plumbing, tiling, painting, and more. We consolidate all parties under a single management structure, coordinate work phases with precision, and supervise every stage through to final handover. All finishing work undergoes quality checks before completion.',
    },
    {
      heading: 'Finishing Works for Every Project Scale',
      body: [
        'High-standard finishing for villas and private homes',
        'Apartment and residential building finishing',
        'Prestigious finishing for offices and commercial centers',
        'Public spaces and institutional finishing',
        'Upgrading and redesigning existing properties',
        'Finishing for urban renewal projects',
      ],
    },
    {
      heading: 'Experience in Coordination-Intensive Projects',
      body: 'Some of our finishing projects have involved complex properties — partially occupied buildings, public-use spaces, and structures with special technical requirements. Our experience includes coordination with multiple professional parties, meeting accessibility requirements, and working to applicable building codes.',
    },
    {
      heading: 'Full Guidance and Accountability',
      body: 'Each client receives a dedicated project manager for all finishing works, who coordinates all teams and provides ongoing reporting. We stand behind our work and provide a warranty on execution. Project handover includes full documentation of all works performed.',
    },
  ],

  faqHe: [
    { q: 'האם עבודות גמר שלכם מתאימות גם לדירות פרטיות?', a: 'בהחלט. אנו מבצעים עבודות גמר לדירות, בתים פרטיים ונכסים קטנים בדיוק באותו סטנדרט שאנו מיישמים בפרויקטים גדולים. הגמר מותאם לצרכי ולרצונות הלקוח.' },
    { q: 'האם אתם מתאמים בין כל הקבלנים בעבודות הגמר?', a: 'כן, אחד היתרונות המרכזיים שלנו הוא ניהול כל קבלני המשנה תחת גג אחד. הלקוח עובד עם נקודת קשר אחת ולא צריך לנהל ספקים מרובים.' },
    { q: 'האם אתם מספקים גם חומרים?', a: 'כן. אנו יכולים לספק את כל החומרים הנדרשים דרך הספקים שאיתם אנו עובדים, או לעבוד עם חומרים שהלקוח בחר בעצמו. אנו גמישים לצרכי הפרויקט.' },
    { q: 'האם ניתן לבצע עבודות גמר בזמן שהנכס בשימוש?', a: 'בהתאם לסוג העבודה וההיקף, לעיתים ניתן לעבוד בשלבים תוך שמירה על תפקוד חלקי של הנכס. אנו מעריכים כל מקרה לגופו ומתאמים בהתאם.' },
  ],

  faqEn: [
    { q: 'Are your finishing works suitable for private apartments?', a: 'Absolutely. We carry out finishing works for apartments, private homes, and smaller properties at exactly the same standard we apply to large projects. Finishing is tailored to the client\'s needs and preferences.' },
    { q: 'Do you coordinate between all contractors in the finishing works?', a: 'Yes, one of our key advantages is managing all subcontractors under one roof. The client works with a single point of contact and does not need to manage multiple suppliers.' },
    { q: 'Do you supply materials too?', a: 'Yes. We can supply all required materials through our supplier network, or work with materials the client has selected independently. We are flexible to project needs.' },
    { q: 'Can finishing works be done while the property is in use?', a: 'Depending on the type and scope of work, it is sometimes possible to work in phases while maintaining partial use of the property. We assess each case individually and coordinate accordingly.' },
  ],
}

export default function AvodotGmar() {
  return <ServicePage service={service} />
}
