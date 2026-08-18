(() => {
const { Shell, AppBar, TabBar, Card, Stat, Row, ProgressRing, Fab, Button, Logo } = window.FONTEDesignSystem_e51d07;

function HomeScreen({ tab, onTab, onStart, sessionActive }) {
  const d = window.FONTE_DATA;
  return (
    <Shell
      header={<AppBar eyebrow="MARDI 18 AOÛT" title={'Salut, ' + d.athlete.name}
        action={<Logo variant="color" size={32} />} />}
      tabbar={<TabBar active={tab} onChange={onTab} />}>
      <div style={{ display: 'grid', gap: 'var(--f-s6)', paddingTop: 'var(--f-s2)' }}>
        <Card variant="accent" style={{ display: 'grid', gap: 'var(--f-s4)' }}>
          <div>
            <span className="f-eyebrow">PROCHAINE SÉANCE</span>
            <div className="f-display-m" style={{ marginTop: 4 }}>Full body A</div>
          </div>
          {sessionActive
            ? <Fab active elapsed={d.session.elapsed} exercise="Squat — série 3 sur 4" onClick={onStart} />
            : <Button variant="primary" size="lg" icon="dumbbell" onClick={onStart}>Démarrer la séance</Button>}
        </Card>

        <div style={{ display: 'flex', gap: 'var(--f-s5)', alignItems: 'center' }}>
          <ProgressRing value={1} max={d.athlete.goal} label="séances" />
          <div style={{ display: 'grid', gap: 'var(--f-s4)', flex: 1 }}>
            <Stat label="VOLUME — 7 DERNIERS JOURS" value={4820} unit="kg" delta={7} />
          </div>
        </div>

        <div>
          <span className="f-eyebrow" style={{ padding: '0 4px' }}>HISTORIQUE</span>
          <Card style={{ padding: 0, marginTop: 'var(--f-s2)', overflow: 'hidden' }}>
            {d.history.map(h => (
              <Row key={h.when} icon="history" label={h.title} sub={h.when} value={h.volume} onClick={() => onTab('historique')} />
            ))}
          </Card>
        </div>
      </div>
    </Shell>
  );
}
Object.assign(window, { HomeScreen });

})();
