import ServicePage from '../ServicePage'

const service = {
  slug: 'kablan-sheled',
  titleHe: 'קבלן שלד',
  titleEn: 'Structural Contractor',
  metaHe: 'בראשית ל.ש — קבלן שלד מוביל בישראל. עבודות שלד לבנייה פרטית, בנייני מגורים ופרויקטים מסחריים. ניסיון עשיר בפרויקטים מורכבים במרכז הארץ ותל אביב.',
  metaEn: 'Bereshit L.S. — Leading structural contractor in Israel. Structural works for private construction, residential buildings and commercial projects. Extensive experience in complex projects across Tel Aviv and central Israel.',
  heroHe: 'חברת בראשית ל.ש מתמחה בביצוע עבודות שלד לפרויקטים בכל הסקלות — מוילות ובתים פרטיים ועד בנייני מגורים רב-קומתיים, פרויקטים מסחריים ומתחמי מגורים. אנו מביאים ניסיון הנדסי מוכח, יכולת ביצוע גבוהה, ותהליך עבודה מדויק ומוקפד לכל פרויקט שלד — בין אם מדובר במבנה בודד ובין אם בפיתוח מורכב.',
  heroEn: 'Bereshit L.S. specializes in structural construction for projects of all scales — from private villas and homes through multi-story residential buildings, commercial projects, and residential complexes. We bring proven engineering experience, high execution capability, and a precise, thorough work process to every structural project — whether a single structure or a complex development.',

  sectionsHe: [
    {
      heading: 'מה כולל שירות קבלן שלד',
      body: [
        'עבודות יסודות ורצפות בטון',
        'קירות נושאים, עמודים וקורות',
        'גגות ותקרות בטון מזוין',
        'מדרגות, מעקות וגשרים פנימיים',
        'קונסטרוקציות מתכת ומשולבות',
        'בנייה לפי תוכניות הנדסה ואדריכלות מאושרות',
        'עבודות שלד לבנייה פרטית, רוויה ומסחרית',
        'פיקוח הנדסי צמוד בכל שלבי הביצוע',
      ],
    },
    {
      heading: 'גישת הביצוע שלנו',
      body: 'לפני כל פרויקט שלד אנו מבצעים ניתוח מעמיק של תוכניות ההנדסה, מגדירים את שלבי הביצוע, ומרכיבים את הצוות המתאים. במהלך העבודה מתבצע פיקוח הנדסי שוטף, תיאום מלא מול המהנדסים והאדריכלים, ותיעוד של כל שלב. הלקוח מקבל עדכונים שוטפים ושקיפות מלאה לאורך כל התהליך.',
    },
    {
      heading: 'ניסיון בפרויקטים מורכבים',
      body: 'לחברת בראשית ל.ש ניסיון מוכח בעבודות שלד הדורשות תיאום מורכב — כולל עבודה מול גורמי תשתיות, תיאום עם חברות חשמל ומים, ובפרויקטים הכוללים עבודה בסמיכות לאתרים בעלי רגישות מיוחדת. ביצענו פרויקטים בסביבות עירוניות צפופות, תוך עמידה בכל דרישות הרשויות והרגולציה המקומית.',
    },
    {
      heading: 'יכולות ביצוע',
      body: [
        'שלד לוילות ובתים פרטיים',
        'שלד לבנייני מגורים רב-קומתיים',
        'שלד לפרויקטים מסחריים ותעשייתיים',
        'שלד לבנייה ציבורית ומוסדות',
        'ביצוע תמ"א 38 וחיזוק מבנים',
        'עבודה בסביבות עירוניות מורכבות',
      ],
    },
    {
      heading: 'שקיפות וליווי מקצועי',
      body: 'כל פרויקט שלד מטופל תחת מנהל פרויקט ייעודי המתאם בין כל הגורמים — אדריכלים, מהנדסים, ספקי חומרים ורשויות. הלקוח מקבל ליווי מלא לאורך כל הדרך, עם תקשורת פתוחה ותיעוד מסודר של כל שלב.',
    },
  ],

  sectionsEn: [
    {
      heading: 'What Structural Contracting Includes',
      body: [
        'Foundations and concrete floor works',
        'Load-bearing walls, columns, and beams',
        'Reinforced concrete roofs and ceilings',
        'Stairways, railings, and internal bridges',
        'Steel and composite structures',
        'Construction per approved engineering and architectural plans',
        'Structural works for private, residential, and commercial buildings',
        'Close engineering supervision throughout execution',
      ],
    },
    {
      heading: 'Our Execution Approach',
      body: 'Before every structural project, we conduct a thorough analysis of engineering plans, define execution phases, and assemble the right team. During work, ongoing engineering supervision is maintained, with full coordination between engineers and architects, and documentation of every stage. Clients receive regular updates and full transparency throughout.',
    },
    {
      heading: 'Experience in Complex Projects',
      body: 'Bereshit L.S. has proven experience in structural works requiring complex coordination — including work with infrastructure bodies, coordination with utility companies, and projects adjacent to sensitive sites. We have executed projects in dense urban environments while meeting all regulatory and municipal requirements.',
    },
    {
      heading: 'Execution Capabilities',
      body: [
        'Structural frame for villas and private homes',
        'Multi-story residential building frames',
        'Commercial and industrial structural projects',
        'Public buildings and institutional structures',
        'Urban renewal and building reinforcement (Tama 38)',
        'Work in complex urban environments',
      ],
    },
    {
      heading: 'Transparency and Professional Guidance',
      body: 'Every structural project is managed by a dedicated project manager who coordinates all parties — architects, engineers, material suppliers, and authorities. Clients receive full support throughout, with open communication and orderly documentation at every stage.',
    },
  ],

  faqHe: [
    { q: 'מה ההבדל בין קבלן שלד לקבלן ראשי?', a: 'קבלן שלד מתמחה בשלב הבנייה הגולמית — יסודות, עמודים, קירות ותקרות. קבלן ראשי מנהל את כלל הפרויקט כולל עבודות גמר. בראשית ל.ש מציעה את שני השירותים, לפי צרכי הפרויקט.' },
    { q: 'האם אתם עובדים לפי תוכניות אדריכל ומהנדס?', a: 'כן, אנו עובדים תמיד לפי תוכניות מאושרות. ניתן לפנות אלינו גם בשלב התכנון לקבלת ייעוץ טרום-ביצוע ותיאום מוקדם עם הצוות ההנדסי.' },
    { q: 'האם אתם מבצעים שלד לבנייני מגורים?', a: 'כן. אנו מנוסים בעבודות שלד לבנייני מגורים מכל הסוגים — דו-משפחתיים, רב-קומתיים ומתחמי מגורים — לצד בנייה פרטית ומסחרית.' },
    { q: 'באילו אזורים אתם פעילים?', a: 'אנו פעילים בכל רחבי ישראל, עם ניסיון נרחב במרכז הארץ, תל אביב, גוש דן והסביבה.' },
  ],

  faqEn: [
    { q: 'What is the difference between a structural contractor and a general contractor?', a: 'A structural contractor specializes in raw construction — foundations, columns, walls and ceilings. A general contractor manages the entire project including finishing works. Bereshit L.S. offers both services, tailored to project needs.' },
    { q: 'Do you work from architect and engineer drawings?', a: 'Yes, we always work from approved plans. You can also contact us during the planning stage for pre-construction consultation and early coordination with the engineering team.' },
    { q: 'Do you carry out structural work for residential buildings?', a: 'Yes. We are experienced in structural works for all types of residential buildings — semi-detached, multi-story, and residential complexes — alongside private and commercial construction.' },
    { q: 'What areas do you serve?', a: 'We operate throughout Israel, with extensive experience in central Israel, Tel Aviv, Gush Dan, and surrounding areas.' },
  ],
}

export default function KablanSheled() {
  return <ServicePage service={service} />
}
