import ProductCard from '../components/ProductCard'
import products from '../data/products'
function Catalog(){return <main className="page catalog-page"><div className="catalog-page__heading"><p className="page-kicker">Katalog CAU Fishing</p><h1>Pilih umpan Anda</h1><span>Atur jumlah yang dibutuhkan, lalu tambahkan ke keranjang.</span></div><section className="product-grid" aria-label="Daftar produk umpan">{products.map((product,index)=><ProductCard key={product.id} product={product} index={index}/>)}</section></main>}
export default Catalog
