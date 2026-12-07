import store from '../config/store'

function Footer() {
  return (
    <footer className="site-footer">
      <div className="site-footer__content">
        <strong>{store.name}</strong>
        <p>{store.address}</p>
        <p>{store.openingHours}</p>
      </div>
    </footer>
  )
}

export default Footer
