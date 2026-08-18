/** Toast par le haut, 3 s, une seule à la fois, empilement interdit. */
export interface ToastProps {
  open: boolean;
  message: string;
  tone?: 'neutral' | 'pr' | 'danger';
  icon?: string;
  duration?: number;
  onClose?: () => void;
}
export function Toast(props: ToastProps): JSX.Element | null;