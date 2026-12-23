import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'framer-motion'
import { ArrowDown } from 'lucide-react'
import { useRef } from 'react'
import { site, waLink } from '../data/site'
import { moreWork, work } from '../data/work'

const ease = [0.22, 1, 0.36, 1] as const

/** Real screens from the work, hung on the wall of the dim room. */
const wall = [
  ['vaidemoto-d1', 'logicjigsaw-m1', 'pachelli-d1', 'zupy-d1'],
  ['conthabilidade-m1', 'artesano-d1', 'zupy-m1', 'logicjigsaw-d3'],
  ['chamagarcom-m1', 'conthabilidade-d2', 'artesano-m1', 'secretaria-d1'],
  ['logicjigsaw-d1', 'pachelli-m1', 'marcahora-d1', 'artesano-d3'],
]

export function Hero() {
  const ref = useRef<HTMLElement>(null)
  const reduced = useReducedMotion()
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  })

  // The card shrinks toward the bottom-right corner, where the stub takes over.
  const scale = useTransform(scrollYProgress, [0, 1], [1, reduced ? 1 : 0.55])
  const x = useTransform(scrollYProgress, [0, 1], ['0vw', reduced ? '0vw' : '22vw'])
  const y = useTransform(scrollYProgress, [0, 1], ['0vh', reduced ? '0vh' : '30vh'])
  const cardOpacity = useTransform(scrollYProgress, [0.55, 0.95], [1, 0])
  const wallY = useTransform(scrollYProgress, [0, 1], [0, reduced ? 0 : -140])

  const published = work.length + moreWork.length

  return (
    <section
      id="topo"
      ref={ref}
      className="relative h-[100svh] min-h-[640px] overflow-hidden bg-bg"
    >
      {/* The room: the work itself, dimmed, drifting slowly. */}
      <motion.div
        className="pointer-events-none absolute inset-[-10%] grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-4"
        style={{ y: wallY, rotate: -4 }}
        aria-hidden
      >
        {wall.map((col, ci) => (
          <motion.div
            key={ci}
            className="flex flex-col gap-3 md:gap-4"
            animate={reduced ? undefined : { y: ci % 2 ? [-40, 40] : [40, -40] }}
            transition={{
              duration: 22 + ci * 3,
              repeat: Infinity,
              repeatType: 'mirror',
              ease: 'easeInOut',
            }}
          >
            {[...col, ...col.slice().reverse()].map((shot, i) => (
              <img
                key={`${shot}-${i}`}
                src={`/projects/${shot}.jpg`}
                alt=""
                width={shot.includes('-m') ? 780 : 1440}
                height={shot.includes('-m') ? 1688 : 900}
                className={`w-full object-cover object-top brightness-[0.42] contrast-[1.05] ${
                  shot.includes('-m') ? 'aspect-[4/5]' : 'aspect-[16/10]'
                }`}
              />
            ))}
          </motion.div>
        ))}
      </motion.div>

      <div className="relative flex h-full items-center justify-center px-4 pb-6 pt-20 md:px-8 md:pt-16">
        <motion.div
          className="w-full max-w-[860px] md:w-[58%] md:min-w-[640px]"
          style={{ scale, x, y, opacity: cardOpacity, transformOrigin: '100% 100%' }}
        >
        <motion.div
          className="flex flex-col bg-card p-6 md:p-10"
          initial={reduced ? false : { opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease }}
        >
          <h1 className="font-serif text-[clamp(2.5rem,9vw,4.75rem)] font-light leading-[0.95] tracking-[-0.045em] text-fg md:text-[clamp(3rem,4.9vw,4.75rem)]">
            <motion.span
              className="block"
              initial={reduced ? false : { opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.25, duration: 0.7, ease }}
            >
              Sites, sistemas,
            </motion.span>
            <motion.span
              className="block"
              initial={reduced ? false : { opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.33, duration: 0.7, ease }}
            >
              automações e apps.
            </motion.span>
          </h1>

          <motion.div
            className="mt-8 grid gap-6 md:mt-10 md:grid-cols-2 md:gap-10"
            initial={reduced ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.45, duration: 0.6, ease }}
          >
            <p className="text-[1.25rem] leading-[1.35] text-fg md:text-[1.25rem]">
              {site.name}
              <br />
              <span className="text-soft">Desenvolvedor freelancer</span>
              <br />
              <span className="text-soft">{site.location.replace(', Brasil', '')}</span>
            </p>
            <p className="max-w-[32ch] text-[1.0625rem] leading-[1.5] text-fg md:text-[1.25rem]">
              Crio o site, o sistema ou o app do seu negócio e coloco no ar. Você
              fala direto comigo, pelo WhatsApp.
            </p>
          </motion.div>

          <motion.div
            className="mt-10 flex flex-col-reverse gap-4 lg:mt-14 lg:flex-row lg:items-center lg:justify-between"
            initial={reduced ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.58, duration: 0.6, ease }}
          >
            <p className="hidden text-[0.9375rem] text-soft lg:block">
              {published} projetos publicados
            </p>
            <a
              href={waLink('Olá, Lucas! Vim pelo seu portfólio e quero um orçamento.')}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-14 items-center justify-center bg-bronze px-7 text-[1.0625rem] font-medium text-bg transition-[background-color,transform] duration-200 hover:bg-paper active:scale-[0.97]"
            >
              Pedir orçamento no WhatsApp
            </a>
            <a
              href="#projetos"
              className="group inline-flex items-center gap-2 self-start text-[1.0625rem] text-fg transition-colors duration-200 hover:text-bronze lg:self-auto"
            >
              Ver projetos
              <ArrowDown
                size={16}
                className="transition-transform duration-200 group-hover:translate-y-0.5"
                aria-hidden
              />
            </a>
          </motion.div>
        </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
