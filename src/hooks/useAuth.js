export function useAuth() {
  const [accessToken, setAccessToken] = useState(
    localStorage.getItem("accessToken")
  );

  // LOGIN NORMAL
  const login = async (email, password) => {
    const data = await AuthService.login(email, password);

    localStorage.setItem("accessToken", data.accessToken);
    localStorage.setItem("refreshToken", data.refreshToken);

    setAccessToken(data.accessToken);

    return data;
  };

  // GET USER INFO
  const getMe = async () => {
    return await UserService.getMe();
  };

  // LOGOUT
  const logout = () => {
    AuthService.logout();
    setAccessToken(null);
  };

  // ⭐ NUEVO: GUARDAR TOKENS (para login automático desde el formulario público)
  const saveTokens = (accessToken, refreshToken) => {
    localStorage.setItem("accessToken", accessToken);
    localStorage.setItem("refreshToken", refreshToken);
    setAccessToken(accessToken);
  };

  // ⭐ NUEVO: REFRESCAR TOKEN
  const refresh = async () => {
    const refreshToken = localStorage.getItem("refreshToken");
    if (!refreshToken) return null;

    try {
      const data = await AuthService.refresh(refreshToken);

      localStorage.setItem("accessToken", data.accessToken);
      setAccessToken(data.accessToken);

      return data.accessToken;
    } catch (err) {
      logout();
      return null;
    }
  };

  return {
    accessToken,
    login,
    getMe,
    logout,
    saveTokens,   // ⭐ nuevo
    refresh       // ⭐ nuevo
  };
}