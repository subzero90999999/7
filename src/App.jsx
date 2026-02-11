import { Routes, Route, Link } from 'react-router-dom'
import Home from './pages/Home'
import Contact from './pages/Contact'
import Detail from './pages/Detail'

export default function App() {
  return (
    <div>
      <nav style={{ display: 'flex', gap: '15px', padding: '10px' }}>
        <Link to="/">Главная</Link>
        <Link to="/contact">Контакты</Link>
        <Link to="/detail/1">Детально</Link>
      </nav>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/detail/:id" element={<Detail />} />
      </Routes>
    </div>
  )
}
