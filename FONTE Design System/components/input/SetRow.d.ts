/** Ligne de série en mode dense : n° · charge · reps · RPE · état. Swipe = dupliquer / supprimer. */
export interface SetRowProps {
  index: number;
  weight: number;
  reps: number;
  rpe?: number | string;
  state?: 'todo' | 'active' | 'done';
  unit?: string;
  onToggle?: (index: number) => void;
  onDuplicate?: (index: number) => void;
  onDelete?: (index: number) => void;
}
export function SetRow(props: SetRowProps): JSX.Element;