import { useState } from 'react'
import { Check, Database, Globe2, Server, Trash2 } from 'lucide-react'
export default function Settings() {
  const [cleared,setCleared] = useState(false)
  const clear = () => { if(window.confirm('Delete all locally saved prediction history?')) { localStorage.removeItem('carpredict-history'); setCleared(true) } }
  return <div className="page-stack settings-stack">
    <section className="surface-card settings-card"><div className="settings-icon"><Server size={20}/></div><div className="settings-body"><span className="section-kicker">CONNECTION</span><h3>Backend API</h3><p>The frontend sends prediction requests to the local FastAPI service through the Vite development proxy.</p><div className="settings-value"><i className="status-dot"/> http://127.0.0.1:8000</div></div></section>
    <section className="surface-card settings-card"><div className="settings-icon"><Database size={20}/></div><div className="settings-body"><span className="section-kicker">BROWSER STORAGE</span><h3>Prediction history</h3><p>Saved valuations are stored in this browser only. They are not uploaded to a database.</p><button className="danger-ghost" onClick={clear}><Trash2 size={15}/> Clear local history</button>{cleared && <span className="success-inline"><Check size={14}/> Local history cleared.</span>}</div></section>
    <section className="surface-card settings-card"><div className="settings-icon"><Globe2 size={20}/></div><div className="settings-body"><span className="section-kicker">REGIONAL FORMAT</span><h3>Egyptian Pound (EGP)</h3><p>All predicted values are displayed in Egyptian pounds. The interface is currently in English with Arabic analysis support.</p></div></section>
  </div>
}
