import { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/api";
import { UserContext } from "../context/UserContext";
import PasswordInput from "../components/PasswordInput";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();
  const { reloadUser } = useContext(UserContext);

  async function handleLogin(e) {
    e.preventDefault();

    try {
      const res = await api.post("/auth/login", { email, password });

      const accessToken = res.data.accessToken;
      const refreshToken = res.data.refreshToken;

      localStorage.setItem("accessToken", accessToken);
      localStorage.setItem("refreshToken", refreshToken);

      await reloadUser();

      const params = new URLSearchParams(location.search);
      const fromForm = params.get("fromForm");

      navigate("/dashboard");

    } catch (err) {
      alert("Credenciales incorrectas");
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
        <h1>Iniciar sesión</h1>

        <form onSubmit={handleLogin}>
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
    placeholder="••••••••"
  />
</label>

          <button className="btn btn-primary btn-lg">Entrar</button>
        </form>
        <p className="forgot-password">
  <a href="/forgot-password">¿Has olvidado tu contraseña?</a>
</p>

        <p className="auth-switch">
          ¿No tienes cuenta? <a href="/register">Crear cuenta</a>
        </p>
      </div>
    </div>
  );
}