import { openDB } from "idb";
// openDB abre o banco ou cria quando ele ainda não existe

// const conectarDB = async () => {
//   return await openDB("meu-app-db", 1, { //meu-app-db: nome do banco de dados. 1: versão inicial d banco.
//     upgrade(db) { //upgrade: executa a configuração quando o banco é criado ou sua versão é atualizada.
//       if (!db.objectStoreNames.contains("feeds")) {
//         db.createObjectStore("feeds", { //createObjectStore: cria a estrutura que armazenará os registros.
//           keyPath: "id", // define o campo ultilizado como chave de cada resgistro
//           autoIncrement: true // permite gerar IDs autamaticamente.
//         });
//       }
//     }
//   });
// };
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

const PRODUTOS_INICIAIS = [
  {
    id: 1,
    nome:"Mochila Legacy Flap 24L Unissex Preto",
    descricao: "Mochila esportiva resistente com amplo espaço interno.",
    preco: 999.99,
    imagem: "/src/img/mochila-legacy.png",
    tamanhos: ["Único"],
    categoria: "acessorios"
  },
  {
    id: 2,
    nome: "Chuteira Society Umbro Adamant Master Class Pro Bump",
    descricao: "Ideal para gramado sintético.",
    preco: 90.00,
    imagem: "/src/img/chuteira-society.png",
    tamanhos: ["35", "36", "37", "38", "39", "40"],
    categoria: "chuteira"
  },
  {
    id: 3,
    nome: "Chuteria Nike Mercurial Zoom",
    descricao: "Modelo profissional para campo",
    preco: 731.00,
    imagem: "/src/img/chuteira-vinijr.png",
    tamanhos: ["35", "36", "37", "38", "39", "40"],
    categoria: "chuteira"
  },
  {
    id: 4,
    nome: "Bola Nike Academy Branca",
    descricao: "Bola ofcicial Nike Academy.",
    preco: 239.00,
    imagem: "/src/img/bola-branca.png",
    categoria: "bola"
  },
  {
    id: 5,
    nome: "Bola Nike Academy Amarela",
    descricao: "Bola oficial Nike Academy.",
    preco: 249.00,
    imagem: "/src/img/bola-amarela.png",
    tamanhos: ["Único"],
    categoria:"bola"
  },
  {
    id: 6,
    nome: "Meião Nike Academy",
    descricao: "Meião esportivo.",
    preco: 90.00,
    imagem: "/src/img/meiao.png",
    tamanhos: ["P", "M", "G"],
    categoria: "acessorios"
  },
{
    id: 7,
    nome: "Meia Nike Dri-FIT Trail",
    descricao: "Conforto para corrida.",
    preco: 208.00,
    imagem: "/src/img/meia-trail.png",
    tamanhos: ["P", "M", "G"],
    categoria: "acessorios"
  },
  {
    id: 8,
    nome: "Caneleira Nike J Guard",
    descricao: "Proteção para partidas.",
    preco: 65.00,
    imagem: "/src/img/caneleira.png",
    tamanhos: ["P", "M", "G"],
    categoria: "acessorios"
  },
  {
    id: 9,
    nome: "Luva Nike Grip 3",
    descricao: "Luva profissional.",
    preco: 208.00,
    imagem: "/src/img/luvas-nike.png",
    tamanhos: ["6", "7", "8", "9"],
    categoria: "acessorios"
  },
  {
    id: 10,
    nome: "Short Flamengo Adidas",
    descricao: "Short oficial.",
    preco: 319.00,
    imagem: "/src/img/shorts-flamengo.png",
    tamanhos: ["P", "M", "G"],
    categoria: "short"
  },
  {
    id: 11,
    nome: "Calção São Paulo",
    descricao: "Calção oficial.",
    preco: 237.00,
    imagem: "/src/img/calcao-sp.png",
    tamanhos: ["P", "M", "G"],
    categoria: "short"
  },
  {
    id: 12,
    nome: "Camisa Brasil Nike",
    descricao: "Camisa oficial.",
    preco: 247.00,
    imagem: "/src/img/camisa-brasil.png",
    tamanhos: ["P", "M", "G"],
    categoria: "camisa"
  },
  {
    id: 13,
    nome: "Camisa Flamengo Braziline",
    descricao: "Camisa casual.",
    preco: 139.00,
    imagem: "/src/img/camisa-flamengo-braziline.png",
    tamanhos: ["P", "M", "G"],
    categoria: "camisa"
  },
  {
    id: 14,
    nome: "Camisa Flamengo II Adidas",
    descricao: "Temporada 25/26.",
    preco: 359.00,
    imagem: "/src/img/camisa-flamengo2.png",
    tamanhos: ["P", "M", "G"],
    categoria: "camisa"
  },
  {
    id: 15,
    nome: "Camisa Brasil Jordan",
    descricao: "Modelo azul.",
    preco: 449.00,
    imagem: "/src/img/camisa-brasil-jordan.png",
    tamanhos: ["P", "M", "G"],
    categoria: "camisa"
  },
  {
    id: 16,
    nome: "Camisa São Paulo III",
    descricao: "Modelo jogador.",
    preco: 590.00,
    imagem: "/src/img/camisa-sp3.png",
    tamanhos: ["P", "M", "G"],
    categoria: "camisa"
  },
  {
    id: 17,
    nome: "Camisa São Paulo I",
    descricao: "Modelo oficial.",
    preco: 569.00,
    imagem: "/src/img/camisa-sp1.png",
    tamanhos: ["P", "M", "G"],
    categoria: "camisa"
  },
  {
    id: 18,
    nome: "Luva Nike",
    descricao: "Luva para goleiro.",
    preco: 195.00,
    imagem: "/src/img/luvas-nike.png",
    tamanhos: ["6", "7", "8", "9"],
    categoria: "acessorios"
  },
  {
    id: 19,
    nome: "Chuteira Umbro Kintsugi",
    descricao: "Modelo profissional.",
    preco: 1049.90,
    imagem: "/src/img/chuteira-kintsugi.png",
    tamanhos: ["35", "36", "37", "38", "39", "40"],
    categoria: "chuteira"
  },
    {
    id: 20,
    nome: "Camiseta Brasil Nike Crest Masculina",
    descricao: "Leve o orgulho pelo Brasil para o seu dia a dia. ",
    preco: 69.99,
    imagem: "/src/img/Camiseta Brasil Nike Crest Masculina.avif",
    tamanhos: ["P", "M", "G"],
    categoria: "camisa"
  }
];

const conectarDB = async () => {
  const db = await openDB("sport-center-db", 2, {
    upgrade(database) {
      if (!database.objectStoreNames.contains ("produtos")) {
        database.createObjectStore("produtos", {
          keyPath: "id",
          autoIncrement: true
        });
      }
      if (!database.objectStoreNames.contains("feeds")) {
        database.createObjectStore("feeds", {
          keyPath: "id",
          autoIncrement: true
        });
      }
      if (!database.objectStoreNames.contains("carrinho")) {
        database.createObjectStore("carrinho", {
          keyPath: "chaveItem",
          autoIncrement: true
        });
    }
  }
  });
  // Popula os 19 produtos iniciais na primeira abertura se a store estiver vazia
  const existentes = await db.getAll("produtos");
  if (existentes.length === 0) {
    const tx = db.transaction("produtos", "readwrite");
    for (const item of PRODUTOS_INICIAIS) {
      await tx.store.put(item);
    }
    await tx.done;
  }

  return db;
};

// ===== PRODUTOS (CRUD) =====
export const listarProdutos = async () => {
  const db = await conectarDB();
  return await db.getAll("produtos");
};

export const salvarProduto = async (produto) => {
  const db = await conectarDB();
  return await db.add("produtos", {
    ...produto,
    preco: Number(produto.preco)
  });
};

export const excluirProduto = async (id) => {
  const db = await conectarDB();
  return await db.delete("produtos", Number(id));
};

// ===== CARRINHO =====
export const listarCarrinho = async () => {
  const db = await conectarDB();
  return await db.getAll("carrinho");
};

export const adicionarAoCarrinho = async (produto, tamanho) => {
  const db = await conectarDB();
  const itens = await db.getAll("carrinho");
  const existente = itens.find(
    (item) => String(item.produtoId) === String(produto.id) && item.tamanho === tamanho
  );

  if (existente) {
    return await db.put("carrinho", {
      ...existente,
      quantidade: existente.quantidade + 1
    });
  }

  return await db.add("carrinho", {
    produtoId: produto.id,
    nome: produto.nome,
    preco: Number(produto.preco),
    imagem: produto.imagem,
    tamanho,
    quantidade: 1
  });
};

export const atualizarQuantidadeItem = async (chaveItem, delta) => {
  const db = await conectarDB();
  const item = await db.get("carrinho", chaveItem);
  if (!item) return;

  const novaQtd = item.quantidade + delta;
  if (novaQtd <= 0) {
    await db.delete("carrinho", chaveItem);
  } else {
    await db.put("carrinho", {
      ...item,
      quantidade: novaQtd
    });
  }
};

export const removerItemCarrinho = async (chaveItem) => {
  const db = await conectarDB();
  return await db.delete("carrinho", chaveItem);
};

export const limparCarrinho = async () => {
  const db = await conectarDB();
  return await db.clear("carrinho");
};

