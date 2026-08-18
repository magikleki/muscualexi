/** Courbe SVG d'évolution d'un exercice : aucun axe, aucune grille, dernier point en molten. */
export interface SparklineProps {
  points: number[];
  width?: number;
  height?: number;
  stroke?: string;
}
export function Sparkline(props: SparklineProps): JSX.Element | null;