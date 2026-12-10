import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { listarProdutos, listarCarrinho, adicionarAoCarrinho
} from "../database/db";
import HeaderLoja from "../components/HeaderLoja";
import CardProduto from "../components/CardProduto";

//Vitrine principal do e-commerce com filtros por categoria, busca textual e adição ao carrinho.

function Vitrine() {
  const [produtos, setProdutos] = useState([]);
  const [categoria, setCategoria] = useState("todos");
  const [busca, setBusca] = useState("");
  const [totalItens, setTotalItens] = useState(0);
  const [erro, setErro] = useState("");
  const navigate = useNavigate();

  const usuarioLogado = localStorage.getItem("usuario_logado") || "Torcedor";
  const nomeExibicao = usuarioLogado.includes("@")
    ? usuarioLogado
        .split("@")[0]
        .split(".")
        .map((parte) => {
          const nome = parte.toLowerCase();
          return nome.charAt(0).toUpperCase() + nome.slice(1);
        })
        .join(".")
    : usuarioLogado;

  // Carrega produtos e contagem atualizada do carrinho em paralelo
  const carregarDados = async () => {
    const [listaProd, itensCarrinho] = await Promise.all([
      listarProdutos(),
      listarCarrinho()
    ]);
    setProdutos(listaProd);
    const qtdTotal = itensCarrinho.reduce((acc, item) => acc + item.quantidade, 0);
    setTotalItens(qtdTotal);
  };

  useEffect(() => {
    const iniciar = async () => {
      try {
        await carregarDados();
      } catch (err) {
        setErro(err.message || "Erro ao carregar a vitrine.");
      }
    };
    iniciar();
  }, []);

  const handleAdicionar = async (produto, tamanho) => {
    setErro("");
    try {
      await adicionarAoCarrinho(produto, tamanho);
      await carregarDados();
      alert("Produto adicionado com sucesso!");
    } catch (err) {
      setErro(err.message || "Não foi possível adicionar ao carrinho.");
    }
  };

  const handleSair = () => {
    localStorage.removeItem("usuario_logado");
    navigate("/");
  };

  // Aplica filtro de categoria e busca por nome ou descrição
  const produtosFiltrados = produtos.filter((p) => {
    const bateCategoria = categoria === "todos" || p.categoria === categoria;
    const bateBusca =
      p.nome.toLowerCase().includes(busca.toLowerCase()) ||
      p.descricao.toLowerCase().includes(busca.toLowerCase());
    return bateCategoria && bateBusca;
  });

  return (
    <>
      <HeaderLoja
        categoriaAtiva={categoria}
        onSelecionarCategoria={setCategoria}
        termoBusca={busca}
        onBuscar={setBusca}
        totalItensCarrinho={totalItens}
      />

      <main className="main-vitrine">
        <div className="topo-vitrine">
          <p>
            Olá, <strong>{nomeExibicao}</strong>!
          </p>
          <button type="button" className="btn-sair" onClick={handleSair}>
            Sair
          </button>
        </div>

        {erro && (
          <p role="alert" style={{ color: "#b91c1c", marginBottom: "12px" }}>
            {erro}
          </p>
        )}

        <section className="grid-vitrine">
          {produtosFiltrados.map((produto) => (
            <CardProduto
              key={produto.id}
              produto={produto}
              onAdicionar={handleAdicionar}
            />
          ))}
        </section>
      </main>
    </>
  );
}

export default Vitrine;