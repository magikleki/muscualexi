# FONTE

Carnet de musculation personnel. PWA installable sur iPhone, **entièrement locale et hors-ligne** :
les séances sont stockées dans IndexedDB, sur le téléphone, et ne partent sur aucun serveur.

Aucune dépendance, aucun build, aucun `npm install`. On édite un fichier, on pousse, c'est en ligne.

---

## Installer sur l'iPhone

1. Ouvrir l'URL GitHub Pages **dans Safari** (Chrome iOS ne sait pas installer de PWA).
2. Bouton Partager → **Sur l'écran d'accueil**.
3. Lancer l'app depuis son icône : plein écran, sans barre Safari, et elle démarre sans réseau.
4. Dans **Profil → Stockage**, appuyer sur **Demander le stockage durable**.

L'installation sur l'écran d'accueil n'est pas cosmétique : elle met la base à l'abri de la purge
des données qu'iOS applique aux sites simplement visités.

## Sauvegarder

**Profil → Exporter mes données** produit un JSON à ranger dans Fichiers ou iCloud Drive.

C'est la seule protection contre une suppression de l'app ou une réinstallation d'iOS.
À faire de temps en temps. L'import remplace intégralement le contenu de l'app.

---

## Ce que fait l'app

| Écran | Contenu |
| --- | --- |
| **Accueil** | Prochaine séance (rotation entre les programmes), régularité de la semaine, dernières séances. |
| **Séance** | Saisie série par série : stepper charge + stepper répétitions, validation, ajout d'exercice hors programme, note par exercice. |
| **Historique** | Séances par mois, détail d'une séance avec ses séries et ses records. |
| **Progression** | Régularité sur 8 semaines ; par exercice : charge max, 1RM estimé, courbe et historique. |
| **Profil** | Objectif hebdomadaire, poids de corps, programmes, bibliothèque d'exercices, sauvegarde. |

### Trois types d'exercices

- **Charge libre** — la charge saisie est la charge soulevée.
- **Poids du corps** — la valeur saisie est le lest ajouté (0 = poids du corps seul).
- **Assisté** — la valeur saisie est l'assistance. Moins d'assistance = plus fort, et la progression
  est calculée dans ce sens.

Pour les deux derniers, la charge réelle se déduit du **poids de corps** renseigné dans le profil.
Le modifier recalcule les statistiques passées.

### Records et 1RM

Un record est déclenché quand la charge réelle dépasse la meilleure de l'historique de cet exercice.
Le 1RM estimé utilise la formule d'Epley — `charge × (1 + reps / 30)` — fiable jusqu'à une douzaine
de répétitions, indicative au-delà.

---

## Structure

```
index.html            coquille : appbar, zone de défilement, tabbar
manifest.json         déclaration PWA
sw.js                 service worker — précache tout, démarrage sans réseau
app/
  main.js             routage et rendu
  store.js            état, mutations, persistance, données de départ
  db.js               accès IndexedDB
  stats.js            charge effective, 1RM, records, régularité
  format.js           formatage français (virgule décimale, espace fine, dates)
  ui.js               composants FONTE en DOM natif
  app.css             mise en page applicative
  screens/            home · session · history · progress · profile
ds/                   design system FONTE (tokens, base, composants, lib)
fonts/                Archivo et Instrument Sans, variables, sous-ensemble latin
assets/               marque et icônes
tools/serve.js        serveur statique de développement
FONTE Design System/  système source complet, avec ses guidelines et son UI kit
```

`ds/` est une copie de travail du design system : seul `ds/tokens/fonts.css` diffère de la source,
pour auto-héberger les polices au lieu de les charger depuis Google Fonts. Rien n'est en dur
ailleurs — couleurs, espacements, rayons et durées viennent tous des tokens.

## Développer

```bash
node tools/serve.js
```

Puis http://localhost:5173. Pour tester depuis l'iPhone sur le même Wi-Fi, remplacer `localhost`
par l'IP du PC — l'installation sur l'écran d'accueil, elle, exige le HTTPS de GitHub Pages.

**À chaque mise en ligne**, incrémenter ensemble `CACHE` dans `sw.js` et `APP_VERSION` dans
`app/version.js`, sinon le service worker continue de servir les anciens fichiers.
