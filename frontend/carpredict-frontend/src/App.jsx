import { Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'
import Dashboard from './pages/Dashboard'
import Predict from './pages/Predict'
import History from './pages/History'
import Model from './pages/Model'
import Settings from './pages/Settings'

export default function App() {
  return <Routes><Route element={<Layout/>}>
    <Route path="/" element={<Dashboard/>}/>
    <Route path="/predict" element={<Predict/>}/>
    <Route path="/history" element={<History/>}/>
    <Route path="/model" element={<Model/>}/>
    <Route path="/settings" element={<Settings/>}/>
    <Route path="*" element={<Dashboard/>}/>
  </Route></Routes>
}
