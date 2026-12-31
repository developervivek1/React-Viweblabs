export const CONTACT_EMAIL = 'contact@viweblabs.com'

export interface LinkItem {
  label: string
  href: string
}

export const navLinks: LinkItem[] = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about' },
  { label: 'Services', href: '/services' },
  { label: 'Blog', href: '/blog' },
]

export const footerLinks: LinkItem[] = [
  ...navLinks,
  { label: 'Portfolio', href: '/#work' },
  { label: 'Contact', href: '/contact' },
]

export const contactLines: LinkItem[] = [
  { label: CONTACT_EMAIL, href: `mailto:${CONTACT_EMAIL}` },
  { label: 'info@viweblabs.com', href: 'mailto:info@viweblabs.com' },
  { label: 'hello@viweblabs.com', href: 'mailto:hello@viweblabs.com' },
]

export const location = 'Prayagraj, Uttar Pradesh, India'

// Placeholder URLs: replace each with the ViWebLabs profile address.
export const socialLinks = [
  { platform: 'linkedin', label: 'LinkedIn', href: 'https://www.linkedin.com/' },
  { platform: 'instagram', label: 'Instagram', href: 'https://www.instagram.com/' },
  { platform: 'x', label: 'X', href: 'https://x.com/' },
  { platform: 'facebook', label: 'Facebook', href: 'https://www.facebook.com/' },
] as const

export const stats = [
  { value: '2017', label: 'In business since' },
  { value: '2+', label: 'Industry awards' },
  { value: '20+', label: 'Clients' },
  { value: '50+', label: 'Projects delivered' },
]

export interface Service {
  icon: 'code' | 'layout' | 'growth' | 'ai'
  title: string
  description: string
  linkLabel: string
}

export const services: Service[] = [
  {
    icon: 'code',
    title: 'Web development',
    description: 'Fast, responsive websites and custom applications built around the way your business works.',
    linkLabel: 'Learn more',
  },
  {
    icon: 'layout',
    title: 'UI/UX design',
    description: 'Clear user journeys, intuitive interfaces, and Figma prototypes you can test before development.',
    linkLabel: 'Learn more',
  },
  {
    icon: 'growth',
    title: 'Digital growth & SEO',
    description: 'Technical SEO, analytics, and digital marketing that help the right people find you.',
    linkLabel: 'Learn more',
  },
  {
    icon: 'ai',
    title: 'AI assistants',
    description: 'Add an in-product assistant that answers questions, guides users, or helps complete approved tasks.',
    linkLabel: 'Explore AI services',
  },
]

export interface Project {
  name: string
  category: string
  headline: [string, string]
  description: string
  theme: 'navy' | 'lavender' | 'sage' | 'wine'
  href: string
}

export const projects: Project[] = [
  {
    name: 'KonfigAI',
    category: 'AI / No-code platform',
    headline: ['Build without', 'code.'],
    description: 'An enterprise platform for streamlining operations with AI-driven, no-code tools.',
    theme: 'navy',
    href: '#',
  },
  {
    name: 'CoverB',
    category: 'Business website',
    headline: ['Built for', 'business.'],
    description: 'A business website focused on helping customers find the right support as they grow.',
    theme: 'lavender',
    href: '#',
  },
  {
    name: 'CoverB Dashboard',
    category: 'Project management',
    headline: ['Work in', 'focus.'],
    description: 'A project management dashboard with task tracking, a Kanban board, and a calendar.',
    theme: 'sage',
    href: '#',
  },
  {
    name: 'upGrad Campus',
    category: 'Higher education',
    headline: ['Learning', 'forward.'],
    description: 'A digital presence for upGrad’s higher education technology and learning solutions.',
    theme: 'wine',
    href: '#',
  },
]

export const testimonial = {
  quote:
    '“Their understanding of React and modern web technologies is top-notch. They took our complex dashboard requirements and turned them into a seamless, user-friendly interface.”',
  author: 'Cassi',
}
