export default function StatCard({ icon: Icon, label, value, note, accent = 'blue' }) {
  return <div className={`stat-card accent-${accent}`}>
    <div className="stat-top"><span>{label}</span><div className="stat-icon"><Icon size={18}/></div></div>
    <strong className="stat-value">{value}</strong>
    <span className="stat-note">{note}</span>
  </div>
}
