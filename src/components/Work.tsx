import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { services, type ServiceId } from '../data/site'
import { moreWork, work, type Work as WorkItem } from '../data/work'
import { Reveal } from './Reveal'

type Filter = 'all' | ServiceId

const filters: { id: Filter; label: string }[] = [
  { id: 'all', label: 'Todos' },
  ...services.map((s) => ({ id: s.id, label: s.name })),
]

export function Work() {
  const [filter, setFilter] = useState<Filter>('all')
  const [hovered, setHovered] = useState<string | null>(null)
  const reduced = useReducedMotion()

  const list = filter === 'all' ? work : work.filter((w) => w.kind.includes(filter))

  return (
    <section id="projetos" className="scroll-mt-20 px-4 pb-24 md:px-8 md:pb-40">
      <div className="mx-auto flex max-w-[1376px] flex-col gap-8 lg:flex-row lg:gap-10">
        {/* the rail */}
        <div className="lg:w-[200px] lg:shrink-0">
          <div className="lg:sticky lg:top-28">
            <Reveal>
              <h2 className="font-serif text-[2.5rem] font-light leading-[1] tracking-[-0.04em] text-fg md:text-[3.5rem] lg:text-[2.75rem]">
                Projetos
              </h2>
              <p className="mt-3 max-w-[40ch] text-[1.0625rem] leading-[1.5] text-soft lg:max-w-none">
                Todos no ar. Clique para visitar.
              </p>
              <Link
                to="/produtos"
                className="mt-3 inline-block py-1 text-[1.0625rem] text-bronze underline decoration-1 underline-offset-[6px] transition-colors duration-200 hover:text-paper"
              >
                Ver meus produtos
              </Link>
            </Reveal>
            <Reveal delay={0.08}>
              <ul
                className="mt-5 flex flex-wrap gap-x-5 gap-y-1 lg:flex-col lg:gap-1"
                aria-label="Filtrar projetos por serviço"
              >
                {filters.map((f) => {
                  const on = filter === f.id
                  return (
                    <li key={f.id} className="shrink-0">
                      <button
                        type="button"
                        aria-pressed={on}
                        onClick={() => setFilter(f.id)}
                        className={`cursor-pointer py-1.5 text-[1.0625rem] transition-colors duration-200 hover:text-bronze ${
                          on ? 'text-fg underline decoration-bronze decoration-2 underline-offset-[6px]' : 'text-soft'
                        }`}
                      >
                        {f.label}
                      </button>
                    </li>
                  )
                })}
              </ul>
            </Reveal>
          </div>
        </div>

        {/* the strips */}
        <div className="min-w-0 flex-1">
          <ul className="flex flex-col gap-12 md:gap-14">
            <AnimatePresence mode="popLayout" initial={false}>
              {list.map((item) => (
                <motion.li
                  key={item.id}
                  layout={!reduced}
                  initial={reduced ? false : { opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reduced ? undefined : { opacity: 0, y: -12 }}
                  transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                  onMouseEnter={() => setHovered(item.id)}
                  onMouseLeave={() => setHovered(null)}
                >
                  <Strip item={item} dim={hovered !== null && hovered !== item.id} />
                </motion.li>
              ))}
            </AnimatePresence>
          </ul>

          <Reveal className="mt-20 md:mt-28">
            <h3 className="font-serif text-[1.75rem] font-light leading-tight tracking-[-0.03em] text-fg md:text-[1.75rem]">
              Outros projetos publicados
            </h3>
            <ul className="mt-6 grid gap-x-10 sm:grid-cols-2 lg:grid-cols-3">
              {moreWork.map((p) => (
                <li key={p.name}>
                  <a
                    href={p.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-start justify-between gap-4 py-3"
                  >
                    <span>
                      <span className="block text-[1.0625rem] text-fg transition-colors duration-200 group-hover:text-bronze">
                        {p.name}
                      </span>
                      <span className="block text-[0.9375rem] text-soft">{p.line}</span>
                    </span>
                    <ArrowUpRight
                      size={18}
                      className="mt-1 shrink-0 text-soft transition-[transform,color] duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-bronze"
                      aria-hidden
                    />
                  </a>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

function Strip({ item, dim }: { item: WorkItem; dim: boolean }) {
  return (
    <article>
      <a
        href={item.url}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Visitar ${item.name}`}
        className="group/strip block"
      >
        <div
          className={`no-scrollbar -mr-4 flex snap-x snap-mandatory gap-2 overflow-x-auto transition-opacity duration-300 md:-mr-8 md:overflow-hidden ${
            dim ? 'opacity-40' : 'opacity-100'
          }`}
        >
          {item.shots.map((s, i) => (
            <img
              key={s.src}
              src={s.src}
              alt={s.alt}
              width={s.w}
              height={s.h}
              loading="lazy"
              className={`h-[150px] w-auto shrink-0 snap-start object-cover object-top transition-transform duration-500 ease-out md:h-[240px] ${
                s.w < s.h ? 'aspect-[9/16]' : 'aspect-[16/10]'
              } ${i === 0 ? 'group-hover/strip:scale-[1.02]' : ''} origin-left`}
            />
          ))}
        </div>
      </a>
      <div className="mt-4 grid gap-1 md:grid-cols-[1fr_auto_auto] md:items-baseline md:gap-8">
        <h3 className="text-[1.25rem] font-medium leading-tight text-fg">
          <a
            href={item.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 transition-colors duration-200 hover:text-bronze"
          >
            {item.name}
            <ArrowUpRight size={17} aria-hidden />
          </a>
        </h3>
        <p className="text-[1.0625rem] text-soft md:text-right">{item.descriptor}</p>
        <p className="hidden text-[1.0625rem] text-soft tabular-nums md:block">{item.year}</p>
      </div>
      <p className="mt-2 max-w-[62ch] text-[1.0625rem] leading-[1.55] text-fg">
        {item.summary}
        {item.extra && (
          <>
            {' '}
            <a
              href={item.extra.url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-bronze underline decoration-1 underline-offset-4 transition-colors duration-200 hover:text-paper"
            >
              Ver na {item.extra.label}
            </a>
          </>
        )}
      </p>
    </article>
  )
}
