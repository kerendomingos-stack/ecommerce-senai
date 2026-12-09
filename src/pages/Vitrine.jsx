import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  listarProdutos,
  listarCarrinho,
  adicionarAoCarrinho
} from "../database/db";
import HeaderLoja from "../components/HeaderLoja";
import CardProduto from "../components/CardProduto";

function Vitrine() {
  const [produtos, setProdutos] = useState([]);
  const [categoria, setCategoria] = useState("todos");
  const [busca, setBusca] = useState("");
  const [totalItens, setTotalItens] = useState(0);
  const navigate = useNavigate();

  const usuarioLogado = localStorage.getItem("usuario_logado") || "Torcedor";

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
    const carregar = async () => {
      await carregarDados();
    };
    carregar();
  }, []);

  const handleAdicionar = async (produto, tamanho) => {
    await adicionarAoCarrinho(produto, tamanho);
    await carregarDados();
    alert("Produto adicionado com sucesso!");
  };

  const handleSair = () => {
    localStorage.removeItem("usuario_logado");
    navigate("/");
  };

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
            Olá, <strong>{usuarioLogado}</strong>!
          </p>
          <button type="button" className="btn-sair" onClick={handleSair}>
            Sair
          </button>
        </div>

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