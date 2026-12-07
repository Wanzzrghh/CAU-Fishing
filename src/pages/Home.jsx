import { motion } from 'motion/react'
import { Link } from 'react-router-dom'
import store from '../config/store'
function Home(){return <main className="page home-page"><motion.section className="hero glass" initial={{opacity:0,y:12}} animate={{opacity:1,y:0}} transition={{duration:.4}}><div><img className="hero__logo" src="/images/Logo.png" alt={store.name}/><p className="page-kicker">CAU Fishing</p><h1>{store.tagline}</h1><p>Pilih umpan yang Anda butuhkan, masukkan ke keranjang, lalu pesan semuanya lewat WhatsApp dalam satu pesan.</p><Link className="button button--accent" to="/katalog">Lihat Katalog</Link></div><div className="hero__note">Umpan pilihan untuk perjalanan mancing Anda.</div></motion.section><section className="store-info"><article className="glass"><h2>Jam Buka</h2><p>{store.openingHours}</p></article><article className="glass"><h2>Lokasi</h2><p>{store.address}</p></article></section></main>}
export default Home
