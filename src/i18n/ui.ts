import type { Locale } from './config';

const fr = {
  languageTag: 'fr-FR',
  openGraphLocale: 'fr_FR',
  siteDescription: 'Le rendez-vous de la communauté qui fait évoluer le monde du travail.',
  accessibility: {
    homeLink: 'Modern Workplace Conference Paris, accueil',
    mobileNavigation: 'Navigation mobile',
    mainNavigation: 'Navigation principale',
    footerNavigation: 'Navigation de pied de page',
    informationNavigation: 'Informations',
    skipToContent: 'Aller au contenu',
  },
  navigation: [
    { label: 'La conférence', href: 'conference/' },
    { label: 'Agenda', href: 'agenda/' },
    { label: 'Intervenants', href: 'speakers/' },
    { label: 'Partenaires', href: 'sponsors/' },
    { label: 'Éditions précédentes', href: 'previous-editions/' },
  ],
  header: {
    menu: 'Menu',
    contact: 'Nous contacter',
  },
  hero: {
    eyebrow: 'UNE CONFÉRENCE PORTÉE PAR SA COMMUNAUTÉ · PARIS',
    titleStart: 'Le travail évolue',
    titleEnd: 'quand on avance ensemble.',
    description: 'Un lieu pour se rencontrer, échanger des idées et imaginer l’avenir du monde du travail. Bienvenue dans la communauté.',
    discoverConference: 'Découvrir la conférence',
    getToKnowUs: 'Faire connaissance',
    note: 'Imaginée par la communauté, pour la communauté.',
    artLine1: 'les idées',
    artLine2: 'rencontrent',
    artLine3: 'les gens.',
    artTagTop: 'ÉCHANGER & PARTAGER',
    artTagBottom: 'L’AVENIR SE CONSTRUIT ENSEMBLE',
    footerLine: 'LE MONDE DU TRAVAIL, ENSEMBLE',
    scrollLabel: 'DÉFILER POUR EXPLORER',
  },
  home: {
    introEyebrow: 'BONJOUR, LA COMMUNAUTÉ',
    introTitle: 'Les idées sont',
    introTitleEmphasis: 'faites pour circuler.',
    introLead: 'La technologie nous rassemble. La communauté nous fait avancer.',
    introDescription: 'Modern Workplace Conference Paris est un lieu de rencontre où les esprits curieux partagent leurs connaissances, découvrent d’autres points de vue et créent des liens.',
    aboutLink: 'En savoir plus sur MWCP',
    topicsEyebrow: 'CE QUI NOUS RASSEMBLE',
    topicsTitle: 'Des idées, un impact humain.',
    topicsDescription: 'Des échanges qui rapprochent la technologie de celles et ceux qui l’utilisent.',
    topicLabel: 'THÈME',
    topics: [
      { number: '01', title: 'Collaboration', text: 'Favoriser le travail en équipe et des échanges qui ont du sens.', icon: '✳' },
      { number: '02', title: 'IA et innovation', text: 'Explorer de nouvelles façons de travailler, avec discernement.', icon: '✴' },
      { number: '03', title: 'Sécurité et confiance', text: 'Créer un environnement où chacun et ses idées peuvent s’épanouir.', icon: '◇' },
      { number: '04', title: 'L’humain et la culture', text: 'Placer les personnes au cœur de chaque transformation.', icon: '◎' },
    ],
    topicsPlaceholder: 'Les thèmes présentés sont des exemples provisoires.',
    speakersEyebrow: 'LES PERSONNES DERRIÈRE LES IDÉES',
    speakersTitle: 'Des points de vue à partager.',
    speakersDescription: 'Découvrez les voix de la communauté qui nourrissent les échanges.',
    speakersLink: 'Découvrir les intervenant·es',
    speakersPlaceholder: 'Ces fiches sont fictives : aucun·e intervenant·e n’a encore été annoncé·e.',
    sponsorsEyebrow: 'LA COMMUNAUTÉ REND CE RENDEZ-VOUS POSSIBLE',
    sponsorsTitle: 'Ensemble, on va plus loin.',
    sponsorsDescription: 'Les rencontres prennent vie grâce au soutien de celles et ceux qui croient en la communauté.',
    sponsorsPlaceholder: 'Exemples fictifs : aucun partenaire n’a encore été annoncé.',
    sponsorsLink: 'Devenir partenaire',
  },
  callToAction: {
    eyebrow: 'ENSEMBLE, C’EST MIEUX',
    title: 'Votre place est',
    titleEmphasis: 'parmi nous.',
    description: 'Des esprits curieux, des points de vue variés et de belles conversations : c’est tout l’esprit de la communauté.',
    link: 'Rejoindre la conversation',
  },
  page: {
    backToHome: 'Retour à l’accueil',
  },
  cards: {
    sessionPlaceholder: 'EXEMPLE DE SESSION',
    speakerPlaceholder: 'INTERVENANT·E FICTIF·VE',
    sponsorPlaceholder: 'Exemple fictif',
  },
  footer: {
    title: 'Plus humains au travail.',
    titleEmphasis: 'Plus proches les uns des autres.',
    description: 'Un rendez-vous pour la communauté du monde du travail.',
    explore: 'À découvrir',
    information: 'Informations',
    codeOfConduct: 'Code de conduite',
    contact: 'Nous contacter',
    tagline: 'Fait pour la communauté, à Paris',
  },
};

export const ui: Record<Locale, typeof fr> = { fr };

export function getTranslations(locale: Locale) {
  return ui[locale];
}
