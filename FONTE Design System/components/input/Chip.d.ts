/** Filtre sélectionnable. À placer dans un conteneur .f-chips scrollable horizontalement. */
export interface ChipProps {
  selected?: boolean;
  onClick?: (e: React.MouseEvent) => void;
  children?: React.ReactNode;
}
export function Chip(props: ChipProps): JSX.Element;