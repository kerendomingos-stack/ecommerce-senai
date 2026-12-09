import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { listarProdutos, salvarProduto, excluirProduto } from "../database/db";

function Admin() {
  const [produtos, setProdutos] = useState([]);
  const [nome, setNome] = useState("");
  const [descricao, setDescricao] = useState("");
  const [preco, setPreco] = useState("");
  const [tamanhosTexto, setTamanhosTexto] = useState("P,M,G");
  const [imagem, setImagem] = useState("/img/camisa-brasil.png");
  const [categoria, setCategoria] = useState("camisa");
  const navigate = useNavigate();

  useEffect(() => {
    if (localStorage.getItem("usuario_logado") !== "Diretoria") {
      alert("⚠️ Acesso não autorizado! Você precisa fazer o login da Diretoria primeiro.");
      navigate("/");
      return;
    }

    const carregar = async () => {
      const lista = await listarProdutos();
      setProdutos(lista);
    };
    carregar();
  }, [navigate]);

  const handleCadastrar = async (e) => {
    e.preventDefault();
    const novoProduto = {
      nome: nome.trim(),
      descricao: descricao.trim(),
      preco: Number(preco),
      imagem: imagem.trim(),
      tamanhos: tamanhosTexto
        .split(",")
        .map((t) => t.trim())
        .filter(Boolean),
      categoria
    };

    await salvarProduto(novoProduto);
    const atualizados = await listarProdutos();
    setProdutos(atualizados);

    setNome("");
    setDescricao("");
    setPreco("");
    setTamanhosTexto("P,M,G");
  };

  const handleExcluir = async (id) => {
    await excluirProduto(id);
    const atualizados = await listarProdutos();
    setProdutos(atualizados);
  };

  const handleSair = () => {
    localStorage.removeItem("usuario_logado");
    navigate("/");
  };

  return (
    <>
      <header className="header-admin">
        <div className="logo">⚙️ Sport Center | Painel Administrativo</div>
        <div style={{ display: "flex", alignItems: "center", gap: "15px" }}>
          <span>
            Logado como: <strong>Diretoria</strong>
          </span>
          <button type="button" className="btn-sair" onClick={handleSair}>
            Sair (Logout)
          </button>
        </div>
      </header>

      <main className="main-admin">
        <section className="container-cadastro-produto">
          <h2>Nova Contratação (Cadastrar Produto)</h2>

          <form id="form-admin-produto" onSubmit={handleCadastrar}>
            <div className="grupo-input">
              <label htmlFor="admin-nome">Nome do Produto</label>
              <input
                id="admin-nome"
                type="text"
                value={nome}
                onChange={(e) => setNome(e.target.value)}
                required
              />
            </div>

            <div className="grupo-input">
              <label htmlFor="admin-descricao">Descrição</label>
              <input
                id="admin-descricao"
                type="text"
                value={descricao}
                onChange={(e) => setDescricao(e.target.value)}
                required
              />
            </div>

            <div className="grupo-input">
              <label htmlFor="admin-preco">Preço</label>
              <input
                id="admin-preco"
                type="number"
                step="0.01"
                value={preco}
                onChange={(e) => setPreco(e.target.value)}
                required
              />
            </div>

            <div className="grupo-input">
              <label htmlFor="admin-tamanhos">Tamanhos</label>
              <input
                id="admin-tamanhos"
                type="text"
                value={tamanhosTexto}
                onChange={(e) => setTamanhosTexto(e.target.value)}
                required
              />
            </div>

            <div className="grupo-input">
              <label htmlFor="admin-img">Imagem</label>
              <input
                id="admin-img"
                type="text"
                value={imagem}
                onChange={(e) => setImagem(e.target.value)}
                required
              />
            </div>

            <div className="grupo-input">
              <label htmlFor="admin-categoria">Categoria</label>
              <select
                id="admin-categoria"
                className="input-moderno"
                value={categoria}
                onChange={(e) => setCategoria(e.target.value)}
              >
                <option value="camisa">Camisas</option>
                <option value="chuteira">Chuteiras</option>
                <option value="short">Shorts</option>
                <option value="bola">Bolas</option>
                <option value="acessorios">Acessórios</option>
              </select>
            </div>

            <button type="submit" className="btn-primario">
              Salvar no Estoque
            </button>
          </form>
        </section>

        <section className="container-estoque">
          <h2>Plantel Atual (Estoque)</h2>

          <table className="tabela-estoque">
            <thead>
              <tr>
                <th>ID</th>
                <th>Imagem</th>
                <th>Produto</th>
                <th>Preço</th>
                <th>Ações</th>
              </tr>
            </thead>
            <tbody>
              {produtos.map((produto) => (
                <tr key={produto.id}>
                  <td>{produto.id}</td>
                  <td>
                    <img src={produto.imagem} alt={produto.nome} />
                  </td>
                  <td>{produto.nome}</td>
                  <td>
                    {Number(produto.preco).toLocaleString("pt-BR", {
                      style: "currency",
                      currency: "BRL"
                    })}
                  </td>
                  <td>
                    <button
                      type="button"
                      className="btn-remover"
                      onClick={() => handleExcluir(produto.id)}
                    >
                      🗑️ Remover
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>
      </main>
    </>
  );
}

export default Admin;