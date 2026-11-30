import type { ServicePageContent } from './service-pages.es';

/* English version of the service pages (example content); same order as servicesSection.items. */
export const servicePagesEn: Array<ServicePageContent> = [
  {
    intro:
      'Before designing or coding, we define what to build, for whom and why. We turn loose ideas into a clear plan, with priorities, budget and roadmap.',
    arm: 'strategy',
    includedTitle: 'Everything you need to start with clarity.',
    included: [
      {
        title: 'Business discovery',
        description: 'Interviews and workshops to understand goals, users and competitors.',
      },
      {
        title: 'Information architecture',
        description: 'Sitemap, content and flows before designing a single screen.',
      },
      { title: 'Product roadmap', description: 'What to launch first, what comes next and why, in clear phases.' },
      { title: 'Digital audit', description: 'We review your current site or product and tell you what to improve.' },
      { title: 'Estimate and budget', description: 'Defined scope, realistic timelines and a fixed price per stage.' },
      { title: 'Success metrics', description: 'We define what to measure to know whether the project is working.' },
    ],
    toolsLabel: 'Tools we work with',
    tools: ['Workshops', 'Interviews', 'Journey maps', 'Benchmark', 'FigJam', 'Notion', 'Google Analytics', 'Hotjar'],
    toolsNote: 'We use the method your project needs, not a fixed format.',
    stages: [
      { duration: '1 wk', description: 'Interviews, workshops and audit.' },
      { duration: '1 wk', description: 'Architecture and priorities.' },
      { duration: '1 wk', description: 'Roadmap and budget.' },
      { duration: 'Ongoing', description: 'Support during execution.' },
    ],
    relatedTitle: 'Strategy in action.',
    faq: [
      {
        question: 'Do I need strategy if I already know what I want?',
        answer:
          'Yes, and it is usually short: we confirm priorities and scope so design and development hold no surprises.',
      },
      {
        question: 'How long does it take?',
        answer: 'Two to four weeks, depending on the size of the project and how many people we need to interview.',
      },
      {
        question: 'What do I get at the end?',
        answer: 'A document with findings, site architecture, a phased roadmap and a fixed budget for each stage.',
      },
      {
        question: 'Can I hire just the strategy?',
        answer: 'Of course. The plan is yours, and you can carry it out with us or with your own team.',
      },
    ],
    ctaTitle: 'Shall we shape your idea?',
    ctaIdea: 'shape my idea',
  },
  {
    intro:
      'Websites with their own identity, easy to navigate and built to turn visits into customers. Every page is designed for your brand and your content, not from a template.',
    arm: 'web design',
    includedTitle: 'Everything you need for a site that feels like yours.',
    included: [
      { title: 'Design tailored to your brand', description: 'Type, color and imagery that tell who you are.' },
      { title: 'Content and structure', description: 'We organize what to say and where, so it is clear in seconds.' },
      { title: 'Responsive design', description: 'Looks and works great on phone, tablet and desktop.' },
      { title: 'Animations and interactions', description: 'Purposeful motion that makes the visit memorable.' },
      { title: 'Design system', description: 'Reusable components to grow without losing consistency.' },
      { title: 'Ready for development', description: 'Tidy files and specs to build it without doubts.' },
    ],
    toolsLabel: 'Tools we work with',
    tools: ['Figma', 'Prototypes', 'Design systems', 'Typography', 'Illustration', 'Motion', 'Webflow', 'Framer'],
    toolsNote: 'We pick the tools for your project, not the other way around.',
    stages: [
      { duration: '1 wk', description: 'Brand, goals and content.' },
      { duration: '2–3 wk', description: 'Visual proposal and prototype.' },
      { duration: '3–6 wk', description: 'Development and design review.' },
      { duration: 'Ongoing', description: 'Launch and adjustments.' },
    ],
    relatedTitle: 'Web design in action.',
    faq: [
      {
        question: 'How much does it cost to design a website?',
        answer:
          'It depends on the number of pages and what the site needs to do. After a call we send you a proposal with a fixed price per stage.',
      },
      {
        question: 'How many rounds of changes are included?',
        answer:
          'Two rounds per deliverable. Since we validate the prototype before the final design, more are rarely needed.',
      },
      {
        question: 'Do I need my content ready?',
        answer:
          'No. We can start with a structure and placeholder copy, and we help you write or organize the final content.',
      },
      {
        question: 'Do you build it too?',
        answer: 'Yes. Design and development happen in the same team, so what you approve is what goes live.',
      },
    ],
    ctaTitle: 'Ready for your new site?',
    ctaIdea: 'redesign my website',
  },
  {
    intro:
      'We research, prototype and test with real people until using your product feels natural. We design clear, consistent interfaces that are ready to grow.',
    arm: 'ux/ui',
    includedTitle: 'Everything you need to make your product easy to use.',
    included: [
      {
        title: 'User research',
        description: 'Interviews and tests to understand how people think and what they need.',
      },
      { title: 'Flows and architecture', description: 'Clear paths so every task takes fewer steps.' },
      { title: 'Clickable prototypes', description: 'Try the experience before writing a line of code.' },
      { title: 'Interface design', description: 'Clear, consistent screens with personality.' },
      { title: 'Design systems', description: 'Documented components and tokens for your team.' },
      { title: 'Usability testing', description: 'We validate with users and adjust before launch.' },
    ],
    toolsLabel: 'Tools we work with',
    tools: [
      'Figma',
      'Prototypes',
      'Usability testing',
      'Interviews',
      'Design systems',
      'Accessibility',
      'Maze',
      'Design tokens',
    ],
    toolsNote: 'We pick the method for your product, not the other way around.',
    stages: [
      { duration: '1–2 wk', description: 'Research and interviews.' },
      { duration: '2–4 wk', description: 'Flows, prototype and testing.' },
      { duration: '2–3 wk', description: 'Final interface and design system.' },
      { duration: 'Ongoing', description: 'Measurement and improvements.' },
    ],
    relatedTitle: 'UX/UI in action.',
    faq: [
      {
        question: 'What is the difference between UX and UI?',
        answer:
          'UX is how using the product works and feels; UI is how it looks. We work on both together so they never contradict each other.',
      },
      {
        question: 'How many users do you test with?',
        answer: 'Five to eight people per round: enough to find most problems without stretching the project.',
      },
      {
        question: 'Can you improve a product that already exists?',
        answer: 'Yes. We start with a usability review and prioritize the changes with the most impact for your users.',
      },
      {
        question: 'Do you hand the files over to my team?',
        answer: 'Always. You get the Figma files, the documented design system and the specs for development.',
      },
    ],
    ctaTitle: 'Shall we make it easier?',
    ctaIdea: 'improve my app',
  },
  {
    intro:
      'Fast, scalable websites and platforms that are easy to maintain. We build what your business needs with modern technology, no templates and no shortcuts.',
    arm: 'development',
    includedTitle: 'Everything you need to go from idea to a live site.',
    included: [
      { title: 'Company sites and landing pages', description: 'Fast, clear and built to turn visits into leads.' },
      { title: 'Platforms and portals', description: 'Private areas, user profiles, dashboards and custom flows.' },
      { title: 'Custom CMS', description: 'Edit copy, images and pages yourself, without depending on anyone.' },
      {
        title: 'Integrations and APIs',
        description: 'We connect payments, CRM, email, analytics and your internal systems.',
      },
      {
        title: 'Performance and technical SEO',
        description: 'Loads in under 2 seconds, with a structure ready for search engines.',
      },
      {
        title: 'Accessibility and best practices',
        description: 'Sites everyone can use, secure and easy to maintain.',
      },
    ],
    toolsLabel: 'Technologies we work with',
    tools: ['React', 'Next.js', 'TypeScript', 'Node.js', 'Astro', 'Headless CMS', 'PostgreSQL', 'Vercel'],
    toolsNote: 'We pick the technology for your project, not the other way around.',
    stages: [
      { duration: '1–2 wk', description: 'Requirements, architecture and proposal.' },
      { duration: '2–4 wk', description: 'Approved prototype and final design.' },
      { duration: '4–8 wk', description: 'Development with weekly progress.' },
      { duration: 'Ongoing', description: 'Launch, measurement and improvements.' },
    ],
    relatedTitle: 'Development in action.',
    faq: [
      {
        question: 'How much does custom development cost?',
        answer:
          'It depends on the scope. After a first call we send you a proposal with a fixed price per stage, no surprises.',
      },
      {
        question: 'How long does it take?',
        answer:
          'A company site usually takes 6 to 10 weeks; a platform, 3 to 6 months. You see real progress every week.',
      },
      {
        question: 'Will I be able to edit the content myself?',
        answer:
          'Yes. We connect a CMS so you can change copy, images and pages without touching code, and we show you how.',
      },
      {
        question: 'What happens after launch?',
        answer:
          'We stay with you through a maintenance plan: support, updates, metrics and new improvements every month.',
      },
    ],
    ctaTitle: 'Ready to build?',
    ctaIdea: 'an online store',
  },
  {
    intro:
      'Web and mobile products with user accounts, dashboards and their own business logic. We build from the first prototype to the version thousands of people use.',
    arm: 'apps',
    includedTitle: 'Everything you need to launch your digital product.',
    included: [
      { title: 'Web applications', description: 'Products that work in any browser, with nothing to install.' },
      { title: 'Mobile apps', description: 'iOS and Android from a single codebase.' },
      { title: 'Admin dashboards', description: 'Manage users, content and data from one place.' },
      { title: 'Accounts and permissions', description: 'Secure sign-up, sign-in and roles.' },
      { title: 'Minimum viable product', description: 'Launch the essentials fast and learn from real users.' },
      { title: 'Scalability', description: 'An architecture ready to grow with you.' },
    ],
    toolsLabel: 'Technologies we work with',
    tools: ['React', 'React Native', 'Next.js', 'TypeScript', 'Node.js', 'PostgreSQL', 'Supabase', 'Expo'],
    toolsNote: 'We pick the technology for your project, not the other way around.',
    stages: [
      { duration: '1–2 wk', description: 'Scope and architecture.' },
      { duration: '2–4 wk', description: 'Tested flows and prototype.' },
      { duration: '6–12 wk', description: 'Development in releases.' },
      { duration: 'Ongoing', description: 'App store release and improvements.' },
    ],
    relatedTitle: 'Apps in action.',
    faq: [
      {
        question: 'How much does it cost to build an app?',
        answer:
          'It depends on the features. We usually start with a minimum viable product and send you a proposal with a fixed price per stage.',
      },
      {
        question: 'Web app or mobile app?',
        answer:
          'If your users open it every day or you need notifications and the camera, mobile. Otherwise a web app is faster and cheaper. We help you decide.',
      },
      {
        question: 'Who owns the code?',
        answer: 'You do. At the end you get the code, the access and the documentation for everything we built.',
      },
      {
        question: 'Do you publish the app to the stores?',
        answer: 'Yes. We prepare the listings, handle the App Store and Google Play review and ship the updates.',
      },
    ],
    ctaTitle: 'Ready to launch your app?',
    ctaIdea: 'a mobile app',
  },
  {
    intro:
      'Online stores that sell: catalog, payments, shipping and inventory, all connected. We design the shopping experience so your customers find, decide and pay without friction.',
    arm: 'e‑commerce',
    includedTitle: 'Everything you need to sell online.',
    included: [
      { title: 'Custom store', description: 'Your own design, reflecting your brand and your products.' },
      { title: 'Online payments', description: 'Cards, PSE, Nequi and international gateways.' },
      { title: 'Shipping and logistics', description: 'Rates, labels and tracking connected to your carrier.' },
      { title: 'Inventory and orders', description: 'Synced stock and every order in one dashboard.' },
      { title: 'Shopping experience', description: 'Search, filters and checkout designed to convert.' },
      { title: 'Marketing and analytics', description: 'Coupons, emails and metrics to sell more.' },
    ],
    toolsLabel: 'Platforms we work with',
    tools: [
      'Shopify',
      'WooCommerce',
      'Next.js Commerce',
      'Wompi',
      'Mercado Pago',
      'Stripe',
      'Klaviyo',
      'Google Analytics',
    ],
    toolsNote: 'We pick the platform for your business, not the other way around.',
    stages: [
      { duration: '1–2 wk', description: 'Catalog, payments and shipping.' },
      { duration: '2–3 wk', description: 'Approved store and checkout.' },
      { duration: '3–6 wk', description: 'Development and integrations.' },
      { duration: 'Ongoing', description: 'Launch and optimization.' },
    ],
    relatedTitle: 'E‑commerce in action.',
    faq: [
      {
        question: 'Shopify or a custom store?',
        answer:
          'It depends on your catalog and processes: Shopify is ideal to start fast; custom, when you need your own rules. We recommend the right option.',
      },
      {
        question: 'Which payment gateways can I use?',
        answer:
          'The most common in Colombia and abroad: Wompi, Mercado Pago, PayU and Stripe, with cards, PSE and Nequi.',
      },
      {
        question: 'Can I migrate my current store?',
        answer: 'Yes. We move products, customers and orders, and redirect the old URLs so you keep your rankings.',
      },
      {
        question: 'Will you teach me to run the store?',
        answer: 'Yes. We train your team and leave you short guides for day-to-day work.',
      },
    ],
    ctaTitle: 'Ready to sell online?',
    ctaIdea: 'an online store',
  },
  {
    intro:
      'We connect your tools so they work together: CRM, ERP, payments, email and APIs. We automate repetitive tasks so your team saves hours every week.',
    arm: 'integrations',
    includedTitle: 'Everything you need for your systems to talk to each other.',
    included: [
      { title: 'API integration', description: 'We connect your site or app with external services.' },
      { title: 'CRM and ERP', description: 'Customers, sales and inventory synced automatically.' },
      { title: 'Process automation', description: 'Repetitive tasks that do themselves.' },
      { title: 'Data and reports', description: 'Consolidated information in clear dashboards.' },
      { title: 'Migrations', description: 'We move your data from one system to another without losing anything.' },
      { title: 'Security and monitoring', description: 'Reliable integrations, with alerts if something fails.' },
    ],
    toolsLabel: 'Technologies we work with',
    tools: ['REST APIs', 'GraphQL', 'Webhooks', 'HubSpot', 'Zapier', 'n8n', 'Node.js', 'PostgreSQL'],
    toolsNote: 'We pick the technology for your systems, not the other way around.',
    stages: [
      { duration: '1 wk', description: 'Map of systems and processes.' },
      { duration: '1–2 wk', description: 'Integration design.' },
      { duration: '2–6 wk', description: 'Development and testing.' },
      { duration: 'Ongoing', description: 'Monitoring and support.' },
    ],
    relatedTitle: 'Integrations in action.',
    faq: [
      {
        question: 'Can you connect the system I already use?',
        answer:
          'Almost always. If it has an API or a data export we can connect it; we confirm it in the first technical review.',
      },
      {
        question: 'What happens if an integration fails?',
        answer:
          'Every integration has retries and alerts: if something fails, we know before your team does and we fix it.',
      },
      {
        question: 'How much time does an automation save?',
        answer:
          'It depends on the task, but freeing 5 to 20 hours a month per process is common. We estimate it before we start.',
      },
      {
        question: 'Do you work with internal or legacy systems?',
        answer:
          'Yes. If they have no API, we use exports, databases or an intermediate connector to integrate them safely.',
      },
    ],
    ctaTitle: 'Shall we connect your systems?',
    ctaIdea: 'connect my CRM',
  },
  {
    intro:
      'We stay with your product after launch with support, updates, improvements and metrics. Your site stays fast, secure and growing month after month.',
    arm: 'evolution',
    includedTitle: 'Everything you need for your product to keep improving.',
    included: [
      { title: 'Technical support', description: 'We fix issues within agreed response times.' },
      { title: 'Updates and security', description: 'Dependencies, backups and patches kept up to date.' },
      { title: 'Monthly improvements', description: 'Fixed hours every month for new features and tweaks.' },
      { title: 'Analytics and metrics', description: 'Clear reports on what works and what to improve.' },
      { title: 'Performance optimization', description: 'Your site keeps loading fast as it grows.' },
      { title: 'Hosting and monitoring', description: 'Watched servers, alerts and high availability.' },
    ],
    toolsLabel: 'Tools we work with',
    tools: ['Google Analytics', 'Search Console', 'Sentry', 'Vercel', 'Cloudflare', 'GitHub', 'Lighthouse', 'Hotjar'],
    toolsNote: 'We use the tools your product needs, not the other way around.',
    stages: [
      { duration: '1 wk', description: 'Initial technical review.' },
      { duration: 'Monthly', description: 'Prioritized improvement plan.' },
      { duration: 'Monthly', description: 'Improvements and updates.' },
      { duration: 'Ongoing', description: 'Reports and follow-up.' },
    ],
    relatedTitle: 'Evolution in action.',
    faq: [
      {
        question: 'How do the maintenance plans work?',
        answer:
          'You pick a monthly plan with included hours and response times. You can move up or down a plan anytime.',
      },
      {
        question: 'Can you maintain a site you did not build?',
        answer: 'Yes. We start with a technical review to get to know the code and tell you what to fix first.',
      },
      {
        question: 'What if something goes down on a weekend?',
        answer:
          'Monitoring alerts us right away. Plans with priority support include urgent fixes every day of the week.',
      },
      {
        question: 'Is there a minimum commitment?',
        answer: 'No. Plans are month to month; we only ask for 30 days’ notice if you want to end it.',
      },
    ],
    ctaTitle: 'Shall we keep growing together?',
    ctaIdea: 'maintain my site',
  },
];
