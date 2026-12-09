import { useNavigate } from "react-router-dom";

const CATEGORIAS = [
  { valor: "todos", rotulo: "Todos" },
  { valor: "chuteira", rotulo: "Chuteiras" },
  { valor: "camisa", rotulo: "Camisas" },
  { valor: "short", rotulo: "Shorts" },
  { valor: "bola", rotulo: "Bolas" },
  { valor: "acessorios", rotulo: "Acessórios" }
];

function HeaderLoja({
  categoriaAtiva,
  onSelecionarCategoria,
  termoBusca,
  onBuscar,
  totalItensCarrinho
}) {
  const navigate = useNavigate();

  return (
    <header className="header-loja">
      <div className="logo">
        ⚽ <span>Sport Center</span>
      </div>

      <nav className="menu-categorias">
        {CATEGORIAS.map((cat) => (
          <button
            key={cat.valor}
            type="button"
            className={`categoria ${categoriaAtiva === cat.valor ? "ativa" : ""}`}
            onClick={() => onSelecionarCategoria(cat.valor)}
          >
            {cat.rotulo}
          </button>
        ))}
      </nav>

      <div className="acoes-header">
        <div className="pesquisa">
          <input
            type="text"
            placeholder="Pesquisar produtos..."
            value={termoBusca}
            onChange={(e) => onBuscar(e.target.value)}
          />
          <span>🔍</span>
        </div>

        <button
          type="button"
          className="btn-carrinho"
          onClick={() => navigate("/carrinho")}
          aria-label="Ir para o carrinho"
        >
          🛒 <span className="badge">{totalItensCarrinho}</span>
        </button>
      </div>
    </header>
  );
}

export default HeaderLoja;