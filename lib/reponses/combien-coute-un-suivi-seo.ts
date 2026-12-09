import type { Reponse } from './types'
import { S } from './sources'
import { LANCEMENT, TVA } from '@/lib/fiche-commun'

// Refonte 2027, refonte/cocons-2027.md partie 4, page n° 1 (dossier « Tarifs et choix d'un consultant SEO »).
// Repères du marché : ceux de /cout-prestation-seo (_drafts/cout-prestation-seo.md), mêmes sources et mêmes dates.
const MALT = 'https://www.malt.fr/t/barometre-tarifs/marketing/consultant-seo'

const r: Reponse = {
  slug: 'combien-coute-un-suivi-seo',
  // Relevé Balise du 08/12/2026 : H1 aligné sur la question posée aux IA (sans ville)
  question: 'Combien coûte un consultant SEO par mois ?',
  theme: 'Tarifs',
  titre: 'Combien coûte un suivi SEO mensuel ?',
  metaDescription:
    "Mon suivi SEO coûte 390 € ou 790 € par mois, sans engagement. Ce que contient chaque niveau, ce qui fait varier le prix, et les repères du marché à Rennes.",
  reponse:
    "Chez moi, un **consultant SEO coûte 390 € par mois** pour un site vitrine local, ou **790 € par mois** pour un site plus grand ou un marché plus disputé, sans engagement. Chaque mois : travail sur votre site, relevé de ce que les IA disent de vous, compte rendu. TVA non applicable, article 293 B du CGI.",
  sections: [
    {
      h2: 'Que contient un suivi SEO à 390 € ou à 790 € par mois ?',
      corps: `Le suivi local couvre un site vitrine qui vise sa ville. Le suivi complet ajoute du volume, des liens locaux et un regard sur vos concurrents.

- **Suivi local, 390 € par mois** : fiche Google tenue à jour (2 publications par mois, photos, réponses aux avis), une page de service ou de ville créée ou réécrite chaque mois, contrôle technique mensuel et corrections simples, suivi de 15 recherches Google et de 5 questions posées aux IA, compte rendu écrit et appel de 30 minutes.
- **Suivi complet, 790 € par mois** : tout le suivi local, plus 2 contenus nouveaux et 2 pages améliorées par mois, 3 heures de travail technique, 40 recherches Google et 15 questions aux IA avec la part de voix, démarches pour obtenir des liens locaux, un point sur 3 concurrents chaque trimestre, un rendez-vous mensuel de 45 minutes et un tableau de bord.

Sans engagement, préavis d'un mois. Vous pouvez changer de niveau d'un mois sur l'autre. ${TVA} ${LANCEMENT}

Le détail des deux niveaux est sur la page [accompagnement SEO mensuel](/accompagnement-seo).`,
    },
    {
      h2: "Qu'est-ce qui fait varier le prix d'un suivi SEO ?",
      corps: `Le volume de travail fait chaque mois, bien plus que le nom de la formule. Trois choses le fixent :

1. **Les contenus produits** : nombre de pages créées ou reprises par mois.
2. **Le temps de technique** : un contrôle et des corrections simples, ou des heures de travail sur le site.
3. **Ce qui est suivi** : nombre de recherches Google, nombre de questions posées aux IA, concurrents observés.

La durée d'engagement joue aussi. Sur le marché, certaines offres baissent leur prix mensuel contre 6 ou 12 mois d'engagement. Les miens sont sans engagement, au même prix.

Ce qui n'est compris dans aucun de mes deux suivis : la refonte du site, la publicité, les outils payants à votre nom et l'achat de liens. L'achat d'articles sponsorisés est une offre à part, avec un prix d'articles payé directement par vous : voir [combien coûte un backlink ?](/reponses/combien-coute-un-backlink)`,
    },
    {
      h2: 'Combien coûte un suivi SEO sur le marché ?',
      corps: `Les prix mensuels publiés varient selon le volume de travail et la durée d'engagement. Le repère public le plus solide est le prix de la journée : un consultant SEO facture en moyenne 498 € par jour sur Malt pour 8 à 15 ans d'expérience ([baromètre des tarifs 2026 de Malt](${MALT}), consulté en décembre 2026).

Ces chiffres sont des bornes, pas un prix juste. Avant de comparer deux offres, demandez ce qui sera fait chaque mois, et par qui : un consultant seul ou une équipe ne travaillent pas de la même façon ([consultant SEO ou agence : comment choisir ?](/pourquoi-consultant-seo)). Les autres repères, audit et journée compris, sont réunis sur la page [tarif d'un consultant SEO](/cout-prestation-seo).`,
    },
    {
      h2: 'Faut-il un audit avant de commencer le suivi ?',
      corps: `Oui, ou au moins un relevé. Le suivi applique un plan : il faut d'abord savoir ce qui bloque et dans quel ordre agir. Le point de départ est l'**audit SEO et GEO à 790 €**, ou le **relevé de visibilité à 190 €** pour un site vitrine local. Le détail : [combien coûte un audit SEO ?](/reponses/combien-coute-un-audit-seo) La méthode complète est sur la page [consultant SEO et GEO](/prestations/consultant-seo-geo).

Google conseille de demander à tout prestataire ce qu'il fera, quels résultats il attend et dans quel délai, et met en garde contre ceux qui garantissent un classement ([Google Search Central](${S.googleSeo.href})). Je ne promets ni position ni délai. Je vous conseille 3 mois de suivi pour juger des premiers effets, sans vous y obliger.`,
    },
  ],
  tableau: {
    titre: "Mon suivi SEO mensuel en un coup d'œil",
    colonnes: ['', 'Suivi local', 'Suivi complet'],
    lignes: [
      ['Prix', '390 € par mois', '790 € par mois'],
      ['Pour qui', 'Site vitrine local', 'Site plus grand ou marché plus disputé'],
      ['Contenus', 'Une page créée ou réécrite par mois', 'La même page, plus 2 contenus nouveaux et 2 pages améliorées'],
      ['Suivi', '15 recherches Google, 5 questions aux IA', '40 recherches Google, 15 questions aux IA, part de voix'],
      ['Liens', 'Non compris', 'Démarches pour des liens locaux, sans achat'],
      ['Engagement', "Aucun, préavis d'un mois", "Aucun, préavis d'un mois"],
    ],
  },
  sources: [S.googleSeo, S.googleStarter],
  fiche: {
    href: '/accompagnement-seo',
    label: 'Accompagnement SEO mensuel',
    texte:
      'Suivi local à 390 € par mois, suivi complet à 790 € par mois, sans engagement. Pour choisir le niveau, réservez le **diagnostic offert de 30 minutes**.',
  },
  faq: [
    {
      q: 'Y a-t-il un engagement de durée ?',
      a: "Non. Le suivi se résilie avec un préavis d'un mois, sans pénalité, et vous pouvez changer de niveau d'un mois sur l'autre. Je vous conseille 3 mois pour juger des premiers effets, parce que Google et les IA mettent du temps à prendre en compte un changement. Voir [combien de temps pour voir les résultats du SEO ?](/reponses/combien-de-temps-resultats-seo)",
    },
    {
      q: "Le suivi SEO comprend-il l'achat de liens ?",
      a: "Non. Le suivi complet comprend des démarches pour obtenir des liens locaux (annuaires, partenaires, presse locale), sans rien acheter. L'achat d'articles sponsorisés est une offre à part, la [campagne liens et citations](/netlinking-relations-presse), et le prix des articles se paie directement à la plateforme ou au site.",
    },
    {
      q: 'Pourquoi le suivi local ne coûte-t-il que 390 € par mois ?',
      a: "Parce que je démarre à temps plein en 2027 : ce sont des tarifs de lancement, pour mes 10 premiers clients ou jusqu'au 31 mars 2027. Le contenu est écrit à l'avance (une page par mois, 15 recherches, 5 questions aux IA, compte rendu et appel). Comparez ce volume, pas seulement le prix.",
    },
    {
      q: 'Peut-on ajouter Google Ads au suivi SEO ?',
      a: "Oui. Les deux suivis s'additionnent au prix affiché, sans remise : par exemple 390 € pour le suivi SEO local et 290 € pour le suivi Google Ads, soit 680 € par mois d'honoraires. Le budget publicitaire est en plus, payé directement à Google.",
    },
  ],
  voirAussi: ['combien-coute-un-audit-seo', 'combien-de-temps-resultats-seo', 'combien-coute-un-audit-geo'],
  publie: '2026-12-02',
}

export default r
