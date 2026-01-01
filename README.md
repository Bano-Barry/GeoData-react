GeoData est une application web minimaliste développée en React, conçue pour afficher des informations sur les pays africains. Elle récupère les données depuis l'API publique REST Countries, les trie par ordre alphabétique et les présente sous forme de cartes interactives dans une grille responsive. Ce projet démontre des compétences en développement frontend moderne, incluant la gestion d'APIs, le styling avec Tailwind CSS et l'architecture de composants React.

Fonctionnalités

- Récupération de données : Fetch automatique des pays africains via une API REST.
- Tri alphabétique : Les pays sont triés par nom commun pour une navigation facile.
- Affichage en grille : Grille responsive adaptée aux écrans de différentes tailles (mobile, tablette, desktop).
- Cartes interactives : Chaque carte représente un pays et peut révéler plus d'informations (extension possible avec un modal).
- Styling moderne : Utilisation de Tailwind CSS pour un design sombre et professionnel.

Technologies Utilisées

- React : Bibliothèque JavaScript pour la construction d'interfaces utilisateur.
- Vite : Outil de build rapide pour le développement frontend.
- Tailwind CSS : Framework CSS utilitaire pour un styling rapide et responsive.
- API REST Countries : Source de données pour les informations géographiques.

Structure du projet
geodata/
├── public/
├── src/
│ ├── components/
│ │ ├── ListCard.jsx
│ │ └── ModalContent.jsx
│ ├── assets/
│ ├── App.jsx
│ ├── index.css
│ └── main.jsx
├── index.html
├── package.json
├── tailwind.config.js
├── postcss.config.js
├── vite.config.js
└── README.md
