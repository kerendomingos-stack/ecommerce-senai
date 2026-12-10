import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { buscarFeed, atualizarFeed } from '../database/db'

//Tela para carregar uma publicação existente pelo ID e salvar alterações no banco.

function EditFeed() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [titulo, setTitulo] = useState('')
  const [conteudo, setConteudo] = useState('')
  const [carregando, setCarregando] = useState(true)
  const [erro, setErro] = useState('')

  useEffect(() => {
    const carregar = async () => {
      setErro('')
      try {
        const feed = await buscarFeed(id)
        if (!feed) {
          setErro('Publicação não encontrada para edição.')
        } else {
          setTitulo(feed.titulo)
          setConteudo(feed.conteudo)
        }
      } catch (erro) {
        console.error(erro)
        setErro(erro.message || 'Erro ao carregar a publicação.')
      } finally {
        setCarregando(false)
      }
    }
    carregar()
  }, [id])

  // Valida os campos alterados e persiste a atualização no banco
  const salvarAlteracoes = async (evento) => {
    evento.preventDefault()
    setErro('')

    if (!titulo.trim() || !conteudo.trim()) {
      setErro('Título e conteúdo não podem ficar vazios.')
      return
    }

    try {
      await atualizarFeed(id, titulo.trim(), conteudo.trim())
      navigate(`/feed/${id}`)
    } catch (erro) {
      console.error(erro)
      setErro(erro.message || 'Não foi possível atualizar a publicação.')
    }
  }

  if (carregando) return <p>Carregando...</p>

  return (
    <form onSubmit={salvarAlteracoes}>
      <h1>Editar publicação</h1>

      {erro && (
        <p role="alert" style={{ color: '#b91c1c' }}>
          {erro}
        </p>
      )}

      <input
        value={titulo}
        onChange={(evento) => setTitulo(evento.target.value)}
        required
      />
      <textarea
        value={conteudo}
        onChange={(evento) => setConteudo(evento.target.value)}
        required
      />
      <button type="submit">Salvar alterações</button>
    </form>
  )
}

export default EditFeed