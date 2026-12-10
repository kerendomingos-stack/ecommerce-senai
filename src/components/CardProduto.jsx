  import { useState } from "react";

  function CardProduto({ produto, onAdicionar }) {
    const opcoesTamanho = produto.tamanhos?.length ? produto.tamanhos : ["Único"];
    const [tamanho, setTamanho] = useState(opcoesTamanho[0]);

    return (
      <article className="card-produto">
        <img src={produto.imagem} alt={produto.nome} className="img-produto" />

        <div className="info-produto">
          <div className="detalhes">
            <h3>{produto.nome}</h3>
            <p className="descricao-produto">{produto.descricao}</p>
          </div>

          <div className="acoes">
            <label htmlFor={`tamanho-${produto.id}`}>
              <strong>Escolha o tamanho:</strong>
            </label>
            <select
              id={`tamanho-${produto.id}`}
              className="select-tamanho"
              value={tamanho}
              onChange={(e) => setTamanho(e.target.value)}
            >
              {opcoesTamanho.map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </select>

            <h2 className="preco-produto">
              {Number(produto.preco).toLocaleString("pt-BR", {
                style: "currency",
                currency: "BRL"
              })}
            </h2>

            <button
              type="button"
              className="btn-adicionar-carrinho"
              onClick={() => onAdicionar(produto, tamanho)}
            >
              Adicionar ao Carrinho 🛒
            </button>
          </div>
        </div>
      </article>
    );
  }

  export default CardProduto;