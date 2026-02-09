import { useState } from "react";

export default function PasswordInput({ value, onChange, placeholder }) {
  const [show, setShow] = useState(false);

  return (
    <div className="password-wrapper">
      <input
        type={show ? "text" : "password"}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className="password-input"
        required
      />

      <button
        type="button"
        className="password-toggle"
        onClick={() => setShow(!show)}
        aria-label="Mostrar u ocultar contraseña"
      >
        {show ? (
          // ICONO OJO CERRADO
          <svg viewBox="0 0 24 24">
            <path d="M12 5c-7 0-11 7-11 7s4 7 11 7 11-7 11-7-4-7-11-7zm0 12c-2.8 0-5-2.2-5-5s2.2-5 5-5 5 2.2 5 5-2.2 5-5 5z"/>
            <line x1="4" y1="4" x2="20" y2="20" stroke="#111" strokeWidth="2"/>
          </svg>
        ) : (
          // ICONO OJO ABIERTO
          <svg viewBox="0 0 24 24">
            <path d="M12 5c-7 0-11 7-11 7s4 7 11 7 11-7 11-7-4-7-11-7zm0 12c-2.8 0-5-2.2-5-5s2.2-5 5-5 5 2.2 5 5-2.2 5-5 5z"/>
          </svg>
        )}
      </button>
    </div>
  );
}