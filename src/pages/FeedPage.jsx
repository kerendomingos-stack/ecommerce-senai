import { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { buscarFeed } from '../database/db'

//Tela de visualização detalhada de uma publicação específica pelo parâmetro de rota :id.

function FeedPage() {
  const { id } = useParams()
  const [feed, setFeed] = useState(null)
  const [carregando, setCarregando] = useState(true)
  const [erro, setErro] = useState('')

  useEffect(() => {
    const carregarFeed = async () => {
      setErro('')
      try {
        const dados = await buscarFeed(id)
        setFeed(dados || null)
      } catch (erro) {
        console.error(erro)
        setErro(erro.message || 'Erro ao buscar a publicação.')
      } finally {
        setCarregando(false)
      }
    }
    carregarFeed()
  }, [id])

  if (carregando) {
    return <p>Carregando publicação...</p>
  }

  if (erro) {
    return (
      <div>
        <p role="alert" style={{ color: '#b91c1c' }}>
          {erro}
        </p>
        <Link to="/">Voltar</Link>
      </div>
    )
  }

  if (!feed) {
    return (
      <div>
        <h2>Publicação não encontrada</h2>
        <Link to="/">Voltar</Link>
      </div>
    )
  }

  return (
    <div>
      <h1>{feed.titulo}</h1>
      <p>{feed.conteudo}</p>
      <Link to="/">Voltar</Link>
    </div>
  )
}

export default FeedPage