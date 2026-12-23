import { moreWork } from './work'

export type Product = {
  id: string
  name: string
  line: string
  text: string
  /** Onde se usa: navegador, Android, WhatsApp… */
  runs: string
  url: string
  action: string
  extra?: { label: string; url: string }
}

export type ProductGroup = { id: string; title: string; note: string; items: Product[] }

/** As telas ficam em /projects/{id}-d1.jpg e /projects/{id}-m1.jpg. O primeiro de cada grupo aparece maior. */
export const productGroups: ProductGroup[] = [
  {
    id: 'negocio',
    title: 'Para o seu negócio',
    note: 'Atender, vender, agendar e cobrar sem depender de planilha.',
    items: [
      {
        id: 'secretaria',
        name: 'Secretária no Zap',
        line: 'Secretária virtual no WhatsApp',
        text: 'Uma secretária com IA responde seus clientes no WhatsApp que você já usa, com os seus preços e o seu jeito. Ela entende áudio, anota cada pedido em um painel e não responde família nem amigos.',
        runs: 'WhatsApp e navegador',
        url: 'https://www.secretarianozap.com.br/',
        action: 'Conhecer a Secretária',
      },
      {
        id: 'zupy',
        name: 'Zupy Delivery',
        line: 'Cardápio digital sem mensalidade',
        text: 'Link e QR Code com o cardápio, e os pedidos chegam organizados no WhatsApp do estabelecimento.',
        runs: 'Navegador e WhatsApp',
        url: 'https://www.zupydelivery.com.br/',
        action: 'Abrir o Zupy Delivery',
      },
      {
        id: 'marcahora',
        name: 'MarcaHora',
        line: 'Agendamento online',
        text: 'A agenda da equipe em um lugar só, com o cliente marcando o próprio horário.',
        runs: 'Navegador e Android',
        url: 'https://www.marcahora-agendamento.com.br/',
        action: 'Abrir o MarcaHora',
      },
      {
        id: 'caimento',
        name: 'Caimento',
        line: 'Provador virtual para lojas de roupas',
        text: 'O cliente escolhe as peças, envia uma foto e vê o look no próprio corpo antes de comprar.',
        runs: 'Navegador',
        url: 'https://caimento-provador-virtual.vercel.app/',
        action: 'Abrir o Caimento',
      },
      {
        id: 'chamagarcom',
        name: 'Zupy Chama Garçom',
        line: 'Chamado de garçom por QR Code',
        text: 'O cliente lê o código da mesa, toca em chamar e o celular do garçom recebe na hora.',
        runs: 'Navegador',
        url: 'https://chamagarcom.zupydelivery.com.br/',
        action: 'Abrir o Chama Garçom',
      },
      {
        id: 'recurserpay',
        name: 'Recurser Pay',
        line: 'Assinaturas e cobranças recorrentes',
        text: 'Crie um serviço, compartilhe o link de assinatura e acompanhe quem está em dia.',
        runs: 'Navegador',
        url: 'https://recurser-pay.vercel.app/',
        action: 'Abrir o Recurser Pay',
      },
      {
        id: 'sparta',
        name: 'Sparta Cross',
        line: 'Acompanhamento de treinos de CrossFit',
        text: 'O atleta registra cargas e tempos, vê a própria evolução e compara com a turma.',
        runs: 'Navegador',
        url: 'https://sparta-cross.vercel.app/',
        action: 'Abrir o Sparta Cross',
      },
    ],
  },
  {
    id: 'dia-a-dia',
    title: 'Para o dia a dia',
    note: 'Para se locomover, comer, acompanhar o jogo e manter o hábito.',
    items: [
      {
        id: 'vaidemoto',
        name: 'Vai de Moto BQ',
        line: 'Moto táxi em Barbacena',
        text: 'Você marca para onde vai, vê o preço antes de confirmar e acompanha a moto pelo mapa. O pagamento é direto ao motorista, que fica com 100% da corrida.',
        runs: 'Navegador e Android',
        url: 'https://www.vaidemotobq.com.br/',
        action: 'Pedir uma moto',
        extra: { label: 'App do motorista', url: 'https://www.vaidemotobq.com.br/baixar' },
      },
      {
        id: 'rodada',
        name: 'Rodada NBA',
        line: 'Resumo diário da NBA',
        text: 'Resultados, destaques da noite e classificação, com um resumo da rodada para ler ou ouvir.',
        runs: 'Navegador, acesso com senha',
        url: 'https://estatisticas-de-esportes.vercel.app/',
        action: 'Abrir o Rodada',
      },
      {
        id: 'zupyfood',
        name: 'Zupy Food',
        line: 'Restaurantes perto de você',
        text: 'Uma vitrine com os estabelecimentos da sua cidade, começando pelos mais próximos.',
        runs: 'Navegador',
        url: 'https://zupyfood.zupydelivery.com.br/',
        action: 'Abrir o Zupy Food',
      },
      {
        id: 'biblia',
        name: 'Desafio 365',
        line: 'A Bíblia católica em um ano',
        text: 'Um guia diário para ler os 73 livros em 365 dias, de 15 a 20 minutos por dia.',
        runs: 'PDF, no celular ou impresso',
        url: 'https://desafio-ler-biblia-365.vercel.app/',
        action: 'Conhecer o Desafio 365',
      },
    ],
  },
  {
    id: 'jogos',
    title: 'Para jogar',
    note: 'Um para pensar sozinho, outro para jogar com a live inteira.',
    items: [
      {
        id: 'logicjigsaw',
        name: 'Logic Jigsaw',
        line: 'Quebra-cabeça lógico',
        text: 'Encaixe as peças em um tabuleiro 8×8, seguindo a lógica de cada uma das 88 fases.',
        runs: 'Android',
        url: 'https://logicjigsaw.com.br/',
        action: 'Conhecer o jogo',
        extra: {
          label: 'Baixar na Google Play',
          url: 'https://play.google.com/store/apps/details?id=app.logicjigsaw.game&hl=pt_BR',
        },
      },
      {
        id: 'livegames',
        name: 'Live Games',
        line: 'Jogos para lives do TikTok',
        text: 'Seis jogos em que cada comentário do público vira uma ação na tela, da corrida ao cabo de guerra.',
        runs: 'Windows',
        url: 'https://www.livegamestiktok.com.br/',
        action: 'Abrir o Live Games',
      },
    ],
  },
]

export const allProducts = productGroups.flatMap((g) => g.items)

/** Já têm espaço próprio na página de produtos. */
const featured = new Set(['Live Games TikTok', 'Recurser Pay', 'Sparta Cross', 'Desafio 365'])
export const moreProducts = moreWork.filter((p) => !featured.has(p.name))
