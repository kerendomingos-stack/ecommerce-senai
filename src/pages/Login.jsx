import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Login() {
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [erro, setErro] = useState("");
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    const emailLimpo = email.trim();
    const senhaLimpa = senha.trim();

    if (emailLimpo === "admin@sport.com" && senhaLimpa === "admin123") {
      localStorage.setItem("usuario_logado", "Diretoria");
      setErro("");
      navigate("/admin");
      return;
    }

    if (emailLimpo !== "" && senhaLimpa.length >= 4) {
      const nomeUsuario = emailLimpo.split("@")[0];
      const nomeFormatado = nomeUsuario.charAt(0).toUpperCase() + nomeUsuario.slice(1);
      localStorage.setItem("usuario_logado", nomeFormatado);
      setErro("");
      navigate("/vitrine");
      return;
    }

    setErro("Credenciais inválidas! A senha deve ter no mínimo 4 caracteres.");
  };

  const handleAcessoAdmin = (e) => {
    e.preventDefault();
    const senhaDigitada = prompt(
      "Área Restrita da Diretoria!\nPor favor, digite a senha master:"
    );

    if (senhaDigitada === "admin123") {
      localStorage.setItem("usuario_logado", "Diretoria");
      navigate("/admin");
    } else if (senhaDigitada !== null) {
      alert("🚨 Acesso Negado! Senha incorreta.");
    }
  };

  return (
    <main className="main-login">
      <section className="container-login">
        <h1>
          <span className="login-titulo-principal">Convoque-se</span> para o Jogo
        </h1>
        <p>Acesse sua conta para ver as melhores ofertas.</p>

        <form onSubmit={handleSubmit}>
          <div className="grupo-input">
            <label htmlFor="input-email">E-mail do Torcedor:</label>
            <input
              id="input-email"
              type="email"
              placeholder="camisa10@futebol.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div className="grupo-input">
            <label htmlFor="input-senha">Senha:</label>
            <input
              id="input-senha"
              type="password"
              placeholder="••••••••"
              value={senha}
              onChange={(e) => setSenha(e.target.value)}
              required
            />
          </div>

          {erro && <div className="mensagem-erro">{erro}</div>}

          <button type="submit" className="btn-primario">
            Entrar em Campo
          </button>
        </form>

        <div style={{ marginTop: "1.5rem" }}>
          <a href="#admin" onClick={handleAcessoAdmin}>
            🔒 Acesso da Diretoria (Admin)
          </a>
        </div>
      </section>
    </main>
  );
}

export default Login;