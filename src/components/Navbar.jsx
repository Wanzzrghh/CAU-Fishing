import { NavLink } from 'react-router-dom'
import store from '../config/store'
import { useCart } from '../context/CartContext'

function Navbar() {
  const { totalItems } = useCart()
  return (
    <header className="site-header">
      <nav className="navbar" aria-label="Navigasi utama">
        <NavLink className="navbar__brand" to="/">{store.logo}</NavLink>
        <div className="navbar__links">
          <NavLink to="/">Beranda</NavLink>
          <NavLink to="/katalog">Katalog</NavLink>
          <NavLink to="/lokasi">Lokasi</NavLink>
          <NavLink className="navbar__cart" to="/keranjang" aria-label={`Keranjang, ${totalItems} item`}>
            <span aria-hidden="true">Keranjang</span>
            <span className="navbar__badge">{totalItems}</span>
          </NavLink>
        </div>
      </nav>
    </header>
  )
}

export default Navbar
