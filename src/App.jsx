import { AnimatePresence, motion } from 'motion/react'
import { Route, Routes, useLocation } from 'react-router-dom'
import Footer from './components/Footer'
import Navbar from './components/Navbar'
import WhatsAppFloat from './components/WhatsAppFloat'
import Home from './pages/Home'
import Catalog from './pages/Catalog'
import Cart from './pages/Cart'
import Location from './pages/Location'

function App(){const location=useLocation();return <div className="app-shell"><Navbar/><AnimatePresence mode="wait"><motion.div key={location.pathname} initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} transition={{duration:.25}}><Routes location={location}><Route path="/" element={<Home/>}/><Route path="/katalog" element={<Catalog/>}/><Route path="/lokasi" element={<Location/>}/><Route path="/keranjang" element={<Cart/>}/></Routes></motion.div></AnimatePresence><Footer/><WhatsAppFloat/></div>}
export default App
