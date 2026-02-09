import { useState } from "react";
import api from "../api/api";

export default function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();

    try {
      await api.post("/auth/forgot-password", { email });
      setSent(true);
    } catch {
      setSent(true); // Por seguridad, siempre mostramos el mismo mensaje
    }
  }

  return (
    <div className="auth-container">

      <div className="auth-logo">
        <svg width="60" height="60" viewBox="0 0 24 24" className="logo-mark">
          <path d="M3 12l7-9 2 4 9-3-7 9-2-4-9 3z" />
        </svg>
        <span>TuWebYa</span>
      </div>

      <div className="auth-card">
        <h1>Recuperar contraseña</h1>

        {!sent ? (
          <form onSubmit={handleSubmit}>
            <label>
              <span>Email</span>
              <input
                type="email"
                placeholder="tu@email.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </label>

            <button className="btn btn-primary btn-lg">Enviar enlace</button>
          </form>
        ) : (
          <p>
            Si existe una cuenta con este email, te hemos enviado un enlace para restablecer tu contraseña.
          </p>
        )}
      </div>
    </div>
  );
}