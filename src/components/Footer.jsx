import store from '../config/store'
function Footer(){return <footer className="site-footer glass"><div className="site-footer__content"><img src="/images/logo.jpg" alt={store.name}/><div><strong>{store.name}</strong><p>{store.address}</p><p>{store.openingHours}</p></div></div></footer>}
export default Footer
