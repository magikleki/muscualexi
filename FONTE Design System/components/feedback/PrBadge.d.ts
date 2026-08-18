/** Badge record personnel, or. Séquence rebond + halo une seule fois, haptique success. */
export interface PrBadgeProps {
  label?: string;
  value?: React.ReactNode;
  /** false pour afficher le badge sans rejouer la séquence. */
  burst?: boolean;
}
export function PrBadge(props: PrBadgeProps): JSX.Element;