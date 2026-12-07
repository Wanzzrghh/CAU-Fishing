import ProductCard from '../components/ProductCard'
import products from '../data/products'

function Catalog() {
  return (
    <main className="catalog-page">
      <div className="catalog-page__heading">
        <p>Katalog CAU Fishing</p>
        <h1>Pilih umpan Anda</h1>
        <span>Atur jumlah yang dibutuhkan, lalu tambahkan ke keranjang.</span>
      </div>
      <section className="product-grid" aria-label="Daftar produk umpan">
        {products.map((product) => <ProductCard key={product.id} product={product} />)}
      </section>
    </main>
  )
}

export default Catalog
