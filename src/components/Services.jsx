export default function Services() {
  return (
    <section id="servicios" className="services" aria-labelledby="servicesTitle">
      <div className="container">
        <h2 id="servicesTitle" className="section-title">Lo que te llevas</h2>

        <div className="services-grid">

          <article className="service-card">
            <div className="icon" aria-hidden="true">
              <svg viewBox="0 0 24 24">
                <path d="M3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25zm2.92 2.83H5v-.92l9.06-9.06.92.92L5.92 20.08zM20.71 7.04a1.003 1.003 0 0 0 0-1.42l-2.34-2.34a1.003 1.003 0 0 0-1.42 0l-1.83 1.83 3.75 3.75 1.84-1.82z"/>
              </svg>
            </div>
            <h3>Diseño personalizado</h3>
            <p>Tu web con tu estilo y mensaje, sin plantillas genéricas. Contenido claro que vende.</p>
          </article>

          <article className="service-card">
            <div className="icon" aria-hidden="true">
              <svg viewBox="0 0 24 24">
                <path d="M13 3L4 14h7l-1 7 9-11h-7l1-7z"/>
              </svg>
            </div>
            <h3>Entrega rápida (48–72h)</h3>
            <p>Proceso simple: brief corto, maquetación y publicación. Sin esperas eternas.</p>
          </article>

          <article className="service-card">
            <div className="icon" aria-hidden="true">
              <svg viewBox="0 0 24 24">
                <path d="M12 2C7.03 2 3 6.03 3 11c0 1.82.49 3.53 1.35 5.01L3 22l6.12-1.3C10.54 21.5 11.26 21.6 12 21.6c4.97 0 9-4.03 9-9s-4.03-10-9-10zm0 16.2c-1.24 0-2.39-.32-3.39-.89l-.24-.14-3.37.72.71-3.29-.16-.27A6.7 6.7 0 0 1 5.3 11c0-3.7 3-6.7 6.7-6.7s6.7 3 6.7 6.7-3 6.7-6.7 6.7z"/>
              </svg>
            </div>
            <h3>Presencia en Google y WhatsApp</h3>
            <p>Botones de contacto visibles y estructura lista para posicionar y recibir mensajes.</p>
          </article>

        </div>
      </div>
    </section>
  );
}