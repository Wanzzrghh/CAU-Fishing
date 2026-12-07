import { useEffect, useState } from 'react'
import { motion } from 'motion/react'
import { NavLink } from 'react-router-dom'
import store from '../config/store'
import { useCart } from '../context/CartContext'

function Navbar() {
  const { totalItems } = useCart()
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const updateScroll = () => setScrolled(window.scrollY > 8)
    updateScroll()
    window.addEventListener('scroll', updateScroll, { passive: true })
    return () => window.removeEventListener('scroll', updateScroll)
  }, [])

  return <header className={`site-header ${scrolled ? 'site-header--scrolled' : ''}`}><nav className="navbar glass" aria-label="Navigasi utama">
    <NavLink className="navbar__brand" to="/"><img src="/images/Logo.png" alt={store.name} /></NavLink>
    <div className="navbar__links"><NavLink to="/">Beranda</NavLink><NavLink to="/katalog">Katalog</NavLink><NavLink to="/lokasi">Lokasi</NavLink><NavLink className="navbar__cart" to="/keranjang" aria-label={`Keranjang, ${totalItems} item`}>Keranjang<motion.span key={totalItems} className="navbar__badge" initial={{ scale: 1 }} animate={{ scale: [1, 1.35, 1] }} transition={{ duration: .35 }}>{totalItems}</motion.span></NavLink></div>
  </nav></header>
}
export default Navbar
