import PageTransition from "../components/PageTransition";

export default function AdminDashboard() {
  return (
    <PageTransition>
      <main className="dashboard">
        <div className="container">

          <section className="dash-hero">
            <h1>Panel de Administración</h1>
            <p className="subtitle">Control total de la plataforma</p>
          </section>

          <section className="dash-grid">

            <article className="dash-card">
              <div className="icon">
                <svg viewBox="0 0 24 24"><path d="M12 12c2.7 0 4.8-2.1 4.8-4.8S14.7 2.4 12 2.4 7.2 4.5 7.2 7.2 9.3 12 12 12z"/></svg>
              </div>
              <h3>Usuarios</h3>
              <p>Gestiona todos los usuarios registrados.</p>
              <a href="/admin/users" className="btn btn-outline">Ver usuarios</a>
            </article>

            <article className="dash-card">
              <div className="icon">
                <svg viewBox="0 0 24 24"><path d="M3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25z"/></svg>
              </div>
              <h3>Formularios</h3>
              <p>Revisa los formularios enviados.</p>
              <a href="/admin/forms" className="btn btn-outline">Ver formularios</a>
            </article>

            <article className="dash-card">
              <div className="icon">
                <svg viewBox="0 0 24 24"><path d="M13 3L4 14h7l-1 7 9-11h-7l1-7z"/></svg>
              </div>
              <h3>Servicios</h3>
              <p>Gestiona los servicios ofrecidos.</p>
              <a href="/admin/services" className="btn btn-outline">Ver servicios</a>
            </article>

            <article className="dash-card">
              <div className="icon">
                <svg viewBox="0 0 24 24"><path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2z"/></svg>
              </div>
              <h3>Proyectos</h3>
              <p>Controla los proyectos activos.</p>
              <a href="/admin/projects" className="btn btn-outline">Ver proyectos</a>
            </article>

          </section>

        </div>
      </main>
    </PageTransition>
  );
}