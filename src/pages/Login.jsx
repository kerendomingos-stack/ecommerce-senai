import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Login() {
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [erro, setErro] = useState("");
  const navigate = useNavigate();

  const handleEntrar = (e) => {
    e.preventDefault();
    setErro("");

    if (senha.trim().length < 4) {
      setErro("A senha deve ter no mínimo 4 caracteres.");
      return;
    }

    localStorage.setItem("usuario_logado", email.trim());
    navigate("/vitrine");
  };

  const handleAcessoDiretoria = (e) => {
    e.preventDefault();
    const senhaDiretoria = window.prompt(
      "Área restrita da Diretoria. Digite a senha de acesso:"
    );

    if (senhaDiretoria === null) return;

    if (senhaDiretoria === "admin123") {
      localStorage.setItem("usuario_logado", "Diretoria");
      navigate("/admin");
      return;
    }

    setErro("Acesso negado. Senha da Diretoria incorreta.");
  };

  return (
    <main className="main-login">
      <section className="card-login">
        <h1>⚽ Sport Center</h1>
        <p>Acesse sua conta para ver as melhores ofertas.</p>

        {erro && (
          <p role="alert" style={{ color: "#b91c1c", marginBottom: "12px" }}>
            {erro}
          </p>
        )}

        <form onSubmit={handleEntrar}>
          <div className="grupo-input">
            <label htmlFor="email-login">E-mail</label>
            <input
              id="email-login"
              type="email"
              placeholder="Digite seu e-mail"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div className="grupo-input">
            <label htmlFor="senha-login">Senha</label>
            <input
              id="senha-login"
              type="password"
              placeholder="Digite sua senha"
              value={senha}
              onChange={(e) => setSenha(e.target.value)}
              required
            />
          </div>

          <button type="submit" className="btn-primario">
            Entrar
          </button>
        </form>

        <p className="login-diretoria">
          <a href="#diretoria" onClick={handleAcessoDiretoria}>
            🔒 Acesso à Diretoria
          </a>
        </p>
      </section>
    </main>
  );
}

export default Login;