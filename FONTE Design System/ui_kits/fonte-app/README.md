# UI kit — application FONTE

Recréation cliquable de l'app de séance, à 390 px de large (portrait, dark only).

| Fichier | Rôle |
| --- | --- |
| `index.html` | Monte l'app ; charge `styles.css`, `_ds_bundle.js`, `data.js` puis les écrans. |
| `data.js` | Contenu réel : full body A (squat 4×12 @50, développé couché 4×12 @50, tractions assistées 10 reps / 25 kg d'assistance, dips assistées 4×10 @21), historique, courbe squat. |
| `HomeScreen.jsx` | Accueil aéré : prochaine séance, anneau objectif hebdo, volume 7 jours, historique. |
| `SessionScreen.jsx` | Séance en cours, dense : stepper charge/reps, lignes de séries, barre qui refroidit, sheet d'ajout, toast + PR. |
| `ExerciseScreen.jsx` | Détail d'exercice : meilleure série, période segmentée, sparkline, historique. |
| `App.jsx` | Navigation par onglets + écrans Historique / Progression / Profil. |

Parcours : **Démarrer la séance** → séance dense → **Valider la série** déclenche le repos (barre qui refroidit) et, sur la série 3 du squat, le record. Onglets Historique / Progression → une ligne ouvre le détail d'exercice.

Aucune persistance : l'état est en mémoire. L'app réelle stocke en IndexedDB.
