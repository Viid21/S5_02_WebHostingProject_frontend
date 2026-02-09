import { Link } from "react-router-dom";
import { useState } from "react";

export default function AdminSidebar() {
  const [open, setOpen] = useState(true);

  return (
    <aside className={`sidebar ${open ? "open" : ""}`}>
      <button className="sidebar-toggle" onClick={() => setOpen(!open)}>
        ☰
      </button>

      <nav>
        <Link to="/dashboard">Panel Admin</Link>
        <Link to="/admin/users">Usuarios</Link>
        <Link to="/admin/forms">Formularios</Link>
        <Link to="/admin/services">Servicios</Link>
        <Link to="/admin/projects">Proyectos</Link>
      </nav>
    </aside>
  );
}