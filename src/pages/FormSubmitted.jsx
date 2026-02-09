import { useNavigate } from "react-router-dom";

export default function FormSubmitted() {
  const navigate = useNavigate();

  const goToDashboard = () => {
    window.location.href = "/dashboard"; // 🔥 Recarga completa
  };

  return (
    <section className="form-submitted-page">
      <div className="form-submitted-card">
        <h1>¡Formulario enviado!</h1>
        <p>Hemos creado tu espacio personal. Ya puedes acceder a tu panel.</p>

        <button onClick={goToDashboard}>
          Ir a mi panel
        </button>
      </div>
    </section>
  );
}