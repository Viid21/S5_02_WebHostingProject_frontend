import { useState } from "react";
import { UserService } from "../../services/user.service";

export default function EditUserModal({ user, onClose, onSave }) {
  const [form, setForm] = useState({
    name: user.name || "",
    email: user.email,
    role: user.role
  });

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function handleSubmit(e) {
    e.preventDefault();

    try {
      await UserService.updateUser(user.id, form);
      onSave();
      onClose();
    } catch (err) {
      console.error("Error actualizando usuario:", err);
    }
  }

  return (
    <div className="modal-backdrop">
      <div className="modal">
        <h2>Editar usuario</h2>

        <form onSubmit={handleSubmit}>
          <label>
            Nombre
            <input name="name" value={form.name} onChange={handleChange} />
          </label>

          <label>
            Email
            <input name="email" value={form.email} onChange={handleChange} />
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
              Guardar cambios
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}