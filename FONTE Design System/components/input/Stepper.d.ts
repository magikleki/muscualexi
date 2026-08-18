/**
 * Saisie de charge et de répétitions à une main. Cibles 56×56, appui long accéléré,
 * haptique tick à chaque cran, saisie clavier en tapant le chiffre.
 */
export interface StepperProps {
  value: number;
  /** 2.5 (charge kg), 1.25 (charge fine), 1 (reps). */
  step?: number;
  unit?: string;
  min?: number;
  max?: number;
  /** Eyebrow au-dessus du chiffre, ex. « CHARGE ». */
  label?: string;
  onChange?: (value: number) => void;
  disabled?: boolean;
}
export function Stepper(props: StepperProps): JSX.Element;