import type { ServiceId } from './site'

export type Shot = { src: string; w: number; h: number; alt: string }

export type Work = {
  id: string
  name: string
  descriptor: string
  summary: string
  kind: ServiceId[]
  year: string
  url: string
  extra?: { label: string; url: string }
  shots: Shot[]
}

const d = (id: string, n: number, alt: string): Shot => ({
  src: `/projects/${id}-d${n}.jpg`,
  w: 1440,
  h: 900,
  alt,
})
const m = (id: string, n: number, alt: string): Shot => ({
  src: `/projects/${id}-m${n}.jpg`,
  w: 780,
  h: 1688,
  alt,
})

/** Projetos de clientes e produtos próprios, na ordem em que aparecem. */
export const work: Work[] = [
  {
    id: 'secretaria',
    name: 'Secretária no Zap',
    descriptor: 'Secretária virtual no WhatsApp',
    summary:
      'Uma secretária com IA que responde os clientes no WhatsApp do negócio, entende áudio e anota cada pedido em um painel.',
    kind: ['automacao', 'sistema'],
    year: '2026',
    url: 'https://www.secretarianozap.com.br/',
    shots: [
      d('secretaria', 1, 'Página inicial da Secretária no Zap com uma conversa de exemplo'),
      m('secretaria', 1, 'Secretária no Zap no celular'),
      d('secretaria', 2, 'Profissionais que usam a Secretária no Zap'),
      m('secretaria', 2, 'Conversa de exemplo com a secretária no celular'),
      d('secretaria', 3, 'Mensagens soltas transformadas em um pedido anotado'),
    ],
  },
  {
    id: 'vaidemoto',
    name: 'Vai de Moto BQ',
    descriptor: 'App de moto táxi em Barbacena',
    summary:
      'O passageiro vê o preço, pede e acompanha a moto pelo mapa; o motorista recebe a corrida no app Android.',
    kind: ['app', 'sistema'],
    year: '2026',
    url: 'https://www.vaidemotobq.com.br/',
    shots: [
      d('vaidemoto', 1, 'Página inicial do Vai de Moto'),
      m('vaidemoto', 1, 'Vai de Moto no celular'),
      d('vaidemoto', 2, 'Passo a passo de uma corrida no mapa'),
      m('vaidemoto', 2, 'Pedido de corrida no celular'),
      d('vaidemoto', 3, 'Estimativa de preço entre dois pontos de Barbacena'),
    ],
  },
  {
    id: 'caimento',
    name: 'Caimento',
    descriptor: 'Provador virtual para lojas de roupas',
    summary:
      'O cliente escolhe as peças no catálogo da loja, envia uma foto e vê o look no próprio corpo, gerado por IA. Depois chama a loja no WhatsApp.',
    kind: ['sistema', 'site'],
    year: '2026',
    url: 'https://caimento-provador-virtual.vercel.app/',
    shots: [
      d('caimento', 1, 'Página inicial do Caimento, com o provador em forma de arco'),
      m('caimento', 1, 'Caimento no celular'),
      d('caimento', 2, 'Os três passos do provador: escolher as peças, enviar a foto e ver o look'),
      m('caimento', 2, 'Catálogo de exemplo do provador no celular'),
      d('caimento', 3, 'Como a loja monta o provador e os planos do Caimento'),
    ],
  },
  {
    id: 'zupy',
    name: 'Zupy Delivery',
    descriptor: 'Cardápio digital sem mensalidade',
    summary:
      'Cardápio digital com link, QR Code e pedidos organizados direto no WhatsApp do estabelecimento.',
    kind: ['sistema', 'site'],
    year: '2025',
    url: 'https://www.zupydelivery.com.br/',
    shots: [
      d('zupy', 1, 'Página inicial do Zupy Delivery no computador'),
      m('zupy', 1, 'Zupy Delivery no celular, com um cardápio de exemplo'),
      d('zupy', 2, 'Seção do Zupy Food dentro do site do Zupy Delivery'),
      m('zupy', 2, 'Zupy Food apresentado no celular'),
      d('zupy', 3, 'Tabela de preços do Zupy Delivery'),
    ],
  },
  {
    id: 'marcahora',
    name: 'MarcaHora',
    descriptor: 'Agendamento online',
    summary:
      'Agenda da equipe e agendamentos online pelo navegador ou pelo app Android.',
    kind: ['sistema', 'app'],
    year: '2026',
    url: 'https://www.marcahora-agendamento.com.br/',
    shots: [
      d('marcahora', 1, 'Tela inicial do MarcaHora no computador'),
      m('marcahora', 1, 'MarcaHora no celular'),
    ],
  },
  {
    id: 'logicjigsaw',
    name: 'Logic Jigsaw',
    descriptor: 'Jogo de quebra-cabeça para Android',
    summary:
      'Quebra-cabeças lógicos em um tabuleiro 8×8, com 88 fases. App publicado na Google Play e site próprio.',
    kind: ['app', 'site'],
    year: '2026',
    url: 'https://logicjigsaw.com.br/',
    extra: {
      label: 'Google Play',
      url: 'https://play.google.com/store/apps/details?id=app.logicjigsaw.game&hl=pt_BR',
    },
    shots: [
      d('logicjigsaw', 1, 'Site do Logic Jigsaw com o jogo no celular'),
      m('logicjigsaw', 1, 'Site do Logic Jigsaw no celular'),
      d('logicjigsaw', 3, 'Telas do jogo Logic Jigsaw'),
      m('logicjigsaw', 2, 'Como jogar o Logic Jigsaw'),
      d('logicjigsaw', 2, 'Passo a passo de como jogar o Logic Jigsaw'),
    ],
  },
  {
    id: 'rodada',
    name: 'Rodada NBA',
    descriptor: 'Resumo diário da NBA',
    summary:
      'Jogos, estatísticas e classificação da NBA em português, com um resumo da rodada para ler ou ouvir. O acesso é por senha.',
    kind: ['sistema', 'automacao'],
    year: '2026',
    url: 'https://estatisticas-de-esportes.vercel.app/',
    shots: [
      d('rodada', 1, 'Resumo de uma rodada com os destaques da noite'),
      m('rodada', 1, 'Resumo da rodada no celular'),
      d('rodada', 2, 'Classificação das conferências Leste e Oeste'),
      m('rodada', 2, 'Classificação no celular'),
      d('rodada', 3, 'Placar e líderes de um jogo'),
    ],
  },
  {
    id: 'chamagarcom',
    name: 'Zupy Chama Garçom',
    descriptor: 'Chamado de garçom por QR Code',
    summary:
      'O cliente lê o QR Code da mesa e chama o garçom com um toque; o celular do garçom recebe na hora.',
    kind: ['sistema', 'automacao'],
    year: '2026',
    url: 'https://chamagarcom.zupydelivery.com.br/',
    shots: [
      d('chamagarcom', 1, 'Página inicial do Chama Garçom com o cartão de mesa'),
      m('chamagarcom', 1, 'Chama Garçom no celular'),
      d('chamagarcom', 3, 'Celular do cliente chamando o garçom'),
      m('chamagarcom', 2, 'Cartão de mesa com QR Code no celular'),
      d('chamagarcom', 2, 'Passo a passo do Chama Garçom'),
    ],
  },
  {
    id: 'conthabilidade',
    name: "Cont'Habilidade",
    descriptor: 'Site de contabilidade',
    summary:
      'Site do escritório de contabilidade em Barbacena, com serviços, equipe e atendimento pelo WhatsApp.',
    kind: ['site'],
    year: '2026',
    url: 'https://cont-habilidade-bq.vercel.app/',
    shots: [
      d('conthabilidade', 1, "Página inicial do site da Cont'Habilidade"),
      m('conthabilidade', 1, "Site da Cont'Habilidade no celular"),
      d('conthabilidade', 2, "Equipe de contadores no site da Cont'Habilidade"),
      m('conthabilidade', 2, "Seção de profissionais da Cont'Habilidade no celular"),
      d('conthabilidade', 3, "Canais de atendimento da Cont'Habilidade"),
    ],
  },
  {
    id: 'artesano',
    name: 'Artesano Sanduicheria',
    descriptor: 'Site com cardápio e pedidos',
    summary:
      'Site da sanduicheria com cardápio, galeria e pedidos pelo Zupy Delivery.',
    kind: ['site'],
    year: '2025',
    url: 'https://artesano.zupydelivery.com.br/',
    shots: [
      d('artesano', 1, 'Página inicial da Artesano Sanduicheria'),
      m('artesano', 1, 'Site da Artesano no celular'),
      d('artesano', 3, 'Cardápio da Artesano com fotos dos sanduíches'),
      m('artesano', 2, 'Diferenciais da Artesano no celular'),
      d('artesano', 2, 'Por que escolher a Artesano'),
    ],
  },
  {
    id: 'pachelli',
    name: 'Pachelli Soluções',
    descriptor: 'Site de registro de marcas',
    summary:
      'Site do escritório especializado em registro de marcas e patentes junto ao INPI.',
    kind: ['site'],
    year: '2026',
    url: 'https://www.pachellisolucoes.com.br/',
    shots: [
      d('pachelli', 1, 'Página inicial da Pachelli Soluções'),
      m('pachelli', 1, 'Site da Pachelli Soluções no celular'),
      d('pachelli', 2, 'Seção sobre o escritório Pachelli'),
      m('pachelli', 2, 'Sobre o escritório no celular'),
      d('pachelli', 3, 'Áreas de atuação da Pachelli Soluções'),
    ],
  },
  {
    id: 'zupyfood',
    name: 'Zupy Food',
    descriptor: 'Vitrine de restaurantes',
    summary:
      'Vitrine que mostra primeiro os estabelecimentos perto de você, com posts e cardápio.',
    kind: ['sistema'],
    year: '2026',
    url: 'https://zupyfood.zupydelivery.com.br/',
    shots: [
      d('zupyfood', 1, 'Zupy Food pedindo a cidade do visitante'),
      m('zupyfood', 1, 'Zupy Food no celular'),
    ],
  },
]

/** Outros projetos publicados, em lista curta. */
export const moreWork = [
  { name: 'Desafio 365', line: 'Guia para ler a Bíblia católica em um ano', url: 'https://desafio-ler-biblia-365.vercel.app/' },
  { name: 'DiziPay', line: 'Dízimo online para igrejas', url: 'https://www.dizipay.com.br/' },
  { name: 'Live Games TikTok', line: 'Jogos automatizados para lives', url: 'https://livegamestiktok.com.br/' },
  { name: 'Recurser Pay', line: 'Cobranças recorrentes', url: 'https://recurser-pay.vercel.app/' },
  { name: 'Sparta Cross', line: 'Treinos de uma academia de crossfit', url: 'https://sparta-cross.vercel.app/' },
  { name: 'Planejador de Viagens', line: 'Roteiros de viagem com IA', url: 'https://planejador-de-viagens-mu.vercel.app/' },
  { name: 'Chat IA do ECC', line: 'Respostas com IA para dúvidas do ECC', url: 'https://duvidas-ecc.vercel.app/' },
  { name: 'Fantasy Bet', line: 'Apostas fictícias e ligas entre amigos', url: 'https://fantasy-bet-theta.vercel.app/' },
  { name: 'Lembretes por WhatsApp', line: 'Lembretes de eventos enviados no WhatsApp', url: 'https://github.com/LucasMtss/Lembretes_por_whatsapp' },
  { name: 'Playlists com IA', line: 'Playlists do Spotify criadas por IA', url: 'https://spotify-ai-playlist-generator-delta.vercel.app/' },
  { name: 'Pantheon Card Wars', line: 'Batalhas de cartas com deuses mitológicos', url: 'https://pantheon-card-wars.vercel.app/' },
  { name: 'Guia de Profissionais', line: 'Profissionais e serviços de Barbacena', url: 'https://profissionais-barbacena.vercel.app/' },
]
