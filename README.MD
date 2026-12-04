# Gestionnaire de Catalogue de Plantes

Une application web modulaire développée en JavaScript vanilla permettant de gérer un inventaire de plantes, de suivre les stocks et la valeur totale, et de consulter la météo locale en temps réel.

---

## Description du projet

Cette application offre une interface complète pour gérer un catalogue de plantes : ajout, modification, suppression, recherche instantanée, filtrage par catégorie et tri dynamique. Les données initiales sont chargées depuis un fichier JSON local, puis sauvegardées automatiquement dans le `localStorage` du navigateur pour conserver toutes les modifications.

---

## Fonctionnalités

* **Gestion du catalogue (CRUD) :**
  * Affichage des plantes sous forme de cartes détaillées.
  * Ajout d'une nouvelle plante via un formulaire modal.
  * Modification des informations d'une plante existante.
  * Suppression d'une plante avec fenêtre de confirmation.
* **Recherche, filtrage et tri dynamiques :**
  * Recherche en temps réel par nom de plante à chaque caractère saisi.
  * Filtrage par catégorie (*Aromatique*, *Plante d'intérieur*, *Arbre fruitier*, *Succulente*, *Plante ornementale*).
  * Tri des résultats par nom (`A → Z` / `Z → A`), prix (`Croissant` / `Décroissant`) ou stock (`Croissant` / `Décroissant`).
* **Indicateurs clés (KPI) :** Calcul et mise à jour automatique du nombre total de variétés, du stock global et de la valeur totale de l'inventaire.
* **Persistance des données :** Sauvegarde automatique dans le `localStorage`.
* **Météo en direct :** Récupération des conditions météorologiques via l'API Open-Meteo avec gestion des états de chargement, de succès et d'erreur.

---

## Technologies utilisées

* **HTML5** & **CSS3**
* **JavaScript ES6+ (Modules)**
* **API `localStorage`** (persistance côté client)
* **API Fetch** & **Open-Meteo API** (données météo)

---

## Structure du projet

```text
├── index.html          # Structure HTML, barre d'outils et fenêtres modales
├── css/                # Feuilles de style
├── data/
│   └── plants.json     # Données initiales du catalogue
└── js/
    ├── main.js         # Écouteurs d'événements et initialisation de l'application
    ├── store.js        # Gestion de l'état, filtrage, tri et localStorage
    ├── api.js          # Appels Fetch (plants.json et API Open-Meteo)
    └── ui.js           # Affichage DOM des cartes, KPI et messages d'état