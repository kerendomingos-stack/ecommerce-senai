import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  listarCarrinho,
  atualizarQuantidadeItem,
  removerItemCarrinho,
  limparCarrinho
} from "../database/db";
import { criarPagamento } from "../database/pagamentos";

function Carrinho() {
  const [itens, setItens] = useState([]);
  const [tipoPagamento, setTipoPagamento] = useState("pix");
  const [erro, setErro] = useState("");
  const navigate = useNavigate();

  const carregarItens = async () => {
    const dados = await listarCarrinho();
    setItens(dados);
  };

  useEffect(() => {
    const iniciar = async () => {
      try {
        await carregarItens();
      } catch (err) {
        setErro(err.message || "Erro ao carregar os itens do carrinho.");
      }
    };
    iniciar();
  }, []);

  // Soma o subtotal de cada item (preço unitário * quantidade)
  const valorTotalNumero = itens.reduce(
    (acc, item) => acc + Number(item.preco) * Number(item.quantidade),
    0
  );

  const valorTotalFormatado = valorTotalNumero.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL"
  });

  const handleAlterarQtd = async (chaveItem, delta) => {
    setErro("");
    try {
      await atualizarQuantidadeItem(chaveItem, delta);
      await carregarItens();
    } catch (err) {
      setErro(err.message || "Erro ao atualizar quantidade do item.");
    }
  };

  const handleRemover = async (chaveItem) => {
    setErro("");
    try {
      await removerItemCarrinho(chaveItem);
      await carregarItens();
    } catch (err) {
      setErro(err.message || "Erro ao remover item do carrinho.");
    }
  };

  const handleEsvaziar = async () => {
    setErro("");
    try {
      await limparCarrinho();
      await carregarItens();
    } catch (err) {
      setErro(err.message || "Erro ao esvaziar o carrinho.");
    }
  };

  // Executa a estratégia de pagamento selecionada e limpa o carrinho se aprovado
  const handleFinalizar = async () => {
    setErro("");
    if (itens.length === 0) {
      alert("Seu carrinho está vazio! Vá às compras primeiro.");
      return;
    }

    try {
      const pagamento = criarPagamento(tipoPagamento);
      const sucesso = pagamento.processar(valorTotalFormatado);

      if (sucesso) {
        await limparCarrinho();
        await carregarItens();
        alert("🏆 Compra finalizada com sucesso! Obrigado, Torcedor!");
        navigate("/vitrine");
      } else {
        alert("❌ Pagamento cancelado pelo usuário.");
      }
    } catch (err) {
      setErro(err.message || "Erro ao processar o pagamento.");
    }
  };

  return (
    <>
      <header className="header-loja">
        <div className="logo">
          ⚽ <span>Sport Center</span>
        </div>

        <div className="acoes-header">
          <button
            type="button"
            className="btn-voltar-loja"
            onClick={() => navigate("/vitrine")}
          >
            Voltar para a Loja 🏪
          </button>
        </div>
      </header>

      <main className="main-vitrine" style={{ maxWidth: "850px" }}>
        <h2 style={{ marginBottom: "20px", color: "#0f172a" }}>Meu Carrinho 🛒</h2>

        {erro && (
          <p role="alert" style={{ color: "#b91c1c", marginBottom: "12px" }}>
            {erro}
          </p>
        )}

        <ul id="lista-carrinho">
          {itens.map((item) => (
            <li key={item.chaveItem} className="item-carrinho">
              <img src={item.imagem} alt={item.nome} className="img-mini" />

              <div className="detalhes-item">
                <h4>{item.nome}</h4>
                <p>Tamanho: {item.tamanho}</p>
                <p>
                  {Number(item.preco).toLocaleString("pt-BR", {
                    style: "currency",
                    currency: "BRL"
                  })}
                </p>
              </div>

              <div className="controles-quantidade">
                <button
                  type="button"
                  onClick={() => handleAlterarQtd(item.chaveItem, -1)}
                >
                  -
                </button>
                <span>{item.quantidade}</span>
                <button
                  type="button"
                  onClick={() => handleAlterarQtd(item.chaveItem, 1)}
                >
                  +
                </button>
              </div>

              <button
                type="button"
                className="btn-remover"
                onClick={() => handleRemover(item.chaveItem)}
              >
                🗑️ Remover
              </button>
            </li>
          ))}
        </ul>

        <div className="resumo-carrinho">
          <h3>
            Total da Compra: <span>{valorTotalFormatado}</span>
          </h3>

          <div className="linha-resumo pagamento">
            <label htmlFor="select-pagamento">Forma de Pagamento:</label>
            <select
              id="select-pagamento"
              className="input-moderno"
              value={tipoPagamento}
              onChange={(e) => setTipoPagamento(e.target.value)}
            >
              <option value="pix">PIX (Aprovação imediata)</option>
              <option value="cartao">Cartão de Crédito</option>
              <option value="boleto">Boleto Bancário</option>
            </select>
          </div>

          <button type="button" className="btn-esvaziar" onClick={handleEsvaziar}>
            🗑️ Esvaziar Carrinho
          </button>

          <button type="button" className="btn-finalizar" onClick={handleFinalizar}>
            Finalizar Compra ✔️
          </button>
        </div>
      </main>
    </>
  );
}

export default Carrinho;