---
slug: "/blog/entreprise-absente-google-chatgpt"
title: "Pourquoi mon entreprise n'apparaît pas sur Google ?"
meta-description: "Site non indexé, fiche Google incomplète, robots bloqués, concurrents mieux cités : les causes fréquentes, sur Google et dans ChatGPT, et le test de chacune."
date: "2026-12-02"
---

# Pourquoi mon entreprise n'apparaît pas sur Google ni dans ChatGPT ?

> **En bref :** une entreprise absente de Google et de ChatGPT bute presque toujours sur l'une de sept causes. Le site n'est pas indexé. La fiche Google Business Profile manque ou est incomplète. Les robots sont bloqués, ou le site manque dans Bing. Le texte n'apparaît qu'après un script. Le site ne dit pas clairement le métier et la ville. La question ne déclenche pas de recherche dans ChatGPT. Ou d'autres sites sont mieux placés. Chacune se teste en quelques minutes, dans cet ordre.

Vous tapez votre métier et votre ville dans Google. Des concurrents sortent, votre entreprise non. Vous posez la même question à ChatGPT : même absence. Le réflexe est de refaire le site ou de réécrire toutes les pages. C'est souvent trop tôt. La cause tient parfois en une ligne de réglage.

## Votre site est-il dans l'index de Google ?

C'est la première cause à écarter : une page absente de l'index ne peut ni se classer, ni être reprise dans les AI Overviews. Google demande qu'une page soit indexée et puisse s'afficher avec un extrait pour apparaître dans ses fonctionnalités IA ([Google Search Central](https://developers.google.com/search/docs/appearance/ai-features)).

Le test : tapez `site:votre-site.fr` dans Google, comme le conseille son guide de démarrage ([Google Search Central](https://developers.google.com/search/docs/fundamentals/seo-starter-guide)). Aucun résultat, ou pas la page qui compte ? Ouvrez la Search Console et utilisez l'inspection d'URL sur cette page. Elle dit si la page est indexée, et sinon pourquoi : balise `noindex`, blocage dans le robots.txt, page découverte mais pas encore explorée.

Un site neuf peut simplement ne pas encore être découvert. Déclarez-le dans la Search Console et envoyez votre sitemap.

## Avez-vous une fiche Google Business Profile complète ?

C'est elle qui vous fait apparaître sur Google Maps et dans les résultats locaux. Pas de fiche, pas de présence sur la carte, même avec un bon site.

Le test : cherchez le nom de votre entreprise dans Google Maps. Si aucune fiche n'apparaît, créez-la sur [business.google.com](https://business.google.com) ; si une fiche existe déjà, revendiquez-la, puis suivez la validation demandée par Google. Vérifiez ensuite qu'elle est complète : catégorie juste, horaires, zone desservie, photos, avis. Google indique que les fiches aux informations complètes et exactes ont plus de chances d'apparaître dans les résultats locaux, et qu'une information inexacte peut empêcher la fiche de s'afficher ([Google](https://support.google.com/business/answer/7091?hl=fr)).

Pensez à la distance. Google classe les résultats locaux selon la pertinence, la distance avec la personne qui cherche et la notoriété de l'établissement ([Google](https://support.google.com/business/answer/7091?hl=fr)). Une recherche faite depuis l'autre bout de la ville ne donne pas le même résultat que depuis votre bureau. Le détail des réglages est dans [comment une entreprise locale peut-elle être recommandée par les IA](/blog/entreprise-locale-recommandee-par-ia).

## Les robots de Google et des IA peuvent-ils lire votre site ?

ChatGPT cherche avec son propre robot, **OAI-SearchBot**. OpenAI écrit qu'un site qui bloque ce robot n'apparaît pas dans les réponses de recherche, sauf comme simple lien de navigation ([OpenAI](https://developers.openai.com/api/docs/bots)). Perplexity et Claude ont aussi les leurs.

Le test : ouvrez votre-site.fr/robots.txt et cherchez une ligne `Disallow` qui vise Googlebot, OAI-SearchBot ou tous les robots (`User-agent: *`). Puis posez la question à votre hébergeur : un pare-feu ou une protection anti-robots peut refuser ces visiteurs sans que le robots.txt le dise. OpenAI demande de laisser passer les adresses IP qu'il publie ([Aide OpenAI](https://help.openai.com/en/articles/9237897-chatgpt-search)).

Attention à une confusion fréquente : bloquer **GPTBot**, le robot d'entraînement d'OpenAI, n'empêche pas d'être cité. OpenAI précise que les deux réglages sont indépendants ([OpenAI](https://developers.openai.com/api/docs/bots)). Le rôle de chaque robot est détaillé dans [quels robots d'IA explorent mon site](/reponses/robots-ia-faut-il-les-bloquer).

## Votre site est-il aussi dans Bing ?

Pour ChatGPT, Google ne suffit pas. Quand ChatGPT cherche, il envoie des requêtes à des fournisseurs de recherche partenaires, et son aide renvoie notamment à la politique de confidentialité de Microsoft ([Aide OpenAI](https://help.openai.com/en/articles/9237897-chatgpt-search)). Une page bien classée sur Google peut être absente de Bing.

Le test : inscrivez le site sur Bing Webmaster Tools, qui importe les sites déjà vérifiés dans la Search Console ([Bing](https://blogs.bing.com/webmaster/september-2019/Import-sites-from-Search-Console-to-Bing-Webmaster-Tools)), puis vérifiez l'indexation de vos pages clés.

## Le texte est-il visible sans exécuter de script ?

Un robot lit d'abord le HTML envoyé par le serveur. Si votre présentation, vos prix ou votre FAQ n'apparaissent qu'après le chargement d'un script, le robot risque de lire une page presque vide.

Le test : dans votre navigateur, affichez le code source de la page (clic droit, « Afficher le code source ») et cherchez la phrase qui dit ce que vous faites. Si elle n'y est pas, demandez à votre développeur de la rendre côté serveur. Les constructeurs de sites et certains thèmes sont les plus concernés.

## Votre site dit-il clairement votre métier et votre ville ?

Google classe d'abord selon la pertinence : la page doit correspondre à ce que la personne cherche. Une page d'accueil qui parle de « solutions sur mesure » sans écrire « plombier à Laval » ne répond pas à la recherche « plombier Laval ».

Le test : lisez les premières lignes de votre page d'accueil et de vos pages de service. Le métier, la ville et la zone desservie sont-ils écrits en toutes lettres ? Chaque service a-t-il sa page, avec une réponse directe en tête ? Si non, c'est la correction la plus simple et souvent la plus utile. Vous pouvez comparer avec ma page [consultant SEO à Laval, en Mayenne](/consultant-seo-laval) : le métier, la ville, la zone et les prix y sont dès les premières lignes. La méthode est dans [comment rédiger un contenu que les IA reprennent](/blog/structurer-contenu-geo).

## La question déclenche-t-elle une recherche dans ChatGPT ?

Pas toujours, et sans recherche il n'y a pas de citation. Ce que j'observe sur les sites que je gère : sur une question de définition ou de culture générale, ChatGPT répond souvent de mémoire, sans afficher de source. Sur une question qui cite un métier, une ville, un prix ou une marque, il cherche beaucoup plus volontiers.

Le test : regardez si la réponse affiche des sources. Si elle n'en affiche aucune, votre absence ne dit rien de votre site. Concentrez-vous sur les questions où ChatGPT cite des sources, en général les questions de choix et de prix.

## D'autres sites sont-ils mieux placés que vous ?

Parfois tout est en ordre, et d'autres sortent quand même. Google indique que la notoriété d'un établissement tient compte des sites qui en parlent et des avis reçus ([Google](https://support.google.com/business/answer/7091?hl=fr)). Ce que j'observe dans les réponses des IA : sur les questions « quel prestataire choisir à [ville] », les comparatifs, les annuaires et la presse locale passent souvent avant les sites des prestataires.

Le test : notez les sources affichées sur vos questions prioritaires, dans Google et dans ChatGPT. Si ce sont des tiers, demandez à figurer dans leurs listes, avec les mêmes coordonnées que sur votre site. Si ce sont des concurrents, comparez leur page et leur fiche Google aux vôtres, point par point.

## Récapitulatif : les causes et leurs tests

| Cause | Test | Correction |
|---|---|---|
| Site ou page non indexé | `site:` dans Google, inspection d'URL dans la Search Console | Retirer le `noindex` ou le blocage, envoyer le sitemap |
| Fiche Google absente ou incomplète | Votre nom dans Google Maps | Créer ou revendiquer la fiche, la compléter |
| Robots bloqués | robots.txt, puis pare-feu ou CDN | Autoriser Googlebot, OAI-SearchBot et les robots des IA |
| Absent de Bing | Bing Webmaster Tools | Importer le site, signaler les pages avec IndexNow |
| Texte chargé par script | Code source de la page | Rendre le texte côté serveur |
| Métier et ville absents du texte | Premières lignes des pages clés | Une page par service, métier et ville écrits en clair |
| Pas de recherche ou tiers mieux placés | La réponse affiche-t-elle des sources ? Lesquelles ? | Viser les questions de choix et de prix, figurer chez les tiers cités |

Une fois les corrections faites, ne jugez pas sur une seule recherche faite une seule fois. Suivez une liste fixe de questions, chaque mois : la méthode est dans [comment mesurer la visibilité de sa marque dans les IA](/blog/mesurer-visibilite-geo).

[[diagnostic]] Vous ne trouvez pas la cause ? En 30 minutes, nous regardons ensemble votre site, votre fiche Google et les réponses des IA.

Pour une mesure écrite : le [relevé de visibilité à 49 €](/prestations/consultant-seo-geo#releve). Pour le détail du volet IA : l'[audit GEO](/prestations/audit-geo), le volet GEO de l'audit SEO et GEO à 290 €. TVA non applicable, article 293 B du CGI. Je travaille seul, sans locaux ni commercial : ce sont des prix bas, assumés, sans date limite.

## Questions fréquentes

**Combien de temps après une correction mon entreprise peut-elle apparaître ?**
Aucun délai n'est garanti. OpenAI indique qu'un changement dans le robots.txt peut demander environ 24 heures pour être pris en compte par ses robots. Google indique que certaines modifications agissent en quelques heures et d'autres en plusieurs mois. Le détail : [combien de temps pour voir les résultats du SEO ?](/reponses/combien-de-temps-resultats-seo)

**Mon site sort sur Google mais pas dans ChatGPT : pourquoi ?**
Trois causes reviennent souvent. OAI-SearchBot est bloqué par le robots.txt ou par un pare-feu. La page n'est pas indexée dans Bing, alors que ChatGPT cherche chez des fournisseurs tiers. Ou la question posée ne déclenche pas de recherche : ChatGPT répond alors de mémoire, sans citer de source. Testez-les dans cet ordre.

**Peut-on payer pour apparaître sur Google Maps ou dans ChatGPT ?**
Pas dans les résultats eux-mêmes. Google indique qu'il est impossible de payer pour améliorer son classement local. Côté ChatGPT, OpenAI documente un robot, OAI-AdsBot, qui ne visite que les pages soumises comme publicités : la publicité est un emplacement à part, elle ne fait pas de votre page une source citée dans la réponse.

**Faut-il refaire son site pour apparaître sur Google ?**
Rarement en premier. La plupart des causes se corrigent sans refonte : une balise `noindex` oubliée, un robot bloqué, une fiche Google incomplète, une page qui n'écrit pas le métier et la ville. Une refonte mal préparée peut même faire perdre la visibilité acquise. Testez d'abord les causes de cette page, puis décidez.

**Comment savoir précisément ce qui bloque mon entreprise ?**
En faisant les tests de cette page, ou en me les confiant. Le diagnostic offert de 30 minutes permet de repérer les premières causes avec vous. Pour une mesure écrite, le relevé de visibilité coûte 49 € : vos positions sur 20 recherches locales, votre fiche Google, ce que 3 IA répondent sur 10 questions de vos clients, une comparaison avec 3 concurrents et 5 actions classées. TVA non applicable, article 293 B du CGI. Je travaille seul, sans locaux ni commercial : ce sont des prix bas, assumés, sans date limite.

## Sources

- [Google Search Central : fonctionnalités IA et votre site web](https://developers.google.com/search/docs/appearance/ai-features)
- [Google Search Central : guide de démarrage SEO](https://developers.google.com/search/docs/fundamentals/seo-starter-guide)
- [Aide Google Business Profile : améliorer son classement local](https://support.google.com/business/answer/7091?hl=fr)
- [OpenAI : robots et user-agents](https://developers.openai.com/api/docs/bots)
- [Aide OpenAI : rechercher sur le web avec ChatGPT](https://help.openai.com/en/articles/9237897-chatgpt-search)
- [Bing Webmaster Blog : importer ses sites depuis la Search Console](https://blogs.bing.com/webmaster/september-2019/Import-sites-from-Search-Console-to-Bing-Webmaster-Tools)
