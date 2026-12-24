import { Link, Navigate, Route, Routes } from 'react-router-dom'
import './App.css'
import Navbar from './components/Navbar'
import Harvesting from './pages/Harvesting'
import Home from './pages/Home'
import Report from './pages/Report'
import Tips from './pages/Tips'
import Tracker from './pages/Tracker'

function App() {
  return (
    <div className="site-shell">
      <Navbar />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/tracker" element={<Tracker />} />
          <Route path="/tips" element={<Tips />} />
          <Route path="/report" element={<Report />} />
          <Route path="/harvesting" element={<Harvesting />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
      <footer className="site-footer">
        <Link className="brand footer-brand" to="/">
          <span className="brand-mark" aria-hidden="true">💧</span>
          dropwise<span className="brand-period">.</span>
        </Link>
        <span>Small changes. A more water-wise world.</span>
        <span>Supporting UN Sustainable Development Goal 6</span>
      </footer>
    </div>
  )
}

export default App
