export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-top">
          <div className="footer-brand">
            <a className="logo" href="#inicio">
              Maison <span>Nova</span>
            </a>
            <p>Casa de moda española. Piezas atemporales, hechas a mano y numeradas. Madrid, desde 2016.</p>
          </div>
          <div className="footer-cols">
            <div>
              <h4>Tienda</h4>
              <a href="#coleccion">Colección</a>
              <a href="#marca">La maison</a>
            </div>
            <div>
              <h4>Servicio</h4>
              <span>Envíos asegurados</span>
              <span>Devoluciones</span>
              <span>Cuidado de las piezas</span>
            </div>
            <div>
              <h4>Casa</h4>
              <span>Instagram</span>
              <span>Pinterest</span>
              <span>Contacto</span>
            </div>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© 2026 Maison Nova</span>
          <span>Tienda de demostración. Ningún pedido real se procesa.</span>
        </div>
      </div>
    </footer>
  )
}
