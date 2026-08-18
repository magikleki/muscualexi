/** Titre d'écran + action ; se compacte au scroll (grand titre → titre inline). */
export interface AppBarProps {
  title: string;
  eyebrow?: string;
  action?: React.ReactNode;
  compact?: boolean;
}
export function AppBar(props: AppBarProps): JSX.Element;