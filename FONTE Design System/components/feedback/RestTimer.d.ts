/**
 * La barre qui refroidit — élément signature. Le temps restant en display-xl,
 * la barre passe de l'incandescent au gris fer de gauche à droite, halo au front.
 */
export interface RestTimerProps {
  /** Durée totale du repos en secondes. */
  duration?: number;
  /** Temps restant en secondes ; 0 déclenche la pulsation + haptique alert. */
  remaining?: number;
  exercise?: string;
  /** Eyebrow, ex. « SÉRIE 3 SUR 4 ». */
  setLabel?: string;
  onAdd30?: () => void;
  onSkip?: () => void;
}
export function RestTimer(props: RestTimerProps): JSX.Element;