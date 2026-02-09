import { useState } from "react";
import { UserService } from "../../services/user.service";

export default function CreateUserModal({ onClose, onSave }) {
  const [form, setForm] = useState({
    email: "",
    password: "",
    role: "USER"
  });

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function handleSubmit(e) {
    e.preventDefault();

    try {
      await UserService.createUser(form);
      onSave();
      onClose();
    } catch (err) {
      console.error("Error creando usuario:", err);
    }
  }

  return (
    <div className="modal-backdrop">
      <div className="modal">
        <h2>Crear usuario</h2>

        <form onSubmit={handleSubmit}>
          <label>
            Email
            <input name="email" value={form.email} onChange={handleChange} />
          </label>

          <label>
            Contraseña
            <input
              name="password"
              type="password"
              value={form.password}
              onChange={handleChange}
            />
          </label>

          <label>
            Rol
            <select name="role" value={form.role} onChange={handleChange}>
              <option value="USER">Usuario</option>
              <option value="ADMIN">Admin</option>
            </select>
          </label>

          <div className="modal-actions">
            <button type="button" className="btn btn-outline" onClick={onClose}>
              Cancelar
            </button>

            <button type="submit" className="btn btn-primary">
              Crear usuario
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}