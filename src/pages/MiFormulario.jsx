import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/api";

export default function MiFormulario() {
  const navigate = useNavigate();

  const [formulario, setFormulario] = useState(null);
  const [loading, setLoading] = useState(true);

  // 🔥 1. Leer formulario pendiente del localStorage
  const pendingForm = JSON.parse(localStorage.getItem("pendingForm"));

  // 🔥 2. Cargar formulario real del backend
  useEffect(() => {
    async function loadForm() {
      try {
        const res = await api.get("/forms/exists");
        const exists = res.data;

        if (exists) {
          const formRes = await api.get("/forms/mine"); // <-- necesitas este endpoint
          setFormulario(formRes.data);
        }

        setLoading(false);
      } catch (err) {
        console.error(err);
        setLoading(false);
      }
    }

    loadForm();
  }, []);

  // 🔥 3. Enviar formulario pendiente
  async function enviarFormularioPendiente() {
    try {
      await api.put("/forms/update", pendingForm, {
        headers: {
          Authorization: "Bearer " + localStorage.getItem("accessToken")
        }
      });

      localStorage.removeItem("pendingForm");
      navigate("/dashboard");
    } catch (err) {
      console.error(err);
      alert("Error al actualizar el formulario");
    }
  }

  if (loading) return <p>Cargando...</p>;

  return (
    <main className="dashboard">
      <div className="container">

        <h1 className="page-title">Mi formulario</h1>

        {/* 🔥 ESCENARIO 1: Formulario pendiente */}
        {pendingForm && (
          <div className="form-card">
            <h3>Formulario pendiente</h3>
            <p>Hemos encontrado un formulario que enviaste antes de iniciar sesión.</p>

            <button className="btn btn-primary" onClick={enviarFormularioPendiente}>
              Enviar formulario ahora
            </button>

            <button
              className="btn btn-outline"
              onClick={() => {
                localStorage.removeItem("pendingForm");
                navigate("/dashboard");
              }}
            >
              Cancelar
            </button>
          </div>
        )}

        {/* 🔥 ESCENARIO 2: No hay formulario pendiente y no existe formulario */}
        {!pendingForm && !formulario && (
          <div className="form-card">
            <p>Aún no has enviado tu formulario inicial.</p>
            <a href="/formulario" className="btn btn-primary btn-lg">
              Completar formulario
            </a>
          </div>
        )}

        {/* 🔥 ESCENARIO 3: Formulario ya enviado */}
        {!pendingForm && formulario && (
          <div className="form-card">
            <h3>Formulario enviado</h3>

            <p><strong>Nombre del negocio:</strong> {formulario.businessName}</p>
            <p><strong>Información:</strong> {formulario.businessInfo}</p>
            <p><strong>Objetivos:</strong> {formulario.objectives}</p>
            <p><strong>Preferencias:</strong> {formulario.preferences}</p>

            <a href="/formulario" className="btn btn-outline">
              Editar formulario
            </a>
          </div>
        )}

      </div>
    </main>
  );
}