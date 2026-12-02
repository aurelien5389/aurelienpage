---
slug: "/blog/mesurer-visibilite-geo"
title: "Comment mesurer la visibilité de sa marque dans les IA ?"
meta-description: "Pas de tableau de bord officiel pour les citations dans ChatGPT, Perplexity ou les AI Overviews. La méthode pour mesurer quand même : questions, relevés, part de voix, suivi."
---

# Comment mesurer la visibilité de sa marque dans les IA ?

C'est la première question que l'on me pose sur le GEO : « Comment je sais si ça marche ? » En SEO, la Search Console montre les positions. Pour ChatGPT ou Perplexity, il n'y a rien à ouvrir. Aucun éditeur ne fournit aux sites un relevé des réponses qui les citent.

**En bref :** on mesure la visibilité dans les IA en posant soi-même, à intervalles réguliers, une liste fixe de questions à ChatGPT, Perplexity, Gemini, Claude et Google, puis en relevant qui est cité. On en tire une **part de voix**, qu'on suit dans le temps et qu'on complète par deux signaux indirects : le taux de clic dans la Search Console et les visites venues des IA.

## Pourquoi les outils SEO habituels ne suffisent-ils pas ?

Parce que les citations n'y apparaissent pas. Google compte le trafic venu des AI Overviews et du AI Mode dans le rapport Performances de la Search Console, avec le reste de la recherche web, sans le distinguer ([Google Search Central](https://developers.google.com/search/docs/appearance/ai-features)). Vous voyez le clic, pas la citation qui l'a précédé.

Et les réponses changent. ChatGPT réécrit souvent la question en plusieurs requêtes, peut interroger des fournisseurs de recherche tiers et tenir compte de la localisation de l'utilisateur ([Aide OpenAI](https://help.openai.com/en/articles/9237897-chatgpt-search)). Une capture d'écran isolée ne prouve donc rien : seule une mesure répétée, avec la même méthode, permet de suivre une évolution.

## Quelles métriques suivre ?

Quatre, du plus direct au plus indirect.

1. **La part de voix** : la proportion de réponses qui citent votre marque ou votre site, sur votre liste de questions. Si vous êtes cité dans 12 réponses sur 40, elle est de 30 %. Calculez-la au total, par IA et par thème. Définition détaillée dans [qu'est-ce que la part de voix dans les IA](/reponses/part-de-voix-dans-les-ia).
2. **Les sites cités à votre place** : un concurrent, un annuaire, un média. C'est la liste de vos vrais rivaux dans les réponses, souvent différente de vos concurrents sur Google.
3. **Le taux de clic dans la Search Console** : une requête dont les impressions tiennent mais dont le taux de clic baisse signale souvent une réponse générée qui s'affiche au-dessus de vous.
4. **Les visites venues des IA** : dans votre outil d'analyse d'audience, les clics depuis chatgpt.com, perplexity.ai ou d'autres assistants. Dans Google Analytics 4, ils ont leur propre canal (voir plus bas).

| Indicateur | Ce qu'il mesure | Où le trouver | Limite |
|---|---|---|---|
| Part de voix | Proportion de réponses qui vous citent, sur votre liste de questions | Relevé manuel ou outil de relevé (Balise) | Dépend de la liste de questions |
| Sites cités à votre place | Qui occupe les réponses où vous êtes absent | Le même relevé | À relire en contexte : cité n'est pas recommandé |
| Taux de clic | Impressions stables et clics en baisse sur une requête | Search Console, rapport Performances | Google ne sépare pas le trafic des AI Overviews |
| Visites venues des IA | Clics depuis chatgpt.com, perplexity.ai… | GA4, canal « Assistant IA » | Ne montre que les citations cliquées |

## Comment construire la liste de questions ?

En partant de vos clients, pas de vos mots-clés. C'est l'étape qui détermine la valeur de toute la mesure. Visez **20 à 30 questions** pour commencer.

- **Couvrez les étapes de décision** : comprendre un sujet (« qu'est-ce que… »), comparer (« quelle différence entre… »), choisir (« quel prestataire pour… à Rennes »), budgéter (« combien coûte… »).
- **Notez la page qui devrait être citée** pour chaque question. Si aucune page de votre site ne convient, notez-le aussi : c'est déjà un résultat.
- **Formulez comme un client** : une phrase complète, pas une suite de mots-clés.
- **Classez par thème et par offre**, pour lire la part de voix là où elle compte commercialement.
- **Gelez la liste** : changer les questions d'un mois sur l'autre rend toute comparaison impossible. Ajoutez-en, mais gardez le socle.

## Comment organiser les relevés ?

Avec une routine simple et constante.

1. **Chaque mois**, posez toutes les questions aux mêmes IA, dans les mêmes conditions (recherche web activée pour ChatGPT, mode standard pour Perplexity), dans une session neuve, sans historique.
2. **Posez chaque question deux fois.** Les réponses varient d'une fois à l'autre ; deux passages donnent une image plus stable.
3. **Enregistrez la réponse complète** et ses sources, pas seulement « cité » ou « pas cité » : le contexte compte. Être cité dans une liste de prestataires à éviter n'est pas une victoire. Et une citation de votre page d'accueil n'est pas une citation de votre page tarifs.
4. **Relevez les AI Overviews à part** : faites la recherche dans Google et notez si un résumé IA apparaît et qui il cite.
5. **Calculez la part de voix** et comparez-la au mois précédent.
6. **Chaque trimestre**, relisez les pages citées à votre place : réponse plus directe, sources, auteur identifié, présence sur d'autres sites ? C'est ce qui donne votre plan d'action.

Pour 20 à 30 questions et cinq IA, comptez une demi-journée par relevé. Le premier est le plus long.

### Le modèle de relevé à télécharger

**[Télécharger le modèle de relevé (CSV, séparateur point-virgule)](/ressources/modele-releve-geo.csv)**. Il s'ouvre dans Excel, LibreOffice ou Google Sheets (Fichier, Importer). Une ligne par question et par IA, onze colonnes :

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

La colonne **recherche_web** évite une fausse alerte. Si l'IA n'affiche aucune source, elle a répondu de mémoire : votre absence ne dit rien de votre site. La part de voix se calcule donc sur les seules réponses qui affichent des sources :

**part de voix = lignes où cite vaut « oui » ÷ lignes où recherche_web vaut « oui »**

Dans le tableur, avec les colonnes du modèle (G pour cite, F pour recherche_web) :

```
=NB.SI.ENS(G:G;"oui";F:F;"oui")/NB.SI(F:F;"oui")
```

Calculez-la au total, puis par IA et par famille de questions. C'est souvent là que le relevé parle : une bonne part de voix sur les définitions et une part nulle sur les questions de prix ne demandent pas le même travail.

### Un exemple concret : Balise

Faire ces relevés à la main devient vite long. J'ai donc construit **Balise**, un outil qui pose une liste de questions aux IA, enregistre les réponses et leurs sources, calcule la part de voix et la croise avec les données de la Search Console et de DataForSEO. L'intérêt n'est pas l'automatisation en soi : c'est de répéter exactement la même mesure chaque mois, pour que l'évolution soit lisible. Pour démarrer, le tableau suffit.

## Comment voir les visites venues des IA dans Google Analytics 4 ?

Dans **Rapports, Acquisition, Acquisition de trafic**, regardez le canal **« Assistant IA »**. Google y range les visites venues d'assistants comme ChatGPT, Gemini, Deepseek, Copilot ou Grok ([Google Analytics](https://support.google.com/analytics/answer/9756891?hl=fr)). Ajoutez la dimension **Source de session** pour séparer les assistants, et la **page de destination** pour voir quelles pages ils envoient.

Ce canal ne compte pas tout :

- **Les AI Overviews et le AI Mode de Google** en sont exclus. Ces visites restent dans la recherche naturelle de Google.
- **Les visites sans référent** (lien copié, ouvert depuis une application) tombent en accès direct.
- **Les assistants absents de la liste de Google** tombent en général dans les sites référents. Google ne publie pas cette liste en entier.

Pour tout regrouper, créez un **groupe de canaux personnalisé** (Administration, Affichage des données, Groupes de canaux) avec un canal « IA » dont la condition porte sur la source : chatgpt, perplexity, claude, gemini, copilot. Placez-le **avant le canal Site référent** : Google applique le premier canal dont la visite remplit les conditions ([Google Analytics](https://support.google.com/analytics/answer/13051316?hl=fr)). Ce que j'observe sur les sites que je gère : les liens cités par ChatGPT arrivent souvent avec un paramètre utm_source=chatgpt.com, ce qui aide à les retrouver même sans référent.

Gardez en tête la limite : le trafic mesure les clics, pas les citations. Une IA peut vous citer sans que personne ne clique. C'est pourquoi la part de voix reste la mesure centrale.

## Vos pages sont-elles accessibles aux IA ?

C'est la première chose à vérifier quand une question ne vous cite jamais, parce qu'un blocage technique annule tout le reste.

- **Les robots de recherche des IA** : OAI-SearchBot pour ChatGPT (un site qui le bloque n'apparaît pas dans les réponses de recherche, sauf comme simple lien, selon [OpenAI](https://developers.openai.com/api/docs/bots)), PerplexityBot pour Perplexity, Claude-SearchBot pour Claude. Lisez le robots.txt, puis demandez à votre hébergeur si un pare-feu filtre ces visiteurs. Ce que j'observe : le blocage vient plus souvent du pare-feu que du robots.txt.
- **L'indexation dans Google et dans Bing** : Google demande qu'une page soit indexée et puisse s'afficher avec un extrait pour apparaître dans les AI Overviews ([Google Search Central](https://developers.google.com/search/docs/appearance/ai-features)). ChatGPT s'appuie sur des fournisseurs de recherche tiers : vérifiez aussi Bing Webmaster Tools, qui importe les sites déjà vérifiés dans la Search Console ([Bing](https://blogs.bing.com/webmaster/september-2019/Import-sites-from-Search-Console-to-Bing-Webmaster-Tools)).
- **Le texte dans le HTML** envoyé par le serveur, pas seulement après exécution d'un script.

## Que faire quand vous n'êtes pas cité ?

Analyser ceux qui le sont. Pour chaque question où vous êtes absent, ouvrez les pages citées et comparez :

- Répondent-elles plus directement, dès les premières lignes ?
- Citent-elles des sources primaires ?
- Montrent-elles un auteur identifié et une date de mise à jour ?
- Sont-elles accessibles aux robots de recherche des IA ? Vérifiez d'abord les vôtres, voir [quels robots d'IA explorent mon site](/reponses/robots-ia-faut-il-les-bloquer).
- Sont-elles citées ou mentionnées sur d'autres sites ?
- Le site cité est-il un tiers (comparatif, annuaire, média) plutôt qu'un concurrent direct ? Si oui, la solution est souvent d'y figurer, pas de réécrire votre page.

Classez ensuite chaque écart selon son effet et son coût :

1. **Blocages techniques** : robot refusé, page non indexée, texte chargé par script. À corriger en premier.
2. **Pages manquantes** : une question sans page adaptée. Créez une page qui y répond directement.
3. **Pages à reprendre** : la page existe mais n'est pas citée. Réponse en tête, intertitres en questions, sources, auteur, date. Voir [comment rédiger un contenu que les IA reprennent](/blog/structurer-contenu-geo).
4. **Présence sur les sites tiers** : demandez à figurer dans les comparatifs et annuaires que les IA citent.

Un exemple : si vos questions de prix ne vous citent jamais, vérifiez d'abord qu'une page affiche vos tarifs en texte, puis qu'elle est indexée par Bing, avant de toucher à la rédaction. Ce diagnostic est plus utile que les chiffres bruts : il dit quoi corriger, page par page. Et ne promettez pas de délai : OpenAI précise lui-même que le placement dans les réponses n'est pas garanti ([Aide OpenAI](https://help.openai.com/en/articles/9237897-chatgpt-search)).

## Par où commencer ?

Par une première mesure, même modeste, qui servira de point de départ. Une liste d'une vingtaine de questions, posée une fois à chaque IA, montre déjà où vous êtes absent et qui vous remplace.

## Questions fréquentes

**Existe-t-il un outil officiel pour mesurer sa visibilité dans les IA ?**
Non. Google compte le trafic des AI Overviews et du AI Mode dans le rapport Performances de la Search Console, avec le reste de la recherche web, sans le distinguer. OpenAI, Perplexity et Anthropic ne fournissent pas de tableau de bord aux sites qu'ils citent. La mesure repose donc sur vos propres relevés, répétés avec la même méthode.

**Combien de questions faut-il suivre ?**
Assez pour couvrir vos offres et les étapes de décision de vos clients : comprendre, comparer, choisir, budgéter. Une vingtaine de questions suffit pour commencer. Ce qui compte, c'est de garder la même liste d'un mois sur l'autre, sinon aucune comparaison n'est possible.

**À quelle fréquence refaire la mesure ?**
Chaque mois, dans les mêmes conditions, sur les mêmes IA. Les réponses varient d'une fois à l'autre, et OpenAI précise que le placement dans les résultats n'est pas garanti. Une mesure isolée ne prouve rien ; c'est l'évolution sur plusieurs relevés qui compte.

**Que faire des sites cités à votre place ?**
Les lire. Pour chaque question où vous êtes absent, comparez les pages citées aux vôtres : réponse plus directe, sources primaires, auteur identifié, date de mise à jour, présence sur d'autres sites. C'est cette comparaison qui donne le plan d'action, page par page.

**Faut-il un outil payant pour mesurer sa visibilité dans les IA ?**
Non pour commencer : un tableur et le modèle de relevé de cette page suffisent. Un outil devient utile quand vous refaites le relevé chaque mois sur beaucoup de questions et plusieurs IA. Ce qui compte, quel que soit l'outil, c'est de garder la même liste et la même méthode d'un mois sur l'autre.

**Le canal « Assistant IA » de GA4 compte-t-il les clics venus des AI Overviews ?**
Non. Google exclut les AI Overviews et le AI Mode de ce canal : ces visites restent dans la recherche naturelle de Google, et la Search Console les compte avec le reste de la recherche web. Pour savoir si un résumé IA vous cite, il faut faire la recherche dans Google et le relever.

**Combien de temps prend un audit GEO fait soi-même ?**
Comptez quelques heures pour la liste de questions et les vérifications techniques (robots, indexation dans Google et Bing), puis une demi-journée pour le relevé sur 20 à 30 questions et cinq IA. Le premier relevé est le plus long. Les suivants vont plus vite, parce que la liste et le tableau sont prêts.

## Sources

- [Google Search Central : fonctionnalités IA et votre site web](https://developers.google.com/search/docs/appearance/ai-features)
- [Aide OpenAI : rechercher sur le web avec ChatGPT](https://help.openai.com/en/articles/9237897-chatgpt-search)
- [OpenAI : robots et user-agents](https://developers.openai.com/api/docs/bots)
- [Perplexity : robots](https://docs.perplexity.ai/guides/bots)
- [Anthropic : robots de Claude et blocage](https://support.claude.com/en/articles/8896518-does-anthropic-crawl-data-from-the-web-and-how-can-site-owners-block-the-crawler)
- [Bing Webmaster Blog : importer ses sites depuis la Search Console](https://blogs.bing.com/webmaster/september-2019/Import-sites-from-Search-Console-to-Bing-Webmaster-Tools)
- [Aide Google Analytics : groupe de canaux par défaut](https://support.google.com/analytics/answer/9756891?hl=fr)
- [Aide Google Analytics : groupes de canaux personnalisés](https://support.google.com/analytics/answer/13051316?hl=fr)

Si vous voulez une mesure complète, avec l'analyse des pages gagnantes et un plan d'action, c'est l'objet de l'[audit GEO](/prestations/audit-geo), le volet GEO de mon audit SEO et GEO.
