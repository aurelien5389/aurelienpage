---
slug: "/blog/mesurer-visibilite-geo"
title: "Savoir si votre site est cité par les IA : la méthode"
meta-description: "Aucun outil officiel ne montre les citations dans ChatGPT ou Perplexity. La méthode pas à pas : questions, IA à interroger, relevé et limites."
---

# Comment savoir si mon site est cité par les IA ?

C'est la première question que l'on me pose sur le GEO : « Comment je sais si ça marche ? » En SEO, la Search Console montre les positions. Pour ChatGPT ou Perplexity, il n'y a rien à ouvrir. Aucun éditeur ne fournit aux sites un relevé des réponses qui les citent.

**En bref :** pour savoir si votre site est cité par les IA, posez-leur les questions de vos clients et notez les sources citées. Prenez 10 questions et 3 IA (ChatGPT, Perplexity, Gemini), relevez qui est cité, puis refaites le même relevé chaque mois. Les réponses varient d'un jour à l'autre : un relevé montre une tendance, pas une garantie.

## Quelles questions poser aux IA ?

Celles de vos clients, pas vos mots-clés. C'est l'étape qui fait la valeur de tout le relevé. Commencez par **10 questions**, puis montez à 20 ou 30 quand la méthode est rodée.

### Partir des demandes que vous recevez

Relisez vos derniers mails, appels et devis. Notez les questions posées avant l'achat, en couvrant les étapes de décision :

- **comprendre** un sujet (« qu'est-ce que… ») ;
- **comparer** (« quelle différence entre… ») ;
- **choisir** (« quel prestataire pour… ») ;
- **budgéter** (« combien coûte… »).

Pour chaque question, notez la **page de votre site qui devrait être citée**. Si aucune page ne convient, notez-le aussi : c'est déjà un résultat.

### Formuler comme un client, ville comprise

Écrivez une phrase complète, comme votre client la taperait : « Quel consultant SEO choisir à Laval ? » plutôt que « consultant SEO Laval ». Je suis une question très proche pour ma propre page [consultant SEO à Laval](/consultant-seo-laval). Si vous travaillez sur une zone, mettez la ville dans la question. Puis **gelez la liste** : changer les questions d'un mois sur l'autre rend toute comparaison impossible. Ajoutez-en, mais gardez le socle.

## Quelles IA interroger, et comment ?

Commencez par **ChatGPT, Perplexity et Gemini**. Ajoutez ensuite Claude et les AI Overviews de Google : faites la recherche dans Google et notez si un résumé IA apparaît et qui il cite.

Posez toutes les questions dans les mêmes conditions : une session neuve, sans historique, le même mode à chaque relevé. Posez chaque question **deux fois** : les réponses varient d'une fois à l'autre, et deux passages donnent une image plus stable.

### Vérifier que la recherche web s'est déclenchée

C'est le point qui évite les fausses alertes. Une IA ne cite des sources que si elle a cherché sur le web. ChatGPT décide de chercher selon la question, peut la réécrire en plusieurs requêtes et tenir compte de la localisation de l'utilisateur ([Aide OpenAI](https://help.openai.com/en/articles/9237897-chatgpt-search)). Claude décide lui aussi de lancer ou non une recherche, et cite alors ses sources ([Anthropic](https://platform.claude.com/docs/en/agents-and-tools/tool-use/web-search-tool)).

Si la réponse n'affiche aucune source, l'IA a répondu de mémoire : votre absence ne dit rien de votre site. Notez-le, et ne comptez pas cette réponse.

## Comment noter les réponses ?

Dans un tableau, une ligne par question et par IA. Enregistrez la **réponse complète** et ses sources, pas seulement « cité » ou « pas cité » : le contexte compte. Être cité dans une liste de prestataires à éviter n'est pas une victoire. Et une citation de votre page d'accueil n'est pas une citation de votre page de tarifs.

### Le tableau : question, IA, date, cité ou non, sources citées

**[Télécharger le modèle de relevé (CSV, séparateur point-virgule)](/ressources/modele-releve-geo.csv)**. Il s'ouvre dans Excel, LibreOffice ou Google Sheets (Fichier, Importer). Onze colonnes :

| Colonne | Ce que vous notez | Exemple de valeur |
|---|---|---|
| date | Le jour du relevé, au format AAAA-MM-JJ | |
| question | Le texte exact posé, sans le reformuler d'un mois à l'autre | Combien coûte un audit SEO ? |
| famille | Choix d'un prestataire, prix, comparaison ou définition | prix |
| page_cible | La page de votre site qui devrait être citée | https://votre-site.fr/tarifs |
| ia | ChatGPT, Perplexity, Claude, Gemini ou AI Overviews | Perplexity |
| recherche_web | La réponse affiche-t-elle des sources ? | oui |
| cite | Votre site figure-t-il parmi les sources ? | non |
| page_citee | L'adresse de votre page reprise, si cite vaut oui | |
| sites_cites | Les autres sources affichées | annuaire-pro.fr, comparatif.fr |
| concurrents_nommes | Les marques recommandées dans la réponse | |
| remarque | Ce qui vous frappe : erreur sur vos prix, ancienne offre citée | |

Pour 10 questions et trois IA, comptez une à deux heures par relevé. Le premier est le plus long ; les suivants vont plus vite, parce que la liste et le tableau sont prêts.

Quand le relevé revient chaque mois sur beaucoup de questions, un outil fait gagner du temps. J'ai construit **Balise** pour cela : il pose la même liste de questions aux IA, enregistre les réponses et leurs sources, et calcule la part de voix. L'intérêt n'est pas l'automatisation en soi : c'est de répéter exactement la même mesure. Pour démarrer, le tableau suffit.

## Que mesure un relevé, et quelles sont ses limites ?

Un relevé mesure votre **part de voix** : la proportion de réponses qui citent votre site, sur votre liste de questions. Elle se calcule sur les seules réponses qui affichent des sources :

**part de voix = lignes où cite vaut « oui » ÷ lignes où recherche_web vaut « oui »**

Dans le tableur, avec les colonnes du modèle (G pour cite, F pour recherche_web) :

```
=NB.SI.ENS(G:G;"oui";F:F;"oui")/NB.SI(F:F;"oui")
```

Calculez-la au total, puis par IA et par famille de questions. Définition détaillée dans [qu'est-ce que la part de voix dans les IA](/reponses/part-de-voix-dans-les-ia). Trois signaux la complètent :

| Indicateur | Ce qu'il mesure | Où le trouver | Limite |
|---|---|---|---|
| Part de voix | Proportion de réponses qui vous citent | Votre relevé | Dépend de la liste de questions |
| Sites cités à votre place | Qui occupe les réponses où vous êtes absent | Le même relevé | Cité n'est pas recommandé : relire en contexte |
| Taux de clic | Impressions stables et clics en baisse sur une requête | Search Console, rapport Performances | Ouvrez aussi le rapport sur l'IA générative |
| Visites venues des IA | Clics depuis chatgpt.com, perplexity.ai… | GA4, canal « Assistant IA » | Ne montre que les citations cliquées |

Les limites sont réelles, et il faut les connaître avant de lire les chiffres :

- **Les réponses varient.** La même question, posée deux fois, ne donne pas toujours les mêmes sources. OpenAI précise que le placement dans les réponses n'est pas garanti ([Aide OpenAI](https://help.openai.com/en/articles/9237897-chatgpt-search)).
- **Les réponses sont personnalisées.** La localisation et l'historique de l'utilisateur peuvent changer la réponse. Votre relevé montre ce que vous voyez, pas ce que voit chaque client.
- **Les données officielles sont partielles.** La Search Console propose désormais un rapport sur l'IA générative, avec les clics et les impressions de vos pages dans les AI Overviews et le mode IA ([aide Google](https://support.google.com/webmasters/answer/16984139?hl=fr)). Bing Webmaster Tools montre les pages citées par Copilot. ChatGPT, Claude et Perplexity ne fournissent pas de tableau de bord aux sites qu'ils citent. Pour automatiser le relevé, voyez [le comparatif des outils GEO](/blog/outils-geo).

C'est pourquoi une capture d'écran isolée ne prouve rien. Seule une mesure répétée, avec la même méthode, montre une évolution. La recherche le confirme : les auteurs de l'étude qui a nommé le GEO mesurent la visibilité sur de nombreuses requêtes, et observent des effets qui varient selon les domaines ([Aggarwal et al., KDD 2024](https://arxiv.org/abs/2311.09735)).

## Comment voir les visites venues des IA dans Google Analytics 4 ?

Dans **Rapports, Acquisition, Acquisition de trafic**, regardez le canal **« Assistant IA »**. Google y range les visites venues d'assistants comme ChatGPT, Gemini, Deepseek, Copilot ou Grok ([Google Analytics](https://support.google.com/analytics/answer/9756891?hl=fr)). Ajoutez la dimension **Source de session** pour séparer les assistants, et la **page de destination** pour voir quelles pages ils envoient.

Ce canal ne compte pas tout :

- **Les AI Overviews et le AI Mode de Google** en sont exclus. Ces visites restent dans la recherche naturelle de Google.
- **Les visites sans référent** (lien copié, ouvert depuis une application) tombent en accès direct.
- **Les assistants absents de la liste de Google** tombent en général dans les sites référents. Google ne publie pas cette liste en entier.

Pour tout regrouper, créez un **groupe de canaux personnalisé** (Administration, Affichage des données, Groupes de canaux) avec un canal « IA » dont la condition porte sur la source : chatgpt, perplexity, claude, gemini, copilot. Placez-le **avant le canal Site référent** : Google applique le premier canal dont la visite remplit les conditions ([Google Analytics](https://support.google.com/analytics/answer/13051316?hl=fr)). Ce que j'observe sur les sites que je gère : les liens cités par ChatGPT arrivent souvent avec un paramètre utm_source=chatgpt.com, ce qui aide à les retrouver même sans référent.

## Et si votre site n'est jamais cité ?

Vérifiez d'abord l'accès, puis analysez ceux qui sont cités à votre place.

**L'accès, en premier**, parce qu'un blocage technique annule tout le reste :

- **Les robots de recherche des IA** : OAI-SearchBot pour ChatGPT (un site qui le bloque n'apparaît pas dans les réponses de recherche, sauf comme simple lien, selon [OpenAI](https://developers.openai.com/api/docs/bots)), PerplexityBot pour Perplexity ([Perplexity](https://docs.perplexity.ai/guides/bots)), Claude-SearchBot pour Claude ([Anthropic](https://support.claude.com/en/articles/8896518-does-anthropic-crawl-data-from-the-web-and-how-can-site-owners-block-the-crawler)). Lisez le robots.txt, puis demandez à votre hébergeur si un pare-feu filtre ces visiteurs. Ce que j'observe : le blocage vient plus souvent du pare-feu que du robots.txt. Détails dans [quels robots d'IA explorent mon site](/reponses/robots-ia-faut-il-les-bloquer).
- **L'indexation dans Google et dans Bing** : Google demande qu'une page soit indexée et éligible à un extrait pour apparaître dans les AI Overviews, sans garantie d'affichage ([Google Search Central](https://developers.google.com/search/docs/appearance/ai-features)). ChatGPT s'appuie sur des fournisseurs de recherche tiers : vérifiez aussi Bing Webmaster Tools, qui importe les sites déjà vérifiés dans la Search Console ([Bing](https://blogs.bing.com/webmaster/september-2019/Import-sites-from-Search-Console-to-Bing-Webmaster-Tools)).
- **Le texte dans le HTML** envoyé par le serveur, pas seulement après exécution d'un script.

**Ensuite, les pages citées à votre place.** Pour chaque question où vous êtes absent, ouvrez-les et comparez : répondent-elles plus directement ? Citent-elles des sources primaires ? Montrent-elles un auteur et une date de mise à jour ? Le site cité est-il un tiers (comparatif, annuaire, média) ? Si oui, la solution est souvent d'y figurer, pas de réécrire votre page.

Classez chaque écart selon son effet et son coût :

1. **Blocages techniques** : robot refusé, page non indexée, texte chargé par script. À corriger en premier.
2. **Pages manquantes** : une question sans page adaptée. Créez une page qui y répond directement.
3. **Pages à reprendre** : réponse en tête, intertitres en questions, sources, auteur, date. Voir [comment rédiger un contenu que les IA reprennent](/blog/structurer-contenu-geo).
4. **Présence sur les sites tiers** : demandez à figurer dans les comparatifs et annuaires que les IA citent.

Ce diagnostic dit quoi corriger, page par page. Il ne garantit pas de citation : personne ne contrôle les réponses d'une IA. Il retire les obstacles, puis le relevé suivant montre l'effet.

## Questions fréquentes

**Existe-t-il un outil officiel pour savoir si mon site est cité par les IA ?**
En partie. La Search Console a un rapport sur l'IA générative, qui montre les clics et les impressions de vos pages dans les AI Overviews et le mode IA de Google. OpenAI, Perplexity et Anthropic ne fournissent pas de tableau de bord aux sites qu'ils citent. Pour ces IA, la mesure repose sur vos propres relevés, répétés avec la même méthode.

**Un relevé garantit-il d'être cité ?**
Non. Un relevé constate ce que les IA répondent à une date donnée. Il montre où vous êtes absent et qui est cité à votre place, ce qui dit quoi corriger. Mais aucune action ne garantit une citation : OpenAI précise lui-même que le placement dans les réponses n'est pas garanti.

**Combien de questions faut-il suivre ?**
Dix pour commencer, puis vingt à trente quand la méthode est rodée. Couvrez vos offres et les étapes de décision de vos clients : comprendre, comparer, choisir, budgéter. Ce qui compte, c'est de garder la même liste d'un mois sur l'autre, sinon aucune comparaison n'est possible.

**À quelle fréquence refaire le relevé ?**
Chaque mois, dans les mêmes conditions, sur les mêmes IA. Les réponses varient d'une fois à l'autre : une mesure isolée ne prouve rien, c'est l'évolution sur plusieurs relevés qui compte.

**Faut-il un outil payant pour savoir si mon site est cité ?**
Non pour commencer : un tableur et le modèle de relevé de cette page suffisent. Un outil devient utile quand vous refaites le relevé chaque mois sur beaucoup de questions et plusieurs IA. Quel que soit l'outil, gardez la même liste et la même méthode.

**Le canal « Assistant IA » de GA4 compte-t-il les clics venus des AI Overviews ?**
Non. Google exclut les AI Overviews et le AI Mode de ce canal : ces visites restent dans la recherche naturelle de Google. Pour savoir si un résumé IA vous cite, il faut faire la recherche dans Google et le relever.

## Sources

- [Google Search Central : fonctionnalités IA et votre site web](https://developers.google.com/search/docs/appearance/ai-features)
- [Aide OpenAI : rechercher sur le web avec ChatGPT](https://help.openai.com/en/articles/9237897-chatgpt-search)
- [OpenAI : robots et user-agents](https://developers.openai.com/api/docs/bots)
- [Anthropic : outil de recherche web de Claude](https://platform.claude.com/docs/en/agents-and-tools/tool-use/web-search-tool)
- [Anthropic : robots de Claude et blocage](https://support.claude.com/en/articles/8896518-does-anthropic-crawl-data-from-the-web-and-how-can-site-owners-block-the-crawler)
- [Perplexity : robots](https://docs.perplexity.ai/guides/bots)
- [Aggarwal et al., « GEO: Generative Engine Optimization », KDD 2024 (texte sur arXiv)](https://arxiv.org/abs/2311.09735)
- [Bing Webmaster Blog : importer ses sites depuis la Search Console](https://blogs.bing.com/webmaster/september-2019/Import-sites-from-Search-Console-to-Bing-Webmaster-Tools)
- [Aide Google Analytics : groupe de canaux par défaut](https://support.google.com/analytics/answer/9756891?hl=fr)
- [Aide Google Analytics : groupes de canaux personnalisés](https://support.google.com/analytics/answer/13051316?hl=fr)

Si vous préférez un relevé complet, avec l'analyse des pages citées à votre place et un plan d'action, c'est l'objet de mon [audit SEO et GEO](/prestations/audit-geo). Pour un accompagnement dans la durée, voyez ma page [consultant SEO et GEO](/prestations/consultant-seo-geo). Le premier échange est un diagnostic offert de 30 minutes.
