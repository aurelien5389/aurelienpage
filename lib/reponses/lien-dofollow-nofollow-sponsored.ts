import type { Lien, Reponse } from './types'
import { S } from './sources'

// Refonte 2027, dossier « Netlinking et citations ».
// Sources ouvertes et vérifiées le 02/12/2026 : page Google sur les liens sortants,
// règles relatives au spam, billet Google du 10/09/2019 sur l'évolution de nofollow.
const GOOGLE_LIENS: Lien = {
  href: 'https://developers.google.com/search/docs/crawling-indexing/qualify-outbound-links',
  label: 'Google Search Central : qualifier ses liens sortants (sponsored, ugc, nofollow)',
}
const GOOGLE_NOFOLLOW_2019: Lien = {
  href: 'https://developers.google.com/search/blog/2019/09/evolving-nofollow-new-ways-to-identify',
  label: 'Google Search Central, blog : « Evolving "nofollow" » (septembre 2019)',
}

const r: Reponse = {
  slug: 'lien-dofollow-nofollow-sponsored',
  question: 'Quelle différence entre un lien dofollow, nofollow et sponsored ?',
  theme: 'Robots et technique',
  titre: 'Lien dofollow, nofollow, sponsored, ugc : quelle différence ?',
  metaDescription:
    "Un lien sans attribut, nofollow, sponsored ou ugc : ce que chacun signale à Google, comment Google les traite depuis 2019 et lequel utiliser pour un lien payé.",
  reponse:
    "Un lien **« dofollow »** est un lien normal, sans attribut : le terme n'est pas officiel. **rel=\"nofollow\"** demande à Google de ne pas associer votre site à la page liée. **rel=\"sponsored\"** signale un lien payé, **rel=\"ugc\"** un lien posté par un utilisateur. Google traite ces trois valeurs comme des indices, pas comme des ordres.",
  sections: [
    {
      h2: 'Que signifie chaque attribut ?',
      corps: `Chaque valeur de l'attribut rel décrit la nature du lien. Google en reconnaît trois ([Google Search Central](${GOOGLE_LIENS.href})) :

- **rel="sponsored"** : pour les publicités et les placements payés, c'est-à-dire les liens payés.
- **rel="ugc"** : pour les liens publiés par les utilisateurs, comme les commentaires et les messages de forum.
- **rel="nofollow"** : quand les deux autres ne s'appliquent pas et que vous ne voulez pas que Google associe votre site à la page liée, ni qu'il l'explore depuis votre site.

Un lien **sans attribut** est un lien éditorial ordinaire. Le mot « dofollow » vient du métier : la documentation de Google ne l'emploie pas, et aucune valeur rel="dofollow" n'existe. Vous pouvez aussi combiner plusieurs valeurs, par exemple rel="ugc nofollow".`,
    },
    {
      h2: 'Comment Google traite-t-il ces liens ?',
      corps: `Comme des indices, pris en compte avec d'autres signaux. Avant septembre 2019, Google ignorait les liens nofollow pour le classement. Il a alors annoncé sponsored et ugc, et indiqué que les trois valeurs deviennent des indices pour le classement. Pour l'exploration et l'indexation, nofollow est devenu un indice en mars 2020 ([Google Search Central, 2019](${GOOGLE_NOFOLLOW_2019.href})).

Concrètement, Google ne suit généralement pas ces liens. La page liée peut quand même être trouvée par un sitemap ou par des liens d'autres sites ([Google Search Central](${GOOGLE_LIENS.href})). Vos anciens liens nofollow n'ont pas à être modifiés.`,
    },
    {
      h2: 'Quel attribut faut-il pour un lien payé ?',
      corps: `L'attribut sponsored. Google accepte encore nofollow pour un lien payé, mais il préfère sponsored ([Google Search Central](${GOOGLE_LIENS.href})).

L'enjeu est réel : Google classe l'achat ou la vente de liens destinés au classement parmi les pratiques de spam. Un lien publicitaire est accepté s'il porte rel="nofollow" ou rel="sponsored" ([Google Search Central](${S.googleSpam.href})). Les risques d'un lien acheté sans ce signalement sont détaillés dans [acheter des backlinks : les risques avec Google](/blog/acheter-backlinks-risques-google).

Pour savoir quels liens pointent vers votre site et avec quel attribut, commencez par un [audit de netlinking](/blog/audit-netlinking).`,
    },
  ],
  tableau: {
    titre: 'Les 4 cas de lien et leur usage',
    colonnes: ['Lien', 'Ce qu\'il signale', 'Quand l\'utiliser', 'Traitement par Google'],
    lignes: [
      ['Sans attribut (« dofollow »)', 'Un lien éditorial ordinaire', 'Vous recommandez la page liée, sans contrepartie', 'Suivi et pris en compte normalement'],
      ['rel="sponsored"', 'Un lien payé ou publicitaire', 'Publicité, partenariat rémunéré, article sponsorisé', 'Indice ; généralement pas suivi'],
      ['rel="ugc"', 'Un lien publié par un utilisateur', 'Commentaires, forums, avis', 'Indice ; généralement pas suivi'],
      ['rel="nofollow"', 'Pas d\'association avec la page liée', 'Quand sponsored et ugc ne s\'appliquent pas', 'Indice ; généralement pas suivi'],
    ],
  },
  sources: [GOOGLE_LIENS, S.googleSpam, GOOGLE_NOFOLLOW_2019],
  fiche: {
    href: '/netlinking-relations-presse',
    label: 'Netlinking : achat de liens et de citations pour les IA',
    texte:
      'Je choisis avec vous les sites, les ancres et les attributs des liens, et vous validez chaque article avant sa commande.',
  },
  faq: [
    {
      q: 'Un lien nofollow est-il inutile ?',
      a: "Non. Il apporte des visiteurs, fait connaître votre marque et Google peut s'en servir comme indice. Il ne transmet simplement pas le même signal qu'un lien éditorial sans attribut.",
    },
    {
      q: 'Faut-il mettre nofollow sur ses liens internes ?',
      a: "Non. Pour empêcher Google d'explorer une partie de votre propre site, Google recommande plutôt une règle disallow dans le fichier robots.txt.",
    },
    {
      q: 'Comment voir l\'attribut d\'un lien ?',
      a: "Faites un clic droit sur le lien, puis « Inspecter ». Le code de la balise a s'affiche : cherchez la mention rel. Si elle est absente, le lien n'a pas d'attribut.",
    },
  ],
  voirAussi: ['combien-coute-un-backlink', 'qu-est-ce-que-le-netlinking'],
  publie: '2026-12-02',
}

export default r
