// All visible copy lives here so a Hindi (or any other) version is a translation of this one file.
// Rules for editing: no client names, testimonials, statistics, awards or delivery promises.
// The only price allowed is the owner-confirmed AI reel starting price, written as the {price} token (see site.config.js).
// The build test suite scans every page for these and fails if they appear.

export default {
  lang: 'en',
  brand: {
    name: 'Vyastha WebStudio',
    relation: 'A Vyastha Company',
    positioning: 'Premium Website Development & Digital Solutions',
    statement: ["We don't just build websites.", 'We build digital experiences.'],
  },

  nav: [
    { label: 'Services', href: '/services/' },
    { label: 'AI Reels', href: '/reels/' },
    { label: 'Work', href: '/work/' },
    { label: 'About', href: '/about/' },
    { label: 'Contact', href: '/contact/' },
  ],
  actions: { start: 'Start a project', work: 'See our work', skip: 'Skip to content', menu: 'Menu', close: 'Close menu' },

  meta: {
    home: {
      title: 'Vyastha WebStudio | Custom Website Development & Digital Solutions',
      description: 'Custom websites and AI reels for businesses in India and worldwide. Vyastha WebStudio builds sites, stores and web apps, and makes AI reels from {price}.',
    },
    services: {
      title: 'Website Development Services | Vyastha WebStudio',
      description: 'Custom websites, business websites, e-commerce stores, web applications and redesigns, designed and built to order by Vyastha WebStudio.',
    },
    reels: {
      title: 'AI Reels & Videos from {price} | Vyastha WebStudio',
      description: 'AI reels for Instagram, YouTube Shorts and WhatsApp status, starting at {price}. Product showcases, offer promos and brand stories by Vyastha WebStudio.',
    },
    work: {
      title: 'Our Work: Concept Projects & Experiments | Vyastha WebStudio',
      description: 'See how Vyastha WebStudio thinks: labelled concept projects, live design experiments and our creative approach. Client case studies will follow.',
    },
    about: {
      title: 'About Vyastha WebStudio | A Vyastha Company',
      description: 'Vyastha WebStudio is the website development and digital solutions studio of Vyastha. Learn how we work with clients in India and internationally.',
    },
    contact: {
      title: 'Start a Project | Contact Vyastha WebStudio',
      description: 'Tell Vyastha WebStudio about your website project. Send an enquiry from India or abroad, message us on WhatsApp, or email the studio.',
    },
    privacy: {
      title: 'Privacy Information | Vyastha WebStudio',
      description: 'What information the Vyastha WebStudio website collects when you send an enquiry, how it is used and how to ask for it to be removed.',
    },
    notFound: {
      title: 'Page not found | Vyastha WebStudio',
      description: 'The page you were looking for could not be found. Use the links to return to the Vyastha WebStudio homepage or start a project.',
    },
  },

  home: {
    lede: 'Custom websites that win enquiries, and AI reels that make people stop scrolling. One studio for both, for businesses in India and around the world.',
    ticker: ['Custom websites', 'AI reels', 'Product videos', 'Offer and festival promos', 'Landing pages', 'Online stores', 'Web applications'],
    sticker: 'AI reels from',
    stage: { note: 'Illustrative samples made by our studio, not client work.', url: 'yourbusiness.com' },
    duo: {
      heading: 'Be found. Be watched.',
      intro: 'A website turns searches into enquiries. A short video turns scrolling into attention. We build both, in one look and one voice.',
      web: { title: 'Websites', price: 'Built to order', text: 'Custom sites designed around your brand, fast on phones and clear about the next step a visitor should take.', cta: 'See website services' },
      reels: { title: 'AI reels and videos', price: 'Starting at {price}', text: 'Vertical videos for Instagram Reels, YouTube Shorts and WhatsApp status, made with AI and finished by our team with captions, music and your branding.', cta: 'See AI reels' },
    },
    reelsBand: {
      heading: 'AI reels for your business, starting at {price}.',
      body: 'No studio, no crew, no waiting on a shoot. Send us your product, offer or idea and we turn it into a captioned vertical video. Good for launches, offers, festivals and everyday posting.',
      primary: 'Get an AI reel on WhatsApp',
      secondary: 'See formats and pricing',
      whatsappText: 'Hi Vyastha WebStudio, I would like an AI reel for my business.',
    },
    statementBlock: {
      heading: 'Your website is the first conversation most customers have with you.',
      body: 'We make sure it sounds like your business, is built to open quickly on phones and gives every visitor an obvious next step.',
    },
    capabilities: { heading: 'What we build', intro: 'Every project is designed and engineered to order. No templates dressed up as custom work.' },
    concept: {
      heading: 'Concept work, clearly labelled',
      body: "We don't have client case studies to show yet, so we designed our own. These are concept projects for fictional brands, made to show how we think about layout, content and detail. We will add client case studies, with permission, once projects are published.",
      cta: 'Explore all concept work',
      label: 'Concept project',
    },
    approach: { heading: 'How a project unfolds', intro: 'Five stages, each ending with something you can see and respond to.' },
    markets: {
      heading: 'Working with you, wherever you are',
      body: 'We work with clients in India and internationally. For quick conversations in India, message us on WhatsApp. For everything else, send an email or the enquiry form. Either way you will get a written reply from the team.',
    },
    cta: { heading: "Tell us what you're building.", body: 'Share a few details and we will reply with questions or next steps. No obligation, and no pressure to commit to a budget.' },
  },

  capabilities: [
    {
      id: 'reels',
      title: 'AI reels and videos',
      summary: 'Short vertical videos for Instagram Reels, YouTube Shorts and WhatsApp status, made with AI and finished by our team. Starting at {price}.',
      points: ['Product, offer and brand reels', 'Captions, music and your branding', 'Made around your photos and logo', 'Formats for Reels, Shorts and WhatsApp status'],
      fit: 'Businesses that want to show up on social media without arranging a video shoot.',
    },
    {
      id: 'custom',
      title: 'Custom websites',
      summary: 'Layouts designed around your brand and your customers, not a template. Built for speed, accessibility and search from the first line of code.',
      points: ['Brand-led visual design', 'Responsive on every screen size', 'Content that is easy to update', 'Search-friendly structure and metadata'],
      fit: 'Companies that want a site that looks and behaves like nobody else in their market.',
    },
    {
      id: 'business',
      title: 'Business websites',
      summary: 'Clear, credible sites for service companies, professionals and growing businesses, with everything a visitor needs to understand what you do and get in touch.',
      points: ['Service, about and contact pages', 'Enquiry forms with email delivery', 'WhatsApp and email contact options', 'Simple structure that is easy to extend'],
      fit: 'Firms that need a dependable online presence that wins enquiries.',
    },
    {
      id: 'ecommerce',
      title: 'E-commerce',
      summary: 'Online stores that make products easy to find and simple to buy, set up around how you actually sell and ship.',
      points: ['Product catalogues and search', 'Payment provider integration', 'Order and stock workflows', 'Mobile-first checkout'],
      fit: 'Brands and retailers moving to, or improving, online selling.',
    },
    {
      id: 'apps',
      title: 'Web applications and portals',
      summary: 'Dashboards, customer portals and internal tools that replace spreadsheets and email threads with something your team enjoys using.',
      points: ['Customer and partner portals', 'Dashboards and reporting views', 'Role-based access', 'Integrations with the tools you already use'],
      fit: 'Teams whose process has outgrown shared documents.',
    },
    {
      id: 'redesign',
      title: 'Redesign and improvement',
      summary: 'A fresh look, faster pages and a clearer structure for a site that has stopped working for you, with redirects planned so existing search traffic is not thrown away.',
      points: ['Content and structure review', 'Performance and accessibility fixes', 'Redirect planning', 'Gradual or full redesign'],
      fit: 'Businesses with a site that no longer represents them well.',
    },
    {
      id: 'care',
      title: 'Care after launch',
      summary: 'Updates, fixes and improvements once the site is live, with the scope of support agreed in writing before launch.',
      points: ['Content and layout updates', 'Fixes and small improvements', 'Hosting and domain guidance', 'Planned feature additions'],
      fit: 'Teams that want a studio to rely on after go-live.',
    },
  ],

  process: [
    { title: 'Listen', text: 'We start with your customers, goals and constraints, and send back a short written brief that says what we heard.' },
    { title: 'Shape', text: 'Structure, content and visual direction come together as a design you can react to before any code is written.' },
    { title: 'Build', text: 'Hand-written, tested code, with progress on a private preview link so you can see the work as it develops.' },
    { title: 'Launch', text: 'Domain, hosting, redirects and search basics are set up and checked together, then the site goes live.' },
    { title: 'Grow', text: 'After launch we fix, tune and extend. Any ongoing support is agreed in writing before go-live.' },
  ],

  services: {
    h1: 'Websites and digital products, designed and built to order.',
    lede: 'Pick the closest match below, or tell us about something that sits between them. We will say plainly whether we are the right studio for it.',
    fitLabel: 'A good fit for',
    pointsLabel: 'What it includes',
    faqHeading: 'Questions we are often asked',
    faq: [
      { q: 'Do you publish prices?', a: 'AI reels start at {price}. Websites and web applications are different every time, so we quote after a conversation. If you already have a budget in mind, you can share it in the enquiry form. It is optional.' },
      { q: 'How long will my project take?', a: 'It depends on scope and on how quickly feedback and content arrive. We discuss a realistic schedule once we understand the project, and agree it in writing.' },
      { q: 'Which technology do you use?', a: 'We choose the simplest tool that fits the job, whether that is a hand-built site, a content management system or an established e-commerce platform, and we explain the trade-offs in plain language.' },
      { q: 'Can you work on a website we already have?', a: 'Yes. We can review, improve or redesign an existing site, and we plan redirects so existing search traffic is not thrown away.' },
      { q: 'How do we communicate during a project?', a: 'Online, in writing and on calls. Use whichever channel suits you: email, WhatsApp or video calls.' },
    ],
  },

  work: {
    h1: 'How we think, shown through our own work.',
    lede: 'We are building our client portfolio. Until it is ready, this page shows concept projects, live design experiments and the way we approach a brief. Everything here is labelled for what it is.',
    capabilities: { heading: 'What we can build for you', body: 'Six areas of work, from a single custom website to a full customer portal.', link: 'See all services' },
    concepts: { heading: 'Concept projects', body: 'Self-initiated work for fictional brands. Each one explores a different type of website and a different design problem.', open: 'View concept' },
    experiments: {
      heading: 'Design experiments',
      body: 'Small, working tools we built to test ideas. They run in your browser, so you can try them.',
      label: 'Experiment',
      items: [
        { id: 'easing', title: 'Easing lab', text: 'Drag the handles to shape a motion curve and watch it move. Copy the CSS when you like it.' },
        { id: 'contrast', title: 'Contrast checker', text: 'Test our brand colours, or your own, against accessibility contrast guidelines.' },
        { id: 'type', title: 'Type tuner', text: 'Adjust size, weight and spacing and see how line length changes the way a paragraph reads.' },
      ],
    },
    approach: { heading: 'Our creative approach', body: 'The same five stages apply to every project, from a landing page to a web application.' },
    principles: [
      { title: 'Content first', text: 'We design around real words and real products, because a layout that only works with placeholder text is unfinished.' },
      { title: 'One memorable idea per page', text: 'Each page gets a single thing worth remembering, with everything else kept calm so that idea can land.' },
      { title: 'Built to last', text: 'Clean, documented code and a structure that lets your team add pages and projects later without a rebuild.' },
    ],
    caseStudy: {
      heading: 'Client case studies',
      body: 'When client projects launch, and with the client’s permission, they will be published here in this format.',
      previewLabel: 'Format preview, not a real project',
      sections: [
        { title: 'The brief', text: 'Who the client is, what they needed and what was in the way.' },
        { title: 'Our approach', text: 'The decisions we made and the reasons behind them.' },
        { title: 'What we built', text: 'The pages, features and details, with screenshots of the live site.' },
        { title: 'The outcome', text: 'What changed for the client, with figures only when we can show where they come from.' },
      ],
    },
  },

  project: {
    conceptLabel: 'Concept project',
    notClient: 'Not client work',
    exploresHeading: 'What this concept explores',
    exploresHeadingClient: 'What this project explores',
    approachHeading: 'How we approached it',
    backToWork: 'Back to all work',
    nextHeading: 'More work',
    outcomeHeading: 'The outcome',
    sourceLabel: 'Source',
    ctaHeading: 'Want a website with this level of care?',
    ctaBody: 'Tell us about your project and we will take it from there.',
  },

  about: {
    h1: 'A web studio that treats every site as a product.',
    lede: 'Vyastha WebStudio is the website development and digital solutions studio of Vyastha. We build custom websites, online stores and web applications for businesses in India and internationally.',
    story: {
      heading: 'Part of Vyastha',
      body: ['Vyastha WebStudio is A Vyastha Company. It has its own site and its own team focus, while sharing the values of its parent brand.', 'You can find the wider Vyastha company at vyastha.in.'],
      linkLabel: 'Visit Vyastha',
    },
    believe: {
      heading: 'What we believe',
      items: [
        { title: 'A website is a working part of your business', text: 'It should earn enquiries, answer questions and make you look as good as you are. We judge our work by whether it does those jobs.' },
        { title: 'Plain talk beats jargon', text: 'You will always know what we are doing and why, in language you do not need a dictionary for.' },
        { title: 'Craft is in the details', text: 'Spacing, type, motion and copy decide whether a site feels premium. We sweat all four.' },
      ],
    },
    how: {
      heading: 'How we work with clients',
      items: [
        'We start with a conversation, then a written brief so everyone agrees on the goal.',
        'You see work early and often on a private preview link.',
        'Scope, support and handover terms are agreed in writing before work starts.',
        'We work online, by email, WhatsApp and video call, with clients in India and abroad.',
      ],
    },
    cta: { heading: 'Let us talk about your project.', body: 'Send a few details and we will reply with questions or next steps.' },
  },

  contact: {
    h1: 'Tell us about your project.',
    lede: 'Fill in the form and a member of the team will reply by email or WhatsApp. If you would rather start a conversation directly, use one of the options on this page.',
    form: {
      heading: 'Project enquiry',
      name: 'Full name',
      company: 'Company name',
      companyHint: 'Optional',
      email: 'Email address',
      country: 'Country',
      dialCode: 'Calling code',
      phone: 'Phone number',
      websiteType: 'Website type',
      websiteTypePlaceholder: 'Choose a type',
      requirements: 'Project requirements',
      requirementsHint: 'What do you need, who is it for, and what should it achieve?',
      budget: 'Estimated budget',
      budgetHint: 'Optional. A rough figure or range helps us suggest the right approach.',
      budgetPlaceholder: 'For example, a figure or range',
      additional: 'Additional information',
      additionalHint: 'Optional. Links to examples, deadlines, anything else.',
      submit: 'Send enquiry',
      sending: 'Sending...',
      privacy: 'We use these details only to respond to your enquiry. See our',
      privacyLink: 'privacy information',
      successHeading: 'Enquiry received',
      successBody: 'Thank you. We have your details and will reply by email or WhatsApp. Your reference is',
      another: 'Send another enquiry',
      errorSummary: 'Please fix the highlighted fields.',
      networkError: 'We could not send your enquiry. You can email us directly instead.',
      required: 'This field is required.',
    },
    channels: {
      heading: 'Prefer to talk directly?',
      whatsappTitle: 'WhatsApp',
      whatsappBody: 'The quickest route for clients in India. Your form details are added to the message so we have context.',
      whatsappCta: 'Message us on WhatsApp',
      emailTitle: 'Email',
      emailBody: 'The best route for international enquiries. Share your brief, links and any deadlines.',
      emailCta: 'Email the studio',
      nextTitle: 'What happens next',
      nextBody: 'A member of the team reads every enquiry and replies in writing. We do not promise delivery times before we understand the project.',
    },
  },

  privacy: {
    h1: 'Privacy information',
    updated: 'Last updated: 13 December 2026',
    intro: 'This page explains, in plain language, what the Vyastha WebStudio website does with your information.',
    sections: [
      { title: 'What we collect', body: 'Only what you type into the enquiry form: your name, company, email address, phone number, country, the type of website you need, your project requirements, an optional budget and any additional information. We also keep a shortened, hashed form of your network address to help limit form abuse.' },
      { title: 'Why we collect it', body: 'To reply to your enquiry and to discuss your project. We do not sell your details.' },
      { title: 'Where it goes', body: 'Enquiries are stored on the server that runs this website and may be forwarded to our team by email or a team messaging tool so they can respond.' },
      { title: 'Cookies and analytics', body: 'This website does not set cookies and does not currently use analytics. If that changes, this page will be updated first.' },
      { title: 'Fonts', body: 'Page fonts are loaded from Google Fonts, which means Google receives your network address when a page loads.' },
      { title: 'WhatsApp and email', body: 'If you choose to contact us through WhatsApp or your own email application, that conversation is handled by those services under their own terms.' },
      { title: 'Access and removal', body: 'To see, correct or delete your enquiry, email us from the address you used and we will act on the request.' },
    ],
  },

  ui: {
    primaryNav: 'Primary',
    breadcrumb: 'Breadcrumb',
    homeLabel: 'home',
    reelAlt: 'Animated sample of a vertical AI reel',
    siteAlt: 'Animated sample of a website being built',
    reelHandle: '@yourbrand',
    currency: 'Currency',
    honeypot: 'Leave this field empty',
    emailLabel: 'Email',
    facts: { type: 'Type', category: 'Category', year: 'Year', focus: 'Focus' },
    lab: {
      curveEditor: 'Curve editor', firstControl: 'First control point', secondControl: 'Second control point',
      copyCss: 'Copy CSS', copied: 'Copied', copyFailed: 'Press Ctrl+C to copy',
      sample: 'Aa Build digital experiences', textColour: 'Text colour', backgroundColour: 'Background colour', brandColours: 'Brand colours',
      aaText: 'AA text', aaaText: 'AAA text', aaLarge: 'AA large text', pass: 'Pass', fail: 'Fail',
      typeSample: 'A website is the first conversation most customers have with your business. Make it a good one: clear, quick and easy to act on, on every screen your customers use.',
      size: 'Size', weight: 'Weight', lineWidth: 'Line width', characters: 'characters',
      readShort: 'Short lines break the rhythm of reading. Good for captions, tight for paragraphs.',
      readGood: 'This is a comfortable reading length: about 45 to 75 characters per line.',
      readLong: 'Long lines make the eye work to find the next line. Consider narrowing the column.',
      readDefault: 'Comfortable reading length is roughly 45 to 75 characters per line.',
    },
    colours: { navy: 'Midnight Navy', blue: 'Electric Blue', sky: 'Sky Blue', green: 'Fresh Green', white: 'White' },
  },

  reels: {
    h1: 'AI reels and videos that get your business noticed.',
    lede: 'Short, vertical, captioned videos for Instagram Reels, YouTube Shorts and WhatsApp status. Starting at {price}.',
    sampleNote: 'The sample frames on this page are our own concept artwork, not client work.',
    formatsHeading: 'Four formats to start with',
    formatsIntro: 'Pick the closest match, or describe your own idea. Each one is made vertical and captioned.',
    fitLabel: 'A good fit for',
    formats: [
      { id: 'product', title: 'Product showcase', text: 'Make a product look worth stopping for, with close-up motion, short benefit captions and a clear call to action.', fit: 'Shops, brands and online sellers.' },
      { id: 'offer', title: 'Offer and festival promo', text: 'Bold, fast announcements for sales, launches, festivals and limited-time offers.', fit: 'Retail, food, salons and local businesses.' },
      { id: 'story', title: 'Brand introduction', text: 'A short film that says who you are and why customers can trust you, in your colours and your tone.', fit: 'New and growing businesses.' },
      { id: 'explain', title: 'Explainer and how-to', text: 'Turn one idea or service into a clear captioned short that people watch to the end.', fit: 'Professionals, coaches and service providers.' },
    ],
    samples: {
      product: { tag: 'New', caption: ['Meet your', 'best seller'] },
      offer: { tag: 'Festival', caption: ['Big offer', 'this week'] },
      story: { tag: 'Our story', caption: ['Built to', 'be noticed'] },
      explain: { tag: 'How it works', caption: ['Simple in', 'three steps'], steps: ['Send brief', 'We create', 'You approve'] },
    },
    pricing: {
      heading: 'How pricing works',
      body: 'AI reels start at {price}. The final price depends on the length, visual style, voiceover or music, and how many rounds of changes you need. We confirm the price in writing before we start, so there are no surprises.',
      cta: 'Ask for a quote',
    },
    processHeading: 'From idea to reel',
    process: [
      { title: 'Send your brief', text: 'Tell us your product, offer or idea on WhatsApp or the form. Add your logo and any photos you have.' },
      { title: 'We plan it', text: 'We write a short script and choose the style and captions, and you approve before we create anything.' },
      { title: 'We create and edit', text: 'AI generates the visuals and our team edits them, adding captions, music and your branding.' },
      { title: 'You review and receive', text: 'You ask for changes, we refine, and you receive files ready for Reels, Shorts and WhatsApp status.' },
    ],
    faqHeading: 'Questions about AI reels',
    faq: [
      { q: 'What does {price} include?', a: 'It is the starting price for a basic AI reel. What is included depends on length, style, voiceover or music and revisions. We list exactly what you get, and what it costs, in writing before we begin.' },
      { q: 'Can you use my own photos and logo?', a: 'Yes. Send your logo, product photos, brand colours and any text, and we build the video around them.' },
      { q: 'Which platforms are the videos made for?', a: 'Vertical 9:16 videos for Instagram Reels, YouTube Shorts and WhatsApp status. Other sizes can be agreed on request.' },
      { q: 'Can the captions be in Hindi?', a: 'Yes. Tell us the language when you share your brief.' },
      { q: 'Do you also build websites?', a: 'Yes, that is our core work. You can start with a reel and add a website later, or the other way round.' },
    ],
    cta: { heading: 'Ready for your first reel?', body: 'Message us on WhatsApp with your product or idea and we will reply with questions and a written quote.' },
  },

  notFound: { h1: 'That page is not here.', body: 'The link may be old or mistyped. Head back to the homepage or tell us about your project.', home: 'Go to the homepage' },

  footer: {
    description: 'Custom websites, online stores and web applications for businesses in India and internationally.',
    explore: 'Explore',
    company: 'Company',
    parentLink: 'Vyastha',
    privacy: 'Privacy',
    rights: 'All rights reserved.',
  },
};
