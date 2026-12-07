import { Route, Routes } from 'react-router-dom'
import Footer from './components/Footer'
import Navbar from './components/Navbar'
import WhatsAppFloat from './components/WhatsAppFloat'
import Home from './pages/Home'
import Catalog from './pages/Catalog'
import Cart from './pages/Cart'
import Location from './pages/Location'

function PlaceholderPage({ title }) {
  return (
    <main className="page-placeholder">
      <h1>{title}</h1>
    </main>
  )
}

function App() {
  return (
    <div className="app-shell">
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/katalog" element={<Catalog />} />
        <Route path="/lokasi" element={<Location />} />
        <Route path="/keranjang" element={<Cart />} />
      </Routes>
      <Footer />
      <WhatsAppFloat />
    </div>
  )
}

export default App
