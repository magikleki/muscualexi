(() => {
const { Shell, AppBar, TabBar, Card, Stat, Segmented, Sparkline, PrBadge, Row, Chip, Button } = window.FONTEDesignSystem_e51d07;

function ExerciseScreen({ tab, onTab, onBack }) {
  const [range, setRange] = React.useState('3 mois');
  const pts = window.FONTE_DATA.squatHistory;
  return (
    <Shell
      header={<AppBar eyebrow="EXERCICE" title="Squat"
        action={<Button variant="ghost" icon="close" aria-label="Fermer" onClick={onBack} />} />}
      tabbar={<TabBar active={tab} onChange={onTab} />}>
      <div style={{ display: 'grid', gap: 'var(--f-s6)', paddingTop: 'var(--f-s2)' }}>
        <Card style={{ display: 'grid', gap: 'var(--f-s4)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
            <Stat label="MEILLEURE SÉRIE" value={52.5} unit="kg × 10" delta={11} format={v => v.toFixed(1).replace('.', ',')} />
            <PrBadge label="PR" value="18 août" burst={false} />
          </div>
          <Segmented options={['4 semaines', '3 mois', '1 an']} value={range} onChange={setRange} ariaLabel="Période" />
          <Sparkline points={pts} height={80} />
          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
            <span className="f-eyebrow">IL Y A 3 MOIS — 42,5 KG</span>
            <span className="f-eyebrow" style={{ color: 'var(--f-molten-500)' }}>AUJOURD'HUI — 52,5 KG</span>
          </div>
        </Card>

        <div>
          <div className="f-chips" style={{ marginBottom: 'var(--f-s3)' }}>
            <Chip selected>Charge</Chip><Chip>Volume</Chip><Chip>Reps</Chip><Chip>RPE moyen</Chip>
          </div>
          <Card style={{ padding: 0, overflow: 'hidden' }}>
            <Row icon="history" label="18 août" sub="4 × 12 · RPE 9" value="52,5 kg" onClick={() => {}} />
            <Row icon="history" label="11 août" sub="4 × 12 · RPE 8" value="50 kg" onClick={() => {}} />
            <Row icon="history" label="4 août" sub="4 × 12 · RPE 8" value="47,5 kg" onClick={() => {}} />
            <Row icon="history" label="28 juillet" sub="4 × 10 · RPE 7" value="45 kg" onClick={() => {}} />
          </Card>
        </div>
      </div>
    </Shell>
  );
}
Object.assign(window, { ExerciseScreen });

})();
