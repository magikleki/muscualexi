# FONTE — Design System

**FONTE** est une PWA mobile de suivi de séances de musculation. Un seul utilisateur pour l'instant : **Alex**, coureur qui se met sérieusement à la fonte, deux séances full body par semaine. L'app sert **pendant** la séance — mains moites, une main occupée, entre deux séries. Ce contexte d'usage commande toutes les décisions du système.

Le nom porte la direction artistique : « soulever de la fonte », et la fonte comme métal en fusion. Fond de **fer froid**, accent **orange incandescent**. L'orange n'est pas décoratif : c'est de la chaleur déposée là où il y a de l'effort.

**Thèse produit :** Revolut appliqué à la salle. Un chiffre énorme, une action évidente, tout le reste en retrait. Pendant une série, la seule question posée est « combien ? » et la seule réponse possible tient en deux pouces.

## Sources

Ce système a été produit **from scratch** à partir d'un brief écrit (spécification FONTE, fournie en français dans la conversation). Aucun codebase, aucun fichier Figma, aucune maquette n'ont été fournis :

- pas de repo GitHub, pas de lien Figma, pas de screenshots ;
- les valeurs de tokens (couleurs, espacements, rayons, durées) et la géométrie de la marque sont **littéralement celles du brief** ;
- tout le reste (composants, écrans, copy) est une exécution de ce brief.

## Écarts assumés par rapport au brief

1. **Polices non auto-hébergées.** Les binaires `woff2` d'Archivo et Instrument Sans n'ont pas pu être récupérés dans ce projet. `tokens/fonts.css` charge Google Fonts, avec le bloc `@font-face` auto-hébergé prêt à l'emploi en commentaire. **Action attendue :** déposer les deux fichiers variables sous-ensemblés latin dans `fonts/`, supprimer l'`@import`, décommenter. Tant que ce n'est pas fait, le critère « zéro requête réseau » n'est pas rempli.
2. **`--f-ink-400` ne passe pas AA sur `--f-ink-800`** (3,4:1). Il est donc réservé aux icônes inactives, aux séparateurs et au texte ≥ 24 px. Le texte secondaire utilise `--f-ink-200` (7,4:1). Voir la carte « Contraste sur surface ».
3. **Composants livrés en React** (`.jsx` + `.d.ts`), format exigé par ce projet, avec **tout le style en CSS natif** dans `components/**/f-*.css`. Les comportements du brief (`haptic`, `countUp`, appui long, drag de sheet, refroidissement) sont implémentés dans les composants ; `haptic()` et `countUp()` restent des modules JS purs réutilisables (`components/lib/`). Un portage HTML/CSS/JS natif sans React est direct : le CSS et les modules `lib/` sont déjà sans dépendance.
4. **Un fichier CSS par composant** comme demandé, agrégés par `components/components.css`.
5. **Livré en une passe** plutôt qu'en cinq étapes avec arrêt : tout est là, on itère maintenant sur ce qui ne va pas.

Budget respecté : **CSS ≈ 22,8 Ko** non minifié (< 30 Ko), modules JS `lib/` ≈ 2 Ko.

---

## Content fundamentals

**Langue :** français, tutoiement (« Commence par un full body »). L'app parle à Alex, pas à des utilisateurs.

**Ton :** direct, factuel, sans encouragement automatique. Le système ne félicite pas d'être venu ; il constate un chiffre. Le seul moment euphorique autorisé est le record personnel.

**Casing :** phrase capitalisée partout, sauf l'`eyebrow` qui est en capitales avec tracking 0,10em.

**L'eyebrow porte toujours une information réelle.** Écrire « SÉRIE 3 SUR 4 », « DERNIÈRE SÉANCE — IL Y A 4 JOURS », « 10 REPS · 25 KG D'ASSISTANCE », « RECORD SQUAT — 52,5 KG ». Jamais « INFORMATIONS », « DÉTAILS », « MA SÉANCE ».

**Chiffres :** virgule décimale française (52,5 kg), espace fine comme séparateur de milliers (4 820 kg), unité en `label` gris à côté du chiffre — jamais dans la même graisse que le chiffre.

**Boutons :** verbe à l'infinitif ou impératif, 1 à 3 mots. « Valider la série », « Ajouter un exercice », « Passer », « +30 s ». Jamais « OK », « Envoyer », « Continuer ».

**États vides :** une phrase qui dit quoi faire, jamais d'excuse ni d'humour. « Aucune séance enregistrée. Commence par un full body. » Interdit : « Oups », « On n'a rien trouvé », « Il semble que… ».

**Emoji : jamais.** Aucun emoji nulle part — ni en interface, ni en copy. Les seuls signes non alphabétiques utilisés sont le point médian `·` (séparateur dans les lignes de séries), le tiret cadratin `—` (dans les eyebrows), le multiplié `×` (4 × 12) et les guillemets français.

**Vibe :** atelier, machine, instrument de mesure. Pas de vocabulaire coach ni de gamification (« streak », « badge », « niveau »). « Volume », « tonnage », « RPE », « charge », « assistance ».

---

## Visual foundations

**Couleur.** Sept gris **chauds, jamais bleutés** (`--f-ink-900` → `--f-ink-050`) et un seul accent : l'incandescence (`--f-molten-400/500/600`, plus `--f-molten-soft` pour un fond de série validée et `--f-molten-grad` pour le bouton primaire et la marque). Le sémantique est volontairement pauvre : or `--f-pr` pour le record (jamais orange), vert `--f-ok`, rouge `--f-danger`. Dark mode uniquement, pas de thème clair.

**Type.** Deux familles. **Archivo** en width étendue 112 % / 700 pour tous les grands chiffres — charge, reps, volume, minuteur : le côté cadran d'instrument. **Instrument Sans** pour l'interface et le texte. `font-variant-numeric: tabular-nums` partout où un chiffre peut changer, sinon la mise en page tremble. Échelle en classes `.f-display-xl / -l / -m`, `.f-title`, `.f-body`, `.f-label`, `.f-eyebrow`, `.f-mono-set`.

**Espacement.** Base 4, `--f-s1` (4) → `--f-s10` (72). **Deux densités :** pendant la séance, dense — toutes les séries d'un exercice visibles d'un coup, en lignes tabulaires de 4 px de gouttière ; partout ailleurs, aéré — gouttière `--f-s6`, beaucoup de noir, une information par bloc.

**Fonds.** Aplats de fer, rien d'autre. **Aucune image**, aucune illustration, aucune photo, aucune texture, aucun motif répété. Le seul dégradé décoratif autorisé est `--f-molten-grad` (bouton primaire, marque) ; le seul dégradé porteur d'information est le refroidissement du minuteur.

**Bordures et élévation.** Hairline 1 px `--f-ink-600` (`--f-line`) pour toute séparation. **Aucune ombre portée molle, aucun glassmorphism.** L'élévation se dit par la couleur de surface (800 → 700) et par le halo `--f-glow` (anneau orange 1 px + diffusion basse) réservé à l'élément actif ; `--f-glow-pr` en or pour le record. Le seul flou du système est un `backdrop-filter: blur(12px)` sur la tabbar et l'appbar collantes.

**Rayons.** `sm` 10 (lignes de séries), `md` 14 (boutons du stepper, inputs), `lg` 20 (cartes), `xl` 28 (bottom sheets), `full` (boutons, chips, pastilles, barre du minuteur).

**Cartes.** Surface `--f-ink-800`, rayon `lg`, hairline, padding `--f-s5`, pas d'ombre. Trois variantes : plate, interactive (press `scale(.985)`), accentuée (bordure gauche orange 3 px — réservée à l'élément en cours).

**Animation.** Marquée, assumée. `--f-d1` 120 ms pour la réaction tactile, `--f-d2` 200 ms pour un état, `--f-d3` 320 ms pour un écran ou une sheet, `--f-d4` 520 ms pour une orchestration. Deux courbes : `--f-spring` (rebond, dépassement) pour tout ce qui arrive et tout ce qui glisse ; `--f-out` (décélération franche) pour tout ce qui se pose. Les nombres qui changent **comptent** (`countUp`), ils ne sautent pas. Les sheets montent avec 4 px de dépassement. `prefers-reduced-motion` fait tomber toutes les durées à 1 ms et remplace les rebonds par des fondus — sauf le gradient de refroidissement, qui est de l'information.

**Hover.** Surface d'un cran plus clair (800 → 700, 700 → 600) ou texte qui passe de `ink-200` à `ink-050`. Sur le primaire, l'orange **s'éclaircit** (molten-500 → 400). Jamais d'opacité pour signaler un hover.

**Press.** `scale(.96)` sur les boutons et les chips (`.985` sur une carte), en `--f-d1`, retour en `--f-spring`, et sur le primaire l'orange **s'assombrit** (molten-600). C'est la réponse tactile la plus importante du système : mains moites, on doit voir que ça a pris.

**Focus.** `:focus-visible` uniquement, double anneau `--f-focus` (2 px de fond + 2 px d'orange), jamais supprimé.

**Transparence.** Trois usages seulement : `--f-molten-soft` (série validée), `--f-scrim` (fond assombri sous une sheet), et les `color-mix()` des halos et bordures sémantiques. Pas de carte translucide.

**Layout.** Mobile-first strict, portrait, 390 px de référence. `env(safe-area-inset-*)` partout. Éléments fixes : appbar collante en haut (qui se compacte au scroll), tabbar 64 px en bas — toujours au-dessus du clavier. Zone tactile 44 × 44 px minimum, 56 × 56 pour le stepper et les boutons `lg`.

**Imagerie.** Aucune. Si un jour il en faut, la règle est : chaud, contrasté, grain visible, jamais de teinte froide.

**Élément signature.** La barre qui refroidit (`RestTimer`) : barre pleine largeur incandescente au départ, qui refroidit vers le gris fer de gauche à droite au fil du décompte, halo qui suit le front de refroidissement, pulsation unique + flash haptique à zéro. C'est le seul endroit où le système a le droit d'être spectaculaire.

---

## Iconography

**Jeu maison, aucune librairie importée.** 14 glyphes dessinés sur grille 24, trait **1,75 px**, `stroke-linecap: round`, `stroke-linejoin: round`, jamais de remplissage : `plus`, `minus`, `check`, `timer`, `history`, `trend`, `profile`, `dumbbell`, `chevron`, `close`, `edit`, `trash`, `flame`, `trophy`.

Deux distributions du même jeu, à partir de la même source (`assets/icons/icons.json`) :
- `assets/icons/icons.svg` — sprite `<symbol>` + `<use>` pour l'app native HTML ;
- `components/lib/icons.js` + `<Icon name="…" />` pour le React de ce design system.

Taille par défaut 24 px (22 en tabbar, 20 en ligne de liste, 26 dans le stepper). Couleur : `currentColor` par défaut, `--f-ink-400` pour un état inactif, `--f-molten-500` pour l'onglet actif. Aucune icône pleine, aucune icône colorée, aucun pictogramme illustratif.

**Emoji : jamais.** Aucun caractère unicode utilisé comme icône, à l'exception des séparateurs typographiques listés plus haut.

**Marque :** `assets/brand/mark-color.svg` (plaque `--f-molten-grad`, F en `--f-ink-900`), `mark-mono.svg` (F en `--f-ink-050`, fond transparent), `mark-flat.svg` (aplat `--f-molten-500`, pour le favicon 16 px), `lockup.svg`, `favicon.svg`, `icon-192.png`, `icon-512.png`, `icon-maskable-512.png`. Le F est un squelette : montant vertical + deux barres rackées, bouts arrondis r=2.

---

## Index

| Fichier | Contenu |
| --- | --- |
| `styles.css` | Point d'entrée global — uniquement des `@import`. |
| `tokens/` | `fonts.css`, `colors.css`, `spacing.css`, `motion.css`, `elevation.css`, `typography.css`. |
| `base/` | `reset.css`, `layout.css` (safe areas, rails, densités). |
| `components/` | Primitives React + un CSS `f-*.css` par composant. |
| `guidelines/` | 17 cartes de fondation (couleurs, type, espacement, marque, mouvement). |
| `ui_kits/fonte-app/` | Recréation cliquable de l'app — voir son `README.md`. |
| `showcase.html` | Galerie 390 px : tous les composants, tous les états, les trois écrans-maquettes. |
| `DESIGN.md` | Doc d'usage : quand utiliser quoi, exemples de code, règles d'accessibilité. |
| `manifest.webmanifest` | Bloc PWA + icônes. |
| `assets/` | `brand/` (marques, lockup, favicon, icônes PWA), `icons/` (sprite + source JSON). |
| `SKILL.md` | Enveloppe Agent Skill pour réutilisation hors de ce projet. |

### Components

Structure — **Shell**, **TabBar**, **AppBar**
Contenu — **Card**, **Stat**, **Row**, **Empty**, **Skeleton**
Saisie — **Stepper**, **SetRow**, **Segmented**, **Chip**, **Sheet**
Boutons — **Button**, **Fab**
Retour — **RestTimer**, **ProgressRing**, **Sparkline**, **Toast**, **PrBadge**
Marque — **Logo**, **Icon**

### Ajouts intentionnels

- **Logo** et **Icon** : le brief demande une marque et un jeu d'icônes en fichiers ; ces deux wrappers React les rendent utilisables comme composants sans dupliquer les chemins SVG.
- **Écrans Historique / Progression / Profil** dans le UI kit : la tabbar en compte quatre, les laisser vides aurait rendu la navigation non testable.
