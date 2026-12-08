import { BrainCircuit, Database, GitBranch, ShieldCheck, TrendingUp, Workflow } from 'lucide-react'
import { money } from '../utils/format'
export default function Model() {
  return <div className="page-stack">
    <section className="model-intro"><div className="model-intro-icon"><BrainCircuit size={27}/></div><div><span className="section-kicker">MODEL TRANSPARENCY</span><h2>Understand the intelligence<br/><em>behind the estimate.</em></h2><p>CarPredict AI combines a trained regression model, feature attribution, and natural-language generation to make vehicle valuation more interpretable.</p></div></section>
    <div className="metrics-grid">
      <div className="metric-card"><span>MEAN ABSOLUTE ERROR</span><strong>{money(144686)}</strong><small>Average absolute error on evaluation data</small></div>
      <div className="metric-card"><span>ROOT MEAN SQUARED ERROR</span><strong>{money(615281)}</strong><small>Penalizes larger errors more heavily</small></div>
      <div className="metric-card"><span>R² SCORE</span><strong>0.679</strong><small>Variance explained on evaluation data</small></div>
    </div>
    <div className="surface-card model-card"><div className="card-heading"><div><span className="section-kicker">SYSTEM ARCHITECTURE</span><h3>How the prediction is produced</h3></div></div><div className="architecture">
      <div className="architecture-step"><div className="architecture-icon blue"><Database size={21}/></div><b>Vehicle inputs</b><small>11 structured vehicle features</small></div><div className="architecture-arrow">→</div>
      <div className="architecture-step"><div className="architecture-icon purple"><BrainCircuit size={21}/></div><b>Random Forest</b><small>Regression price estimate</small></div><div className="architecture-arrow">→</div>
      <div className="architecture-step"><div className="architecture-icon green"><GitBranch size={21}/></div><b>SHAP</b><small>Feature-level contributions</small></div><div className="architecture-arrow">→</div>
      <div className="architecture-step"><div className="architecture-icon amber"><Workflow size={21}/></div><b>LLM analysis</b><small>Readable Arabic explanation</small></div>
    </div></div>
    <div className="model-note"><ShieldCheck size={18}/><div><b>Interpret metrics with care</b><p>These metrics describe performance on the held-out evaluation dataset. They do not guarantee the accuracy of an individual prediction. SHAP explains how the model arrived at an estimate; it does not establish cause and effect or confirm a live market price.</p></div></div>
  </div>
}
