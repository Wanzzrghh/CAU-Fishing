import { useState } from 'react'
import { useCart } from '../context/CartContext'

function formatRupiah(price) {
  return `Rp${price.toLocaleString('id-ID')}`
}

function ProductCard({ product }) {
  const isContainer = product.unit === 'Wadah'
  const { addItem } = useCart()
  const [imageUnavailable, setImageUnavailable] = useState(false)
  const [quantity, setQuantity] = useState(isContainer ? 1 : 0.5)

  return (
    <article className="product-card">
      {imageUnavailable ? (
        <div className="product-card__placeholder">{product.name}</div>
      ) : (
        <img
          className="product-card__image"
          src={product.image}
          alt={product.name}
          onError={() => setImageUnavailable(true)}
        />
      )}
      <div className="product-card__content">
        <h2>{product.name}</h2>
        <p className="product-card__price">{formatRupiah(product.price)}</p>
        <p className="product-card__unit">per {product.unit}</p>
        <label className="product-card__quantity">
          Jumlah ({product.unit})
          <input
            min={isContainer ? 1 : 0.5}
            step={isContainer ? 1 : 0.5}
            type="number"
            value={quantity}
            onChange={(event) => setQuantity(event.target.value)}
          />
        </label>
        <button className="button button--accent" type="button" onClick={() => addItem(product, quantity)}>
          Tambah
        </button>
      </div>
    </article>
  )
}

export default ProductCard
