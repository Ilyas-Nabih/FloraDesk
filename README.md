# 🌿 FloraDesk — Gestion de Pépinière & Météo Agricole

Application web Front-End **responsive** en **JavaScript Vanilla** permettant de gérer l'inventaire d'une pépinière et de consulter la météo en temps réel de la ville de la ferme, afin d'adapter l'arrosage.

Projet réalisé dans le cadre de la formation **YouCode — Simplon** (Brief « FloraDesk », 30/11/2026 → 04/12/2026).

---

## 📸 Captures d'écran

> Ajoutez vos captures dans un dossier `assets/screenshots/` puis décommentez/adaptez les lignes ci-dessous.

| Mobile (375px) | Tablette (768px) | Desktop (1440px) |
|:---:|:---:|:---:|
| ![Mobile](assets/screenshots/mobile.png) | ![Tablette](assets/screenshots/tablet.png) | ![Desktop](assets/screenshots/desktop.png) |

---

## 🔗 Liens

- **🌐 Application déployée** : [Voir la démo en ligne]([https://VOTRE-LIEN-ICI](https://ilyas-nabih.github.io/FloraDesk/))
- **Tableau de suivi (Jira)** : [Board FloraDesk (FLOR)](https://ilyasnabih17-1792770728778.atlassian.net/jira/software/projects/FLOR/boards/37?filter=assignee%20%3D%20empty&groupBy=none)
- **Dépôt** : https://github.com/Ilyas-Nabih/FloraDesk

---

## ✨ Fonctionnalités

### 📊 Tableau de bord (KPIs dynamiques)
Calculés avec `filter` et `reduce`, mis à jour sans rechargement :
- **Références** : nombre d'espèces en stock
- **Quantité totale** : nombre global d'unités
- **Valeur du stock** : valeur financière totale en DH
- **Stock critique** : nombre de plantes avec une quantité ≤ 5

### 🌦️ Widget météo par ville (Open-Meteo)
- Sélection d'une ville marocaine (Tangier, Rabat, Youssoufia, Nador, Safi, Casablanca, Agadir, Marrakech, Meknès, Berkane)
- Affichage de la **température**, du **vent**, de l'**humidité** et des **précipitations**
- **Conseil d'arrosage** automatique selon la température
- Gestion des états : **chargement** (`Chargement…`), **ville introuvable** et **erreur réseau** (`try / catch`)

### 🪴 Gestion de l'inventaire (CRUD complet)
- **Chargement initial** depuis `js/plants.json` via `fetch` + `async / await`
- **Ajout** d'une plante (nom, catégorie, quantité, prix, URL d'image optionnelle) avec identifiant unique (`Date.now()`)
- **Modification** : le formulaire est pré-rempli (catégorie, quantité, prix), avec mise à jour immédiate du state et du DOM
- **Suppression** avec **confirmation** préalable
- **Badge « Stock critique »** affiché automatiquement dès que `quantité ≤ 5`
- Affichage en **grille responsive de cartes**

### ✅ Validation par Regex (temps réel + à la soumission)
| Champ | Règle |
|---|---|
| Nom | 2 à 50 lettres (accents, espaces et apostrophes acceptés) |
| Quantité | Entier ≥ 0 |
| Prix | Nombre positif, jusqu'à 2 décimales (`,` ou `.`) |
| URL image | Vide ou lien commençant par `http://` ou `https://` |

Les messages d'erreur sont affichés sous chaque champ, avec l'attribut `aria-invalid`.

### 🔍 Recherche, filtre et tri
- **Recherche dynamique** par nom
- **Filtre par catégorie** (liste générée automatiquement à partir des données)
- **Tri** : nom (A→Z / Z→A), prix (croissant / décroissant), quantité (croissante / décroissante)
- Bouton **Réinitialiser** pour remettre à zéro recherche, filtre et tri
- Recherche, filtre et tri sont **combinables** (fonction `appliquerTout()`)

---

## 🛠️ Technologies utilisées

| Technologie | Usage |
|---|---|
| **HTML5** sémantique | Structure de la page (`header`, `main`, `section`, `article`, `form`) |
| **Tailwind CSS** (CDN) | Mise en page et design responsive |
| **JavaScript Vanilla (ES6+)** | Logique, DOM, CRUD, validation (aucun framework) |
| **Fetch API** + `async / await` | Chargement du JSON et appels API |
| **Open-Meteo Geocoding API** | Conversion nom de ville → latitude / longitude |
| **Open-Meteo Forecast API** | Météo actuelle (sans clé API) |
| **Git / GitHub** | Versioning avec commits conventionnels |

---

## 📁 Structure du projet

```
FloraDesk/
├── assets/
│   └── photos/          # Logo et images
├── js/
│   ├── plants.json      # Données initiales des plantes
│   └── script.js        # Logique de l'application
├── index.html           # Page principale
├── tailwind.config.js   # Configuration Tailwind
└── README.md
```

---

## 🚀 Installation et lancement

Aucune installation de dépendances n'est nécessaire (Tailwind est chargé via CDN).

> ⚠️ Le chargement de `plants.json` utilise `fetch`. L'application doit donc être lancée via un **serveur local** et non en ouvrant directement `index.html` (`file://`).

### 1. Cloner le dépôt
```bash
git clone https://github.com/Ilyas-Nabih/FloraDesk.git
cd FloraDesk
```

### 2. Lancer un serveur local

**Option A — VS Code (recommandé)** : installer l'extension **Live Server**, puis clic droit sur `index.html` → *Open with Live Server*.

**Option B — Python**
```bash
python -m http.server 5500
```
Puis ouvrir http://localhost:5500

**Option C — Node.js**
```bash
npx serve .
```

> Une connexion Internet est requise pour Tailwind (CDN), la police Google Fonts et l'API météo.

---

## 🧪 Scénario de test

1. **Responsive & accessibilité** : tester sur 375px, 768px et 1440px + navigation clavier (`Tab`) dans le formulaire.
2. **Validation** : soumettre avec un nom vide, un prix négatif (`-20`) ou une quantité invalide (`abc`) → soumission bloquée avec messages d'erreur.
3. **CRUD & stock critique** : vérifier le chargement initial, ajouter *Menthe Verte* (15 DH, stock 8), modifier le stock à 4 → le badge « Stock critique » apparaît, tester la suppression (annuler puis confirmer).
4. **API météo** : changer de ville (Agadir → Berkane) puis tester en mode *Offline* (DevTools) → message d'erreur clair, sans crash.
5. **Recherche, filtre, tri** : chercher `xyz123`, puis combiner filtre par catégorie et tri par prix décroissant.

---

## 🧠 Choix techniques

- **Source de vérité unique** : le tableau `plants` en mémoire ; chaque action (ajout, modification, suppression) met à jour ce tableau puis rafraîchit l'affichage.
- **`appliquerTout()`** : une seule fonction centralise recherche + filtre + tri, puis appelle `afficherCarte()`.
- **Fonctions séparées** par responsabilité : `KPI()`, `afficherCarte()`, `validationDesChamps()`, `trierPlantes()`, `fetchPlants()`, `fetchMeteo()`, `conseil()`.
- **Construction du DOM** avec `createElement` (pas de `innerHTML` avec des données utilisateur, ce qui limite les risques XSS).
- **Modification** : le nom et l'image sont verrouillés en mode édition ; seuls la catégorie, la quantité et le prix sont modifiables.

---

## 🗺️ Pistes d'amélioration

- [ ] Persistance avec `localStorage` (inventaire + dernière ville sélectionnée)
- [ ] *Empty state* dédié quand aucun résultat ne correspond à la recherche
- [ ] Loader pendant le chargement de `plants.json`
- [ ] Séparation du code en modules (`api.js`, `render.js`, `validation.js`)
- [ ] Suivi d'arrosage par dates, module de vente rapide, export CSV

---

## 🔀 Workflow Git

Commits conventionnels utilisés :

| Préfixe | Utilisation |
|---|---|
| `feat:` | Nouvelle fonctionnalité |
| `fix:` | Correction de bug |
| `style:` | Changement visuel / CSS |
| `refactor:` | Réorganisation du code |
| `docs:` | Documentation |

---

## 👤 Auteur

**Ilyas Nabih** — Formation YouCode, promotion 2026-2027
GitHub : [@Ilyas-Nabih](https://github.com/Ilyas-Nabih)

---

## 📄 Licence

Projet pédagogique — usage libre à des fins d'apprentissage.
