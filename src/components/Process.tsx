import { motion, useReducedMotion, useScroll } from 'framer-motion'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { useRef } from 'react'
import { Reveal } from './Reveal'

const moments = [
  {
    title: 'Primeiro, a conversa',
    text: 'Pelo WhatsApp ou numa chamada rápida. Entendo o negócio, quem vai usar e o que precisa funcionar no primeiro dia.',
    shot: 'zupy-m1',
    caption: 'Zupy Delivery no celular',
    space: 'lg:h-[120px]',
  },
  {
    title: 'Depois, a proposta',
    text: 'Escopo, prazo e valor por escrito, em linguagem simples. Nada começa sem você saber o que vai receber.',
    shot: 'conthabilidade-m1',
    caption: "Site da Cont'Habilidade",
    space: 'lg:h-[40px]',
  },
  {
    title: 'Então, o protótipo',
    text: 'Você navega pelas telas antes de tudo estar pronto e muda o que quiser enquanto ainda é barato mudar.',
    shot: 'chamagarcom-m1',
    caption: 'Zupy Chama Garçom',
    space: 'lg:h-[150px]',
  },
  {
    title: 'A construção, às claras',
    text: 'Um link de teste que acompanha o trabalho. Você vê o projeto crescer e testa no seu próprio celular.',
    shot: 'logicjigsaw-m2',
    caption: 'Logic Jigsaw, como jogar',
    space: 'lg:h-[80px]',
  },
  {
    title: 'No ar',
    text: 'Domínio, hospedagem, Google e, se for app, a publicação na loja. Tudo configurado no seu nome.',
    shot: 'artesano-m1',
    caption: 'Artesano Sanduicheria',
    space: 'lg:h-[130px]',
  },
  {
    title: 'E depois do lançamento',
    text: 'Ajustes, novas funções e suporte. Quem fez o projeto continua a um WhatsApp de distância.',
    shot: 'pachelli-m1',
    caption: 'Pachelli Soluções',
    space: 'lg:h-[60px]',
  },
]

export function Process() {
  const rowRef = useRef<HTMLDivElement>(null)
  const reduced = useReducedMotion()
  const { scrollXProgress } = useScroll({ container: rowRef })

  const nudge = (dir: 1 | -1) => {
    const row = rowRef.current
    if (!row) return
    row.scrollBy({ left: dir * 312, behavior: reduced ? 'auto' : 'smooth' })
  }

  return (
    <section id="processo" className="scroll-mt-20 pb-24 md:pb-40">
      <div className="mx-auto max-w-[1440px] px-4 md:px-8">
        <Reveal className="flex items-end justify-between gap-6">
          <div>
            <h2 className="font-serif text-[2.5rem] font-light leading-[1] tracking-[-0.04em] text-fg md:text-[3.5rem]">
              Como trabalho
            </h2>
            <p className="mt-4 max-w-[48ch] text-[1.0625rem] leading-[1.6] text-fg">
              Do primeiro “oi” ao projeto publicado, sem intermediário e sem
              sumiço no meio do caminho.
            </p>
          </div>
          <div className="hidden gap-2 md:flex">
            <button
              type="button"
              onClick={() => nudge(-1)}
              aria-label="Voltar"
              className="grid size-12 cursor-pointer place-items-center bg-panel-2 text-fg transition-[background-color,transform] duration-200 hover:bg-paper-soft active:scale-95"
            >
              <ArrowLeft size={20} />
            </button>
            <button
              type="button"
              onClick={() => nudge(1)}
              aria-label="Avançar"
              className="grid size-12 cursor-pointer place-items-center bg-panel-2 text-fg transition-[background-color,transform] duration-200 hover:bg-paper-soft active:scale-95"
            >
              <ArrowRight size={20} />
            </button>
          </div>
        </Reveal>

        <div className="mt-8 h-1.5 bg-panel-2" aria-hidden>
          <motion.div
            className="h-full origin-left bg-fg"
            style={{ scaleX: scrollXProgress }}
          />
        </div>
      </div>

      <div className="mx-auto max-w-[1440px] px-4 md:px-8">
      <div
        ref={rowRef}
        className="no-scrollbar mt-10 flex snap-x snap-mandatory gap-4 overflow-x-auto md:gap-8"
        tabIndex={0}
        aria-label="Etapas do trabalho, role para o lado"
      >
        {moments.map((m, i) => (
          <motion.article
            key={m.title}
            className="w-[72vw] shrink-0 snap-start sm:w-[300px]"
            initial={reduced ? false : { opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-10% 0px' }}
            transition={{ delay: reduced ? 0 : i * 0.07, duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          >
            <h3 className="text-[1.25rem] font-medium leading-tight text-fg">{m.title}</h3>
            <p className="mt-2 text-[1.0625rem] leading-[1.55] text-fg">{m.text}</p>
            <div className={`h-8 ${i % 2 ? 'h-12' : 'h-8'} ${m.space}`} aria-hidden />
            <figure>
              <img
                src={`/projects/${m.shot}.jpg`}
                alt={`Tela do projeto ${m.caption}`}
                width={780}
                height={975}
                loading="lazy"
                className="aspect-[4/5] w-full object-cover object-top"
              />
              <figcaption className="mt-2 text-[0.9375rem] text-soft">{m.caption}</figcaption>
            </figure>
          </motion.article>
        ))}
      </div>
      </div>
    </section>
  )
}
