import { Link } from 'react-router-dom'
import { ArrowUpRight, CarFront, Clock3, Sparkles, TrendingUp, ShieldCheck, Zap } from 'lucide-react'
import StatCard from '../components/StatCard'
import { money } from '../utils/format'

function getHistory() {
  try { return JSON.parse(localStorage.getItem('carpredict-history') || '[]') } catch { return [] }
}

export default function Dashboard() {
  const history = getHistory()
  const latest = history[0]
  const avg = history.length ? history.reduce((s, x) => s + Number(x.predicted_price || 0), 0) / history.length : 0

  return <div className="page-stack">
    <section className="hero-panel">
      <div className="hero-content">
        <div className="eyebrow"><span className="eyebrow-line"/> AI-POWERED VEHICLE VALUATION</div>
        <h2>Know what your<br/><em>car is worth.</em></h2>
        <p>Turn vehicle details into an informed price estimate, backed by machine learning and explainable AI.</p>
        <Link className="primary-button" to="/predict">Start a prediction <ArrowUpRight size={17}/></Link>
        <div className="hero-footnote"><ShieldCheck size={14}/> Transparent insights. Data-driven estimates.</div>
      </div>
      <div className="hero-art">
        <div className="orbit orbit-one"/><div className="orbit orbit-two"/>
        <div className="hero-glow"/>
        <div className="car-visual"><CarFront size={180} strokeWidth={0.8}/></div>
        <div className="floating-chip chip-top"><span className="chip-dot"/> ML MODEL <b>READY</b></div>
        <div className="floating-chip chip-bottom"><TrendingUp size={15}/><span>SHAP insights</span><b>11 features</b></div>
        <div className="hero-index">01 <span> / 03</span></div>
      </div>
    </section>

    <div className="section-heading"><div><span className="section-kicker">AT A GLANCE</span><h3>Your workspace</h3></div><span className="muted-small">Stored locally in this browser</span></div>
    <div className="stats-grid">
      <StatCard icon={CarFront} label="Total predictions" value={history.length} note="Saved in this browser" accent="blue"/>
      <StatCard icon={TrendingUp} label="Average estimated value" value={history.length ? money(avg) : '—'} note="Based on saved predictions" accent="green"/>
      <StatCard icon={Clock3} label="Latest activity" value={latest ? new Date(latest.createdAt).toLocaleDateString() : 'No activity'} note={latest ? `${latest.car?.company || ''} ${latest.car?.model || ''}` : 'Your first prediction is waiting'} accent="violet"/>
    </div>

    <div className="bottom-grid">
      <section className="surface-card recent-card">
        <div className="card-heading"><div><span className="section-kicker">RECENT ACTIVITY</span><h3>Latest predictions</h3></div><Link to="/history" className="text-link">View history <ArrowUpRight size={15}/></Link></div>
        {history.length ? <div className="recent-list">{history.slice(0,4).map(item => <div className="recent-row" key={item.id}><div className="recent-car-icon"><CarFront size={18}/></div><div className="recent-info"><strong>{item.car?.company} {item.car?.model}</strong><small>{item.car?.year} · {item.car?.location}</small></div><div className="recent-price"><strong>{money(item.predicted_price)}</strong><small>{new Date(item.createdAt).toLocaleDateString()}</small></div></div>)}</div> : <div className="empty-state compact"><div className="empty-icon"><Clock3 size={22}/></div><strong>No predictions yet</strong><p>Your saved valuations will appear here.</p><Link to="/predict" className="text-link">Create your first prediction <ArrowUpRight size={14}/></Link></div>}
      </section>
      <section className="surface-card engine-overview">
        <div className="card-heading"><div><span className="section-kicker">UNDER THE HOOD</span><h3>Three layers. One insight.</h3></div><div className="sparkle-box"><Sparkles size={18}/></div></div>
        <div className="layer-row"><div className="layer-icon layer-blue"><Zap size={17}/></div><div><strong>Machine learning</strong><small>Random Forest estimates the vehicle value.</small></div><span className="layer-number">01</span></div>
        <div className="layer-row"><div className="layer-icon layer-purple"><TrendingUp size={17}/></div><div><strong>SHAP explainability</strong><small>Understand which inputs moved the estimate.</small></div><span className="layer-number">02</span></div>
        <div className="layer-row"><div className="layer-icon layer-green"><Sparkles size={17}/></div><div><strong>AI analysis</strong><small>Readable natural-language interpretation.</small></div><span className="layer-number">03</span></div>
      </section>
    </div>
  </div>
}
