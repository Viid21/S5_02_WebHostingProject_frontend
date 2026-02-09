export default function Testimonals(){
    return(
        <section id="testimonios" className="testimonials" aria-labelledby="testimonialsTitle">
      <div className="container">
        <h2 id="testimonialsTitle" className="section-title">Clientes contentos</h2>
        <div className="testi-grid">
          <figure className="testi-card">
            <img className="avatar" width="64" height="64" alt="Avatar de Laura" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='64' height='64'%3E%3Crect width='64' height='64' rx='32' fill='%23E6F0FF'/%3E%3Ctext x='50%25' y='54%25' dominant-baseline='middle' text-anchor='middle' font-family='Inter' font-size='24' fill='%230B5ED7'%3EL%3C/text%3E%3C/svg%3E" />
            <blockquote>“En 3 días tenía mi web funcionando. Claros, rápidos y sin complicaciones.”</blockquote>
            <figcaption>Laura — Peluquería L&L</figcaption>
          </figure>
          <figure className="testi-card">
            <img className="avatar" width="64" height="64" alt="Avatar de David" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='64' height='64'%3E%3Crect width='64' height='64' rx='32' fill='%23E6F0FF'/%3E%3Ctext x='50%25' y='54%25' dominant-baseline='middle' text-anchor='middle' font-family='Inter' font-size='24' fill='%230B5ED7'%3ED%3C/text%3E%3C/svg%3E" />
            <blockquote>“Precio justo y soporte por WhatsApp. Repetiría sin dudar.”</blockquote>
            <figcaption>David — Taller DM</figcaption>
          </figure>
          <figure className="testi-card">
            <img className="avatar" width="64" height="64" alt="Avatar de Nuria" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='64' height='64'%3E%3Crect width='64' height='64' rx='32' fill='%23E6F0FF'/%3E%3Ctext x='50%25' y='54%25' dominant-baseline='middle' text-anchor='middle' font-family='Inter' font-size='24' fill='%230B5ED7'%3EN%3C/text%3E%3C/svg%3E" />
            <blockquote>“Me guiaron para conseguir reseñas y ahora recibo más consultas.”</blockquote>
            <figcaption>Nuria — Fisio Barrio</figcaption>
          </figure>
        </div>
      </div>
    </section>
    )
}