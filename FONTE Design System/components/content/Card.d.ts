/** Surface ink-800, rayon lg, hairline. */
export interface CardProps {
  /** flat | interactive (press scale .985) | accent (bordure orange gauche 3px). */
  variant?: 'flat' | 'interactive' | 'accent';
  onClick?: (e: React.MouseEvent) => void;
  children?: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
}
export function Card(props: CardProps): JSX.Element;