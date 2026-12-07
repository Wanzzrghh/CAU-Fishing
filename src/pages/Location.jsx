import store from '../config/store'

function Location() {
  const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(store.address)}`

  return (
    <main className="location-page">
      <section className="location-page__intro">
        <p>Lokasi & Jam Buka</p>
        <h1>Kunjungi CAU Fishing</h1>
        <span>Datang ke toko kami untuk mendapatkan umpan pilihan Anda.</span>
      </section>
      <section className="location-details" aria-label="Informasi lokasi toko">
        <article className="location-details__card">
          <h2>Alamat</h2>
          <p>{store.address}</p>
        </article>
        <article className="location-details__card">
          <h2>Jam Buka</h2>
          <p>{store.openingHours}</p>
        </article>
      </section>
      <a className="button button--accent location-page__maps" href={mapsUrl} target="_blank" rel="noopener noreferrer">
        Buka di Google Maps
      </a>
    </main>
  )
}

export default Location
