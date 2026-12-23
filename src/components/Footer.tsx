import { Link } from 'react-router-dom'
import { site, waLink, WHATSAPP_DISPLAY } from '../data/site'

const credits = [
  {
    title: 'Vista geral e ruas de Barbacena',
    by: 'Fronteira',
    licence: 'CC BY-SA 4.0',
    url: 'https://commons.wikimedia.org/wiki/File:Vista_geral_e_ruas_de_Barbacena,_julho_de_2025_(1).jpg',
  },
  {
    title: 'Igreja de Nossa Senhora do Rosário',
    by: 'Paulo JC Nogueira',
    licence: 'CC BY-SA 3.0',
    url: 'https://commons.wikimedia.org/wiki/File:Igreja_de_Nossa_Senhora_do_Ros%C3%A1rio_-_Barbacena_MG_-_panoramio.jpg',
  },
]

const linkCls = 'text-[#3d3935] transition-colors duration-200 hover:text-[#111111] hover:underline underline-offset-4'

export function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="sticky bottom-0 z-0 grid min-h-[100svh] grid-rows-[auto_1fr_auto] bg-paper px-4 pt-10 pb-5 text-[#111111] md:px-8">
      <div className="mx-auto grid w-full max-w-[1376px] grid-cols-2 gap-x-6 gap-y-8 text-[1.0625rem] leading-[1.6] lg:grid-cols-12">
        <div className="lg:col-span-3">
          <p className="font-medium">Contato</p>
          <ul>
            <li>
              <a
                href={waLink('Olá, Lucas! Vim pelo seu portfólio.')}
                target="_blank"
                rel="noopener noreferrer"
                className={linkCls}
              >
                WhatsApp {WHATSAPP_DISPLAY}
              </a>
            </li>
            <li>
              <a href={`mailto:${site.email}`} className={`${linkCls} break-all`}>
                {site.email}
              </a>
            </li>
          </ul>
        </div>
        <div className="lg:col-span-3">
          <p className="font-medium">Navegação</p>
          <ul>
            <li><a href="/#servicos" className={linkCls}>Serviços</a></li>
            <li><a href="/#projetos" className={linkCls}>Projetos</a></li>
            <li><a href="/#processo" className={linkCls}>Como trabalho</a></li>
            <li><Link to="/produtos" className={linkCls}>Produtos</Link></li>
            <li><Link to="/blog" className={linkCls}>Blog</Link></li>
          </ul>
        </div>
        <div className="lg:col-span-3">
          <p className="font-medium">Redes</p>
          <ul>
            <li>
              <a href={site.social.github} target="_blank" rel="noopener noreferrer" className={linkCls}>
                GitHub
              </a>
            </li>
            <li>
              <a href={site.social.linkedin} target="_blank" rel="noopener noreferrer" className={linkCls}>
                LinkedIn
              </a>
            </li>
          </ul>
        </div>
        <div className="lg:col-span-3">
          <p className="font-medium">Onde</p>
          <p className="text-[#3d3935]">
            Barbacena, Minas Gerais
            <br />
            Atendimento remoto para todo o Brasil
          </p>
        </div>
      </div>

      <div />

      <div className="mx-auto w-full max-w-[1376px]">
        <svg
          viewBox="0 0 1000 150"
          className="block w-full"
          role="img"
          aria-label={site.name}
        >
          <text
            x="0"
            y="128"
            textLength="1000"
            lengthAdjust="spacingAndGlyphs"
            fill="currentColor"
            style={{ fontFamily: 'var(--font-serif)', fontWeight: 300, fontSize: 168, letterSpacing: '-0.05em' }}
          >
            {site.name}
          </text>
        </svg>
        <div className="mt-5 flex flex-col gap-2 text-[0.9375rem] leading-[1.5] text-[#3d3935] md:flex-row md:justify-between md:gap-8">
          <p>© {year} {site.name}. Todos os direitos reservados.</p>
          <p>
            Fotos:{' '}
            {credits.map((c, i) => (
              <span key={c.url}>
                <a href={c.url} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2 hover:text-[#111111]">
                  {c.title}
                </a>
                , {c.by}, {c.licence}
                {i < credits.length - 1 ? '; ' : '. '}
              </span>
            ))}
            Telas dos projetos: sites dos clientes.
          </p>
        </div>
      </div>
    </footer>
  )
}
