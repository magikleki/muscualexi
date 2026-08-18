/** Sélecteur segmenté, pastille active qui glisse (kg/lb, 4 semaines/3 mois/1 an). */
export interface SegmentedProps {
  options: string[];
  value: string;
  onChange?: (value: string) => void;
  ariaLabel?: string;
}
export function Segmented(props: SegmentedProps): JSX.Element;