import { useMemo, useState } from 'react'
import { ArrowUpRight, CarFront, Search, Trash2, Clock3 } from 'lucide-react'
import { money } from '../utils/format'

function readHistory() { try { return JSON.parse(localStorage.getItem('carpredict-history') || '[]') } catch { return [] } }
export default function History() {
  const [items, setItems] = useState(readHistory)
  const [query, setQuery] = useState('')
  const [sort, setSort] = useState('newest')
  const filtered = useMemo(() => items.filter(x => `${x.car?.company} ${x.car?.model}`.toLowerCase().includes(query.toLowerCase())).sort((a,b) => sort === 'price' ? b.predicted_price-a.predicted_price : new Date(b.createdAt)-new Date(a.createdAt)), [items,query,sort])
  const remove = id => { const next = items.filter(x => x.id !== id); setItems(next); localStorage.setItem('carpredict-history', JSON.stringify(next)) }
  const clear = () => { if (window.confirm('Clear all saved prediction history from this browser?')) { setItems([]); localStorage.removeItem('carpredict-history') } }
  return <div className="page-stack">
    <div className="history-toolbar"><div className="search-box"><Search size={17}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search manufacturer or model..."/></div><select value={sort} onChange={e=>setSort(e.target.value)}><option value="newest">Newest first</option><option value="price">Highest value</option></select><button className="danger-ghost" onClick={clear} disabled={!items.length}><Trash2 size={15}/> Clear history</button></div>
    <section className="surface-card history-card">
      <div className="card-heading"><div><span className="section-kicker">LOCAL ARCHIVE</span><h3>Saved valuations <span className="count-pill">{filtered.length}</span></h3></div><span className="muted-small">Stored on this device only</span></div>
      {filtered.length ? <div className="history-table-wrap"><table className="history-table"><thead><tr><th>VEHICLE</th><th>YEAR</th><th>LOCATION</th><th>DATE</th><th>ESTIMATED VALUE</th><th></th></tr></thead><tbody>{filtered.map(item=><tr key={item.id}><td><div className="table-car"><div className="table-car-icon"><CarFront size={17}/></div><div><b>{item.car?.company} {item.car?.model}</b><small>{Number(item.car?.mileage || 0).toLocaleString()} km</small></div></div></td><td>{item.car?.year}</td><td>{item.car?.location}</td><td>{new Date(item.createdAt).toLocaleDateString()}</td><td className="table-price">{money(item.predicted_price)}</td><td><button className="icon-button delete-button" title="Delete record" onClick={()=>remove(item.id)}><Trash2 size={16}/></button></td></tr>)}</tbody></table></div> : <div className="empty-state"><div className="empty-icon"><Clock3 size={23}/></div><strong>{query ? 'No matching records' : 'Your history is empty'}</strong><p>{query ? 'Try another manufacturer or model.' : 'Complete a car prediction and it will be saved here.'}</p></div>}
    </section>
    <p className="history-footnote"><span>i</span> History is saved in browser localStorage. Clearing browser data may remove these records.</p>
  </div>
}
