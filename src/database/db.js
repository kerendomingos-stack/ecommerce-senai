import { openDB } from "idb";
// openDB abre o banco ou cria quando ele ainda não existe

const conectarDB = async () => {
  return await openDB("meu-app-db", 1, { //meu-app-db: nome do banco de dados. 1: versão inicial d banco.
    upgrade(db) { //upgrade: executa a configuração quando o banco é criado ou sua versão é atualizada.
      if (!db.objectStoreNames.contains("feeds")) {
        db.createObjectStore("feeds", { //createObjectStore: cria a estrutura que armazenará os registros.
          keyPath: "id", // define o campo ultilizado como chave de cada resgistro
          autoIncrement: true // permite gerar IDs autamaticamente.
        });
      }
    }
  });
};
//------------------------------------------------------------------//
// // {
//   id: 1,
//   titulo: "Minha primeira publicação",
//   conteudo: "Este é o conteúdo do feed.",
//   data: "2026-11-26T14:00:00.000Z"
// }
// ---------------------------------------------------------------------
//CREATE - CADASTRAR UM FEED

// - Ultilizamos o método add() para inserir um novo resgistro. O ID é gerado automaticamente
export const salvarFeed = async (titulo, conteudo) => {
  const db = await conectarDB();

  return await db.add("feeds", {
    titulo,
    conteudo,
    data: new Date().toISOString()
  });
};
// O metodo add() insere um novo resgistro e retorna o ID gerado. A data é armazenada
// no formato ISO para facilitar sua ultilização posteriormente.
// ---------------------------------------------------------------------
// READ - CONSULTAR OS FEEDS

//Podemos consultar um registro especifico com get() ou recuperar todos
// os registros com getAll().

export const buscarFeed = async (id) => {
  const db = await conectarDB();
  return await db.get("feeds", Number(id));
};

export const listarFeeds = async () => {
  const db = await conectarDB();
  return await db.getAll("feeds");
};

//get(): busca um registro pelo ID.
//:retorna todos os registros da tabela.
// ---------------------------------------------------------------------

// UPDATE - ATUALIZAR UM FEED

 //Para atualizar um registro, utilizamos put().
 // Ele grava o objeto com a mesma chave, substituindo os dados anteriores daquele registro.

 export const atualizarFeed = async (id, titulo, conteudo) => {
  const db = await conectarDB();
  const feedAtual = await db.get("feeds", Number(id));

  if (!feedAtual) {
    throw new Error("Feed não encontrado.");
  }

  return await db.put("feeds", {
    ...feedAtual, //Spread Operator (cria uma cópia do objeto para alterar alguma propriedade)
    titulo,
    conteudo,
    data: new Date().toISOString()
  });
};
//Observe que utilizamos ...feedAtual para preservar o ID e os demais campos existentes.
// Depois, atualizamos o título, o conteúdo e a data.
// ---------------------------------------------------------------------
// DELETE -- EXCLUIT UM FEED

// Para remover um registro, utilizamos o método delete().

export const excluirFeed = async (id) => {
  const db = await conectarDB();
  return await db.delete("feeds", Number(id));
};

//delete(): remove o registro correspondente à chave informada.

//RESUMO
// /Resumo dos métodos utilizados:
// add() → inserir
// get() → consultar um registro
// getAll() → consultar todos
// put() → atualizar
// delete() → excluir
