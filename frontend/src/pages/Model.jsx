import { BrainCircuit, Database, GitBranch, TrendingUp, Workflow } from 'lucide-react'
export default function Model() {
  return <div className="page-stack">
    <section className="model-intro"><div className="model-intro-icon"><BrainCircuit size={27}/></div><div><span className="section-kicker">MODEL TRANSPARENCY</span><h2>Understand the intelligence<br/><em>behind the estimate.</em></h2><p>CarPredict AI combines a trained regression model, feature attribution, and natural-language generation to make vehicle valuation more interpretable.</p></div></section>
    <div className="surface-card model-card"><div className="card-heading"><div><span className="section-kicker">SYSTEM ARCHITECTURE</span><h3>How the prediction is produced</h3></div></div><div className="architecture">
      <div className="architecture-step"><div className="architecture-icon blue"><Database size={21}/></div><b>Vehicle inputs</b><small>11 structured vehicle features</small></div><div className="architecture-arrow">→</div>
      <div className="architecture-step"><div className="architecture-icon purple"><BrainCircuit size={21}/></div><b>Random Forest</b><small>Regression price estimate</small></div><div className="architecture-arrow">→</div>
      <div className="architecture-step"><div className="architecture-icon green"><GitBranch size={21}/></div><b>SHAP</b><small>Feature-level contributions</small></div><div className="architecture-arrow">→</div>
      <div className="architecture-step"><div className="architecture-icon amber"><Workflow size={21}/></div><b>LLM analysis</b><small>Readable Arabic explanation</small></div>
    </div></div>
  </div>
}
