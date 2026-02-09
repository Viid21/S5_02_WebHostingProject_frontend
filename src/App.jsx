import { BrowserRouter } from "react-router-dom";
import AppRouter from "./router/AppRouter";
import { UserProvider } from "./context/UserContext";

export default function App() {
  return (
    <UserProvider>
      <BrowserRouter>
        <AppRouter />
      </BrowserRouter>
    </UserProvider>
  );
}