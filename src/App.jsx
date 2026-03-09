import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Landing from './pages/Landing'
import Dashboard from './pages/Dashboard'
import NewProposal from './pages/NewProposal'
import ProposalView from './pages/ProposalView'
import './index.css'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/new" element={<NewProposal />} />
        <Route path="/proposal/:id" element={<ProposalView />} />
      </Routes>
    </BrowserRouter>
  )
}
