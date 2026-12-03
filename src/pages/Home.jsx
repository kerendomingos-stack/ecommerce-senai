import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { listarFeeds, excluirFeed } from '../database/db'

function Home() {
  const [feeds, setFeeds] = useState([])

  const carregarFeeds = async () => {
    const dados = await listarFeeds()
    setFeeds(dados)
  }

  useEffect(() => {
    listarFeeds().then(setFeeds)
  }, [])

  const removerFeed = async (id) => {
    if (!confirm('Deseja excluir esta publicação?')) return
    await excluirFeed(id)
    carregarFeeds()
  }

  return (
    <div>
      <h1>Meu Feed</h1>
      <Link to="/feed/novo">Criar publicação</Link>

      {feeds.map((feed) => (
        <div key={feed.id}>
          <h2>{feed.titulo}</h2>
          <p>{feed.conteudo}</p>
          <Link to={`/feed/${feed.id}`}>Ver publicação</Link>
          <Link to={`/feed/${feed.id}/editar`}>Editar</Link>
          <button onClick={() => removerFeed(feed.id)}>Excluir</button>
        </div>
      ))}
    </div>
  )
}

export default Home
