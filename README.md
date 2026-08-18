# FONTE

Carnet de musculation personnel. PWA installable sur iPhone, **entièrement locale et hors-ligne** :
les séances sont stockées dans IndexedDB, sur le téléphone, et ne partent sur aucun serveur.

Aucune dépendance, aucun build, aucun `npm install`. On édite un fichier, on pousse, c'est en ligne.

---

## Vocabulaire

| Terme | Ce que c'est |
| --- | --- |
| **Exercice** | Un mouvement : squat, tractions assistées, élévations latérales. |
| **Séance** | Un modèle réutilisable : une liste d'exercices avec séries, répétitions et charges. |
| **Programme** | Un plan sur plusieurs semaines, construit à partir de séances, dont la progression des charges est **générée automatiquement**. |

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
L'import remplace intégralement le contenu de l'app, et sait relire une sauvegarde de la v1.

---

## Ce que fait l'app

| Écran | Contenu |
| --- | --- |
| **Accueil** | La séance du jour — dictée par le programme actif s'il y en a un, sinon en rotation entre les séances types. Avancement de la semaine, régularité, dernières séances. |
| **Séance** | Saisie série par série. Rappel de la dernière performance, suggestion de charge, réordonnancement des exercices au doigt, écran maintenu allumé. |
| **Historique** | Séances par mois, détail d'une séance avec ses séries et ses records. |
| **Progression** | Régularité sur 8 semaines, records, et par exercice : charge max, 1RM estimé, courbe et historique. |
| **Profil** | Objectif hebdomadaire, poids de corps, programmes, séances, exercices, sauvegarde. |

### Génération de la progression

À la création d'un programme, on choisit des séances, une durée en semaines, un rythme et
éventuellement une semaine de décharge. Les charges de chaque semaine sont alors générées :

| Type d'exercice | Progression |
| --- | --- |
| Charge libre | La charge monte d'un pas par cran gagné. |
| Assisté | L'assistance descend d'un pas par cran, plancher à 0. |
| Poids du corps | Les répétitions montent, sauf si un lest est utilisé — auquel cas c'est le lest. |

Le pas est celui de l'exercice : 2,5 kg au squat, 1 kg aux élévations latérales, 5 kg à la presse.
Le rythme donne le nombre de crans par semaine — prudent 0,5 · standard 1 · soutenu 1,5.
Les valeurs restent sur la grille `charge de départ + n × pas`, donc toujours composables avec
des disques réels : une séance réglée à 21 kg reste à 21 kg en semaine 1, pas 20.

Chaque semaine générée reste modifiable à la main. **Régénérer** recalcule tout depuis les
séances types et écrase ces retouches.

### Objectifs

L'écran d'un programme affiche les séances faites sur prévues, le pourcentage de la semaine,
celui du programme entier, et un tableau semaine par semaine avec le statut de chacune.

### Suggestion de charge

Si la dernière fois toutes les séries d'un exercice ont tenu la même charge sans perdre de
répétitions, l'app propose le cran du dessus. **Quand la séance vient d'un programme, le
programme fait foi** : la suggestion n'est alors qu'une remarque affichée.

### Trois types d'exercices

- **Charge libre** — la charge saisie est la charge soulevée.
- **Poids du corps** — la valeur saisie est le lest ajouté (0 = poids du corps seul).
- **Assisté** — la valeur saisie est l'assistance. Moins d'assistance = plus fort.

Pour les deux derniers, la charge réelle se déduit du **poids de corps** renseigné dans le profil.
Le modifier recalcule les statistiques passées.

### Records et 1RM

Un record est déclenché quand la charge réelle dépasse la meilleure de l'historique de cet exercice.
Le 1RM estimé utilise la formule d'Epley — `charge × (1 + reps / 30)` — fiable jusqu'à une douzaine
de répétitions, indicative au-delà.

---

## Gestes

- **Retour** : chevron en haut à gauche, glissement depuis le bord gauche, ou Échap au clavier.
- **Fermer une fenêtre** : tapoter à côté. Safari iOS n'envoyant pas de `click` aux `<div>`
  ordinaires, le voile écoute aussi `pointerdown` et porte un `cursor: pointer`.
- **Réordonner** : saisir la poignée à gauche d'une ligne et glisser. Disponible dans l'éditeur de
  séance, pendant la séance en cours, et sur les séances d'une semaine de programme.

---

## Structure

```
index.html            coquille : appbar, zone de défilement, tabbar
manifest.json         déclaration PWA
sw.js                 service worker — précache tout, démarrage sans réseau
app/
  main.js             routage (pile de navigation) et rendu
  store.js            état, mutations, persistance, données de départ
  db.js               accès IndexedDB et migrations de schéma
  progression.js      génération des charges semaine par semaine
  stats.js            charge effective, 1RM, records, régularité
  format.js           formatage français (virgule décimale, espace fine, dates)
  ui.js               composants FONTE en DOM natif, sheets, glisser-déposer
  app.css             mise en page applicative
  screens/            home · session · history · progress · records · profile · workouts · programs
ds/                   design system FONTE (tokens, base, composants, lib)
fonts/                Archivo et Instrument Sans, variables, sous-ensemble latin
assets/               marque et icônes
tools/serve.js        serveur statique de développement
FONTE Design System/  système source complet, avec ses guidelines et son UI kit
```

`ds/` est une copie de travail du design system : seul `ds/tokens/fonts.css` diffère de la source,
pour auto-héberger les polices au lieu de les charger depuis Google Fonts. Rien n'est en dur
ailleurs — couleurs, espacements, rayons et durées viennent tous des tokens. Deux valeurs sont
délibérément redéfinies dans `app/app.css` : la hauteur de la tabbar (76 px au lieu de 64) et le
curseur du voile des sheets.

## Base de données

| Version | Schéma |
| --- | --- |
| v1 | `exercises` · `programs` (modèles de séance) · `sessions` · `settings` |
| v2 | Le vocabulaire change : `workouts` reçoit les anciens modèles, `programs` est réutilisé pour les plans pluri-hebdomadaires, `sessions.programId` devient `sessions.workoutId`. |

La migration est automatique et sans perte au premier lancement de la v1.1. Elle a été vérifiée
sur une base v1 réelle : modèles, séances enregistrées, notes et réglages sont conservés.

## Développer

```bash
node tools/serve.js
```

Puis http://localhost:5173. Pour tester depuis l'iPhone sur le même Wi-Fi, remplacer `localhost`
par l'IP du PC — l'installation sur l'écran d'accueil, elle, exige le HTTPS de GitHub Pages.

**À chaque mise en ligne**, incrémenter ensemble `CACHE` dans `sw.js` et `APP_VERSION` dans
`app/version.js`, sinon le service worker continue de servir les anciens fichiers.
