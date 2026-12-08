import { NavLink, Outlet, useLocation } from 'react-router-dom'
import { useState } from 'react'
import {
  Activity, CarFront, ChartNoAxesCombined, Clock3, Gauge, Menu, Settings2,
  Sparkles, X, PanelLeftClose, PanelLeftOpen
} from 'lucide-react'

const links = [
  { to: '/', label: 'Overview', icon: Gauge, end: true },
  { to: '/predict', label: 'New prediction', icon: CarFront },
  { to: '/history', label: 'Prediction history', icon: Clock3 },
  { to: '/model', label: 'Model insights', icon: ChartNoAxesCombined },
  { to: '/settings', label: 'Settings', icon: Settings2 },
]

const titles = {
  '/': ['Overview', 'Your vehicle intelligence workspace'],
  '/predict': ['New prediction', 'Estimate a vehicle value in seconds'],
  '/history': ['Prediction history', 'Review your recent vehicle valuations'],
  '/model': ['Model insights', 'Understand how the prediction engine works'],
  '/settings': ['Settings', 'Configure your local workspace'],
}

export default function Layout() {
  const [collapsed, setCollapsed] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const location = useLocation()
  const title = titles[location.pathname] || titles['/']

  return <div className="app-shell">
    {mobileOpen && <button className="mobile-scrim" aria-label="Close menu" onClick={() => setMobileOpen(false)} />}
    <aside className={`sidebar ${collapsed ? 'collapsed' : ''} ${mobileOpen ? 'mobile-open' : ''}`}>
      <div className="brand">
        <div className="brand-mark"><CarFront size={22} /></div>
        <div className="brand-copy"><strong>CarPredict<span>AI</span></strong><small>VEHICLE INTELLIGENCE</small></div>
        <button className="icon-button sidebar-collapse" onClick={() => setCollapsed(!collapsed)} aria-label="Toggle sidebar">
          {collapsed ? <PanelLeftOpen size={17}/> : <PanelLeftClose size={17}/>}
        </button>
        <button className="icon-button mobile-close" onClick={() => setMobileOpen(false)} aria-label="Close menu"><X size={18}/></button>
      </div>
      <div className="workspace-label">WORKSPACE</div>
      <nav className="side-nav">
        {links.map(({to,label,icon:Icon,end}) => <NavLink key={to} to={to} end={end} onClick={() => setMobileOpen(false)} className={({isActive}) => `nav-link ${isActive ? 'active' : ''}`}>
          <Icon size={18}/><span>{label}</span>{to === '/predict' && <b className="nav-plus">+</b>}
        </NavLink>)}
      </nav>
      <div className="sidebar-bottom">
        <div className="engine-card">
          <div className="engine-icon"><Activity size={16}/></div>
          <div><strong>Prediction engine</strong><small><i className="status-dot"/> API connection is local</small></div>
        </div>
        <div className="profile">
          <div className="avatar">CP</div><div className="profile-copy"><strong>Workspace owner</strong><small>Local environment</small></div>
          <Sparkles size={16} className="profile-spark"/>
        </div>
      </div>
    </aside>

    <main className="main-area">
      <header className="topbar">
        <div className="topbar-left">
          <button className="icon-button mobile-menu" onClick={() => setMobileOpen(true)} aria-label="Open menu"><Menu size={20}/></button>
          <div><div className="breadcrumb">WORKSPACE <span>/</span> <b>{title[0].toUpperCase()}</b></div><h1>{title[0]}</h1></div>
        </div>
        <div className="topbar-right"><div className="api-pill"><i className="status-dot"/> LOCAL API</div><div className="top-avatar">CP</div></div>
      </header>
      <section className="page-content"><div className="page-subtitle">{title[1]}</div><Outlet /></section>
      <footer className="footer"><span>CARPREDICT AI</span><span>Built for smarter vehicle decisions <b>·</b> EGP</span></footer>
    </main>
  </div>
}
