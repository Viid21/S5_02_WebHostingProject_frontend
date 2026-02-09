import { useContext, useState } from "react";
import { UserContext } from "../context/UserContext";
import { UserService } from "../services/user.service";

export default function MiCuenta() {
  const { user, reloadUser } = useContext(UserContext);
  const [name, setName] = useState(user?.name || "");
  const [email, setEmail] = useState(user?.email || "");

  async function handleSave(e) {
    e.preventDefault();

    try {
      await UserService.updateUser(user.id, { name, email, role: user.role });
      await reloadUser();
      alert("Datos actualizados");
    } catch {
      alert("Error al actualizar");
    }
  }

  return (
    <main className="dashboard">
      <div className="container">

        <h1 className="page-title">Mi cuenta</h1>

        <div className="form-card">
          <form onSubmit={handleSave}>
            <label>
              <span>Nombre</span>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </label>

            <label>
              <span>Email</span>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </label>

            <button className="btn btn-primary btn-lg">Guardar cambios</button>
          </form>
        </div>

      </div>
    </main>
  );
}