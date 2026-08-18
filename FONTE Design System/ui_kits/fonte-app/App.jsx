(() => {
const { Shell, AppBar, TabBar, Empty, Card, Row, Stat } = window.FONTEDesignSystem_e51d07;

function HistoryScreen({ tab, onTab, onOpen }) {
  const d = window.FONTE_DATA;
  return (
    <Shell header={<AppBar eyebrow="8 SÉANCES CE MOIS" title="Historique" />} tabbar={<TabBar active={tab} onChange={onTab} />}>
      <Card style={{ padding: 0, overflow: 'hidden', marginTop: 'var(--f-s2)' }}>
        {d.history.map(h => <Row key={h.when} icon="history" label={h.title} sub={h.when + ' · ' + h.dur} value={h.volume} onClick={onOpen} />)}
      </Card>
    </Shell>
  );
}
function ProgressScreen({ tab, onTab, onOpen }) {
  return (
    <Shell header={<AppBar eyebrow="12 SEMAINES" title="Progression" />} tabbar={<TabBar active={tab} onChange={onTab} />}>
      <div style={{ display: 'grid', gap: 'var(--f-s6)', paddingTop: 'var(--f-s2)' }}>
        <Card><Stat label="TONNAGE TOTAL" value={52400} unit="kg" delta={9} /></Card>
        <Card style={{ padding: 0, overflow: 'hidden' }}>
          <Row icon="trend" label="Squat" sub="42,5 → 52,5 KG" value="+24 %" onClick={onOpen} />
          <Row icon="trend" label="Développé couché" sub="45 → 50 KG" value="+11 %" onClick={onOpen} />
          <Row icon="trend" label="Dips assistées" sub="ASSISTANCE 27 → 21 KG" value="+22 %" onClick={onOpen} />
        </Card>
      </div>
    </Shell>
  );
}
function ProfileScreen({ tab, onTab }) {
  return (
    <Shell header={<AppBar eyebrow="ALEX — DEPUIS MARS" title="Profil" />} tabbar={<TabBar active={tab} onChange={onTab} />}>
      <div style={{ display: 'grid', gap: 'var(--f-s6)', paddingTop: 'var(--f-s2)' }}>
        <Card style={{ padding: 0, overflow: 'hidden' }}>
          <Row icon="dumbbell" label="Objectif hebdo" value="2 séances" onClick={() => {}} />
          <Row icon="trend" label="Unité" value="kg" onClick={() => {}} />
          <Row icon="timer" label="Repos par défaut" value="2:00" onClick={() => {}} />
          <Row icon="flame" label="Haptique" value="Activé" onClick={() => {}} />
        </Card>
        <Empty icon="trophy" message="Aucun record ce mois-ci. La prochaine série de squat s'en charge." actionLabel="Voir la progression" onAction={() => onTab('progression')} />
      </div>
    </Shell>
  );
}

function App() {
  const [tab, setTab] = React.useState('seance');
  const [started, setStarted] = React.useState(false);
  const [detail, setDetail] = React.useState(false);
  if (detail) return <ExerciseScreen tab={tab} onTab={(t) => { setDetail(false); setTab(t); }} onBack={() => setDetail(false)} />;
  if (tab === 'seance') return started
    ? <SessionScreen tab={tab} onTab={setTab} />
    : <HomeScreen tab={tab} onTab={setTab} sessionActive={false} onStart={() => setStarted(true)} />;
  if (tab === 'historique') return <HistoryScreen tab={tab} onTab={setTab} onOpen={() => setDetail(true)} />;
  if (tab === 'progression') return <ProgressScreen tab={tab} onTab={setTab} onOpen={() => setDetail(true)} />;
  return <ProfileScreen tab={tab} onTab={setTab} />;
}
Object.assign(window, { App, HistoryScreen, ProgressScreen, ProfileScreen });

})();
