# Nikky - Boutique de friandises premium

Site web e-commerce complet pour Nikky, une boutique de friandises haut de gamme et innovante.

## Caractéristiques

- Design moderne, futuriste et élégant
- Interface entièrement responsive (mobile, tablette, desktop)
- Animations fluides et effets visuels modernes (glassmorphism, gradients, micro-animations)
- Catalogue de produits avec filtrage, recherche et tri
- Panier dynamique avec calcul automatique du total
- Système de favoris
- Pages : Accueil, Catalogue, Fiche produit, À propos, Contact, Panier, Favoris, FAQ
- Témoignages clients, newsletter, statistiques de confiance
- Menu de navigation moderne et footer professionnel

## Structure du projet

```
nikky-store/
├── index.html              # Page d'accueil
├── catalog.html            # Page catalogue
├── product.html            # Page produit détaillé
├── about.html              # Page À propos
├── contact.html            # Page Contact
├── cart.html               # Page Panier
├── favorites.html          # Page Favoris
├── faq.html                # Page FAQ
├── assets/
│   ├── css/
│   │   └── style.css       #Styles principaux
│   ├── js/
│   │   └── script.js       #Logique JavaScript
│   └── images/             #Images (placeholders utilisés pour le moment)
```

## Fonctionnalités implémentées

### Interface utilisateur
- Header fixe avec effet de défilement
- Overlay de recherche accessible via icône
- Boutons d'action (panier, favoris, recherche) avec compteurs
- Design glassmorphism et gradients modernes
- Animations d'apparition au défilement

### Catalogue et produits
- Grille de produits responsive
- Filtrage par catégorie
- Recherche textuelle
- Tri (prix, note, nom, par défaut)
- Cartes produits avec image, nom, catégorie, note, prix
- Badges de stock faible
- Boutons d'ajout au panier et aux favoris

### Panier
- Affichage détaillé des articles
- Modification de quantité (+/-)
- Suppression d'articles
- Calcul automatique du sous-total et total
- Indicateur de livraison gratuite

### Favoris
- Liste des produits sauvegardés
- Bouton toggle favori sur chaque produit
- Indicateur de compteur dans le header

### Détails produit
- Galerie d'image principale
- Informations détaillées (description, catégorie, note, prix, stock)
- Sélection par onglets (Description, Ingrédients, Avis)
- Témoignages clients liés au produit
- Boutons d'ajout au panier et aux favoris

### Pages informatives
- À propos avec histoire, valeurs et statistiques
- Contact avec formulaire fonctionnel
- FAQ accordion interactive

## Technologies utilisées

- HTML5 sémantique
- CSS3 moderne (variables, flexbox, grid, animations)
- JavaScript vanilla (ES6+)
- Google Fonts (Poppins)
- SVG pour les icônes

## Personnalisation

### Modifier les produits
Les données des produits sont définies dans `assets/js/script.js` dans la constante `products`. Pour ajouter, modifier ou supprimer des produits, éditez ce tableau.

### Changer les couleurs
Les couleurs primaires sont définies dans `assets/css/style.css` :
- Primaire : `#ff6b6b` (corail)
- Secondaire : `#4ecdc4` (turquoise)
- Ces couleurs sont utilisées dans des gradients linéaires à 135°

## Développement

Le site utilise uniquement des technologies front-end et peut être ouvert directement dans un navigateur. Aucun serveur n'est requis pour le développement ou le test local.

Pour simuler un fonctionnement complet :
- Le panier et les favoris utilisent le `localStorage` pour persister les données entre les sessions
- Les formulaires montrent des exemples de gestion (à connecter à un backend réel pour la production)

## Compatibilité

- Compatible avec tous les navigateurs modernes (Chrome, Firefox, Safari, Edge)
- Responsive sur toutes tailles d'écran (mobile: 320px+, tablette: 768px+, desktop: 1024px+)