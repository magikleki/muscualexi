/** Conteneur d'app : safe areas, header collant, scroll interne, tabbar en pied. */
export interface ShellProps {
  header?: React.ReactNode;
  tabbar?: React.ReactNode;
  /** true pendant la séance : gouttières réduites. */
  dense?: boolean;
  children?: React.ReactNode;
  style?: React.CSSProperties;
}
export function Shell(props: ShellProps): JSX.Element;