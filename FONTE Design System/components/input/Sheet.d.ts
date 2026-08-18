/** Bottom sheet : poignée, ancrage mi-hauteur ou plein, fermeture au drag, scroll de fond verrouillé. */
export interface SheetProps {
  open: boolean;
  title?: string;
  snap?: 'half' | 'full';
  onClose?: () => void;
  children?: React.ReactNode;
}
export function Sheet(props: SheetProps): JSX.Element | null;