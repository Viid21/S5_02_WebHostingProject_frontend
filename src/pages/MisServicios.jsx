export default function MisServicios() {
  return (
    <main className="dashboard">
      <div className="container">

        <h1 className="page-title">Mis servicios</h1>

        <div className="dash-grid">

          <article className="dash-card">
            <h3>Dominio</h3>
            <p>No tienes un dominio contratado.</p>
            <a href="/contratar" className="btn btn-primary">Contratar dominio</a>
          </article>

          <article className="dash-card">
            <h3>Web</h3>
            <p>No tienes una web activa.</p>
            <a href="/contratar" className="btn btn-primary">Contratar web</a>
          </article>

          <article className="dash-card">
            <h3>Hosting</h3>
            <p>No tienes hosting contratado.</p>
            <a href="/contratar" className="btn btn-primary">Contratar hosting</a>
          </article>

        </div>

      </div>
    </main>
  );
}