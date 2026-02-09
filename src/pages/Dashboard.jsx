import { useEffect, useState, useContext } from "react";
import { UserContext } from "../context/UserContext";
import PageTransition from "../components/PageTransition";
import { FormService } from "../services/form.service";
import { ProjectService } from "../services/project.service";

export default function Dashboard() {
  const { user } = useContext(UserContext);

  const [form, setForm] = useState(null);
  const [project, setProject] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadData() {
      try {
        const formData = await FormService.getMyForm().catch(() => null);
        const projectData = await ProjectService.getMyProject().catch(() => null);

        setForm(formData);
        setProject(projectData);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    }

    loadData();
  }, []);

  if (loading) return <p>Cargando...</p>;

  return (
    <PageTransition>
      <main className="dashboard">
        <div className="container">

          <section className="dash-hero">
            <h1>Hola {user?.name} 👋</h1>
            <p className="subtitle">Este es tu panel personal</p>
          </section>

          <section className="dash-grid">

            {/* 🔥 FORMULARIO */}
            <article className="dash-card">
              <div className="icon">
                <svg viewBox="0 0 24 24"><path d="M3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25z"/></svg>
              </div>
              <h3>Tu formulario</h3>

              {!form && (
                <>
                  <p>Aún no has enviado tu formulario inicial.</p>
                  <a href="/mi-formulario" className="btn btn-primary">Completar formulario</a>
                </>
              )}

              {form && (
                <>
                  <p><strong>Negocio:</strong> {form.businessName}</p>
                  <p><strong>Objetivos:</strong> {form.objectives}</p>
                  <a href="/mi-formulario" className="btn btn-outline">Ver / Editar</a>
                </>
              )}
            </article>

            {/* 🔥 SERVICIOS */}
            <article className="dash-card">
              <div className="icon">
                <svg viewBox="0 0 24 24"><path d="M13 3L4 14h7l-1 7 9-11h-7l1-7z"/></svg>
              </div>
              <h3>Servicios contratados</h3>
              <p>No tienes servicios activos todavía.</p>
              <a href="/mis-servicios" className="btn btn-outline">Ver servicios</a>
            </article>

            {/* 🔥 PROYECTO */}
            <article className="dash-card">
              <div className="icon">
                <svg viewBox="0 0 24 24"><path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2z"/></svg>
              </div>
              <h3>Progreso</h3>

              {!project && (
                <>
                  <p>Tu proyecto aún no está creado.</p>
                  <a href="/mi-formulario" className="btn btn-primary">Enviar formulario</a>
                </>
              )}

              {project && (
                <>
                  <p>Tu proyecto está en estado: <strong>{project.status}</strong></p>
                  <a href="/dashboard" className="btn btn-outline">Más detalles</a>
                </>
              )}
            </article>

          </section>

          {/* 🔥 RECOMENDACIONES */}
          <section className="dash-actions">
            <h2>Recomendaciones</h2>

            {!form && <p>Completa tu formulario para que podamos empezar tu proyecto.</p>}

            {form && project?.status === "PENDING" && (
              <p>Estamos revisando tu formulario. Te avisaremos cuando empecemos.</p>
            )}

            {project?.status === "IN_PROGRESS" && (
              <p>Estamos trabajando en tu web. Puedes preparar textos o imágenes.</p>
            )}

            {project?.status === "COMPLETED" && (
              <p>Tu web está lista. Puedes solicitar cambios desde tu panel.</p>
            )}
          </section>

        </div>
      </main>
    </PageTransition>
  );
}