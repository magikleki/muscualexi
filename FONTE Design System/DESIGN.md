# FONTE — doc du système

Quand utiliser quoi. Les valeurs vivent dans `tokens/` ; **aucune couleur, espacement, rayon ou durée en dur** ailleurs.

## Règle d'or

Pendant la séance, l'écran répond à une seule question : « combien ? ». Un chiffre énorme, une action évidente, le reste en retrait. Un seul bouton `primary` par écran. Un seul minuteur. Une seule toast.

## Densités

```html
<!-- séance : dense, gouttière 4px, lignes tabulaires -->
<Shell dense>…</Shell>
<!-- accueil, historique, progression, profil : aéré, gouttière --f-s6 -->
<Shell>…</Shell>
```

## Saisie

```jsx
<Stepper label="CHARGE" value={50} step={2.5} unit="kg" onChange={setWeight} />
<Stepper label="RÉPÉTITIONS" value={12} step={1} unit="reps" onChange={setReps} />
```

`step` : 2,5 kg par défaut, 1,25 kg pour la charge fine, 1 pour les reps. Boutons 56 × 56, appui long = répétition accélérée (démarrage 420 ms, cadence 90 ms), haptique `tick` à chaque cran, rebond `--f-spring` sur la valeur. Un tap sur le chiffre ouvre la saisie clavier.

```jsx
<SetRow index={3} weight={52.5} reps={10} rpe={9} state="active" onToggle={validate} />
```

`state` : `todo` / `active` (hairline orange à gauche) / `done` (fond `--f-molten-soft` + coche tracée en `--f-d2`, puis la ligne se calme en `--f-d4`). Swipe vers la gauche : dupliquer, supprimer.

## Le minuteur

```jsx
<RestTimer duration={120} remaining={78} setLabel="SÉRIE 3 SUR 4" exercise="Squat · 52,5 kg"
  onAdd30={add30} onSkip={skip} />
```

La barre part incandescente et refroidit de gauche à droite ; le halo suit le front. À zéro : pulsation unique, haptique `alert`, halo éteint. Le refroidissement **reste visible** sous `prefers-reduced-motion` — c'est de l'information, pas de la décoration.

## Boutons

| Variante | Usage |
| --- | --- |
| `primary` | L'action de l'écran. Une seule. Dégradé molten, texte `--f-ink-900`. |
| `secondary` | Action de soutien (« +30 s », « Ajouter un exercice »). |
| `ghost` | Action de retrait (« Passer », fermer). |
| `danger` | Destructif, jamais en `primary`. |

Tailles : `md` 48 px, `lg` 56 px pleine largeur. `loading` intègre le spinner et bloque le clic.

## Haptique

```js
import { haptic } from './components/lib/haptics.js';
haptic('tick');    // 8ms  — incrément de charge
haptic('confirm'); // 18ms — série validée
haptic('alert');   // [30,60,30] — fin de repos
haptic('success'); // [12,40,12,40,24] — record
```

Échoue silencieusement si `navigator.vibrate` est absent. Reste active sous `prefers-reduced-motion`.

## Chiffres qui changent

```js
import { countUp } from './components/lib/countup.js';
countUp(el, 0, 4820, 520); // courbe --f-out, respecte reduced-motion
```

`Stat` l'appelle automatiquement. `tabular-nums` est obligatoire sur tout chiffre susceptible de changer — les classes `.f-display-*` et `.f-mono-set` le portent déjà.

## Accessibilité

- **`--f-ink-400` ne passe pas AA** sur `--f-ink-800` (3,4:1) : icônes inactives, séparateurs, texte ≥ 24 px uniquement. Texte secondaire = `--f-ink-200` (7,4:1). `--f-ink-050` = 15,9:1.
- Zones tactiles ≥ 44 × 44 px ; stepper et boutons `lg` ≥ 56 × 56.
- `:focus-visible` avec double anneau `--f-focus`, jamais désactivé. Tout est atteignable au clavier ; la sheet se ferme avec Échap.
- `prefers-reduced-motion` : durées à 1 ms, rebonds → fondus, exception documentée pour le refroidissement.

## Interdits

Ombres portées molles · glassmorphism · dégradés décoratifs (hors `--f-molten-grad`) · emoji · plus d'un bouton `primary` par écran · empilement de toasts · l'orange pour un record (c'est l'or) · une couleur en dur hors `tokens/`.
