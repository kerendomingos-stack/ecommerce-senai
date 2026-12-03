import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { salvarFeed } from '../database/db'

function CreateFeed() {
  const [titulo, setTitulo] = useState('')
  const [conteudo, setConteudo] = useState('')
  const navigate = useNavigate()

  const criarPublicacao = async (evento) => {
    evento.preventDefault()

    if (!titulo.trim() || !conteudo.trim()) {
      alert('Preencha todos os campos.')
      return
    }

    try {
      const id = await salvarFeed(titulo, conteudo)
      navigate(`/feed/${id}`)
    } catch (erro) {
      console.error(erro)
      alert('Não foi possível salvar a publicação.')
    }
  }

  return (
    <form onSubmit={criarPublicacao}>
      <h1>Nova publicação</h1>
      <input
        type="text"
        placeholder="Título"
        value={titulo}
        onChange={(evento) => setTitulo(evento.target.value)}
        required
      />
      <textarea
        placeholder="Escreva sua publicação..."
        value={conteudo}
        onChange={(evento) => setConteudo(evento.target.value)}
        required
      />
      <button type="submit">Publicar</button>
    </form>
  )
}

export default CreateFeed
