---
slug: "/blog/structurer-contenu-geo"
title: "Comment rédiger un contenu que les IA reprennent ?"
meta-description: "Passages autonomes, réponse en tête, intertitres en questions, sources primaires, auteur identifié : la méthode pour écrire des pages que ChatGPT, Perplexity et Google citent."
---

# Comment rédiger un contenu que les IA reprennent ?

J'ai été journaliste web avant d'être consultant. On m'a appris à écrire une introduction qui installe le sujet, puis à dérouler. C'est une bonne règle pour un lecteur qui va jusqu'au bout. C'est une mauvaise règle pour une IA qui cherche, dans votre page, la phrase qui répond à une question précise.

**En bref :** une IA reprend des **passages**, pas des pages. Pour être repris, chaque section doit commencer par une phrase qui répond, se comprendre seule, s'appuyer sur des sources vérifiables et être signée par un auteur identifiable. La longueur importe peu ; la clarté et la précision, beaucoup.

## Comment une IA lit-elle votre page ?

Par morceaux, au service d'une question. Google explique que ses fonctionnalités IA peuvent lancer plusieurs recherches liées, sur des sous-thèmes, avant de composer une réponse : c'est le **query fan-out** ([Google Search Central](https://developers.google.com/search/docs/appearance/ai-features)). ChatGPT réécrit lui aussi la question en une ou plusieurs requêtes ciblées ([Aide OpenAI](https://help.openai.com/en/articles/9237897-chatgpt-search)).

Votre page n'est donc pas lue de haut en bas. Le moteur y cherche le paragraphe qui répond à **une** sous-question. Un passage qui commence par « Comme nous l'avons vu plus haut… » ne peut pas être repris : il dépend d'un contexte que l'IA n'a pas. Et l'extrait repris est court : chez Claude, le texte cité fait 150 caractères au plus ([Anthropic](https://platform.claude.com/docs/en/agents-and-tools/tool-use/web-search-tool)).

## Comment écrire un passage que l'IA peut citer ?

En répondant d'abord, en expliquant ensuite. Comparez :

> **Avant :** « La question de la longueur idéale est complexe. De nombreux facteurs entrent en jeu, et chaque article est différent… »

> **Après :** « Google n'a pas de nombre de mots préféré. Un article doit répondre complètement à sa question, puis s'arrêter. »

Le second paragraphe peut être repris tel quel. Trois règles pour y arriver :

1. **La première phrase répond.** Elle reprend les termes de la question et donne l'information principale.
2. **Le passage tient seul.** Pas de « ce point », « comme indiqué » ou « ci-dessus » : nommez les choses.
3. **Un passage, une idée.** Si un paragraphe répond à deux questions, coupez-le en deux.

## Comment organiser la page ?

Autour des questions de vos lecteurs. Quelques principes que j'applique sur chaque page :

- **Le titre pose la question**, et la réponse résumée arrive dans les deux ou trois premières phrases.
- **Les intertitres sont des questions** que se pose réellement votre lecteur : « Combien coûte… », « Quelle différence entre… », « Faut-il… ». « Notre approche » ou « Pourquoi nous choisir » ne répondent à rien.
- **Les comparaisons vont dans un tableau**, en vrai tableau HTML, pas en image.
- **Une FAQ visible** reprend les questions connexes, avec des réponses courtes.
- **Le texte important est dans le HTML** envoyé par le serveur, pas chargé par un script.

Sur la longueur, Google est clair : il n'a **pas de nombre de mots préféré** ([Google Search Central](https://developers.google.com/search/docs/fundamentals/creating-helpful-content)). Voir [combien de mots doit faire un article SEO](/redaction-web#longueur).

## Comment rendre le contenu digne de confiance ?

En montrant qui parle et d'où viennent les faits. Google invite à se demander s'il est évident pour le visiteur de savoir **qui a écrit** le contenu, et rappelle que la question la plus importante est de savoir s'il a été créé **d'abord pour aider les gens** ([Google Search Central](https://developers.google.com/search/docs/fundamentals/creating-helpful-content)).

Concrètement :

- **Chaque chiffre a une source primaire**, avec un lien : documentation de Google, de Bing, d'OpenAI, texte officiel. Sinon, pas de chiffre. Un pourcentage inventé « pour illustrer » finit toujours par être repris comme un fait, ce qui nuit à votre crédibilité.
- **Votre expérience est présentée comme telle** : « ce que j'observe sur les sites que je gère », sans chiffre que vous ne pourriez pas montrer.
- **L'auteur est identifié**, avec une présentation de son parcours, et la **date de mise à jour** est visible.
- **Votre présentation est la même partout** : nom, métier, ville, sur votre site, LinkedIn et les annuaires.

Si vous utilisez l'IA pour rédiger, relisez et vérifiez tout : Google rappelle que les textes générés peuvent contenir des erreurs et doivent être vérifiés avant publication ([Google Search Central](https://developers.google.com/search/docs/fundamentals/using-gen-ai-content)).

## Les données structurées aident-elles ?

À être compris, pas à être choisi. Google utilise les données structurées pour comprendre le contenu des pages ([Google Search Central](https://developers.google.com/search/docs/appearance/structured-data/intro-structured-data)), mais précise qu'aucune donnée structurée spéciale n'est nécessaire pour ses fonctionnalités IA ([Google Search Central](https://developers.google.com/search/docs/appearance/ai-features)). Balisez l'auteur, l'article et la FAQ visible, de façon cohérente avec le texte. Le détail est dans [les données structurées aident-elles à être cité par les IA](/reponses/donnees-structurees-ia).

## Quel gabarit de page utiliser ?

Celui-ci, que j'utilise pour les [réponses de ce site](/reponses). Copiez-le, remplacez les crochets, et gardez une page par question.

```
# [La question exacte, telle que vos clients la posent] ?

[Réponse directe en 40 à 60 mots. La première phrase répond.
Elle contient le fait principal : un prix, un délai, un oui ou un non,
une définition. Elle se comprend sans lire la suite.]

## [Première sous-question] ?

[Phrase-réponse en une ligne.] [Explication en 3 à 5 phrases,
avec un chiffre sourcé si possible (lien vers la source officielle).]

## [Deuxième sous-question] ?

[Phrase-réponse.] [Explication, ou liste numérotée si ce sont des étapes.]

## [Troisième sous-question, souvent : combien ça coûte ou combien de temps] ?

[Phrase-réponse avec le chiffre.] [Ce qui fait varier ce chiffre.]

| [Critère] | [Option A] | [Option B] |
|---|---|---|
| [Ligne 1] | [...] | [...] |

## [Titre de la FAQ : deux ou trois questions liées]

[Question liée, en gras, terminée par un point d'interrogation]
[Réponse en 2 phrases.]

## [Sources]

- [Nom de la source officielle](lien)

[Auteur : nom, fonction, lien vers sa page de présentation]
[Mis à jour : mois et année]
```

| Bloc | Rôle pour les IA | Erreur fréquente |
|---|---|---|
| Titre = la question | Correspond à la requête de l'utilisateur | Un titre de marque ou un jeu de mots |
| Réponse de 40 à 60 mots en tête | Le passage le plus facile à citer | Une introduction qui raconte avant de répondre |
| Intertitres en questions | Chaque section répond à une sous-question | Des intertitres vagues (« Nos atouts ») |
| Phrase-réponse sous chaque intertitre | L'extrait cité tient en une phrase | La réponse arrive au troisième paragraphe |
| Tableau | Compare ou énumère sans ambiguïté | Une comparaison noyée dans le texte |
| Sources liées | Rend la phrase vérifiable | Des chiffres sans origine |
| Auteur et date | Signale qui parle et si c'est à jour | Une page sans date, ou une date figée |
| FAQ | Couvre les variantes de la question | Des questions que personne ne pose |

Un exemple : pour la question « combien coûte un audit SEO ? », la réponse de tête de ce site tient en deux phrases, le prix puis ce qu'il comprend. Voyez la page : [combien coûte un audit SEO](/reponses/combien-coute-un-audit-seo). À éviter : « Le prix d'un audit SEO dépend de nombreux facteurs que nous allons détailler dans cet article. » Cette phrase ne répond à rien ; une IA ira chercher la réponse ailleurs.

## Que vérifier avant de publier ?

**Structure**
- Le titre pose une question, la réponse arrive dans les premières phrases.
- Chaque intertitre est une question, suivie d'une phrase-réponse.
- Chaque paragraphe se comprend seul.
- Les comparaisons sont dans un tableau HTML.

**Fiabilité**
- Chaque chiffre a une source primaire liée.
- L'expérience personnelle est signalée comme telle.
- Auteur identifié, date de mise à jour visible.

**Technique**
- Le contenu est dans le HTML rendu par le serveur.
- Les robots de recherche des IA accèdent à la page.
- Le balisage décrit uniquement ce qui est visible.
- La page est signalée à Google (Search Console) et à Bing ([IndexNow](https://www.indexnow.org/)).

Ces règles s'apprennent vite quand on les applique à ses propres pages. C'est le cœur de ma [formation SEO et GEO](/formation-seo), construite sur vos contenus. Si vous préférez que je reprenne vos pages avec ce gabarit, voyez la [rédaction web SEO](/redaction-web).
