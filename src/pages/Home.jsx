import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { listarFeeds, excluirFeed } from '../database/db'

function Home() {
  // Guarda a lista de publicações e eventuais mensagens de erro
  const [feeds, setFeeds] = useState([])
  const [erro, setErro] = useState('')

  // Busca as publicações salvas no banco
  const carregarFeeds = async () => {
    setErro('')
    try {
      const dados = await listarFeeds()
      setFeeds(dados || [])
    } catch {
      setErro('Não foi possível carregar as publicações.')
    }
  }

  useEffect(() => {
    const carregarAoAbrir = async () => {
      try {
        const dados = await listarFeeds()
        setFeeds(dados || [])
      } catch {
        setErro('Não foi possível carregar as publicações.')
      }
    }

    carregarAoAbrir()
  }, [])

  // Apaga uma publicação após confirmação
  const removerFeed = async (id) => {
    if (!window.confirm('Deseja excluir esta publicação?')) return

    setErro('')
    try {
      await excluirFeed(id)
      await carregarFeeds()
    } catch {
      setErro('Não foi possível excluir a publicação.')
    }
  }

  return (
    <div>
      <h1>Meu Feed</h1>
      <Link to="/feed/novo">Criar publicação</Link>

      {erro && <p style={{ color: '#b91c1c' }}>{erro}</p>}

      {feeds.map((feed) => (
        <div key={feed.id}>
          <h2>{feed.titulo}</h2>
          <p>{feed.conteudo}</p>
          <Link to={`/feed/${feed.id}`}>Ver publicação</Link>
          <Link to={`/feed/${feed.id}/editar`}>Editar</Link>
          <button type="button" onClick={() => removerFeed(feed.id)}>
            Excluir
          </button>
        </div>
      ))}
    </div>
  )
}

export default Home