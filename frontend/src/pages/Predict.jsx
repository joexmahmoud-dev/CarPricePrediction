import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ArrowRight, CarFront, Check, Info, LoaderCircle, RotateCcw, Sparkles } from 'lucide-react'
import { predictCar, getApiError } from '../services/api'
import { money, number } from '../utils/format'
import Result from './Result'

const initial = {
  company: '', model: '', year: '', mileage: '', color: '', location: '',
  Automatic: 0, 'Air Conditioner': 0, 'Remote Control': 0, 'Power Steering': 0, Unknown: 0,
}
const switches = ['Automatic', 'Air Conditioner', 'Remote Control', 'Power Steering', 'Unknown']

export default function Predict() {
  const [form, setForm] = useState(initial)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [result, setResult] = useState(null)
  const navigate = useNavigate()

  const update = (key, value) => setForm(prev => ({ ...prev, [key]: value }))
  const submit = async (event) => {
    event.preventDefault()
    setError('')
    setLoading(true)
    const payload = {
      ...form,
      year: Number(form.year),
      mileage: Number(form.mileage),
    }
    try {
      const data = await predictCar(payload)
      setResult({ data, car: payload })
      const record = { id: crypto.randomUUID?.() || String(Date.now()), createdAt: new Date().toISOString(), car: payload, predicted_price: data.predicted_price, currency: data.currency }
      const history = JSON.parse(localStorage.getItem('carpredict-history') || '[]')
      localStorage.setItem('carpredict-history', JSON.stringify([record, ...history].slice(0, 100)))
    } catch (err) {
      setError(getApiError(err))
    } finally {
      setLoading(false)
    }
  }

  if (result) return <Result result={result} onNew={() => { setResult(null); setForm(initial); window.scrollTo(0,0) }} onHistory={() => navigate('/history')} />

  return <div className="predict-layout">
    <form className="surface-card prediction-form" onSubmit={submit}>
      <div className="form-header"><div className="form-title-icon"><CarFront size={21}/></div><div><span className="section-kicker">VEHICLE PROFILE</span><h3>Tell us about the car</h3><p>Enter the vehicle details to generate its estimated market value.</p></div></div>
      <div className="form-section-title"><span>01</span> Basic information</div>
      <div className="form-grid">
        <label className="field"><span>Manufacturer <b>*</b></span><input required value={form.company} onChange={e => update('company',e.target.value)} placeholder="e.g. Toyota"/></label>
        <label className="field"><span>Model <b>*</b></span><input required value={form.model} onChange={e => update('model',e.target.value)} placeholder="e.g. Corolla"/></label>
        <label className="field"><span>Model year <b>*</b></span><input required type="number" min="1901" max="2027" value={form.year} onChange={e => update('year',e.target.value)} placeholder="e.g. 2020"/></label>
        <label className="field"><span>Mileage <b>*</b></span><div className="input-unit"><input required type="number" min="0" value={form.mileage} onChange={e => update('mileage',e.target.value)} placeholder="e.g. 50000"/><span>KM</span></div></label>
        <label className="field"><span>Exterior color <b>*</b></span><input required value={form.color} onChange={e => update('color',e.target.value)} placeholder="e.g. White"/></label>
        <label className="field"><span>Location <b>*</b></span><input required value={form.location} onChange={e => update('location',e.target.value)} placeholder="e.g. Cairo"/></label>
      </div>
      <div className="form-section-title feature-title"><span>02</span> Features & equipment <small>Choose what is available in the vehicle.</small></div>
      <div className="switch-grid">{switches.map((key) => <div className="switch-row" key={key}><div><strong>{key === 'Unknown' ? 'Unknown feature' : key}</strong><small>{key === 'Unknown' ? 'Use 1 only when this flag applies' : 'Is this feature available?'}</small></div><button type="button" role="switch" aria-checked={form[key] === 1} className={`toggle ${form[key] ? 'on' : ''}`} onClick={() => update(key, form[key] ? 0 : 1)}><span/></button></div>)}</div>
      {error && <div className="error-banner"><Info size={17}/><span>{error}</span></div>}
      <div className="form-footer"><div className="privacy-note"><Info size={15}/> Your details are sent to your local prediction API.</div><button className="primary-button submit-button" type="submit" disabled={loading}>{loading ? <><LoaderCircle className="spin" size={17}/> Analyzing vehicle...</> : <>Generate estimate <ArrowRight size={17}/></>}</button></div>
    </form>
    <aside className="predict-aside">
      <div className="aside-visual"><div className="visual-orbit"/><CarFront size={94} strokeWidth={1}/><div className="visual-tag"><Sparkles size={13}/> AI VALUATION</div></div>
      <div className="aside-copy"><span className="section-kicker">HOW IT WORKS</span><h3>More than<br/>just a number.</h3><p>Your estimate combines a trained machine learning model with explainable AI, so you can see not only the result, but what influenced it.</p></div>
      <div className="step-mini"><span>01</span><div><b>Predict</b><small>Random Forest model</small></div><Check size={15}/></div>
      <div className="step-mini"><span>02</span><div><b>Explain</b><small>SHAP feature contributions</small></div><Check size={15}/></div>
      <div className="step-mini"><span>03</span><div><b>Understand</b><small>AI-generated analysis</small></div><Check size={15}/></div>
      <div className="estimate-note">Estimates are indicative and may differ from actual transaction prices.</div>
    </aside>
  </div>
}
