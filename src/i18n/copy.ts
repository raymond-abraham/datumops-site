// All visible text, EN + FR.
// English follows datumops-content-blocks.md (v10, 31 December 2026).
// French: text marked [[FR]] is English that still needs translating, once the English is approved.

export type Lang = 'en' | 'fr';
export const LANGS: Lang[] = ['en', 'fr'];

/** Mark a block as not yet translated: prefixes every string with [[FR]]. */
function mx<T>(v: T): T {
  if (typeof v === 'string') return (`[[FR]] ${v}`) as unknown as T;
  if (Array.isArray(v)) return v.map((x) => (typeof x === 'number' ? x : mx(x))) as unknown as T;
  if (v && typeof v === 'object') {
    const o: Record<string, unknown> = {};
    for (const [k, x] of Object.entries(v)) o[k] = ['slug', 'href', 'id'].includes(k) ? x : mx(x);
    return o as T;
  }
  return v;
}

const TOOLS = ['HubSpot', 'Salesforce', 'Pipedrive', 'Brevo', 'Batch', 'Eloqua', 'Tableau', 'Power BI', 'SQL'];

const en = {
  meta: {
    title: 'DatumOps · CRM audits & RevOps',
    description: 'DatumOps audits, sets up and runs the CRM, data and reporting behind your growth. Start with a CRM audit, from €900 excl. VAT.',
  },
  strapline: 'CRM audits & RevOps',
  skip: 'Skip to content',
  nav: { audit: 'Audit', services: 'Services', work: 'Work', insights: 'Insights', menu: 'Menu', close: 'Close menu', lang: 'Language' },
  cta: {
    primary: 'Book an audit call',
    secondary: 'See our services',
    send: 'Send',
    emailUs: 'Email us',
  },
  crumbs: { home: 'Home' },
  hero: {
    eyebrow: 'For funded teams with no CRM owner',
    title: 'Your CRM, finally working for revenue',
    sub: 'We audit, set up and run the CRM, data and reporting behind your growth, so your data is trusted and every lead has a next step.',
    diagram: {
      label: 'How a customer system connects: data sources feed the CRM, the CRM drives journeys, and journeys produce revenue and reporting.',
      sources: ['Forms', 'Ads', 'Product', 'Sales'],
      crm: 'CRM',
      journeys: 'Journeys',
      revenue: 'Revenue',
      reporting: 'Reporting',
    },
  },
  platforms: { title: 'Tools we have worked in', list: TOOLS },
  brands: { title: 'Our team’s experience includes' },
  problem: {
    title: 'You raised. Your CRM didn’t get the memo.',
    items: [
      { h: 'Data nobody trusts', p: 'Duplicates, empty fields and mismatched stages mean nobody believes the funnel numbers.' },
      { h: 'Tools bought, never set up', p: 'You pay for the CRM and the email platform, but nobody had time to configure them.' },
      { h: 'No journeys after sign-up', p: 'New leads get one welcome email, then silence.' },
      { h: 'Reports that disagree', p: 'Marketing, sales and finance each have their own number.' },
    ],
    link: { text: 'See how we traced one', slug: 'cost-and-revenue' },
  },
  offers: {
    title: 'Start with an audit. Then take only what you need.',
    start: 'Start here',
    then: 'Then, if you need it:',
    audit: { name: 'CRM audit', length: '5-10 working days', price: 'From €900 excl. VAT', line: 'A report and a ranked fix list.' },
    items: [
      { name: 'CRM set-up', length: 'From 4 weeks', line: 'A working CRM, a manual and a trained team.', id: 'crm-setup' },
      { name: 'Data and analytics set-up', length: 'From 4 weeks', line: 'Agreed numbers and dashboards your team can read.', id: 'data-setup' },
      { name: 'CRM management', length: 'Monthly', line: 'We run your automations, segments, campaigns and nurture programmes.', id: 'crm-management' },
      { name: 'Analytics and ops management', length: 'Monthly', line: 'We run your data flows, reports, dashboards and tool connections.', id: 'analytics-management' },
    ],
    fit: 'Built for DTC brands, consumer apps, B2B software sold to IT, and MSPs. Best fit: you recently raised and no one owns CRM yet. Not a fit if you already have a CRM team.',
    seeAll: 'See all services',
  },
  comparison: {
    title: 'A better hire than a hire',
    lede: 'You need CRM done properly. Here is how the usual options compare.',
    caption: 'Comparison of DatumOps, a full-time hire and a large agency',
    rowHead: 'What matters',
    cols: ['DatumOps', 'Full-time hire', 'Large agency'],
    yes: 'Yes', no: 'No', partly: 'Partly',
    rows: [
      { label: 'Time to start', cells: [[1, '1 to 3 days after the first call'], [0, 'Months to recruit and onboard'], [2, 'Weeks of scoping and onboarding']] },
      { label: 'Price', cells: [[1, 'A fixed quote before any work starts'], [0, 'Salary, employer charges and tools, every month'], [2, 'Monthly minimums, plus change requests']] },
      { label: 'Commitment', cells: [[1, 'Start with the audit. No obligation after it'], [0, 'Permanent contract and notice periods'], [2, 'Bound by contract terms']] },
      { label: 'Who does the work', cells: [[1, 'The founders, directly'], [1, 'One person, if you find the right profile'], [2, 'Often an account manager between you and the work']] },
      { label: 'What you keep', cells: [[1, 'A documented system your team owns'], [0, 'Knowledge leaves with the person'], [2, 'Varies; often tied to their tools']] },
    ] as { label: string; cells: [0 | 1 | 2, string][] }[],
  },
  work: {
    title: 'Work',
    lede: 'Projects our founders worked on before DatumOps. We say who did what, and we leave out anything confidential.',
    homeTitle: 'Our work',
    homeLede: 'We are a new company, not new to this. These are projects our founders worked on in previous roles.',
    seeAll: 'See all work',
    all: 'All',
    tagLabel: 'Type',
    filterLabel: 'Filter work',
    noMatch: 'No work matches this filter yet.',
    empty: 'Our first case studies are being written up. Until then, here is what an audit report looks like.',
    before: 'Before DatumOps',
    by: 'By',
    code: 'View the code',
    more: 'See more',
    context: 'Context', problem: 'Problem', did: 'What we did', result: 'Result', glance: 'At a glance',
    back: 'All work',
    untranslated: '[[FR]]',
  },
  sampleReport: {
    title: 'What an audit gives you',
    lede: 'An example of the findings page. The company is invented; the format is what you would receive.',
    label: 'Illustrative sample, not a client report',
    link: 'See what the audit covers',
    doc: {
      kicker: 'CRM Audit · Excerpt',
      company: 'Example company · Seed-stage DTC brand',
      summaryTitle: '1. Summary',
      summary: 'The CRM holds the right data, but it does not drive any decisions. Stages are skipped, purchases never reach the CRM, and only one journey is live. Fix the store sync and lifecycle stages first; everything else depends on them.',
      findingsTitle: '3. Findings, ranked',
      cols: ['Area', 'Finding', 'Impact', 'Effort'],
      findings: [
        ['Lifecycle', 'Leads jump from Subscriber to Customer, so no stage shows where deals stall.', 'High', 'Low'],
        ['Integrations', 'Store and CRM sync contacts one way only; purchases never update the CRM.', 'High', 'Medium'],
        ['Automation', 'The welcome flow is the only live journey; no post-purchase or win-back flows run.', 'Medium', 'Medium'],
        ['Reporting', 'Dashboard revenue and store revenue differ because refunds are not excluded.', 'Medium', 'Low'],
      ],
      page: 'Page 4 of 18',
    },
  },
  team: {
    title: 'Who you work with',
    lede: 'Three founders. You speak to the people doing the work.',
    linkedin: 'LinkedIn',
    people: [
      { key: 'raymond', name: 'Raymond Abraham', role: 'Co-founder · CRM and marketing operations', bio: 'Four years in CRM and marketing operations at a travel search platform, a video-game publisher and a B2B tech firm. Focused on measurement, attribution and lead-to-revenue pipelines.', photo: '' },
      { key: 'ashwini', name: 'Ashwini Iangrai', role: 'Co-founder · Data operations expert', bio: 'Five years in B2B sales, account management and project delivery for international trade shows, then HR data and reporting at a global food company. Personally closed 130+ exhibitor bookings and supported a 76% exhibitor return rate between show editions. Works in Power BI, SQL, HubSpot and Excel.', photo: '' },
      { key: 'ramya', name: 'Ramya SB', role: 'Co-founder · Growth and demand generation', bio: 'Nearly ten years in B2B marketing across industrial manufacturing, EdTech and deeptech. Runs demand generation end to end: segmentation, funnels, webinars and lead qualification.', photo: '' },
    ],
  },
  faq: {
    title: 'Questions people ask before booking',
    items: [
      { q: 'Do you need access to our customer data?', a: 'No. We review how your systems are set up. Read-only access or screen-share is enough, and we never export customer records.' },
      { q: 'How much does it cost?', a: 'The audit starts at €900 excl. VAT. It is one fixed price, set by your company size and the number of tools we review. You get the exact figure on the first call, and it doesn’t change once we start.' },
      { q: 'How long does an audit take?', a: '5 to 10 working days, from kick-off to the walkthrough call, depending on how many tools we review.' },
      { q: 'What happens after the audit?', a: 'You keep the report and the fix list. Use them yourselves, or ask us to do the work. There is no obligation.' },
      { q: 'Do you work in English and French?', a: 'Yes. Calls, reports and documentation in either language.' },
    ],
  },
  insights: {
    title: 'Insights',
    lede: 'Short notes on CRM, retention and marketing operations.',
    previewTitle: 'Latest insights',
    all: 'All insights',
    substack: 'Also published on Substack',
    minRead: 'min read',
    empty: 'No posts yet.',
    by: 'Written by',
    related: 'Related insights',
    ctaBox: 'Want this checked on your CRM?',
    back: 'All insights',
    language: 'English',
  },
  book: {
    title: 'Start with an audit',
    lede: 'Thirty minutes, no slides. You leave with a clear next step.',
    auditTitle: 'Book an audit call',
    auditLede: 'Thirty minutes, no slides. Send us your website and the tools you use beforehand. If an audit doesn’t make sense for you, we tell you on the call.',
    bookTitle: 'Book a 30-minute audit call',
    writeTitle: 'Prefer to write?',
    noCal: 'Our booking calendar is being set up. Email us and we will find a time.',
    loading: 'Loading the calendar…',
  },
  form: {
    name: 'Name',
    email: 'Work email',
    website: 'Company website',
    stage: 'Company stage',
    stagePick: 'Choose one',
    stages: ['Pre-seed', 'Seed', 'Series A', 'Later stage', 'Bootstrapped/other'],
    tools: 'Main tools',
    optional: '(optional)',
    toolsList: ['HubSpot', 'Salesforce', 'Pipedrive', 'Brevo', 'Other'],
    message: 'What’s not working?',
    messageHint: '500 characters max',
    left: 'characters left',
    consentA: 'I agree that DatumOps uses these details to reply to me, as described in the',
    consentLink: 'privacy notice',
    sending: 'Sending…',
    err: {
      required: 'Please fill in this field.',
      email: 'Please enter a valid email address.',
      url: 'Please enter your website, for example example.com.',
      consent: 'Please accept to continue.',
      network: 'Something went wrong. Please email us instead.',
    },
    noKey: 'Write to us directly and we will reply by email.',
  },
  footer: {
    tagline: 'A better hire than a hire: we audit, set up and run your CRM, data and reporting.',
    offer: 'Services',
    resources: 'Resources',
    contact: 'Contact',
    based: 'Based in France · working in EN/FR · remote worldwide',
    legal: 'Legal notice',
    privacy: 'Privacy',
  },
  services: {
    title: 'Audit it. Set it up. Run it.',
    lede: 'We start with an audit, so you only pay for what you need next. After that, choose one service, combine them, or take the report and do it yourself.',
    metaTitle: 'Services',
    matchTitle: 'What happens after the audit?',
    matchCols: ['If this sounds like you', 'After the audit, you’d likely need'],
    match: [
      ['“Something is off and we don’t know what”', 'The audit will tell you'],
      ['“We bought a CRM and nobody set it up”', 'CRM set-up'],
      ['“Our customers and deals live in inboxes and spreadsheets”', 'CRM set-up'],
      ['“Every team has its own number”', 'Data and analytics set-up'],
      ['“Our CRM works, but nobody has time to run it”', 'CRM management'],
      ['“Someone rebuilds the same report by hand every week”', 'Analytics and ops management'],
    ],
    proof: 'From our work',
    audit: {
      start: 'Start here',
      name: 'CRM audit',
      strap: 'Find out what is broken, and what to fix first.',
      p: 'We review your CRM, automations, integrations and reporting. You get a written report your team can act on, with or without us.',
      getTitle: 'You get',
      get: ['A written report on what is set up, what is broken and why it matters', 'A fix list ranked by impact and effort', 'A walkthrough call with your team'],
      facts: [
        { k: 'Takes', v: '5 to 10 working days' },
        { k: 'We need', v: 'read-only access or screen-share sessions, and one person who knows your tools' },
        { k: 'Price', v: 'from €900 excl. VAT. One fixed price, set by your company size and number of tools. You know it before we start.' },
      ],
      noCrm: { h: 'No CRM yet?', p: 'We audit how you track customers today, including your spreadsheets and inboxes, and recommend what to set up.' },
      link: 'See everything the audit covers',
      proof: [{ slug: 'live-bug-nobody-noticed', title: 'Finding a live bug nobody had noticed' }],
    },
    items: [
      {
        id: 'crm-setup', name: 'CRM set-up', strap: 'A CRM your team can use from the start.',
        when: 'After the audit.', p: 'For teams with no CRM, or one that was never set up properly. You see it working in stages, not all at once at the end.',
        listTitle: 'You get',
        list: ['Records, stages and fields that match how you sell', 'Your existing contacts and companies, cleaned and imported', 'Forms and tools connected, so new leads arrive on their own', 'Your first segments and a welcome journey', 'A manual written for someone on their first day, plus team training'],
        facts: [{ k: 'Takes', v: 'from 4 weeks' }, { k: 'Price', v: 'fixed scope, quoted from your audit' }],
        proof: [{ slug: 'spreadsheets-to-crm', title: 'From spreadsheets to a CRM with a manual' }],
      },
      {
        id: 'data-setup', name: 'Data and analytics set-up', strap: 'Numbers your whole team agrees on.',
        when: 'After the audit.', p: 'For teams whose reports disagree, or who have none.',
        listTitle: 'You get',
        list: ['One agreed definition for each number', 'Cost, leads and revenue connected, so you can see what earned what', 'Tracking checked at the source, before anything is built on it', 'Dashboards your team can read without asking an engineer', 'A written guide to where each number comes from'],
        facts: [{ k: 'Takes', v: 'from 4 weeks' }, { k: 'Price', v: 'fixed scope, quoted from your audit' }],
        proof: [{ slug: 'cost-and-revenue', title: 'Why cost and revenue didn’t match' }],
      },
      {
        id: 'crm-management', name: 'CRM management', strap: 'We run your CRM, so nobody has to do it on the side.',
        when: 'After the audit, or after a set-up.', p: 'For teams whose CRM works but has no owner.',
        listTitle: 'Every month includes',
        list: ['Automations: we monitor them, fix them and improve them', 'Segments: we build the audiences your campaigns need', 'One-off campaigns: launches, offers and announcements, from brief to send', 'Nurture programmes: we set them up, then keep improving them', 'Campaign reporting and analysis: what worked, what didn’t, and what to do next'],
        facts: [
          { k: 'Terms', v: 'monthly. Your minimum term, notice period and monthly volume are written into your proposal after the audit, so you know them before you sign.' },
          { k: 'Price', v: 'monthly fee excl. VAT, set from your audit. Anything outside this list is quoted before we start.' },
        ],
        proof: [{ slug: 'dragon-ball-sparking-zero', title: 'Launching Dragon Ball: Sparking! ZERO by email' }, { slug: 'four-emails-one-job-each', title: 'Four emails, one job each' }],
      },
      {
        id: 'analytics-management', name: 'Analytics and ops management', strap: 'We run your reporting and data operations, so nobody builds reports by hand.',
        when: 'After the audit, or after a set-up.', p: 'For teams who have the data but nobody to look after it.',
        listTitle: 'Every month includes',
        list: ['Data flow automations: we automate how data moves between your tools, and fix it when it breaks', 'Reports: your regular reports, produced on schedule', 'Dashboards: new ones when you need them, and existing ones kept correct', 'Operations upkeep: we keep tool connections, fields and definitions in order as you grow', 'Data checks: we confirm the numbers still match their source'],
        facts: [
          { k: 'Terms', v: 'monthly. Your minimum term, notice period and monthly volume are written into your proposal after the audit, so you know them before you sign.' },
          { k: 'Price', v: 'monthly fee excl. VAT, set from your audit. Anything outside this list is quoted before we start.' },
        ],
        proof: [{ slug: 'cost-and-revenue', title: 'Why cost and revenue didn’t match' }],
      },
    ],
    notTitle: 'When not to hire us',
    not: ['You already have a CRM or marketing-ops team', 'You need paid ads, brand design or app development', 'You know exactly what you need and have the people to set it up'],
    closeTitle: 'Start with the audit',
    close: [
      { k: 'Before the call', v: 'send us your website and the tools you use.' },
      { k: 'On the call', v: 'thirty minutes, no slides. We ask what isn’t working.' },
      { k: 'After', v: 'we tell you whether an audit makes sense. If it doesn’t, we say so.' },
    ],
  },
  audit: {
    title: 'The CRM audit',
    promise: 'In 5 to 10 working days, find out what is broken in your CRM, automations and reporting, and what to fix first.',
    forTitle: 'Who it is for',
    for: ['You recently raised, and nobody owns the CRM', 'You bought tools, but nobody had time to set them up', 'Marketing, sales and finance each have a different number', 'You have no CRM yet, and customers live in spreadsheets and inboxes'],
    notFor: { b: 'Not for you if', p: 'you already know exactly what you need and have the people to do it.' },
    reviewTitle: 'What we review',
    groups: [
      { h: 'Your CRM', items: [
        { k: 'Data quality', v: 'fields, duplicates, missing information and naming' },
        { k: 'Customer stages', v: 'how leads and customers move, and where they stall' },
        { k: 'Automations and journeys', v: 'what is live, what triggers it, and whether it still works' },
        { k: 'Consent and deliverability', v: 'opt-ins, preferences, sender set-up and list health' },
      ] },
      { h: 'Your data and analytics', items: [
        { k: 'Connections', v: 'how your forms, store, product and sales tools pass data on, and where records get lost' },
        { k: 'Reporting', v: 'whether your dashboards match the systems behind them' },
      ] },
      { h: 'How you work', items: [
        { k: 'Tools and cost', v: 'what you pay for, what you use and what overlaps' },
        { k: 'Team process', v: 'who owns what, and what isn’t written down' },
      ] },
    ],
    getTitle: 'What you get',
    get: [
      { k: 'A written report', v: 'what is set up, what is broken and why it matters' },
      { k: 'A ranked fix list', v: 'what to do first, by impact and effort' },
      { k: 'A roadmap', v: 'what comes next, and whether you need help with it' },
      { k: 'A walkthrough call', v: 'we take your team through it and answer questions' },
    ],
    sampleTitle: 'What the report looks like',
    sampleLede: 'This example uses an invented company. Yours is written for your own systems.',
    stepsTitle: 'How it works',
    steps: [
      { t: 'Working day 1', h: 'Kick-off', p: 'We talk about your goals, your tools and what feels off.' },
      { t: 'Days 1-2', h: 'Access', p: 'Read-only access, or scheduled screen-share sessions.' },
      { t: 'Days 2-8', h: 'Review', p: 'We go through every area above and test the parts that matter most.' },
      { t: 'Day 9', h: 'Report', p: 'You receive the report, fix list and roadmap.' },
      { t: 'Day 10', h: 'Walkthrough', p: 'We take your team through the findings.' },
    ],
    need: { k: 'What we need from you', v: 'one person who knows your tools, for the kick-off, the walkthrough and a few quick questions in between.' },
    short: 'This is the full ten-day plan. With fewer tools to review, the audit can take as little as five working days.',
    accessTitle: 'We audit your systems, not your private data',
    access: ['Read-only access or screen-share sessions', 'NDA available on request', 'We never export customer records, payment data or message content'],
    priceTitle: 'From €900 excl. VAT. One fixed price, no surprises.',
    priceLede: 'You know the full cost before we start, and it doesn’t change halfway through.',
    priceSets: { k: 'What sets the price', v: 'the size of your company and the number of tools we review. Nothing else.' },
    inclTitle: 'Always included',
    incl: ['Every area listed above', 'The written report, ranked fix list and roadmap', 'The walkthrough call with your team', 'No subscription, and no obligation to continue'],
    whyFree: { q: 'Why isn’t it free?', a: 'Free audits are often a way to sell you the next project. You pay for this one, so it has to be useful on its own, even if you never work with us again.' },
    exact: 'We give you your exact price on the first call.',
    nextTitle: 'After the audit, you choose',
    nextLede: 'The report is yours. Hand it to your own team, or ask us to help with what it found.',
    nextCols: ['If the audit finds', 'We can help with'],
    next: [
      ['No CRM, or one that was never set up properly', 'CRM set-up'],
      ['Numbers that don’t match', 'Data and analytics set-up'],
      ['A good CRM with nobody to run it', 'CRM management'],
      ['Reports and data that need regular care', 'Analytics and ops management'],
      ['Nothing serious', 'Nothing. We tell you so.'],
    ],
    nextLink: 'See all services',
    faqTitle: 'Questions',
    faq: [
      { q: 'We don’t have a CRM. Can you still audit us?', a: 'Yes. We look at how you track customers today, including spreadsheets and inboxes, and recommend what to set up.' },
      { q: 'What access do you need?', a: 'Read-only access to the tools we are reviewing, or screen-share sessions if you prefer.' },
      { q: 'Can you audit only one tool?', a: 'Yes, but most problems sit between tools, so we recommend looking at the whole path from lead to revenue.' },
      { q: 'We are in the middle of a migration. Is this a bad time?', a: 'No, it is a good checkpoint. We review the old and new set-up and flag what should not move across.' },
      { q: 'Do we have to hire you afterwards?', a: 'No. The report is written so your own team, or anyone else, can use it.' },
    ],
  },
  contact: {
    title: 'Contact',
    lede: 'Book a call or write to us. Either way, you reach the founders.',
    email: 'Email',
    reply: 'Usually replies within one working day',
  },
  thanks: {
    title: 'Thanks, we have your message',
    lede: 'Here is what happens next.',
    next: ['We read your message and look at your website.', 'We reply by email with a few questions or a time to talk.', 'If an audit fits, we confirm scope and price on the call.'],
    book: 'Want to talk sooner? Book a call now.',
    back: 'Read our insights in the meantime',
  },
  notFound: {
    title: 'Page not found',
    p: 'This page does not exist or has moved.',
    home: 'Home',
  },
  legalTitles: { legal: 'Legal notice', privacy: 'Privacy policy' },
};

type Copy = typeof en;

const fr: Copy = {
  meta: {
    title: 'DatumOps · Audits CRM & RevOps',
    description: mx(en.meta.description),
  },
  strapline: 'Audits CRM & RevOps',
  skip: 'Aller au contenu',
  nav: { audit: 'Audit', services: 'Services', work: 'Réalisations', insights: 'Articles', menu: 'Menu', close: 'Fermer le menu', lang: 'Langue' },
  cta: {
    primary: 'Réserver un appel d’audit',
    secondary: mx(en.cta.secondary),
    send: 'Envoyer',
    emailUs: 'Écrivez-nous',
  },
  crumbs: { home: 'Accueil' },
  hero: {
    eyebrow: 'Pour les équipes financées sans responsable CRM',
    title: 'Votre CRM, enfin au service du chiffre d’affaires',
    sub: mx(en.hero.sub),
    diagram: {
      label: 'Comment un système client s’articule : les sources de données alimentent le CRM, le CRM déclenche les parcours, et les parcours produisent chiffre d’affaires et reporting.',
      sources: ['Formulaires', 'Publicité', 'Produit', 'Ventes'],
      crm: 'CRM',
      journeys: 'Parcours',
      revenue: 'Chiffre d’affaires',
      reporting: 'Reporting',
    },
  },
  platforms: { title: mx(en.platforms.title), list: TOOLS },
  brands: mx(en.brands),
  problem: {
    title: 'Vous avez levé des fonds. Votre CRM n’est pas au courant.',
    items: [
      { h: 'Des données peu fiables', p: 'Doublons, champs vides et étapes incohérentes : plus personne ne croit aux chiffres du funnel.' },
      { h: 'Des outils achetés, jamais configurés', p: 'Le CRM et l’outil d’emailing sont payés, mais personne n’a eu le temps de les paramétrer.' },
      { h: 'Aucun parcours après l’inscription', p: 'Un email de bienvenue, puis le silence.' },
      { h: 'Des reportings qui divergent', p: 'Marketing, ventes et finance ont chacun leur chiffre.' },
    ],
    link: mx(en.problem.link),
  },
  offers: mx(en.offers),
  comparison: { ...mx(en.comparison), cols: ['DatumOps', 'Recrutement à temps plein', 'Grande agence'], yes: 'Oui', no: 'Non', partly: 'En partie' },
  work: {
    ...mx(en.work),
    title: 'Réalisations',
    seeAll: 'Voir tous les projets',
    all: 'Tout',
    filterLabel: 'Filtrer les réalisations',
    context: 'Contexte', problem: 'Problème', result: 'Résultat',
    back: 'Toutes les réalisations',
    untranslated: '[[FR]]',
  },
  sampleReport: {
    title: mx(en.sampleReport.title),
    lede: mx(en.sampleReport.lede),
    label: 'Exemple fictif, pas un rapport client',
    link: 'Le contenu de l’audit',
    doc: {
      kicker: 'Audit CRM · Extrait',
      company: 'Entreprise fictive · Marque DTC en phase seed',
      summaryTitle: '1. Synthèse',
      summary: 'Le CRM contient les bonnes données, mais il ne guide aucune décision. Des étapes sont sautées, les achats n’arrivent jamais dans le CRM et un seul parcours est actif. Corriger d’abord la synchronisation boutique et les étapes du cycle de vie débloque tout le reste.',
      findingsTitle: '3. Constats, par priorité',
      cols: ['Domaine', 'Constat', 'Impact', 'Effort'],
      findings: [
        ['Cycle de vie', 'Les leads passent directement d’Abonné à Client : aucune étape ne montre où les ventes bloquent.', 'Fort', 'Faible'],
        ['Intégrations', 'Boutique et CRM ne se synchronisent que dans un sens ; les achats ne mettent jamais le CRM à jour.', 'Fort', 'Moyen'],
        ['Automatisation', 'Le parcours de bienvenue est le seul actif ; aucun scénario post-achat ou de réactivation.', 'Moyen', 'Moyen'],
        ['Reporting', 'Le chiffre du tableau de bord diffère de celui de la boutique car les remboursements ne sont pas exclus.', 'Moyen', 'Faible'],
      ],
      page: 'Page 4 sur 18',
    },
  },
  team: {
    title: 'Avec qui vous travaillez',
    lede: mx(en.team.lede),
    linkedin: 'LinkedIn',
    people: [
      { key: 'raymond', name: 'Raymond Abraham', role: 'Cofondateur · CRM et marketing ops', bio: 'Quatre ans de CRM et de marketing ops pour un comparateur de voyages, un éditeur de jeux vidéo et une entreprise tech B2B. Spécialiste de la mesure, de l’attribution et des pipelines du lead au chiffre d’affaires.', photo: '' },
      { key: 'ashwini', name: 'Ashwini Iangrai', role: mx(en.team.people[1].role), bio: mx(en.team.people[1].bio), photo: '' },
      { key: 'ramya', name: 'Ramya SB', role: 'Cofondatrice · Growth et génération de demande', bio: mx(en.team.people[2].bio), photo: '' },
    ],
  },
  faq: { title: 'Les questions avant de réserver', items: mx(en.faq.items) },
  insights: {
    title: 'Articles',
    lede: 'Notes courtes sur le CRM, la rétention et le marketing ops.',
    previewTitle: 'Derniers articles',
    all: 'Tous les articles',
    substack: 'Aussi publié sur Substack',
    minRead: 'min de lecture',
    empty: 'Aucun article pour le moment.',
    by: 'Écrit par',
    related: 'Articles liés',
    ctaBox: 'Vous voulez qu’on vérifie ça sur votre CRM ?',
    back: 'Tous les articles',
    language: 'Français',
  },
  book: {
    title: 'Commencez par un audit',
    lede: mx(en.book.lede),
    auditTitle: 'Réserver un appel d’audit',
    auditLede: mx(en.book.auditLede),
    bookTitle: 'Réserver un appel d’audit de 30 minutes',
    writeTitle: 'Vous préférez écrire ?',
    noCal: 'Notre agenda de réservation arrive bientôt. Écrivez-nous et nous trouverons un créneau.',
    loading: 'Chargement de l’agenda…',
  },
  form: {
    name: 'Nom',
    email: 'Email professionnel',
    website: 'Site de l’entreprise',
    stage: 'Stade de l’entreprise',
    stagePick: 'Choisissez',
    stages: ['Pre-seed', 'Seed', 'Série A', 'Stade ultérieur', 'Autofinancée/autre'],
    tools: 'Outils principaux',
    optional: '(facultatif)',
    toolsList: ['HubSpot', 'Salesforce', 'Pipedrive', 'Brevo', 'Autre'],
    message: 'Qu’est-ce qui ne fonctionne pas ?',
    messageHint: '500 caractères maximum',
    left: 'caractères restants',
    consentA: 'J’accepte que DatumOps utilise ces informations pour me répondre, comme décrit dans la',
    consentLink: 'politique de confidentialité',
    sending: 'Envoi…',
    err: {
      required: 'Merci de remplir ce champ.',
      email: 'Merci d’indiquer une adresse email valide.',
      url: 'Merci d’indiquer votre site, par exemple exemple.fr.',
      consent: 'Merci d’accepter pour continuer.',
      network: 'Une erreur est survenue. Écrivez-nous directement par email.',
    },
    noKey: 'Écrivez-nous directement, nous vous répondrons par email.',
  },
  footer: {
    tagline: mx(en.footer.tagline),
    offer: 'Services',
    resources: 'Ressources',
    contact: 'Contact',
    based: 'Basés en France · en français et en anglais · à distance partout',
    legal: 'Mentions légales',
    privacy: 'Confidentialité',
  },
  services: { ...mx(en.services), metaTitle: 'Services' },
  audit: {
    ...mx(en.audit),
    title: 'L’audit CRM',
    accessTitle: 'Nous auditons vos systèmes, pas vos données privées',
    access: ['Accès en lecture seule ou sessions en partage d’écran', 'NDA possible sur demande', 'Nous n’exportons jamais de fiches clients, de données de paiement ni le contenu des messages'],
  },
  contact: {
    title: 'Contact',
    lede: 'Réservez un appel ou écrivez-nous. Dans les deux cas, vous parlez aux fondateurs.',
    email: 'Email',
    reply: 'Réponse en général sous un jour ouvré',
  },
  thanks: {
    title: 'Merci, nous avons bien reçu votre message',
    lede: 'Voici la suite.',
    next: ['Nous lisons votre message et regardons votre site.', 'Nous vous répondons par email avec quelques questions ou un créneau.', 'Si l’audit est pertinent, nous confirmons périmètre et prix lors de l’appel.'],
    book: 'Envie d’échanger plus vite ? Réservez un appel.',
    back: 'En attendant, lisez nos articles',
  },
  notFound: {
    title: 'Page introuvable',
    p: 'Cette page n’existe pas ou a été déplacée.',
    home: 'Accueil',
  },
  legalTitles: { legal: 'Mentions légales', privacy: 'Politique de confidentialité' },
};

export const copy = { en, fr };
export type { Copy };

/** Per-language route slugs where they differ. */
export const routes = {
  en: { legal: '/legal-notice', privacy: '/privacy', thanks: '/thanks' },
  fr: { legal: '/mentions-legales', privacy: '/confidentialite', thanks: '/merci' },
} as const;

/** Path helper: '/audit' → '/fr/audit' for French. */
export function href(lang: Lang, path: string): string {
  if (/^(https?:|mailto:)/.test(path)) return path;
  const [p, hash] = path.split('#');
  const clean = p === '/' ? '' : p;
  const base = lang === 'en' ? clean || '/' : `/fr${clean}`;
  return hash !== undefined ? `${base === '/' && lang === 'en' ? '/' : base}#${hash}` : base;
}

/** Same page in the other language (handles differing legal/thanks slugs). */
export function altPath(lang: Lang, pathname: string): string {
  const other: Lang = lang === 'en' ? 'fr' : 'en';
  let bare = pathname.replace(/^\/fr(?=\/|$)/, '').replace(/\/$/, '') || '/';
  for (const k of Object.keys(routes.en) as (keyof typeof routes.en)[]) {
    if (bare === routes[lang][k]) bare = routes[other][k];
  }
  return href(other, bare);
}

export function readTime(text: string): number {
  return Math.max(1, Math.round(text.split(/\s+/).filter(Boolean).length / 220));
}
