---
slug: "/blog/audit-seo"
title: "Audit SEO : méthode complète, maillage et netlinking"
meta-description: "Comment auditer un site : technique, indexation, contenus, maillage interne, liens entrants. La méthode complète, et ce qu'il faut corriger en premier."
intention: "audit seo ; secondaires audit netlinking, méthode audit seo, audit maillage interne. Page protégée : même adresse, même sujet."
---

# Audit SEO : méthode complète pour diagnostiquer et corriger votre référencement

> **En bref :** un audit SEO vérifie quatre choses : que Google peut explorer et indexer vos pages, que ces pages répondent aux recherches de vos clients, que vos liens internes mènent aux pages qui comptent, et que des sites fiables parlent de vous. Il se termine par un plan d'action classé par effet et par effort. Aujourd'hui, il vérifie aussi l'accès des robots des IA.

Un site peut être techniquement fonctionnel, avoir un contenu de qualité et des backlinks pertinents, et pourtant ne pas performer dans les résultats de Google. L'audit SEO est la démarche qui permet de comprendre pourquoi. C'est le diagnostic avant le traitement : on ne peut pas soigner efficacement un problème qu'on n'a pas correctement identifié.

## Qu'est-ce qu'un audit SEO ?

Un audit SEO est un état des lieux complet des performances de référencement naturel d'un site web. Il analyse l'ensemble des facteurs qui influencent le positionnement dans les moteurs de recherche, technique, contenu, popularité et expérience utilisateur, pour identifier les freins actuels et les leviers d'amélioration prioritaires.

L'audit n'est pas une fin en soi : il débouche sur un **plan d'actions priorisées**, classées par impact potentiel et par complexité de mise en œuvre. C'est ce plan qui guide la stratégie SEO dans les mois suivants.

**Quand réaliser un audit SEO ?**

- Lors du lancement d'une nouvelle stratégie SEO (point de départ indispensable)
- Après une refonte de site (vérifier que rien n'a été cassé)
- Suite à une chute de trafic inexpliquée (diagnostic post-incident)
- Après une mise à jour algorithmique majeure de Google (comprendre l'impact)
- Avant un rachat ou une migration de domaine (due diligence SEO)
- En routine annuelle pour les sites matures (monitoring de la santé SEO)

> Vous préférez que je le fasse pour vous ? Mon audit SEO et GEO coûte 790 €, prix ferme, plan d'action et restitution compris. Pour commencer plus petit : le relevé de visibilité à 190 €. TVA non applicable, article 293 B du CGI. Je démarre à temps plein en 2027 : ces tarifs de lancement valent pour mes 10 premiers clients ou jusqu'au 31 mars 2027.
>
> [Réserver mon diagnostic offert](https://calendly.com/aurelienpage89/diagnostic-offert-30-min) · [Voir l'audit SEO et GEO](/prestations/consultant-seo-geo)
>
> TVA non applicable, article 293 B du CGI. Je démarre à temps plein en 2027 : ces tarifs de lancement valent pour mes 10 premiers clients ou jusqu'au 31 mars 2027.

## Les piliers d'un audit SEO complet

Trois piliers se lisent page par page : la technique, le contenu, l'expérience de visite. Le maillage interne et les liens entrants ont chacun leur section plus bas.

### 1. L'audit technique

C'est le premier chantier, et le plus fondamental. Avant même de parler de contenu ou de backlinks, il faut s'assurer que les fondations techniques permettent à Google de crawler, d'indexer et de comprendre votre site correctement.

**Crawlabilité et accessibilité**

Un crawl complet du site avec un outil dédié (Screaming Frog, Sitebulb, Oncrawl) est la base. Il permet de cartographier l'intégralité des URLs, de vérifier leurs codes HTTP, et d'identifier les problèmes d'accessibilité.

Points à vérifier : le fichier robots.txt est-il correctement configuré ? Aucune section stratégique n'est bloquée par erreur ? Les balises meta robots (noindex) sont-elles appliquées aux bonnes pages ? Les pages stratégiques renvoient-elles bien un code 200 ?

**Indexabilité et couverture**

Le rapport « Indexation des pages » de la Search Console complète le crawl : combien de pages Google a-t-il indexées ? Lesquelles sont exclues, et pour quelle raison ? Y a-t-il des exclusions inattendues ?

Un écart important entre le nombre de pages de votre site et le nombre de pages indexées par Google est un signal d'alerte. Il peut indiquer des problèmes de qualité de contenu (pages trop légères), de duplication, ou de configuration technique.

**Architecture et profondeur de crawl**

Analysez la profondeur de vos pages clés : sont-elles accessibles en 3 clics maximum depuis la page d'accueil ? Le maillage interne est-il cohérent et orienté vers les pages prioritaires ? Les liens cassés (404) sont-ils nombreux en interne ?

**Redirections**

Identifiez les chaînes de redirections (A → B → C : à réduire à A → C), les boucles de redirections, et les redirections 302 qui devraient être des 301. Vérifiez que les anciennes URLs d'un site refondu redirigent bien vers les nouvelles équivalentes.

**Performance et Core Web Vitals**

Les Core Web Vitals mesurent le chargement (LCP, Largest Contentful Paint), la réactivité (INP, Interaction to Next Paint, qui remplace le FID depuis mars 2024) et la stabilité visuelle (CLS, Cumulative Layout Shift). Google utilise les Core Web Vitals dans ses systèmes de classement ([Google Search Central](https://developers.google.com/search/docs/appearance/core-web-vitals)). La Search Console donne un aperçu par catégorie (Bonne/À améliorer/Mauvaise) basé sur des données utilisateurs réels. PageSpeed Insights et Lighthouse donnent des diagnostics détaillés page par page.

**HTTPS et sécurité**

Vérifiez que l'ensemble du site est servi en HTTPS (pas de pages mixtes, pas d'URLs internes en HTTP), que le certificat SSL est valide et non expiré, et qu'aucune alerte de sécurité n'apparaît dans la Search Console.

**Données structurées**

L'audit des données structurées (schema.org) vérifie si les implémentations existantes sont correctes et valides. L'outil de test des résultats enrichis de Google et le rapport "Améliorations" de la Search Console permettent d'identifier les erreurs.

### 2. L'audit de contenu

Le contenu est le cœur de votre site aux yeux de Google. L'audit de contenu évalue si vos pages répondent efficacement aux intentions de recherche de vos cibles, et si elles sont utiles et fiables. Pour écrire ou reprendre ces pages : [rédaction web SEO](/redaction-web).

**Inventaire et état des lieux**

Commencez par un inventaire complet du contenu existant : quelles pages existent, quelle est leur ancienneté, quel trafic génèrent-elles (Search Console + Analytics), quelles requêtes les amènent, et quel est leur positionnement actuel.

Classifiez chaque page selon son niveau de valeur SEO actuelle : page performante (à maintenir et enrichir), page sous-performante (à améliorer), page orpheline (sans trafic ni liens), contenu obsolète (à mettre à jour ou supprimer).

**Qualité et profondeur du contenu**

Analysez chaque page stratégique : répond-elle précisément à l'intention de recherche de sa requête cible ? La réponse est-elle suffisamment complète et précise ? Le contenu apporte-t-il une valeur ajoutée par rapport aux pages concurrentes ? Le H1 contient-il la requête cible ? Les titres H2/H3 couvrent-ils les sous-thèmes pertinents ?

Identifiez le contenu mince (pages avec très peu de contenu textuel, souvent sous 200-300 mots sans justification), ces pages peuvent pénaliser l'ensemble du site si elles sont trop nombreuses.

**Cannibalisation de mots-clés**

La cannibalisation survient quand plusieurs pages de votre site ciblent la même requête et se font concurrence dans les SERPs. Google ne sait pas quelle page privilégier et peut finir par n'en positionner aucune convenablement. L'audit de contenu identifie ces conflits pour décider de fusionner, de rediriger, ou de différencier les pages concernées.

**Qualité et fiabilité du contenu**

Google demande des contenus utiles, fiables et faits pour les lecteurs ([Google Search Central](https://developers.google.com/search/docs/fundamentals/creating-helpful-content)). Vérifiez : les auteurs sont-ils identifiables avec une biographie crédible ? Les pages sensibles (conseils, recommandations) sont-elles signées par des personnes compétentes ? Les sources sont-elles citées ? Les preuves (études de cas, témoignages, mentions dans les médias) sont-elles visibles ?

### 3. L'audit de l'expérience utilisateur (UX)

Un site techniquement correct mais difficile à utiliser attire des visiteurs qui repartent sans vous contacter. L'audit vérifie que la visite mène à une demande.

**Mobile-first**

Google indexe la version mobile des pages : une version mobile dégradée est un handicap direct. Vérifiez l'affichage et la vitesse des pages clés sur mobile avec PageSpeed Insights ou Lighthouse.

**Navigation et architecture**

Évaluez la lisibilité de l'arborescence depuis la perspective d'un utilisateur : trouve-t-on facilement les informations recherchées ? Les menus sont-ils clairs ? La barre de recherche interne est-elle accessible ? Les CTA sont-ils visibles ?

**Pages qui attirent sans convertir**

Croisez les données de Search Console (CTR, positions) avec Analytics (durée de session, taux de conversion) pour identifier des pages qui attirent du trafic mais ne convertissent pas. C'est un outil de diagnostic : il dit quelles pages reprendre en premier.

## Comment auditer le maillage interne ?

Les liens entre vos propres pages sont la seule partie du référencement que vous contrôlez entièrement. Ils disent à Google quelles pages comptent, et l'aident à les trouver. Google recommande des liens lisibles, avec un texte d'ancre qui décrit la page visée ([Google Search Central](https://developers.google.com/search/docs/crawling-indexing/links-crawlable)).

### Quelles pages sont orphelines ?

Une page orpheline ne reçoit aucun lien interne. Elle peut figurer dans le sitemap, mais Google la découvre mal et la juge peu importante. Comparez la liste des pages du crawl à celle du sitemap et de la Search Console : celles qui n'apparaissent que dans le sitemap sont orphelines. Ajoutez-leur un lien depuis une page proche, ou supprimez-les.

### Les pages clés sont-elles à portée de clic ?

Comptez les clics depuis l'accueil. Une page de service à cinq clics reçoit moins d'exploration et moins de poids qu'une page à deux clics. Les pages qui comptent pour vos demandes doivent être liées depuis le menu, l'accueil ou une page forte.

### Les liens vont-ils vers vos pages prioritaires ?

Un outil d'exploration compte les liens internes reçus par chaque page. Les pages les plus liées sont celles que votre propre site présente comme importantes. Si ce sont les mentions légales et de vieux articles plutôt que vos pages de service, rééquilibrez : ajoutez des liens depuis le texte des articles vers les offres qu'ils concernent. Un lien placé dans le corps d'un texte, à côté d'un sujet proche, dit plus sur la page visée qu'un lien répété dans le pied de page.

### Le menu est-il fait de vrais liens ?

Google suit les liens écrits comme des balises `<a>` avec une adresse `href` ([Google Search Central](https://developers.google.com/search/docs/crawling-indexing/links-crawlable)). Un menu ou des boutons qui ne fonctionnent qu'avec du JavaScript peuvent laisser des pages hors de portée du robot. Vérifiez dans l'inspection d'URL de la Search Console que vos pages principales sont bien découvertes.

### Les ancres décrivent-elles la page visée ?

Exportez les liens internes et leurs ancres. Remplacez « cliquez ici » ou « en savoir plus » par quelques mots qui disent de quoi parle la page. Variez les formulations sans répéter la même expression partout.

### Le fil d'Ariane et la pagination sont-ils lisibles ?

Un fil d'Ariane relie chaque page à sa rubrique, et Google peut l'afficher dans ses résultats. Sur une liste paginée, chaque page doit avoir sa propre adresse et des liens classiques vers la suivante ; un bouton « charger plus » en JavaScript seul laisse des pages hors de portée du robot.

### Les liens internes mènent-ils à des pages en 200 ?

Un lien interne vers une page en 404 ou vers une redirection fait perdre du temps au robot. Corrigez la cible du lien plutôt que d'empiler les redirections. N'ajoutez pas de `nofollow` sur vos liens internes.

### Faut-il organiser le site en cocon sémantique ?

Le cocon sémantique, notion popularisée en France par Laurent Bourrelly, regroupe les pages d'un même sujet autour d'une page mère, reliées entre elles. L'idée est utile : une page par recherche, des liens entre pages proches, pas deux pages sur la même recherche. Pour un site de PME, une rubrique par service, reliée à ses articles, suffit souvent.

Un exemple pour un plombier : la page mère « Dépannage plomberie à Rennes » ; des pages filles « Fuite d'eau », « Chauffe-eau », « Débouchage » ; des articles qui répondent aux questions de prix et de délai. Chaque page fille renvoie vers la mère, la mère vers chaque fille, et les articles vers la page de service qu'ils concernent. Avant de créer une page, vérifiez dans votre tableau de mots-clés qu'aucune autre ne vise déjà la même recherche.

## Comment auditer les liens entrants (audit netlinking) ?

Un audit netlinking regarde quels sites renvoient vers le vôtre, avec quelles ancres, et si ces liens vous aident ou vous exposent. Commencez par l'outil gratuit : le rapport « Liens » de la Search Console, qui montre les liens que Google connaît. Les outils payants (Ahrefs, Semrush, Majestic) complètent la vue. La procédure détaillée, contrôle par contrôle : [comment faire un audit netlinking ?](/blog/audit-netlinking)

### Quels sites parlent de vous ?

Listez les domaines qui vous lient, leur sujet et leur zone. Pour une PME locale, quelques liens de sites de votre ville et de votre secteur (chambre de commerce, clubs d'entreprises, presse locale, partenaires) pèsent plus qu'une centaine d'annuaires sans lecteurs. Vérifiez qu'ils ont une vraie audience, pas seulement un score d'outil.

### Vos ancres ont-elles l'air naturelles ?

Un profil crédible mélange surtout des ancres de marque et d'adresse, des ancres génériques, et quelques ancres descriptives. Une majorité d'ancres qui reprennent exactement le mot-clé visé ressemble à un système de liens, que les règles de Google classent comme spam ([Google Search Central](https://developers.google.com/search/docs/essentials/spam-policies)).

### Des liens se perdent-ils ?

Cherchez les liens qui pointent vers des pages de votre site en 404 : une redirection 301 vers la page la plus proche récupère leur valeur. Cherchez aussi les mentions de votre entreprise sans lien : le site qui vous cite déjà accepte souvent d'ajouter le lien.

### Faut-il désavouer des liens ?

Rarement. Google indique que la plupart des sites n'ont pas besoin de l'outil de désaveu, et qu'il sert surtout après une action manuelle ou face à de nombreux liens artificiels que vous avez créés ou achetés ([aide Google Search Console](https://support.google.com/webmasters/answer/2648487)). Un désaveu mal fait peut retirer de bons liens.

### Que font vos concurrents ?

Comparez vos liens à ceux de 3 à 5 concurrents qui sortent devant vous. Les sites qui les citent et ne vous citent pas sont vos premières pistes : un annuaire professionnel, un partenaire commun, un article de presse locale.

### Ce qu'il faut éviter

Les réseaux de sites créés pour vendre des liens, les échanges de liens en masse, les liens payés sans attribut `rel="sponsored"` ou `nofollow`, les liens « réalisé par » dans le pied de page de dizaines de sites. Google les classe comme spam de liens (même source).

Pour acheter de nouveaux liens et des citations pour les IA, sur des sites choisis selon votre thématique, une fois l'audit fait : [netlinking, achat de liens et de citations](/netlinking-relations-presse).

## Que corriger en premier ?

Commencez par ce qui empêche Google de voir vos pages, finissez par ce qui les rend plus fortes.

| Ordre | Problème | Pourquoi d'abord |
|---|---|---|
| 1 | Pages clés bloquées ou non indexées (robots.txt, `noindex`, erreurs serveur) | Une page absente de l'index ne peut pas se classer, ni être citée par une IA |
| 2 | Robots des IA bloqués sans le vouloir | Un site qui bloque OAI-SearchBot n'apparaît pas dans les réponses de recherche de ChatGPT ([OpenAI](https://developers.openai.com/api/docs/bots)) |
| 3 | Pages clés orphelines ou trop profondes | Google les trouve mal et les juge peu importantes |
| 4 | Deux pages sur la même recherche | Elles se font concurrence ; aucune ne sort bien |
| 5 | Pages qui ne répondent pas à la recherche visée | La technique ne compense pas une page qui ne répond à rien |
| 6 | Liens entrants faibles ou artificiels | Le travail le plus long ; il vient après les fondations |

## La restitution et le plan d'actions

Un bon audit SEO ne se termine pas par un rapport de 80 pages illisible. Il débouche sur :

**Un état des lieux clair** : les forces (ce qui fonctionne et doit être maintenu) et les faiblesses (ce qui freine les performances) du site, organisées par pilier SEO.

**Un plan d'actions priorisées** : les recommandations classées par niveau d'impact (fort/moyen/faible) et par complexité de mise en œuvre (rapide/moyen terme/long terme). Les actions à fort effet et à faible effort passent en premier.

**Des indicateurs de suivi** : quelles métriques mesurer pour évaluer l'impact des actions ? Trafic organique global, positions sur les requêtes cibles, nombre de pages indexées, Core Web Vitals, conversions depuis le canal organique.

Un audit dit quoi faire. Pour que le plan soit appliqué mois après mois, avec un relevé des résultats, voyez l'[accompagnement SEO mensuel](/accompagnement-seo).

## Un audit SEO doit-il vérifier la visibilité dans les IA ?

Oui, sans changer de méthode. Google indique qu'une page doit être indexée et éligible à un extrait pour apparaître dans les AI Overviews et l'AI Mode, sans exigence technique supplémentaire ([Google Search Central](https://developers.google.com/search/docs/appearance/ai-features)). Un bon audit SEO couvre donc l'essentiel.

Il ajoute deux contrôles. L'accès des robots propres aux IA (OAI-SearchBot, Claude-SearchBot, PerplexityBot), que le robots.txt ou le pare-feu peut bloquer sans que Google en soit touché. Et un relevé des réponses : poser aux IA les questions de vos clients, et noter qui est cité. La méthode : [comment savoir si ChatGPT cite votre entreprise ?](/blog/mesurer-visibilite-geo)

## Questions fréquentes

**Combien coûte un audit SEO ?**
Sur le marché, un audit SEO va de 350 € à 2 500 € chez les consultants freelances de Rennes, et de 600 € à 6 000 € hors taxes dans les agences ([SeoMix](https://www.seomix.fr/combien-coute-un-audit-seo/), [SEO Monkey](https://www.seo-monkey.fr/tarif-audit-seo/), relevés du 6 novembre 2026 ; détail : [combien coûte une prestation SEO ?](/cout-prestation-seo)). Mon audit SEO et GEO coûte 790 €, prix ferme, avec un plan d'action classé et une restitution en réunion. TVA non applicable, article 293 B du CGI. Je démarre à temps plein en 2027 : ces tarifs de lancement valent pour mes 10 premiers clients ou jusqu'au 31 mars 2027.

**Peut-on faire un audit SEO soi-même ?**
Oui, en partie. La Search Console, gratuite, montre les pages non indexées, les recherches qui vous affichent et les liens que Google connaît. Un outil d'exploration du site repère les erreurs, les redirections et les pages orphelines. Le plus difficile reste de classer les actions par effet et par effort : c'est là qu'un regard extérieur est le plus utile.

**Qu'est-ce qu'un audit netlinking ?**
C'est l'analyse des liens qui pointent vers votre site depuis d'autres sites : quels domaines, quel sujet, quelles ancres, quels liens perdus. Il repère les liens qui vous aident, ceux qui pourraient ressembler à un système de liens selon les règles de Google, et les sites qui citent vos concurrents mais pas vous. Il fait partie de l'audit SEO.

**Faut-il désavouer des liens toxiques ?**
Rarement. Google indique que la plupart des sites n'ont pas besoin de l'outil de désaveu. Il sert surtout après une action manuelle signalée dans la Search Console, ou face à de nombreux liens artificiels créés ou achetés par le passé. Un désaveu fait sans analyse peut retirer à Google des liens qui vous aidaient.

**Qu'est-ce qu'une page orpheline ?**
C'est une page de votre site qui ne reçoit aucun lien depuis vos autres pages. Elle peut figurer dans le sitemap, mais Google la trouve mal et la juge peu importante. Pour la repérer, comparez les pages trouvées en suivant les liens à celles du sitemap. Ensuite, liez-la depuis une page proche, ou supprimez-la si elle ne sert plus.

**Combien de liens internes mettre dans un article ?**
Il n'existe pas de nombre fixe. Chaque lien doit aider le lecteur à aller plus loin : vers la page de service concernée, vers un article qui détaille une notion, vers une page proche. En pratique, quelques liens placés dans le texte suffisent souvent. Forcer des liens pour atteindre un quota dilue ceux qui comptent.

**Le maillage interne peut-il remplacer les liens venus d'autres sites ?**
Non. Les liens internes répartissent l'importance que votre site a déjà entre vos pages, et aident Google à les trouver. Ils ne disent pas que d'autres sites vous recommandent. Le maillage et les liens entrants se complètent : le premier se corrige vite et gratuitement, le second se construit dans la durée.

**Quelle différence entre un audit SEO et un audit GEO ?**
L'audit SEO part de votre site : exploration, indexation, contenus, liens. L'audit GEO part des réponses des IA : quelles questions de vos clients, qui est cité, pourquoi pas vous. Les deux se complètent, parce qu'une page doit d'abord être indexée pour être reprise par une IA. Dans mon offre, ils sont réunis dans un seul audit à 790 €. TVA non applicable, article 293 B du CGI. Je démarre à temps plein en 2027 : ces tarifs de lancement valent pour mes 10 premiers clients ou jusqu'au 31 mars 2027.
