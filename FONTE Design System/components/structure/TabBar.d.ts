/** 4 onglets : Séance / Historique / Progression / Profil. Indicateur orange qui glisse. */
export interface TabItem { id: string; label: string; icon: string }
export interface TabBarProps {
  tabs?: TabItem[];
  active: string;
  onChange?: (id: string) => void;
}
export const FONTE_TABS: TabItem[];
export function TabBar(props: TabBarProps): JSX.Element;