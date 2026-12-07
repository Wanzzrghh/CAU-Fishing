import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import { createWhatsAppLink } from '../utils/whatsapp'

function formatRupiah(price) {
  return `Rp${price.toLocaleString('id-ID')}`
}

function formatQuantity(quantity) {
  return Number.isInteger(quantity) ? quantity : quantity.toLocaleString('id-ID')
}

function Cart() {
  const { items, updateQuantity, removeItem, clearCart, totalItems, totalPrice } = useCart()

  function changeQuantity(item, direction) {
    const step = item.unit === 'Wadah' ? 1 : 0.5
    const nextQuantity = item.quantity + (step * direction)
    if (nextQuantity >= step) updateQuantity(item.id, nextQuantity)
  }

  function handleClearCart() {
    if (window.confirm('Kosongkan semua isi keranjang?')) clearCart()
  }

  if (items.length === 0) {
    return (
      <main className="page cart-page">
        <section className="cart-empty glass">
          <h1>Keranjang kamu masih kosong</h1>
          <p>Pilih umpan yang dibutuhkan dari katalog kami.</p>
          <Link className="button button--accent" to="/katalog">Lihat Katalog</Link>
        </section>
      </main>
    )
  }

  return (
    <main className="page cart-page">
      <div className="cart-page__heading">
        <p>Keranjang Belanja</p>
        <h1>Pesanan kamu</h1>
      </div>
      <section className="cart-list" aria-label="Daftar produk di keranjang">
        {items.map((item) => {
          const step = item.unit === 'Wadah' ? 1 : 0.5
          const subtotal = Math.round(item.price * item.quantity)

          return (
            <article className="cart-item glass" key={item.id}>
              <div>
                <h2>{item.name}</h2>
                <p>{formatRupiah(item.price)} per {item.unit}</p>
              </div>
              <div className="cart-item__controls">
                <button
                  aria-label={`Kurangi jumlah ${item.name}`}
                  disabled={item.quantity <= step}
                  type="button"
                  onClick={() => changeQuantity(item, -1)}
                >
                  -
                </button>
                <span>{formatQuantity(item.quantity)} {item.unit}</span>
                <button aria-label={`Tambah jumlah ${item.name}`} type="button" onClick={() => changeQuantity(item, 1)}>
                  +
                </button>
              </div>
              <p className="cart-item__subtotal">{formatRupiah(subtotal)}</p>
              <button className="cart-item__remove" type="button" onClick={() => removeItem(item.id)}>
                Hapus
              </button>
            </article>
          )
        })}
      </section>
      <section className="cart-summary glass" aria-label="Ringkasan pesanan">
        <p><span>Total Item</span><strong>{formatQuantity(totalItems)}</strong></p>
        <p><span>Total Harga</span><strong>{formatRupiah(totalPrice)}</strong></p>
        <button className="cart-clear" type="button" onClick={handleClearCart}>Kosongkan Keranjang</button>
        <a
          className="button button--accent"
          href={createWhatsAppLink(items)}
          target="_blank"
          rel="noopener noreferrer"
        >
          Pesan via WhatsApp
        </a>
      </section>
    </main>
  )
}

export default Cart
