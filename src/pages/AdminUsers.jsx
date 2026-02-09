import { useEffect, useState } from "react";
import { UserService } from "../services/user.service";
import EditUserModal from "../components/admin/EditUserModal";
import CreateUserModal from "../components/admin/CreateUserModal";

export default function AdminUsers() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  const [editingUser, setEditingUser] = useState(null);
  const [creating, setCreating] = useState(false);

  useEffect(() => {
    loadUsers();
  }, []);

  async function loadUsers() {
    try {
      const data = await UserService.getAll();
      setUsers(data);
    } catch (err) {
      console.error("Error cargando usuarios:", err);
    } finally {
      setLoading(false);
    }
  }

  async function deleteUser(id) {
    if (!confirm("¿Seguro que quieres eliminar este usuario?")) return;

    try {
      await UserService.deleteUser(id);
      setUsers(users.filter(u => u.id !== id));
    } catch (err) {
      console.error("Error eliminando usuario:", err);
    }
  }

  return (
    <div className="container">
      <h1>Usuarios</h1>
      <p>Gestiona todos los usuarios de la plataforma.</p>

      <button className="btn btn-primary" onClick={() => setCreating(true)}>
        + Crear usuario
      </button>

      {loading && <p>Cargando...</p>}

      {!loading && (
        <table className="admin-table">
          <thead>
            <tr>
              <th>Nombre</th>
              <th>Email</th>
              <th>Rol</th>
              <th>Acciones</th>
            </tr>
          </thead>

          <tbody>
            {users.map(user => (
              <tr key={user.id}>
                <td>{user.name || "—"}</td>
                <td>{user.email}</td>
                <td>{user.role}</td>

                <td>
                  <button
                    className="btn btn-outline"
                    onClick={() => setEditingUser(user)}
                  >
                    Editar
                  </button>

                  <button
                    className="btn btn-danger"
                    onClick={() => deleteUser(user.id)}
                  >
                    Eliminar
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      {editingUser && (
        <EditUserModal
          user={editingUser}
          onClose={() => setEditingUser(null)}
          onSave={loadUsers}
        />
      )}

      {creating && (
        <CreateUserModal
          onClose={() => setCreating(false)}
          onSave={loadUsers}
        />
      )}
    </div>
  );
}