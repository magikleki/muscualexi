/** Ligne de liste 56px min : icône / label / valeur / chevron. */
export interface RowProps {
  icon?: string;
  label: string;
  sub?: string;
  value?: React.ReactNode;
  chevron?: boolean;
  onClick?: () => void;
}
export function Row(props: RowProps): JSX.Element;