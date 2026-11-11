export const site = {
  name: 'Lucas Matos',
  shortName: 'Lucas',
  username: 'LucasMtss',
  role: 'Web Developer',
  tagline:
    'Desenvolvedor web apaixonado por programação — interfaces modernas, mobile-first e com impacto.',
  bio: "Hi, my name is Lucas Matos and I'm a Web Developer.",
  email: 'lucasrmtsdev@gmail.com',
  location: 'Barbacena, MG, Brasil',
  company: 'Prevlogic',
  avatar: '/img/lucas-matos.jpg',
  social: {
    github: 'https://github.com/LucasMtss',
    linkedin: 'https://www.linkedin.com/in/lucas-matos-92b37a1b2/',
    vercel: 'https://curriculo-lucas-matos-fifa.vercel.app/',
    whatsapp: 'https://api.whatsapp.com/send?phone=5532991864842&text=Ol%C3%A1!',
  },
  stats: {
    publicRepos: 84,
    followers: 19,
  },
  about: {
    title: 'Sobre mim',
    paragraphs: [
      'Sou Desenvolvedor Web com experiência principalmente em Javscript/Typescript. Meu foco é criar aplicações que impactam a vida das pessoas e as empresas.',
      'Trabalho principalmente com React, TypeScript e JavaScript, e também tenho experiência com Node, Python, HTML/CSS, MongoDB e PostgreSQL. Meus projetos no GitHub e na Vercel mostram o que venho construindo.',
    ],
    skills: [
      'JavaScript',
      'TypeScript',
      'React.js', 
      'Next.js', 
      'Tailwind CSS',
      'HTML5',
      'Node',
      'Python',
      'PostgreSQL',
      'MongoDB',
    ],
  },
} as const

export const WHATSAPP_NUMBER = '5532991864842'
export const WHATSAPP_DISPLAY = '(32) 99186-4842'

/** Link wa.me com a mensagem já escrita. */
export function waLink(text: string) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`
}

export type ServiceId = 'site' | 'sistema' | 'automacao' | 'app'

export type Service = {
  id: ServiceId
  name: string
  short: string
  note: string
  examples: string
  pieces: string[]
  ask: string
}

/** Os quatro serviços. A ordem aqui é a ordem no painel e nas notas. */
export const services: Service[] = [
  {
    id: 'site',
    name: 'Sites',
    short: 'Site institucional, landing page ou cardápio',
    note: 'Rápido no celular, encontrado no Google e com o botão de WhatsApp no lugar certo.',
    examples: "Cont'Habilidade, Pachelli, Artesano",
    pieces: ['Botão de WhatsApp', 'Aparecer no Google', 'Cardápio ou catálogo', 'Formulário de contato', 'Blog'],
    ask: 'Olá, Lucas! Quero um orçamento para criar um site.',
  },
  {
    id: 'sistema',
    name: 'Sistemas',
    short: 'Agendamento, pedidos, painel e pagamentos',
    note: 'O sistema que organiza a rotina do seu negócio, com painel para você e acesso pelo navegador.',
    examples: 'MarcaHora, Zupy Delivery, DiziPay',
    pieces: ['Agendamento online', 'Pedidos', 'Painel administrativo', 'Pagamento online', 'Login de clientes', 'Relatórios'],
    ask: 'Olá, Lucas! Quero um orçamento para criar um sistema.',
  },
  {
    id: 'automacao',
    name: 'Automações',
    short: 'WhatsApp, lembretes, integrações e IA',
    note: 'Tarefas repetidas passam a acontecer sozinhas: avisos, lembretes, planilhas e respostas.',
    examples: 'Lembretes por WhatsApp, Chama Garçom',
    pieces: ['Mensagens no WhatsApp', 'Lembretes automáticos', 'Integração entre sistemas', 'Atendimento com IA', 'Planilhas e relatórios'],
    ask: 'Olá, Lucas! Quero um orçamento para uma automação.',
  },
  {
    id: 'app',
    name: 'Apps mobile',
    short: 'Android e iPhone, publicado nas lojas',
    note: 'Aplicativo de verdade, instalado no celular do seu cliente, do protótipo à loja.',
    examples: 'Logic Jigsaw, app do MarcaHora',
    pieces: ['Android', 'iPhone', 'Notificações', 'Funciona offline', 'Publicação nas lojas'],
    ask: 'Olá, Lucas! Quero um orçamento para criar um app.',
  },
]

export const businessKinds = [
  'Restaurante ou delivery',
  'Salão, clínica ou estúdio',
  'Escritório ou serviços',
  'Loja ou e-commerce',
  'Outro',
] as const
