import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'
import { waLink, WHATSAPP_DISPLAY } from '../data/site'

const ease = [0.22, 1, 0.36, 1] as const

export function Contact() {
  const ref = useRef<HTMLElement>(null)
  const reduced = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const imgScale = useTransform(scrollYProgress, [0, 1], [reduced ? 1 : 1.12, 1])

  const rise = (delay = 0) => ({
    initial: reduced ? false : ({ opacity: 0, y: 24 } as const),
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: '-10% 0px' },
    transition: { duration: 0.6, delay, ease },
  })

  return (
    <section
      id="contato"
      ref={ref}
      className="relative grid scroll-mt-20 overflow-hidden bg-bg md:min-h-[90svh] md:grid-cols-2"
    >
      <div className="relative h-[70svh] overflow-hidden md:absolute md:inset-y-0 md:left-0 md:h-auto md:w-[58%]">
        <motion.img
          src="/img/igreja-de-nossa-senhora-do-rosario-barbacena.jpg"
          alt="Igreja de Nossa Senhora do Rosário, em Barbacena, iluminada à noite"
          width={1200}
          height={1600}
          loading="lazy"
          style={{ scale: imgScale }}
          className="h-full w-full object-cover object-[50%_45%] brightness-[0.85]"
        />
      </div>

      <div className="relative flex items-end px-4 pt-12 pb-20 md:col-start-2 md:px-8 md:pb-[14svh]">
        <div className="max-w-[30rem]">
          <motion.h2
            className="font-serif text-[2.5rem] font-light leading-[1] tracking-[-0.04em] text-fg md:text-[clamp(2.75rem,3.6vw,3.5rem)]"
            {...rise()}
          >
            Tem um projeto em mente?
          </motion.h2>
          <motion.p className="mt-6 text-[1.0625rem] leading-[1.6] text-fg" {...rise(0.08)}>
            Conte em duas linhas o que você precisa. Eu respondo pelo WhatsApp
            com as perguntas certas, um prazo e um orçamento sem compromisso.
          </motion.p>
          <motion.div className="mt-8" {...rise(0.16)}>
            <a
              href={waLink('Olá, Lucas! Vim pelo seu portfólio e tenho um projeto em mente.')}
              target="_blank"
              rel="noopener noreferrer"
              className="flex h-14 items-center justify-center bg-bronze px-8 text-[1.0625rem] font-medium text-bg transition-[background-color,transform] duration-200 hover:bg-paper active:scale-[0.97] md:inline-flex"
            >
              Chamar no WhatsApp
            </a>
            <p className="mt-4 text-[1.0625rem] text-soft">
              WhatsApp <span className="text-fg tabular-nums">{WHATSAPP_DISPLAY}</span>
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
