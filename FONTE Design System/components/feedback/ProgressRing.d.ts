/** Anneau fin pour objectif hebdo, tracé animé au montage. */
export interface ProgressRingProps {
  value: number;
  max?: number;
  size?: number;
  thickness?: number;
  label?: string;
  color?: string;
}
export function ProgressRing(props: ProgressRingProps): JSX.Element;