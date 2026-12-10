import { useEffect, useState } from "react";
import { listarFeeds } from "../database/db";

function Feed() {
  // Guarda as publicações e eventuais mensagens de erro
  const [feeds, setFeeds] = useState([]);
  const [erro, setErro] = useState("");

  useEffect(() => {
    const carregarFeeds = async () => {
      setErro("");
      try {
        const dados = await listarFeeds();
        setFeeds(dados || []);
      } catch {
        setErro("Não foi possível carregar o feed.");
      }
    };

    carregarFeeds();
  }, []);

  if (erro) {
    return <p>{erro}</p>;
  }

  if (feeds.length === 0) {
    return null;
  }

  return (
    <section className="feed-container">
      {feeds.map((item) => (
        <article key={item.id} className="feed-card">
          <h3>{item.titulo}</h3>
          <p>{item.conteudo}</p>
        </article>
      ))}
    </section>
  );
}

export default Feed;