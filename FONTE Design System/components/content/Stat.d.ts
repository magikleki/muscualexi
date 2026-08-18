/**
 * Grand chiffre display-l + eyebrow + delta signé. countUp automatique.
 */
export interface StatProps {
  label?: string;
  value: number;
  unit?: string;
  /** Pourcentage signé : vert si positif, orange si négatif. */
  delta?: number;
  animate?: boolean;
  format?: (v: number) => string;
}
export function Stat(props: StatProps): JSX.Element;