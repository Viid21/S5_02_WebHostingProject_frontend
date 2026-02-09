import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:8080",
  withCredentials: false
});

// ------------------------------
// Helpers para obtener tokens
// ------------------------------
function getAccessToken() {
  return localStorage.getItem("accessToken");
}

function getRefreshToken() {
  return localStorage.getItem("refreshToken");
}

// ------------------------------
// Interceptor de REQUEST
// Añade Authorization automáticamente
// ------------------------------
api.interceptors.request.use(
  (config) => {
    const token = getAccessToken();

    // Debug para peticiones a /user/me
    if (config.url?.includes('/user/me') || config.url?.includes('/me')) {
      const authHeader = config.headers.Authorization || (token ? `Bearer ${token}` : null);      
    }

    // Solo añadir el header si hay token y no está ya configurado
    if (token && token !== "undefined" && token !== "null") {
      // Si el header ya está configurado (por ejemplo, en Login.jsx), no sobrescribirlo
      if (!config.headers.Authorization) {
        config.headers.Authorization = `Bearer ${token}`;
      } else {
        console.log("Interceptor REQUEST: Header Authorization ya estaba configurado");
      }
    } else {
      console.log("Interceptor REQUEST: No hay token válido disponible");
    }

    return config;
  },
  (error) => Promise.reject(error)
);

// ------------------------------
// Manejo de refresh token
// ------------------------------
let isRefreshing = false;
let failedQueue = [];

const processQueue = (error, token = null) => {
  failedQueue.forEach((prom) => {
    if (error) prom.reject(error);
    else prom.resolve(token);
  });

  failedQueue = [];
};

// ------------------------------
// Interceptor de RESPONSE
// ------------------------------
api.interceptors.response.use(
  (response) => {
    // Debug temporal: ver todas las respuestas exitosas
    if (response.config.url?.includes('/auth/login')) {
      console.log("Interceptor: Respuesta de login recibida:", response.data);
    }
    return response;
  },

  async (error) => {
    const originalRequest = error.config;

    // Debug: ver qué está pasando con las peticiones que fallan
    if (error.response?.status === 401) {
      console.log("Interceptor: Error 401 detectado", {
        url: originalRequest.url,
        method: originalRequest.method,
        headers: originalRequest.headers,
        hasAuthHeader: !!originalRequest.headers.Authorization
      });
    }

    // Si el access token expiró
    if (error.response?.status === 401 && !originalRequest._retry) {
      // NO intentar refrescar si es una petición a /user/me justo después del login
      // o si el token acaba de ser guardado (menos de 5 segundos)
      const isMeRequest = originalRequest.url?.includes('/user/me') || originalRequest.url?.includes('/me');
      const accessToken = getAccessToken();
      
      // Si es una petición a /user/me y hay un token válido, probablemente es un problema del servidor
      // No intentar refrescar, solo rechazar el error
      if (isMeRequest && accessToken && accessToken !== "undefined") {
        console.log("Interceptor: Error 401 en /user/me con token válido, no intentando refresh");
        return Promise.reject(error);
      }

      const refreshToken = getRefreshToken();
      
      // Si no hay refreshToken, no intentar refrescar
      // Pero NO limpiar tokens aquí - podría ser un error temporal
      if (!refreshToken) {
        console.log("No hay refreshToken disponible, rechazando petición sin limpiar tokens");
        return Promise.reject(error);
      }

      if (isRefreshing) {
        return new Promise((resolve, reject) => {
          failedQueue.push({ resolve, reject });
        })
          .then((token) => {
            originalRequest.headers.Authorization = "Bearer " + token;
            return api(originalRequest);
          })
          .catch((err) => Promise.reject(err));
      }

      originalRequest._retry = true;
      isRefreshing = true;

      try {
        const res = await axios.post("http://localhost:8080/auth/refresh", {
          refreshToken
        });

        const newAccessToken = res.data.accessToken;

        // Guardar nuevo access token
        localStorage.setItem("accessToken", newAccessToken);

        // Actualizar axios por defecto
        api.defaults.headers.common.Authorization = "Bearer " + newAccessToken;

        processQueue(null, newAccessToken);

        // Actualizar el header de la petición original
        originalRequest.headers.Authorization = "Bearer " + newAccessToken;
        return api(originalRequest);
      } catch (err) {
        processQueue(err, null);

        // Solo limpiar tokens si el refresh falla y no es una petición a /user/me
        // (porque podría ser un problema del servidor, no del token)
        const isMeRequest = originalRequest.url?.includes('/user/me') || originalRequest.url?.includes('/me');
        if (!isMeRequest) {
          localStorage.removeItem("accessToken");
          localStorage.removeItem("refreshToken");
          
          // Solo redirigir si no estamos ya en login
          if (window.location.pathname !== "/login") {
            window.location.href = "/login";
          }
        } else {
          console.log("Interceptor: Error en refresh para /user/me, no limpiando tokens");
        }

        return Promise.reject(err);
      } finally {
        isRefreshing = false;
      }
    }

    return Promise.reject(error);
  }
);

export default api;