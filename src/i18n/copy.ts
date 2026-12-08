import { AUDIT_PRICE_EUR } from '../config';

export type Lang = 'en' | 'fr';
export const LANGS: Lang[] = ['en', 'fr'];

const priceEn = `€${AUDIT_PRICE_EUR.toLocaleString('en-GB')}`;
const priceFr = `${AUDIT_PRICE_EUR.toLocaleString('fr-FR')} €`;

export const copy = {
  en: {
    meta: {
      title: 'Dash Studios: CRM, retention and marketing operations',
      description:
        'Dash Studios audits, fixes and runs CRM, retention and marketing-ops systems. Start with a fixed-price CRM audit.',
    },
    nav: { audit: 'CRM audit', work: 'Work', insights: 'Insights', contact: 'Contact', cta: 'Book the audit' },
    hero: {
      eyebrow: 'CRM · Retention · Marketing operations',
      title: 'Your CRM should tell you what is working. Most can’t.',
      lede:
        'We audit, fix and run the systems behind your leads and customers: CRM, automation, data and reporting. Start with a fixed-price audit and a clear list of what to fix first.',
      primary: `CRM audit from ${priceEn}`,
      secondary: 'See how we work',
    },
    problem: {
      title: 'Where it usually breaks',
      items: [
        { h: 'Leads go missing between tools', p: 'Forms, CRM and sales disagree on who is a lead, so nobody trusts the funnel numbers.' },
        { h: 'Automation runs on autopilot', p: 'Flows built years ago still send, and nobody can say which ones earn their keep.' },
        { h: 'Reports don’t match', p: 'Marketing, sales and finance each have a version of the truth, and meetings go on reconciling them.' },
        { h: 'Retention is an afterthought', p: 'Budget goes to acquisition while the customers you already have drift away unmeasured.' },
      ],
    },
    ladder: {
      title: 'One clear way in, then only what you need',
      lede: 'Most agencies end with “contact us”. We start with a defined, fixed-price first step.',
      steps: [
        { n: '01', h: 'Audit', tag: `Fixed price, from ${priceEn}`, p: 'Two weeks inside your CRM, automation, data flows and reporting. You get a written report and a ranked fix list.' },
        { n: '02', h: 'Retainer', tag: 'Monthly', p: 'We fix what the audit found, in priority order, and report what changed.' },
        { n: '03', h: 'Rebuild', tag: 'Project', p: 'When patching costs more than replacing, we redesign and rebuild the system.' },
        { n: '04', h: 'Retainer', tag: 'Monthly', p: 'We run and improve the new system so it keeps paying off after launch.' },
      ],
      link: 'What the audit covers',
    },
    how: {
      title: 'How we work',
      items: [
        { h: 'A better hire than a hire', p: 'We come in, get the job done and step back. No onboarding months, no unseen costs, no idle days.' },
        { h: 'Your systems, not your data', p: 'We review how things are set up and connected. We don’t need to export or keep your customer records.' },
        { h: 'Measured, not assumed', p: 'Every change ties to a number you can check: conversion, attribution, pipeline, revenue.' },
        { h: 'Bilingual by default', p: 'We work in English and French, with clients in France, Central Europe, the Gulf and worldwide.' },
      ],
    },
    proof: {
      title: 'Experience from',
      lede: 'We are a new studio, so instead of client logos, here is where our hands-on experience comes from.',
      roles: ['cozycozy', 'Bandai Namco', 'BluElement Technologies'],
      points: [
        'Mobile attribution validation and Google Ads conversion auditing',
        'Paid-efficiency diagnosis across channels',
        'B2B lead-to-won pipelines in Salesforce and Eloqua',
        'Salesforce CRM for a 4,500+ employee community',
        'Tableau reporting across web analytics, lead generation and CRM',
      ],
      workLink: 'See project write-ups',
    },
    team: {
      title: 'Who you work with',
      people: [
        {
          name: 'Raymond Abraham',
          role: 'Co-founder · CRM and marketing operations',
          bio: '4+ years across CRM strategy, marketing automation and B2B/B2C marketing operations. Focused on measurement: attribution, conversion tracking and pipeline reporting.',
        },
        {
          name: 'Ashwini Iangrai',
          role: 'Co-founder', // TODO: confirm role
          bio: 'Bio to come.', // TODO: add Ashwini's one-line bio
        },
      ],
    },
    faq: {
      title: 'Questions we get',
      items: [
        { q: 'Do you need access to our customer data?', a: 'No. The audit looks at how your systems are configured and connected: fields, flows, sync rules, dashboards. Read-only or screen-share access is enough, and we don’t export or keep customer records.' },
        { q: 'What does the audit cost and how long does it take?', a: `It starts at ${priceEn}, fixed and agreed before we start. It takes about two weeks from kick-off to the walkthrough call.` },
        { q: 'Which tools do you work with?', a: 'Hands-on: Salesforce, Oracle Eloqua, Pipedrive, Batch, Tableau, Snowflake, Google Analytics and Google Ads. If your stack is different, ask. Most problems sit in the logic between tools, not in one tool.' },
        { q: 'Do we have to sign a retainer after the audit?', a: 'No. The report is yours to act on, with us or without us.' },
        { q: 'Where are you based?', a: 'France. We work remotely with clients in France, Central Europe, the UAE and Saudi Arabia, and worldwide.' },
      ],
    },
    final: {
      title: 'Find out what your CRM is hiding',
      p: 'Book a short call. If an audit is the right first step, you get a fixed quote the same week.',
      cta: 'Book a call',
      alt: 'or email us',
    },
    footer: {
      tagline: 'CRM, retention and marketing operations.',
      legal: 'Legal notice',
      privacy: 'Privacy policy',
      rights: 'All rights reserved.',
    },
    audit: {
      title: 'The CRM audit',
      lede: 'A fixed-price review of the systems behind your leads and customers, with a ranked list of what to fix first.',
      price: `From ${priceEn}, fixed price`,
      duration: 'About two weeks',
      coversTitle: 'What we look at',
      covers: [
        { h: 'CRM', p: 'Objects, fields, lifecycle stages, ownership rules, duplicates and data hygiene.' },
        { h: 'Automation', p: 'Email and lifecycle flows, triggers, suppression logic, and which flows earn their keep.' },
        { h: 'Data flows', p: 'How forms, ads, product and sales tools sync, and where records get lost or mislabelled.' },
        { h: 'Reporting', p: 'Whether dashboards agree with the source systems, and whether attribution can be trusted.' },
      ],
      getTitle: 'What you get',
      get: [
        'A written report: what is set up, what is broken, what it costs you',
        'A ranked fix list, sized by effort and impact',
        'A walkthrough call with your team',
        'A quote for fixing it, which you are free to ignore',
      ],
      stepsTitle: 'How it runs',
      steps: [
        { h: 'Day 1: Kick-off', p: 'A 45-minute call on your goals, your stack and what feels off.' },
        { h: 'Days 2–8: Review', p: 'Read-only access or screen-share sessions. We audit your systems, not your data.' },
        { h: 'Days 9–10: Report', p: 'Report and fix list delivered, then a walkthrough call.' },
      ],
      whyTitle: 'Why this costs more than an email audit',
      why: 'Typical email-platform audits only check templates and flows. This one follows a lead from first touch to closed revenue, across CRM, automation, data and reporting, because that is where the money leaks.',
      cta: 'Book the kick-off call',
    },
    work: {
      title: 'Work',
      lede: 'Project write-ups: the problem, what we built, and the number that moved. Client names and figures stay confidential.',
      empty: 'First write-ups are on their way. In the meantime, ask us on a call about past projects.',
      repo: 'View the code',
      back: 'All work',
      updated: 'Updated',
    },
    insights: {
      title: 'Insights',
      lede: 'Short notes on CRM, retention and marketing operations.',
      read: 'Read',
      back: 'All insights',
      empty: 'No posts yet.',
    },
    contact: {
      title: 'Contact',
      lede: 'Tell us what is going on, or book a call directly.',
      name: 'Name',
      email: 'Work email',
      company: 'Company',
      message: 'What is going on?',
      send: 'Send',
      sending: 'Sending…',
      ok: 'Thanks. We reply within one working day.',
      err: 'Something went wrong. Please email us instead.',
      bookTitle: 'Book a call',
      emailUs: 'Prefer email?',
      consent: 'We use your details only to reply. See the privacy policy.',
    },
  },

  fr: {
    meta: {
      title: 'Dash Studios : CRM, rétention et marketing ops',
      description:
        'Dash Studios audite, corrige et pilote vos systèmes CRM, rétention et marketing ops. Commencez par un audit CRM à prix fixe.',
    },
    nav: { audit: 'Audit CRM', work: 'Réalisations', insights: 'Articles', contact: 'Contact', cta: 'Réserver l’audit' },
    hero: {
      eyebrow: 'CRM · Rétention · Marketing ops',
      title: 'Votre CRM devrait vous dire ce qui marche. La plupart n’y arrivent pas.',
      lede:
        'Nous auditons, corrigeons et pilotons les systèmes derrière vos leads et vos clients : CRM, automatisation, données et reporting. Commencez par un audit à prix fixe et une liste claire des priorités.',
      primary: `Audit CRM dès ${priceFr}`,
      secondary: 'Notre méthode',
    },
    problem: {
      title: 'Là où ça coince, en général',
      items: [
        { h: 'Des leads se perdent entre les outils', p: 'Formulaires, CRM et équipe commerciale ne s’accordent pas sur ce qu’est un lead, et plus personne ne croit aux chiffres du funnel.' },
        { h: 'L’automatisation tourne seule', p: 'Des scénarios créés il y a des années envoient encore, sans que personne ne sache lesquels rapportent.' },
        { h: 'Les reportings divergent', p: 'Marketing, ventes et finance ont chacun leur version des chiffres, et les réunions servent à les réconcilier.' },
        { h: 'La rétention passe après', p: 'Le budget part en acquisition pendant que vos clients actuels s’éloignent sans que personne ne le mesure.' },
      ],
    },
    ladder: {
      title: 'Une porte d’entrée claire, puis seulement ce dont vous avez besoin',
      lede: 'La plupart des agences finissent par « contactez-nous ». Nous commençons par une première étape définie, à prix fixe.',
      steps: [
        { n: '01', h: 'Audit', tag: `Prix fixe, dès ${priceFr}`, p: 'Deux semaines dans votre CRM, vos automatisations, vos flux de données et vos reportings. Vous recevez un rapport écrit et une liste de corrections priorisée.' },
        { n: '02', h: 'Accompagnement', tag: 'Mensuel', p: 'Nous corrigeons ce que l’audit a révélé, par ordre de priorité, et rendons compte de ce qui a changé.' },
        { n: '03', h: 'Refonte', tag: 'Projet', p: 'Quand rafistoler coûte plus cher que remplacer, nous repensons et reconstruisons le système.' },
        { n: '04', h: 'Accompagnement', tag: 'Mensuel', p: 'Nous pilotons et améliorons le nouveau système pour qu’il continue de rapporter après le lancement.' },
      ],
      link: 'Le contenu de l’audit',
    },
    how: {
      title: 'Notre méthode',
      items: [
        { h: 'Mieux qu’un recrutement', p: 'Nous arrivons, faisons le travail et repartons. Pas de mois d’intégration, pas de coûts cachés, pas de jours creux.' },
        { h: 'Vos systèmes, pas vos données', p: 'Nous examinons la configuration et les connexions. Nous n’avons pas besoin d’exporter ni de conserver vos fichiers clients.' },
        { h: 'Mesuré, pas supposé', p: 'Chaque changement se rattache à un chiffre vérifiable : conversion, attribution, pipeline, chiffre d’affaires.' },
        { h: 'Bilingue par défaut', p: 'Nous travaillons en français et en anglais, avec des clients en France, en Europe centrale, dans le Golfe et partout ailleurs.' },
      ],
    },
    proof: {
      title: 'Notre expérience',
      lede: 'Nous sommes un studio récent : plutôt que des logos clients, voici d’où vient notre expérience de terrain.',
      roles: ['cozycozy', 'Bandai Namco', 'BluElement Technologies'],
      points: [
        'Validation de l’attribution mobile et audit des conversions Google Ads',
        'Diagnostic de l’efficacité des dépenses payantes, tous canaux',
        'Pipelines B2B du lead à la signature dans Salesforce et Eloqua',
        'CRM Salesforce pour une communauté de plus de 4 500 salariés',
        'Reporting Tableau sur l’analytics web, la génération de leads et le CRM',
      ],
      workLink: 'Voir les études de cas',
    },
    team: {
      title: 'Avec qui vous travaillez',
      people: [
        {
          name: 'Raymond Abraham',
          role: 'Cofondateur · CRM et marketing ops',
          bio: 'Plus de 4 ans en stratégie CRM, automatisation marketing et marketing ops B2B/B2C. Spécialisé dans la mesure : attribution, suivi des conversions et reporting du pipeline.',
        },
        {
          name: 'Ashwini Iangrai',
          role: 'Cofondatrice', // TODO: confirm role
          bio: 'Présentation à venir.', // TODO
        },
      ],
    },
    faq: {
      title: 'Les questions qu’on nous pose',
      items: [
        { q: 'Avez-vous besoin d’accéder à nos données clients ?', a: 'Non. L’audit porte sur la configuration et les connexions de vos systèmes : champs, scénarios, règles de synchronisation, tableaux de bord. Un accès en lecture seule ou un partage d’écran suffit, et nous n’exportons ni ne conservons aucune donnée client.' },
        { q: 'Combien coûte l’audit et combien de temps dure-t-il ?', a: `À partir de ${priceFr}, prix fixe convenu avant de commencer. Comptez environ deux semaines entre le lancement et la restitution.` },
        { q: 'Avec quels outils travaillez-vous ?', a: 'En pratique : Salesforce, Oracle Eloqua, Pipedrive, Batch, Tableau, Snowflake, Google Analytics et Google Ads. Votre stack est différente ? Demandez-nous : la plupart des problèmes se situent dans la logique entre les outils, pas dans un outil précis.' },
        { q: 'Faut-il signer un accompagnement après l’audit ?', a: 'Non. Le rapport vous appartient, que vous agissiez avec nous ou sans nous.' },
        { q: 'Où êtes-vous basés ?', a: 'En France. Nous travaillons à distance avec des clients en France, en Europe centrale, aux Émirats, en Arabie saoudite et partout ailleurs.' },
      ],
    },
    final: {
      title: 'Découvrez ce que votre CRM vous cache',
      p: 'Réservez un court appel. Si l’audit est la bonne première étape, vous recevez un devis ferme dans la semaine.',
      cta: 'Réserver un appel',
      alt: 'ou écrivez-nous',
    },
    footer: {
      tagline: 'CRM, rétention et marketing ops.',
      legal: 'Mentions légales',
      privacy: 'Politique de confidentialité',
      rights: 'Tous droits réservés.',
    },
    audit: {
      title: 'L’audit CRM',
      lede: 'Une revue à prix fixe des systèmes derrière vos leads et vos clients, avec la liste priorisée de ce qu’il faut corriger en premier.',
      price: `Dès ${priceFr}, prix fixe`,
      duration: 'Environ deux semaines',
      coversTitle: 'Ce que nous examinons',
      covers: [
        { h: 'CRM', p: 'Objets, champs, étapes du cycle de vie, règles d’attribution, doublons et qualité des données.' },
        { h: 'Automatisation', p: 'Scénarios email et cycle de vie, déclencheurs, règles d’exclusion, et lesquels rapportent vraiment.' },
        { h: 'Flux de données', p: 'Synchronisation entre formulaires, publicité, produit et outils commerciaux, et où les fiches se perdent ou sont mal qualifiées.' },
        { h: 'Reporting', p: 'Vos tableaux de bord concordent-ils avec les sources ? Peut-on se fier à l’attribution ?' },
      ],
      getTitle: 'Ce que vous recevez',
      get: [
        'Un rapport écrit : ce qui est en place, ce qui ne marche pas, ce que ça vous coûte',
        'Une liste de corrections priorisée selon l’effort et l’impact',
        'Une restitution avec votre équipe',
        'Un devis pour les corrections, sans aucune obligation',
      ],
      stepsTitle: 'Déroulé',
      steps: [
        { h: 'Jour 1 : lancement', p: 'Un appel de 45 minutes sur vos objectifs, votre stack et ce qui vous semble anormal.' },
        { h: 'Jours 2 à 8 : revue', p: 'Accès en lecture seule ou sessions en partage d’écran. Nous auditons vos systèmes, pas vos données.' },
        { h: 'Jours 9 et 10 : rapport', p: 'Remise du rapport et de la liste de corrections, puis restitution.' },
      ],
      whyTitle: 'Pourquoi plus cher qu’un audit emailing',
      why: 'Un audit de plateforme emailing classique vérifie les templates et les scénarios. Celui-ci suit un lead du premier contact jusqu’au chiffre d’affaires signé, à travers CRM, automatisation, données et reporting, car c’est là que l’argent se perd.',
      cta: 'Réserver l’appel de lancement',
    },
    work: {
      title: 'Réalisations',
      lede: 'Études de cas : le problème, ce que nous avons construit et le chiffre qui a bougé. Les noms et chiffres clients restent confidentiels.',
      empty: 'Les premières études de cas arrivent. En attendant, interrogez-nous sur nos projets passés lors d’un appel.',
      repo: 'Voir le code',
      back: 'Toutes les réalisations',
      updated: 'Mis à jour le',
    },
    insights: {
      title: 'Articles',
      lede: 'Notes courtes sur le CRM, la rétention et le marketing ops.',
      read: 'Lire',
      back: 'Tous les articles',
      empty: 'Aucun article pour le moment.',
    },
    contact: {
      title: 'Contact',
      lede: 'Expliquez-nous la situation, ou réservez directement un appel.',
      name: 'Nom',
      email: 'Email professionnel',
      company: 'Entreprise',
      message: 'Que se passe-t-il ?',
      send: 'Envoyer',
      sending: 'Envoi…',
      ok: 'Merci. Nous répondons sous un jour ouvré.',
      err: 'Une erreur est survenue. Écrivez-nous directement par email.',
      bookTitle: 'Réserver un appel',
      emailUs: 'Vous préférez l’email ?',
      consent: 'Vos informations servent uniquement à vous répondre. Voir la politique de confidentialité.',
    },
  },
} as const;

export type Copy = (typeof copy)['en'];

/** Path helper: '/audit' → '/fr/audit' for French. */
export function href(lang: Lang, path: string): string {
  const clean = path === '/' ? '' : path;
  return lang === 'en' ? clean || '/' : `/fr${clean}`;
}

/** Same page in the other language. */
export function altPath(lang: Lang, pathname: string): string {
  const bare = pathname.replace(/^\/fr(?=\/|$)/, '') || '/';
  return lang === 'en' ? href('fr', bare) : bare;
}

/** Legal page slugs differ by language. */
export const legalSlug = {
  en: { legal: '/legal-notice', privacy: '/privacy' },
  fr: { legal: '/mentions-legales', privacy: '/confidentialite' },
} as const;
