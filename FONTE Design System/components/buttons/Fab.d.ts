/** Bouton flottant « Démarrer la séance » ; devient barre de séance active. */
export interface FabProps {
  label?: string;
  /** true = forme barre de séance en cours (elapsed + exercise affichés). */
  active?: boolean;
  elapsed?: string;
  exercise?: string;
  onClick?: (e: React.MouseEvent) => void;
}
export function Fab(props: FabProps): JSX.Element;