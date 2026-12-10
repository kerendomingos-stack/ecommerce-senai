import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { salvarFeed } from '../database/db'

//Tela para criar uma nova publicação no feed e redirecionar para a página do item criado.

function CreateFeed() {
  const [titulo, setTitulo] = useState('')
  const [conteudo, setConteudo] = useState('')
  const [erro, setErro] = useState('')
  const navigate = useNavigate()
// Valida os campos e salva a publicação no banco antes de redirecionar
  const criarPublicacao = async (evento) => {
    evento.preventDefault()
    setErro('')

    if (!titulo.trim() || !conteudo.trim()) {
      setErro('Preencha o título e o conteúdo antes de publicar.')
      return
    }

    try {
      const id = await salvarFeed(titulo.trim(), conteudo.trim())
      navigate(`/feed/${id}`)
    } catch (erro) {
      console.error(erro)
      setErro(erro.message || 'Não foi possível salvar a publicação.')
    }
  }

  return (
    <form onSubmit={criarPublicacao}>
      <h1>Nova publicação</h1>

      {erro && (
        <p role="alert" style={{ color: '#b91c1c' }}>
          {erro}
        </p>
      )}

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
