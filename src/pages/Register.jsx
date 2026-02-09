import { useState } from "react";
import api from "../api/api";
import PasswordInput from "../components/PasswordInput";

export default function Register() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  async function handleRegister(e) {
    e.preventDefault();

    if (password !== confirmPassword) {
      alert("Las contraseñas no coinciden");
      return;
    }

    try {
      const res = await api.post("/auth/register", { email, password });

      localStorage.setItem("accessToken", res.data.accessToken);
      localStorage.setItem("refreshToken", res.data.refreshToken);

      window.location.href = "/dashboard";

    } catch (err) {
      alert("Error al registrarse");
    }
  }

  return (
    <div className="auth-container">

      {/* LOGO ENCIMA DEL RECUADRO */}
      <div className="auth-logo">
        <svg width="60" height="60" viewBox="0 0 24 24" className="logo-mark">
          <path d="M3 12l7-9 2 4 9-3-7 9-2-4-9 3z" />
        </svg>
        <span>TuWebYa</span>
      </div>

      <div className="auth-card">
        <h1>Crea tu cuenta</h1>

        <form onSubmit={handleRegister}>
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

          <label>
            <span>Contraseña</span>
            <PasswordInput
  value={password}
  onChange={(e) => setPassword(e.target.value)}
  placeholder="Contraseña"
/>
          </label>

          <label>
            <PasswordInput
  value={confirmPassword}
  onChange={(e) => setConfirmPassword(e.target.value)}
  placeholder="Repite la contraseña"
/>
          </label>

          <button className="btn btn-primary btn-lg">Registrarse</button>
        </form>

        <p className="auth-switch">
          ¿Ya tienes cuenta? <a href="/login">Iniciar sesión</a>
        </p>
      </div>
    </div>
  );
}