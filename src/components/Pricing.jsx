export default function Pricing() {
  return (
    <section id="precios" className="pricing" aria-labelledby="pricingTitle">
      <div className="container">
        <h2 id="pricingTitle" className="section-title">Paquetes y precios</h2>

        <div className="pricing-grid">

          {/* Starter */}
          <article className="price-card">
            <h3>Starter</h3>
            <p className="price">45 €</p>
            <ul className="features">
              <li>Landing 1 sección</li>
              <li>Botón WhatsApp y llamada</li>
              <li>Hosting 1 mes incluido</li>
              <li>Optimización básica de velocidad</li>
            </ul>
            <a href="#contacto" className="btn btn-outline">Quiero este plan</a>
          </article>

          {/* Profesional (destacado) */}
          <article className="price-card highlight">
            <div className="ribbon">Más elegido</div>
            <h3>Profesional</h3>
            <p className="price">90 €</p>
            <ul className="features">
              <li>Web 3–5 secciones</li>
              <li>Formularios y métricas básicas</li>
              <li>Configuración de dominio y SSL</li>
              <li>Guía para reseñas en Google</li>
            </ul>
            <a href="#contacto" className="btn btn-primary">Quiero este plan</a>
          </article>

          {/* Premium */}
          <article className="price-card">
            <h3>Premium</h3>
            <p className="price">160 €</p>
            <ul className="features">
              <li>Web multipágina + Blog básico</li>
              <li>Optimización SEO on-page</li>
              <li>Integración de WhatsApp y mapas</li>
              <li>Soporte y cambios 30 días</li>
            </ul>
            <a href="#contacto" className="btn btn-outline">Quiero este plan</a>
          </article>

        </div>

        <p className="note">*Precios sin IVA. Tiempo de entrega estimado según materiales.</p>
      </div>
    </section>
  );
}