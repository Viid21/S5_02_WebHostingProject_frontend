import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/api";

export default function Contact() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    email: "",
    businessName: "",
    businessInfo: "",
    objectives: "",
    preferences: ""
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const submitForm = async (e) => {
  e.preventDefault();

  try {
    const res = await api.post("/forms/submit", form);
    const data = res.data;

    console.log("DATA RECIBIDA:", data);
    console.log("userCreated:", data.userCreated);
    console.log("formExists:", data.formExists);

    // CASO 1: Email ya existe → redirigir al login
    if (data.formExists) {
      localStorage.setItem("pendingForm", JSON.stringify(form));
      navigate("/login?fromForm=true");
      return;
    }

    // CASO 2: Usuario nuevo → login automático
    if (data.userCreated) {

      console.log("✔ Entrando en userCreated === true, redirigiendo…");
  console.log("Token:", data.accessToken);

      localStorage.setItem("accessToken", data.accessToken);
      localStorage.setItem("refreshToken", data.refreshToken);
      navigate("/form-submitted");
      return;
    }

  } catch (err) {
    console.error("Error enviando formulario:", err);
    alert("Error al enviar el formulario");
  }
};

  return (
    <section id="contacto" className="contact">
      <div className="container contact-inner">
        <div className="contact-copy">
          <h2>¿Listo para lanzar tu web?</h2>
          <p>Cuéntame en 1 minuto qué necesitas y te respondo hoy.</p>

          <a
            className="btn btn-whatsapp"
            href="https://wa.me/34999999999?text=Hola%20quiero%20mi%20web%20con%20TuWebYa"
            target="_blank"
            rel="noopener"
          >
           <img src="https://upload.wikimedia.org/wikipedia/commons/6/6b/WhatsApp.svg"
            alt="WhatsApp"
            style={{ width: "25px", marginRight: "4px" }} />
            WhatsApp
            </a>
        </div>

        <form className="contact-form" onSubmit={submitForm}>
          <label>
            <span>Nombre del negocio</span>
            <input type="text" name="businessName" onChange={handleChange} required />
          </label>

          <label>
            <span>Email</span>
            <input type="email" name="email" onChange={handleChange} required />
          </label>

          <label className="full">
            <span>Información del negocio</span>
            <textarea name="businessInfo" onChange={handleChange} required />
          </label>

          <label className="full">
            <span>Objetivos</span>
            <textarea name="objectives" onChange={handleChange} required />
          </label>

          <label className="full">
            <span>Preferencias</span>
            <textarea name="preferences" onChange={handleChange} />
          </label>

          <button type="submit" className="btn btn-primary">Enviar</button>
        </form>
      </div>
    </section>
  );
}