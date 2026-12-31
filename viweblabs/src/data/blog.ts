export interface Post {
  slug: string
  title: string
  excerpt: string
  category: string
  /** ISO date, e.g. 2026-12-18 */
  date: string
  sections: { heading: string; paragraphs: string[] }[]
}

/** Sample articles, newest first. Replace them with real posts before launch. */
export const posts: Post[] = [
  {
    slug: 'plan-your-website-before-design',
    title: 'What to decide before your website design starts',
    excerpt: 'A short brief about your visitors, goals, and content saves rounds of changes later.',
    category: 'Planning',
    date: '2026-12-18',
    sections: [
      {
        heading: 'Start with one main goal',
        paragraphs: [
          'Decide what you want a visitor to do: send an inquiry, book a call, or buy a product. Every page can support other things, but one goal should lead the design.',
          'When two goals compete, write down which one wins. It makes later choices about layout and navigation much easier.',
        ],
      },
      {
        heading: 'Describe the people you want to reach',
        paragraphs: [
          'A few sentences are enough. Note what they already know, what they are unsure about, and which device they are likely to use.',
        ],
      },
      {
        heading: 'Gather your content early',
        paragraphs: [
          'List the pages you need and who will write each one. Real text and images show problems that placeholder content hides.',
        ],
      },
    ],
  },
  {
    slug: 'wordpress-or-react',
    title: 'WordPress or React: how to choose',
    excerpt: 'The right foundation depends on who updates the site and what it needs to do.',
    category: 'Development',
    date: '2026-12-04',
    sections: [
      {
        heading: 'Choose WordPress when content changes often',
        paragraphs: [
          'If your team publishes pages, articles, or products every week, a familiar editor matters. WordPress and WooCommerce cover many business and store sites without custom tooling.',
        ],
      },
      {
        heading: 'Choose React when the site behaves like an app',
        paragraphs: [
          'Dashboards, account areas, and multi-step workflows usually need more control over how the interface responds. A custom React build gives you that control.',
          'It also means planning how content will be edited, because an editor is not included by default.',
        ],
      },
      {
        heading: 'Think about who maintains it',
        paragraphs: [
          'Both options need updates and security care. Agree on who handles them before launch, not after the first problem.',
        ],
      },
    ],
  },
  {
    slug: 'website-launch-checklist',
    title: 'A practical checklist for launch week',
    excerpt: 'Check forms, redirects, mobile layouts, and backups before visitors arrive.',
    category: 'Launch',
    date: '2026-11-20',
    sections: [
      {
        heading: 'Test what visitors will use',
        paragraphs: [
          'Submit every form and confirm the message reaches the right inbox. Follow the main journey on a phone as well as a desktop.',
        ],
      },
      {
        heading: 'Protect your search traffic',
        paragraphs: [
          'If you are replacing an existing site, redirect old addresses to their new pages. Check page titles, descriptions, and the sitemap.',
        ],
      },
      {
        heading: 'Prepare for problems',
        paragraphs: [
          'Take a backup, confirm you can restore it, and decide who will watch the site during the first few days.',
        ],
      },
    ],
  },
  {
    slug: 'first-ai-assistant',
    title: 'Keep your first AI assistant small',
    excerpt: 'Start with one job, approved sources, and a clear way to hand over to a person.',
    category: 'AI assistants',
    date: '2026-11-06',
    sections: [
      {
        heading: 'Pick one useful job',
        paragraphs: [
          'Answering common support questions from your help documents is easier to test than an assistant that is expected to do everything.',
        ],
      },
      {
        heading: 'Limit what it can read and do',
        paragraphs: [
          'List the sources it may answer from and the actions it may take. Ask for human approval before anything that is hard to undo.',
        ],
      },
      {
        heading: 'Measure before expanding',
        paragraphs: [
          'Review wrong answers and handoffs with a small group of users. Add new tasks once the first one works reliably.',
        ],
      },
    ],
  },
]
