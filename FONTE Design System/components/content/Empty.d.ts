/** État vide : icône, une phrase qui dit quoi faire, un bouton. Ton direct, jamais d'excuse. */
export interface EmptyProps {
  icon?: string;
  message: string;
  actionLabel?: string;
  onAction?: () => void;
}
export function Empty(props: EmptyProps): JSX.Element;