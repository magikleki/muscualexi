/** Icône du jeu maison FONTE (grille 24, trait 1.75, bouts arrondis). */
export interface IconProps {
  /** plus | minus | check | timer | history | trend | profile | dumbbell | chevron | close | edit | trash | flame | trophy */
  name: string;
  size?: number;
  strokeWidth?: number;
  /** Couleur du trait. --f-ink-400 pour inactif, --f-molten-500 pour actif. */
  color?: string;
  style?: React.CSSProperties;
}
export function Icon(props: IconProps): JSX.Element | null;