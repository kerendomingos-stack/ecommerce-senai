import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Login from "./pages/Login";
import Vitrine from "./pages/Vitrine";
import Carrinho from "./pages/Carrinho";
import Admin from "./pages/Admin";
import Home from "./pages/Home";
import FeedPage from "./pages/FeedPage";
import CreateFeed from "./pages/CreateFeed";
import EditFeed from "./pages/EditFeed";
import "./styles/loja.css";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/vitrine" element={<Vitrine />} />
        <Route path="/carrinho" element={<Carrinho />} />
        <Route path="/admin" element={<Admin />} />

        {/* Rotas antigas mantidas para compatibilidade */}
        <Route path="/feed" element={<Home />} />
        <Route path="/feed/novo" element={<CreateFeed />} />
        <Route path="/feed/:id/editar" element={<EditFeed />} />
        <Route path="/feed/:id" element={<FeedPage />} />

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;