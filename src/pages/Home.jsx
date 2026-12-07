import { Link } from 'react-router-dom'
import store from '../config/store'

function Home() {
  return (
    <main>
      <section className="hero">
        <div className="hero__content">
          <p className="hero__eyebrow">{store.logo}</p>
          <h1>{store.tagline}</h1>
          <p className="hero__description">
            Pilih umpan yang Anda butuhkan, masukkan ke keranjang, lalu pesan semuanya lewat WhatsApp dalam satu pesan.
          </p>
          <Link className="button button--accent" to="/katalog">Lihat Katalog</Link>
        </div>
        <div className="hero__accent" aria-hidden="true">Umpan untuk perjalanan mancing Anda.</div>
      </section>

      <section className="store-info" aria-label="Informasi toko">
        <article className="store-info__card">
          <h2>Jam Buka</h2>
          <p>{store.openingHours}</p>
        </article>
        <article className="store-info__card">
          <h2>Lokasi</h2>
          <p>{store.address}</p>
        </article>
      </section>
    </main>
  )
}

export default Home
