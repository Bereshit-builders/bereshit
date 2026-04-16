import { useSeoHead, HOME_ALTERNATES } from '../hooks/useSeoHead'
import { useLang } from '../context/LanguageContext'

const BASE = 'https://bereshit-construction.co.il'

const SEO = {
  he: {
    title: 'בראשית ל.ש | קבלן בניין, שלד וגמר בישראל',
    description: 'בראשית ל.ש ייזום ובנייה — קבלן שלד, עבודות גמר, שיפוצים וניהול פרויקטים במרכז הארץ ותל אביב. מקצועיות, שקיפות ואיכות ביצוע בכל פרויקט.',
    canonical: `${BASE}/`,
  },
  en: {
    title: 'Bereshit L.S. | Construction Contractor in Israel',
    description: 'Bereshit L.S. Development & Construction — structural contracting, finishing works, renovations and project management in Tel Aviv and central Israel.',
    canonical: `${BASE}/en`,
  },
}

/**
 * Renders nothing visible — just sets the correct canonical, hreflang,
 * title and meta description for the current language homepage.
 * Must be placed inside a route that is already inside LanguageProvider.
 */
export default function SeoHomepage() {
  const { lang } = useLang()
  const seo = SEO[lang] || SEO.he

  useSeoHead({
    canonical: seo.canonical,
    alternates: HOME_ALTERNATES,
    title: seo.title,
    description: seo.description,
  })

  return null
}
