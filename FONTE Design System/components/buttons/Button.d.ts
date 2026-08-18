/**
 * Bouton FONTE.
 */
export interface ButtonProps {
  variant?: 'primary' | 'secondary' | 'ghost' | 'danger';
  /** md = 48px ; lg = 56px pleine largeur (action principale d'écran). */
  size?: 'md' | 'lg';
  /** Nom d'icône du jeu maison. */
  icon?: string;
  loading?: boolean;
  disabled?: boolean;
  onClick?: (e: React.MouseEvent) => void;
  children?: React.ReactNode;
}
export function Button(props: ButtonProps): JSX.Element;