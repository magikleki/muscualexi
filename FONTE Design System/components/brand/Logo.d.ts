/** Marque FONTE, seule ou en lockup. */
export interface LogoProps {
  variant?: 'color' | 'mono' | 'flat';
  size?: number;
  /** Ajoute le mot FONTE (Archivo 112%/700, tracking .14em, gouttière 14px à 64px). */
  lockup?: boolean;
  style?: React.CSSProperties;
}
export function Logo(props: LogoProps): JSX.Element;