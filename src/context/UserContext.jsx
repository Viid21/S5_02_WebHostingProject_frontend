import { createContext, useEffect, useState } from "react";
import api from "../api/api";

export const UserContext = createContext();

export function UserProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Cargar el usuario al iniciar la app
  useEffect(() => {
    async function loadUser() {
      const token = localStorage.getItem("accessToken");

      if (!token || token === "undefined") {
        setLoading(false);
        setUser(null);
        return;
      }

      try {        
        const res = await api.get("/user/me");        
        setUser(res.data);
      } catch (err) {
        console.error("UserContext: Error al cargar usuario:", err);
        console.error("UserContext: Detalles del error:", {
          status: err.response?.status,
          statusText: err.response?.statusText,
          data: err.response?.data,
          headers: err.response?.headers
        });
        
        // NO limpiar tokens automáticamente en caso de 401
        // Podría ser un problema temporal del servidor
        // Solo limpiar si es explícitamente necesario
        if (err.response?.status === 401) {
          console.warn("UserContext: Error 401 recibido, pero NO limpiando tokens (podría ser problema del servidor)");
          // No limpiar tokens aquí - el problema podría estar en el backend
        }
        setUser(null);
      } finally {
        setLoading(false);
      }
    }

    loadUser();
  }, []);

  // Función para recargar el usuario manualmente (útil después del login)
  const reloadUser = async () => {
    const token = localStorage.getItem("accessToken");
    if (!token || token === "undefined") {
      setUser(null);
      return;
    }

    setLoading(true);
    try {
      const res = await api.get("/user/me");
      setUser(res.data);
    } catch (err) {
      console.error("UserContext: Error en reloadUser:", err);
      // NO limpiar tokens automáticamente
      setUser(null);
    } finally {
      setLoading(false);
    }
  };

  function logout() {
    localStorage.removeItem("accessToken");
    localStorage.removeItem("refreshToken");
    setUser(null);
    window.location.href = "/";
  }

  return (
    <UserContext.Provider value={{ user, setUser, logout, loading, reloadUser }}>
      {children}
    </UserContext.Provider>
  );
}