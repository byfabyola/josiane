/* ==========================================================================
   CONFIGURAÇÃO DO SITE — edite aqui as informações do ateliê.
   --------------------------------------------------------------------------
   Este é o ÚNICO arquivo que precisa ser alterado para mudar nome, telefone,
   endereço, horários, textos principais e mensagens do WhatsApp.
   Ele também é lido no momento da publicação para gerar o título, a
   descrição e as etiquetas de SEO / redes sociais (veja vite.config.js).

   Regra de ouro: deixe vazio ('' ou []) o que ainda não foi confirmado.
   Campos vazios simplesmente não aparecem no site — nada é inventado.
   ========================================================================== */

export const site = {
  /* ---------------------------------------------------------------- Marca */
  nome: 'Ateliê de Costura',
  slogan: 'Qualidade, carinho e cuidado em cada detalhe!',
  descricaoCurta:
    'Ajustes, barras, consertos de roupas e confecção de vestidos infantis feitos à mão, com carinho e atenção aos detalhes.',

  /* -------------------------------------------------------------- Contato */
  // Número no formato internacional, só dígitos (55 + DDD + número).
  whatsapp: '5533998616493',
  // Como o número aparece escrito no site.
  telefoneExibicao: '(33) 99861-6493',
  // Opcional: e-mail e Instagram. Deixe '' para não exibir.
  email: '',
  instagram: '', // ex.: 'https://instagram.com/seuperfil'

  /* ------------------------------------------------------------- Endereço */
  endereco: {
    rua: 'Rua Thomires Celestine de Souza, 886',
    bairro: 'Bela Vista',
    cidade: 'Virgem da Lapa',
    estado: 'MG',
    cep: '39630-000',
    /* A cidade ainda precisa ser confirmada.
       Enquanto estiver `false`, a cidade NÃO aparece no site, no título
       nem no SEO. Depois de confirmar, troque para `true`. */
    cidadeConfirmada: true,
    /* Opcional: cole aqui o link "Compartilhar" do Google Maps para abrir
       o ponto exato. Se ficar vazio, o site pesquisa o endereço acima. */
    linkMapa: 'https://www.google.com/maps/search/?api=1&query=-16.8076717,-42.3348136',
    /* Coordenadas exatas da casa (do pin no Google Maps). Usadas no SEO local. */
    latitude: -16.8076717,
    longitude: -42.3348136,
  },

  /* ------------------------------------------------------------- Horários */
  /* Preencha quando os horários forem definidos. Exemplo:
       horarios: [
         { dias: 'Segunda a sexta', horas: '8h às 18h' },
         { dias: 'Sábado', horas: '8h às 12h' },
       ],
     Enquanto estiver vazio, o site mostra "Horários combinados pelo WhatsApp". */
  horarios: [],

  /* ----------------------------------------------------------- Costureira */
  /* Informações da seção "Sobre". Só aparecem quando preenchidas. */
  costureira: {
    nome: 'Josiane', // nome que aparece na seção "Sobre"
    anosDeExperiencia: null, // ex.: 20  (número, sem aspas)
    historia: '', // um ou dois parágrafos contando a trajetória dela
    foto: '/images/costureira.webp', // troque o arquivo em public/images
    fotoAlt: 'Retrato da costureira do ateliê',
  },

  /* ---------------------------------------------------------- Mensagens */
  mensagemPadrao:
    'Olá! Visitei o site do ateliê e gostaria de solicitar um orçamento para um serviço de costura.',

  /* ------------------------------------------------------------- Serviços */
  /* `icone` aceita: 'ajuste', 'barra', 'conserto', 'vestido'.
     `mensagem` é o texto que abre no WhatsApp ao tocar em "Solicitar orçamento". */
  servicos: [
    {
      id: 'ajustes',
      icone: 'ajuste',
      titulo: 'Ajustes de roupas',
      descricao:
        'Ajustes para melhorar o caimento das suas peças, proporcionando mais conforto e valorizando cada detalhe.',
      mensagem:
        'Olá! Visitei o site do ateliê e gostaria de um orçamento para AJUSTE de roupa. Posso enviar fotos da peça?',
    },
    {
      id: 'barras',
      icone: 'barra',
      titulo: 'Barras',
      descricao:
        'Fazemos barras de calças, vestidos, saias e outras peças, respeitando o acabamento original sempre que possível.',
      mensagem:
        'Olá! Visitei o site do ateliê e gostaria de um orçamento para fazer BARRA. A peça é: ',
    },
    {
      id: 'consertos',
      icone: 'conserto',
      titulo: 'Consertos em geral',
      descricao:
        'Reparos, substituição de zíperes, pequenos ajustes e consertos para prolongar a vida útil das suas roupas.',
      mensagem:
        'Olá! Visitei o site do ateliê e gostaria de um orçamento para CONSERTO de roupa. Posso enviar uma foto do que precisa ser reparado?',
    },
    {
      id: 'vestidos',
      icone: 'vestido',
      titulo: 'Confecção de vestidos infantis',
      descricao:
        'Vestidos infantis confeccionados com carinho, delicadeza e atenção aos detalhes, ideais para ocasiões especiais.',
      mensagem:
        'Olá! Visitei o site do ateliê e gostaria de um orçamento para CONFECÇÃO DE VESTIDO INFANTIL. A ocasião é: ',
      destaque: true,
    },
  ],

  /* ---------------------------------------------------------- Depoimentos */
  /* Adicione SOMENTE depoimentos reais, com autorização da cliente.
     Exemplo:
       { nome: 'Ana P.', texto: 'O vestido ficou perfeito!', servico: 'Vestido infantil' },
     Enquanto a lista estiver vazia, a seção fica escondida. */
  depoimentos: [],

  /* ------------------------------------------------------------------ SEO */
  /* Endereço final do site, sem barra no fim (ex.: 'https://atelie.com.br').
     Preencha depois de publicar: melhora o compartilhamento e o Google. */
  url: 'https://byfabyola.github.io/josiane',
}

/* --------------------------------------------------------------------------
   Valores derivados — não precisa editar abaixo desta linha.
   -------------------------------------------------------------------------- */

const e = site.endereco

/** Cidade só é usada depois de confirmada. */
export const cidade = e.cidadeConfirmada ? e.cidade : ''

/** Endereço completo pronto para exibir. */
export const enderecoLinha1 = `${e.rua} – ${e.bairro}`
export const enderecoLinha2 = [cidade && `${cidade} – ${e.estado}`, e.cep].filter(Boolean).join(' · ')

/** Link do Google Maps (usa o link manual, se houver). */
export const linkMapa =
  e.linkMapa ||
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    [e.rua, e.bairro, cidade, e.estado].filter(Boolean).join(', '),
  )}`

/** Título e descrição usados no navegador e no Google. */
export const seo = {
  titulo: cidade
    ? `${site.nome} em ${cidade} – Ajustes, Consertos e Vestidos Infantis`
    : `${site.nome} – Ajustes, Consertos e Vestidos Infantis`,
  descricao: cidade
    ? `Costureira em ${cidade} – ${e.estado}: ajustes de roupas, barra de calça, consertos e confecção de vestidos infantis. Orçamento rápido pelo WhatsApp.`
    : 'Costureira para ajustes de roupas, barra de calça, consertos e confecção de vestidos infantis. Atendimento personalizado e orçamento pelo WhatsApp.',
}
