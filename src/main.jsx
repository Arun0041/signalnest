import { useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import './styles.css';

const Icon = ({ name, size = 18, stroke = 1.8 }) => {
  const paths = {
    arrow: <><path d="M5 12h14"/><path d="m13 6 6 6-6 6"/></>,
    spark: <><path d="m12 2 1.7 6.3L20 10l-6.3 1.7L12 18l-1.7-6.3L4 10l6.3-1.7L12 2Z"/><path d="m5 16 .7 2.3L8 19l-2.3.7L5 22l-.7-2.3L2 19l2.3-.7L5 16Z"/></>,
    play: <path d="m9 5 10 7-10 7V5Z"/>,
    menu: <><path d="M4 7h16"/><path d="M4 12h16"/><path d="M4 17h16"/></>,
    close: <><path d="m6 6 12 12M18 6 6 18"/></>,
    check: <path d="m5 12 4 4L19 6"/>,
    calendar: <><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 10h18"/></>,
    bolt: <path d="m13 2-9 12h7l-1 8 10-13h-7l0-7Z"/>,
    inbox: <><rect x="3" y="5" width="18" height="15" rx="2"/><path d="M3 8h5l2 3h4l2-3h5"/></>,
    dots: <><circle cx="5" cy="12" r="1" fill="currentColor"/><circle cx="12" cy="12" r="1" fill="currentColor"/><circle cx="19" cy="12" r="1" fill="currentColor"/></>
  };
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={stroke} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{paths[name]}</svg>;
};

function ProductPreview() {
  const [view, setView] = useState('Focus');
  const data = {
    Focus: { line: 'Three things worth your best hour.', items: [['Prepare launch note', '45 min'], ['Review research handoff', '30 min'], ['Call with Samira', '2:30 PM']], tint: '#e9eeff' },
    Today: { line: 'A calmer plan for the day ahead.', items: [['Prepare launch note', '45 min'], ['Team stand-up', '11:00 AM'], ['Call with Samira', '2:30 PM']], tint: '#fdf0de' },
    Inbox: { line: 'Capture first. Decide with context.', items: [['A thought from your walk', 'new'], ['Review research handoff', 'new'], ['What to ask Samira', 'new']], tint: '#e5f2e8' }
  };
  const active = data[view];
  return <div className="preview-shell reveal" aria-label="Signalnest product preview">
    <div className="browser-bar"><div className="traffic"><i/><i/><i/></div><span>app.signalnest.co</span><button aria-label="More options"><Icon name="dots" size={17}/></button></div>
    <div className="app-canvas">
      <aside className="app-sidebar"><div className="small-mark">S.</div><button className="side-active"><Icon name="spark" size={16}/>Today</button><button><Icon name="inbox" size={16}/>Inbox <em>4</em></button><button><Icon name="calendar" size={16}/>Calendar</button><div className="sidebar-bottom"><span>Personal space</span><div className="avatar">AJ</div></div></aside>
      <section className="app-main">
        <div className="app-top"><div><p className="eyebrow">Tuesday, April 16</p><h3>Good morning, Aria.</h3></div><button className="new-button">+ New note</button></div>
        <div className="tabs" role="tablist" aria-label="Product preview views">{Object.keys(data).map(tab => <button key={tab} role="tab" aria-selected={view===tab} className={view===tab?'selected':''} onClick={() => setView(tab)}>{tab}</button>)}</div>
        <div className="focus-panel" style={{ backgroundColor: active.tint }}><span className="focus-icon"><Icon name={view === 'Inbox' ? 'inbox' : 'bolt'} size={17}/></span><p>{active.line}</p><button aria-label="Open focused view"><Icon name="arrow" size={17}/></button></div>
        <div className="task-list">{active.items.map(([task, meta], i) => <div className="task-row" key={task}><button className="checkbox" aria-label={`Mark ${task} complete`} /><span>{task}</span><time>{meta}</time>{i === 0 && <span className="orange-dot"/>}</div>)}</div>
        <div className="note-block"><span>FROM YOUR NOTES</span><p>“Make the plan feel like it has room to breathe.”</p><button>Open note <Icon name="arrow" size={14}/></button></div>
      </section>
    </div>
  </div>;
}

function RhythmLab() {
  const [mode, setMode] = useState('Focus');
  const agenda = { Focus: ['09:30', 'Prepare launch note', 'One meaningful block'], Reset: ['13:00', 'Walk without a podcast', 'A small reset'], Close: ['16:30', "Write tomorrow’s first line", 'Leave a softer landing'] };
  const item = agenda[mode];
  return <section className="rhythm" aria-labelledby="rhythm-title"><div className="rhythm-head"><p className="eyebrow">A day with a rhythm</p><h2 id="rhythm-title">Make a plan that<br/><i>leaves a little air.</i></h2><p>Move between intent, focus, and rest without treating every minute like a resource to extract.</p><div className="rhythm-switch" role="tablist">{Object.keys(agenda).map(label => <button key={label} role="tab" aria-selected={mode === label} className={mode === label ? 'is-current' : ''} onClick={() => setMode(label)}>{label}</button>)}</div></div><div className="day-board"><div className="board-rail"><span>APR</span><b>16</b><i/><i/><i/><small>Today</small></div><div className="board-content"><div className="board-title"><span>Tuesday’s rhythm</span><button aria-label="More calendar options"><Icon name="dots"/></button></div><div className="time-line"><time>{item[0]}</time><div className="event-card"><span className="event-dot"/><div><strong>{item[1]}</strong><small>{item[2]}</small></div><em>50m</em></div></div><div className="time-line muted-line"><time>11:00</time><div className="ghost-event">Team stand-up <span>25m</span></div></div><div className="time-line muted-line"><time>14:30</time><div className="ghost-event">A note to future you <span>10m</span></div></div><div className="board-note">✦ There’s room here. Keep it.</div></div></div></section>;
}

function AttentionField() {
  return <section className="attention-field" aria-label="An attention field illustration"><div className="field-grid"/><div className="field-copy"><span>AN INTERFACE FOR</span><strong>your actual<br/>attention span.</strong><p>Not a dashboard. A living boundary around what deserves a place today.</p></div><div className="field-orbit"><b>NOW</b><i className="field-dot a">01</i><i className="field-dot b">✦</i><i className="field-dot c">∞</i></div><div className="field-card"><span>ONE COMMITMENT</span><strong>Give the launch note<br/>your full attention.</strong><small><i/>45 minute focus block</small></div><div className="field-note">THE DAY FEELS<br/><b>possible</b><br/>when it has edges.</div></section>;
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [toast, setToast] = useState('');
  const [secret, setSecret] = useState(false);
  useEffect(() => {
    const code = ['arrowup','arrowup','arrowdown','arrowdown','arrowleft','arrowright','arrowleft','arrowright','b','a']; let keys=[];
    const handler = e => { keys=[...keys,e.key.toLowerCase()].slice(-10); if(keys.join(',')===code.join(',')) setSecret(true); };
    window.addEventListener('keydown', handler); return () => window.removeEventListener('keydown', handler);
  }, []);
  const tryIt = () => { setToast('You’re on the early-access list. We’ll be in touch.'); setTimeout(()=>setToast(''), 3500); };
  return <>
    <header><a className="brand" href="#top" aria-label="Signalnest home"><span className="brand-dot"/>signalnest</a><nav aria-label="Primary navigation"><a href="#how">How it works</a><a href="#details">Details</a><a href="#about">Our approach</a></nav><div className="nav-actions"><button className="sign-in" onClick={tryIt}>Sign in</button><button className="top-cta" onClick={tryIt}>Request access <Icon name="arrow" size={16}/></button><button className="menu-button" aria-label="Toggle menu" aria-expanded={menuOpen} onClick={()=>setMenuOpen(!menuOpen)}><Icon name={menuOpen?'close':'menu'}/></button></div>{menuOpen && <div className="mobile-menu"><a onClick={()=>setMenuOpen(false)} href="#how">How it works</a><a onClick={()=>setMenuOpen(false)} href="#details">Details</a><a onClick={()=>setMenuOpen(false)} href="#about">Our approach</a><button onClick={tryIt}>Request access <Icon name="arrow" size={16}/></button></div>}</header>
    <main id="top">
      <section className="hero"><div className="hero-copy"><div className="overline"><span/>A more intentional day</div><h1>Make room for<br/><i>what matters.</i></h1><p>Signalnest turns the noise in your day into a quiet, usable plan — one you’ll actually want to come back to.</p><div className="hero-actions"><button className="primary-button" onClick={tryIt}>Request early access <Icon name="arrow" size={18}/></button><a className="watch-link" href="#product"><span><Icon name="play" size={14}/></span>See it in motion</a></div><p className="honest-note">Built for people who want less to manage, not more.</p></div><div className="hero-art" aria-hidden="true"><div className="sun-disc"/><svg className="pencil-line" viewBox="0 0 520 540" fill="none"><path d="M95 414c29-141 143-252 293-244 42 3 81 18 113 45" stroke="currentColor" strokeWidth="2"/><path d="M106 420c-28-56-32-114-9-177" stroke="currentColor" strokeWidth="2"/><circle cx="215" cy="278" r="15" stroke="currentColor" strokeWidth="2"/></svg><div className="orbit-label one">ONE THING<br/>AT A TIME</div><div className="orbit-label two">SPACE TO<br/>THINK</div><div className="paper-note">Today can be<br/><strong>enough.</strong></div></div></section>
      <AttentionField />
      <section className="quiet-strip"><p>Most productivity tools ask you to do more.</p><span>Signalnest helps you decide what deserves your attention.</span></section>
      <section id="product" className="product-section"><div className="section-intro"><p className="eyebrow">A product with a point of view</p><h2>Your day, without the<br/><i>mental tab overload.</i></h2><p>Capture thoughts when they appear. Then let a calmer workspace help you turn them into a day that feels possible.</p></div><ProductPreview /></section>
      <RhythmLab />
      <section id="how" className="steps-section"><div className="steps-heading"><p className="eyebrow">Designed for the whole day</p><h2>Less switching.<br/>More <i>settling in.</i></h2></div><div className="steps"><article><span className="step-num">01</span><div className="illustration catch"><div className="scribble">A note before it disappears.</div><span className="cursor"/></div><h3>Catch the loose ends</h3><p>Notes, errands, fragments of a good idea. Put them somewhere gentle before they vanish.</p></article><article><span className="step-num">02</span><div className="illustration choose"><div className="choice-card"><span>Today</span><b>Prepare launch note</b><small>One important thing</small></div></div><h3>Choose a little less</h3><p>Make a small, honest plan from what you’ve captured — no pressure to perform productivity.</p></article><article><span className="step-num">03</span><div className="illustration return"><div className="clock">10<span>:</span>24</div><div className="leaf">⌁</div></div><h3>Return with context</h3><p>Your notes and plans stay connected, so picking back up never means starting from zero.</p></article></div></section>
      <section id="details" className="manifesto"><div className="manifesto-copy"><p className="eyebrow">A quieter kind of software</p><h2>Not another system<br/>to <i>keep up with.</i></h2><p>Signalnest is still being shaped in the open. We’re taking our time with the details because attention is too valuable to spend on software that makes you feel behind.</p><button className="text-button" onClick={tryIt}>Join the early group <Icon name="arrow" size={17}/></button></div><div className="quote-art"><div className="quote-mark">“</div><p>A place for your<br/>thoughts to land<br/>softly.</p><span>— the idea we’re building toward</span></div></section>
      <section id="about" className="closing"><p className="eyebrow">Start with a quieter screen</p><h2>There’s no finish line.<br/>Just a <i>better next thing.</i></h2><button className="primary-button light-button" onClick={tryIt}>Request early access <Icon name="arrow" size={18}/></button></section>
    </main>
    <footer><a className="brand" href="#top"><span className="brand-dot"/>signalnest</a><p>© 2026 Signalnest. Built thoughtfully.</p><div><a href="#top">Privacy</a><a href="#top">Contact</a></div></footer>
    {toast && <div className="toast" role="status"><Icon name="check" size={18}/>{toast}</div>}
    {secret && <div className="secret" role="dialog" aria-label="Easter egg" onClick={()=>setSecret(false)}><div><span>☀</span><h2>Slow is a feature.</h2><p>You found the tiny reminder. Press anywhere to return.</p></div></div>}
  </>;
}
createRoot(document.getElementById('root')).render(<App />);
