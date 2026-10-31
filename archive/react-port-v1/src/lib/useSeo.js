import { useEffect } from 'react'

const SITE_URL = 'https://behzaddentalclinic.com'
const DEFAULT_DESCRIPTION =
  'Leading dental clinic in Lahore offering dental implants, orthodontics, cosmetic dentistry, and comprehensive oral care. Expert dentists with 20+ years experience. Book appointment today.'
const DEFAULT_KEYWORDS =
  'dental clinic Lahore, dental implants, orthodontics, cosmetic dentistry, dental care, dentist Lahore, dental surgery, teeth whitening, dental checkup'

const setContent = (selector, value) => document.head.querySelector(selector)?.setAttribute('content', value)

export default function useSeo({ title, description = DEFAULT_DESCRIPTION, keywords = DEFAULT_KEYWORDS }) {
  useEffect(() => {
    const url = SITE_URL + window.location.pathname

    document.title = title
    setContent('meta[name="title"]', title)
    setContent('meta[name="description"]', description)
    setContent('meta[name="keywords"]', keywords)
    setContent('meta[property="og:title"]', title)
    setContent('meta[property="og:description"]', description)
    setContent('meta[property="og:url"]', url)
    setContent('meta[property="twitter:title"]', title)
    setContent('meta[property="twitter:description"]', description)
    setContent('meta[property="twitter:url"]', url)
    document.head.querySelector('link[rel="canonical"]')?.setAttribute('href', url)
  }, [title, description, keywords])
}
