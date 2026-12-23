import { Link, useLocation } from 'react-router-dom'
import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import { site, waLink } from '../data/site'

const sections = [
  { id: 'servicos', label: 'Serviços' },
  { id: 'projetos', label: 'Projetos' },
  { id: 'processo', label: 'Como trabalho' },
  { id: 'sobre', label: 'Sobre' },
]

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const reduced = useReducedMotion()
  const location = useLocation()
  const isHome = location.pathname === '/'
  const pages = [
    { to: '/produtos', label: 'Produtos' },
    { to: '/blog', label: 'Blog' },
  ]

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  useEffect(() => {
    setOpen(false)
  }, [location.pathname, location.hash])

  const href = (id: string) => (isHome ? `#${id}` : `/#${id}`)
  const linkClass =
    'py-2 text-[1.0625rem] text-fg underline decoration-transparent decoration-1 underline-offset-[6px] transition-[color,text-decoration-color] duration-200 hover:text-bronze hover:decoration-current'

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        scrolled || open || !isHome ? 'bg-bg' : 'bg-transparent'
      }`}
    >
      <nav
        className="mx-auto flex max-w-[1440px] items-center justify-between px-4 py-3 md:px-8"
        aria-label="Principal"
      >
        <Link
          to="/"
          className="font-serif text-[1.25rem] tracking-[-0.02em] text-fg transition-colors duration-200 hover:text-bronze"
        >
          {site.name}
        </Link>

        <ul className="hidden items-center gap-7 lg:flex">
          {sections.map((s) => (
            <li key={s.id}>
              <a href={href(s.id)} className={linkClass}>
                {s.label}
              </a>
            </li>
          ))}
          {pages.map((p) => {
            const active = location.pathname.startsWith(p.to)
            return (
              <li key={p.to}>
                <Link
                  to={p.to}
                  aria-current={active ? 'page' : undefined}
                  className={`${linkClass} ${active ? 'text-bronze!' : ''}`}
                >
                  {p.label}
                </Link>
              </li>
            )
          })}
        </ul>

        <a
          href={waLink('Olá, Lucas! Vim pelo seu portfólio e quero um orçamento.')}
          target="_blank"
          rel="noopener noreferrer"
          className="hidden bg-bronze px-4 py-2.5 text-[1.0625rem] font-medium text-bg transition-[background-color,transform] duration-200 hover:bg-paper active:scale-[0.97] lg:inline-flex"
        >
          Orçamento no WhatsApp
        </a>

        <button
          type="button"
          className="inline-flex size-11 cursor-pointer items-center justify-center text-fg transition-colors duration-200 hover:text-bronze lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? 'Fechar menu' : 'Abrir menu'}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            className="h-[calc(100svh-68px)] overflow-y-auto bg-bg px-4 pb-8 lg:hidden"
            initial={reduced ? false : { opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduced ? undefined : { opacity: 0, y: -12 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
          >
            <ul className="flex flex-col pt-6">
              {sections.map((s, i) => (
                <motion.li
                  key={s.id}
                  initial={reduced ? false : { opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.04 * i + 0.05, duration: 0.35 }}
                >
                  <a
                    href={href(s.id)}
                    onClick={() => setOpen(false)}
                    className="block py-3 font-serif text-[2.5rem] font-light leading-tight tracking-[-0.03em] text-fg active:text-bronze"
                  >
                    {s.label}
                  </a>
                </motion.li>
              ))}
              {pages.map((p) => (
                <li key={p.to}>
                  <Link
                    to={p.to}
                    onClick={() => setOpen(false)}
                    className="block py-3 font-serif text-[2.5rem] font-light leading-tight tracking-[-0.03em] text-fg active:text-bronze"
                  >
                    {p.label}
                  </Link>
                </li>
              ))}
            </ul>
            <a
              href={waLink('Olá, Lucas! Vim pelo seu portfólio e quero um orçamento.')}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 flex h-14 items-center justify-center bg-bronze text-lg font-medium text-bg active:scale-[0.98]"
            >
              Orçamento no WhatsApp
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
