import { Routes, Route, useLocation, Navigate } from "react-router-dom";
import { AnimatePresence } from "framer-motion";
import { useContext } from "react";
import { UserContext } from "../context/UserContext";

import Home from "../pages/Home";
import Login from "../pages/Login";
import Dashboard from "../pages/Dashboard";
import Register from "../pages/Register";
import MiCuenta from "../pages/MiCuenta";
import MiFormulario from "../pages/MiFormulario";
import MisServicios from "../pages/MisServicios";
import ForgotPassword from "../pages/ForgotPassword";
import ResetPassword from "../pages/ResetPassword";
import FormSubmitted from "../pages/FormSubmitted";
import AdminDashboard from "../pages/AdminDashboard";
import AdminUsers from "../pages/AdminUsers";
import AdminForms from "../pages/AdminForms";
import AdminServices from "../pages/AdminServices";
import AdminProjects from "../pages/AdminProjects";

import AuthLayout from "../components/AuthLayout";
import PublicLayout from "../components/PublicLayout";
import DashboardLayout from "../components/DashboardLayout";

export default function AppRouter() {
  const location = useLocation();
  const { user, loading } = useContext(UserContext);

  if (loading) {
    return <div>Cargando...</div>;
  }

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>

        {/* 🔥 RUTA SIN LAYOUT (NO HEADER, NO FOOTER) */}
        <Route path="/form-submitted" element={<FormSubmitted />} />

        {/* 🔥 RUTAS DE AUTENTICACIÓN (solo si NO hay usuario) */}
        {!user && (
          <Route element={<AuthLayout />}>
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/forgot-password" element={<ForgotPassword />} />
            <Route path="/reset-password" element={<ResetPassword />} />
          </Route>
        )}

        {/* 🔥 RUTAS PÚBLICAS */}
        <Route element={<PublicLayout />}>
          {!user && (
            <>
              <Route path="/" element={<Home />} />
            </>
          )}

          {user && (
            <>
              <Route path="/" element={<Navigate to="/dashboard" />} />
              <Route path="/login" element={<Navigate to="/dashboard" />} />
              <Route path="/register" element={<Navigate to="/dashboard" />} />
            </>
          )}
        </Route>

        {user && (
  <Route element={<DashboardLayout />}>

    {/* 🔥 DASHBOARD DIFERENTE SEGÚN EL ROL */}
    <Route
      path="/dashboard"
      element={
        user.role === "ADMIN"
          ? <AdminDashboard />
          : <Dashboard />
      }
    />

    {/* 🔥 RUTAS DE USUARIO NORMAL */}
    {user.role !== "ADMIN" && (
      <>
        <Route path="/mi-cuenta" element={<MiCuenta />} />
        <Route path="/mis-servicios" element={<MisServicios />} />
        <Route path="/mi-formulario" element={<MiFormulario />} />
      </>
    )}

    {/* 🔥 RUTAS DE ADMIN */}
    {user.role === "ADMIN" && (
      <>
        <Route path="/admin/users" element={<AdminUsers />} />
        <Route path="/admin/forms" element={<AdminForms />} />
        <Route path="/admin/services" element={<AdminServices />} />
        <Route path="/admin/projects" element={<AdminProjects />} />
      </>
    )}

  </Route>
)}

        {/* 🔥 Fallback */}
        <Route path="*" element={<Navigate to={user ? "/dashboard" : "/"} />} />

      </Routes>
    </AnimatePresence>
  );
}