(() => {
const { Shell, AppBar, TabBar, Button, Card, SetRow, Stepper, RestTimer, Sheet, Toast, PrBadge, Icon, Segmented } = window.FONTEDesignSystem_e51d07;

function SessionScreen({ tab, onTab }) {
  const data = window.FONTE_DATA.session;
  const [exercises, setExercises] = React.useState(data.exercises);
  const [resting, setResting] = React.useState(false);
  const [remaining, setRemaining] = React.useState(120);
  const [sheet, setSheet] = React.useState(false);
  const [toast, setToast] = React.useState(null);
  const [pr, setPr] = React.useState(false);
  const [weight, setWeight] = React.useState(52.5);
  const [reps, setReps] = React.useState(10);

  React.useEffect(() => {
    if (!resting) return;
    const i = setInterval(() => setRemaining(r => (r > 0 ? r - 1 : 0)), 1000);
    return () => clearInterval(i);
  }, [resting]);

  const validate = (exId, setIdx) => {
    setExercises(list => list.map(e => e.id !== exId ? e : { ...e, sets: e.sets.map(s => {
      if (s.i !== setIdx) return s;
      return { ...s, w: exId === 'squat' && s.s === 'active' ? weight : s.w, r: exId === 'squat' && s.s === 'active' ? reps : s.r, s: s.s === 'done' ? 'todo' : 'done' };
    }) }));
    if (exId === 'squat' && setIdx === 3) { setPr(true); setToast('Record squat — 52,5 kg × 10.'); }
    setResting(true); setRemaining(120);
  };

  const volume = exercises.reduce((t, e) => t + e.sets.filter(s => s.s === 'done').reduce((a, s) => a + s.w * s.r, 0), 0);

  return (
    <Shell dense
      header={<AppBar eyebrow={data.date} title={data.title}
        action={<span style={{ display: 'flex', gap: 4, alignItems: 'center' }}>
          <span className="f-fab__elapsed">{data.elapsed}</span>
          <Button variant="ghost" icon="close" aria-label="Terminer la séance" onClick={() => setSheet(true)} />
        </span>} />}
      tabbar={<TabBar active={tab} onChange={onTab} />}>

      {resting ? (
        <Card variant="accent" style={{ marginBottom: 'var(--f-s3)' }}>
          <RestTimer duration={120} remaining={remaining} setLabel="SÉRIE 3 SUR 4" exercise="Squat · 52,5 kg"
            onAdd30={() => setRemaining(r => r + 30)} onSkip={() => setResting(false)} />
        </Card>
      ) : (
        <Card variant="accent" style={{ marginBottom: 'var(--f-s3)', display: 'grid', gap: 'var(--f-s3)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
            <span className="f-eyebrow">SÉRIE 3 SUR 4 — SQUAT</span>
            {pr ? <PrBadge label="PR" value="52,5" burst={false} /> : null}
          </div>
          <Stepper label="CHARGE" value={weight} step={2.5} unit="kg" onChange={setWeight} />
          <Stepper label="RÉPÉTITIONS" value={reps} step={1} unit="reps" onChange={setReps} />
          <Button variant="primary" size="lg" icon="check" onClick={() => validate('squat', 3)}>Valider la série</Button>
        </Card>
      )}

      <div style={{ display: 'grid', gap: 'var(--f-s4)' }}>
        {exercises.map(e => (
          <section key={e.id}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', padding: '0 4px var(--f-s2)' }}>
              <span className="f-label">{e.name}</span>
              <span className="f-eyebrow">{e.note}</span>
            </div>
            <div style={{ display: 'grid', gap: 4 }}>
              {e.sets.map(s => (
                <SetRow key={s.i} index={s.i} weight={s.w} reps={s.r} rpe={s.rpe} state={s.s}
                  onToggle={() => validate(e.id, s.i)}
                  onDuplicate={() => setExercises(l => l.map(x => x.id !== e.id ? x : { ...x, sets: [...x.sets, { ...s, i: x.sets.length + 1, s: 'todo' }] }))}
                  onDelete={() => setExercises(l => l.map(x => x.id !== e.id ? x : { ...x, sets: x.sets.filter(y => y.i !== s.i) }))} />
              ))}
            </div>
          </section>
        ))}
        <Button variant="secondary" icon="plus" onClick={() => setSheet(true)}>Ajouter un exercice</Button>
        <div style={{ display: 'flex', justifyContent: 'space-between', padding: 'var(--f-s3) 4px' }}>
          <span className="f-eyebrow">VOLUME VALIDÉ</span>
          <span className="f-mono-set">{volume.toLocaleString('fr-FR')} kg</span>
        </div>
      </div>

      <Sheet open={sheet} title="Ajouter un exercice" snap="half" onClose={() => setSheet(false)}>
        <div style={{ marginBottom: 'var(--f-s4)' }}>
          <Segmented options={['Récents', 'Poussée', 'Tirage']} value="Récents" onChange={() => {}} ariaLabel="Filtre" />
        </div>
        {['Soulevé de terre roumain', 'Rowing haltère', 'Presse à cuisses', 'Élévations latérales'].map(n => (
          <div key={n} style={{ borderBottom: 'var(--f-line)' }}>
            <button type="button" className="f-row" onClick={() => { setSheet(false); setToast(n + ' ajouté à la séance.'); }}>
              <Icon name="dumbbell" size={20} color="var(--f-ink-400)" />
              <span className="f-label">{n}</span><span /><Icon name="chevron" size={18} color="var(--f-ink-400)" />
            </button>
          </div>
        ))}
      </Sheet>
      <Toast open={!!toast} message={toast || ''} tone={pr ? 'pr' : 'neutral'} icon={pr ? 'trophy' : 'check'} onClose={() => setToast(null)} />
    </Shell>
  );
}
Object.assign(window, { SessionScreen });

})();
