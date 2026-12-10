# Contenus à fournir par JMT PLUS SARL

Tous les textes du site sont regroupés dans **`src/content/site.ts`** (et les articles dans `src/content/blog.ts`).
Chaque élément provisoire y est signalé par le commentaire `// À REMPLACER par le client`.

## Fourni par le client (décembre 2026) — intégré
- E-mail : jmtplusinfo@gmail.com (Contact, pied de page, formulaire « Par e-mail », données structurées)
- WhatsApp confirmé : +229 01 97 82 30 84
- Horaires : lundi au vendredi 08 h – 18 h, samedi 08 h – 14 h, dimanche fermé (Contact, pied de page, `openingHoursSpecification`)
- Date de création : 9 avril 2025 (`foundingDate`)
- Fondateur et dirigeant : M. TOKIN Joseph Mahoutondji (remplace « Dibe Rebecca », repris par erreur du site actuel)
- Histoire, vision, mission et six valeurs (qualité, innovation, responsabilité environnementale, engagement, intégrité, impact social) — texte du client, orthographe corrigée

## Repris du site actuel (jmtplus.gdsc-ul.com)
- Raison sociale : JMT PLUS SARL
- Slogan : « L’excellence porcine au service de votre alimentation. »
- Accroche : « L’élevage porcin au service du Bénin » et présentation rapide (reformulée)
- Téléphones : +229 01 97 82 30 84 / +229 01 40 82 36 35
- Adresse : Commune d’Ifangni, Département du Plateau, République du Bénin
- Facebook : https://www.facebook.com/share/1Cn1FhGFAE/

## Encore à fournir
1. Portrait officiel du fondateur : déposer le fichier dans `image-sources/fondateur/fondateur.png`, lancer `python3 scripts/images.py` puis rebâtir ; la photo remplace automatiquement le monogramme « JT » (recadrage 4:5, sans retouche du visage) et s’ajoute aux données structurées
2. Produits : formats, prix ou fourchettes, zones de livraison
3. Témoignages réels (nom, fonction, accord de publication). Les 6 avis affichés sont des **exemples** signalés comme tels.
4. Partenaires réels (logos, noms, accord de publication)
5. Coordonnées GPS exactes de la ferme (la carte pointe pour l’instant le centre d’Ifangni)
6. Domaine définitif (à renseigner dans `SITE_URL`, actuellement `https://jmt-plus.vercel.app` ; procédure de bascule dans le README)
7. Facultatif : slogan et présentation rapide officiels s’ils diffèrent de ceux du site actuel ; précisions sur les infrastructures (surface, capacité) ; photos supplémentaires

## Images
- Photos réelles de la ferme (fournies, retouchées) : `ferme-*` dans `public/images/`
- Visuels d’illustration générés (rendu photo) : `hero-ferme-aube`, `hero-porcelets`, `hero-eleveur`, `hero-compost`, `hero-viande` (carrousel d’accueil), `hero-ferme`, `porcs-vivants`, `viande-porc`, `compost`, `alimentation`, `gestion-sanitaire`, `truie-porcelets`, `hygiene-enclos`, `innovation`
- À remplacer progressivement par de vraies photos de la ferme JMT PLUS.
