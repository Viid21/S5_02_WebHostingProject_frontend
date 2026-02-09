import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import api from "../api/api";
import PasswordInput from "../components/PasswordInput";

export default function ResetPassword() {
  const [params] = useSearchParams();
  const token = params.get("token");

  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [done, setDone] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();

    if (password !== confirm) {
      alert("Las contraseñas no coinciden");
      return;
    }

    try {
      await api.post("/auth/reset-password", { token, password });
      setDone(true);
    } catch {
      alert("El enlace ha expirado o es inválido");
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
        <h1>Crear nueva contraseña</h1>

        {!done ? (
          <form onSubmit={handleSubmit}>
            <label>
              <span>Nueva contraseña</span>
              <PasswordInput
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
              />
            </label>

            <label>
              <span>Repite la contraseña</span>
              <PasswordInput
                value={confirm}
                onChange={(e) => setConfirm(e.target.value)}
                placeholder="••••••••"
              />
            </label>

            <button className="btn btn-primary btn-lg">Guardar</button>
          </form>
        ) : (
          <p>
            Tu contraseña se ha actualizado correctamente.  
            <a href="/login">Iniciar sesión</a>
          </p>
        )}
      </div>
    </div>
  );
}