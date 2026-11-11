import { motion, useReducedMotion } from 'framer-motion'
import { site } from '../data/site'
import { GithubIcon, LinkedinIcon } from './icons'

const ease = [0.22, 1, 0.36, 1] as const

export function About() {
  const reduced = useReducedMotion()

  const rise = (delay = 0) => ({
    initial: reduced ? false : ({ opacity: 0, y: 32 } as const),
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: '-12% 0px' },
    transition: { duration: 0.6, delay, ease },
  })

  return (
    <section id="sobre" className="scroll-mt-20 px-4 pb-24 md:px-8 md:pb-40">
      <div className="mx-auto grid max-w-[1376px] gap-x-6 gap-y-16 lg:grid-cols-12 lg:gap-y-24">
        {/* who */}
        <div className="flex flex-col justify-between gap-8 lg:col-span-6">
          <motion.h2
            className="font-serif text-[clamp(3.5rem,17vw,5rem)] font-light leading-[0.88] tracking-[-0.05em] text-fg lg:text-[clamp(5rem,8.4vw,8.5rem)]"
            {...rise()}
          >
            Lucas
            <br />
            Matos
          </motion.h2>
          <motion.div {...rise(0.08)}>
            <p className="max-w-[40ch] text-[1.25rem] leading-[1.5] text-fg">
              Quem faz o seu projeto é quem conversa com você. Sem agência no
              meio, sem repasse.
            </p>
            <p className="mt-4 max-w-[48ch] text-[1.0625rem] leading-[1.6] text-fg">
              Sou desenvolvedor web e mobile. Trabalho com React, TypeScript e
              Node no dia a dia, hoje também na {site.company}. Nos projetos
              freelance cuido de tudo: design, código, publicação e suporte.
            </p>
            <ul className="mt-5 flex max-w-[52ch] flex-wrap gap-x-4 gap-y-1 text-[1.0625rem] text-soft">
              {site.about.skills.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ul>
          </motion.div>
        </div>

        <motion.figure className="lg:col-span-4 lg:col-start-9" {...rise(0.12)}>
          <img
            src={site.avatar}
            alt="Foto de Lucas Matos"
            width={900}
            height={822}
            loading="lazy"
            className="aspect-[4/5] w-[72%] object-cover object-top sm:w-[56%] lg:w-full"
          />
          <figcaption className="mt-3 text-[0.9375rem] text-soft">
            Lucas Matos, desenvolvedor web e mobile
          </figcaption>
        </motion.figure>

        {/* where */}
        <motion.figure className="lg:col-span-7" {...rise()}>
          <img
            src="/img/vista-geral-e-ruas-de-barbacena-julho.jpg"
            alt="Rua de Barbacena, Minas Gerais, com casas e carros estacionados"
            width={1600}
            height={1200}
            loading="lazy"
            className="aspect-[16/10] w-full object-cover brightness-[0.8] contrast-[1.05]"
          />
          <figcaption className="mt-4">
            <h3 className="text-[1.25rem] font-medium text-fg">Barbacena, MG</h3>
            <p className="mt-2 max-w-[48ch] text-[1.0625rem] leading-[1.6] text-fg">
              Trabalho daqui para qualquer cidade. Reunião por chamada de
              vídeo, conversa pelo WhatsApp, e café presencial quando o cliente
              é vizinho.
            </p>
          </figcaption>
        </motion.figure>

        {/* what else */}
        <motion.figure className="self-end lg:col-span-5" {...rise(0.1)}>
          <img
            src="/projects/logicjigsaw-d3.jpg"
            alt="Telas do jogo Logic Jigsaw"
            width={1440}
            height={900}
            loading="lazy"
            className="aspect-[16/10] w-full object-cover object-top brightness-[0.9]"
          />
          <figcaption className="mt-4">
            <h3 className="text-[1.25rem] font-medium text-fg">Produtos próprios</h3>
            <p className="mt-2 max-w-[48ch] text-[1.0625rem] leading-[1.6] text-fg">
              Além dos clientes, mantenho produtos meus no ar, como o MarcaHora
              e o Logic Jigsaw. O que aprendo com eles vai para o seu projeto.
            </p>
            <p className="mt-4 flex flex-wrap gap-6 text-[1.0625rem]">
              <a
                href={site.social.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-fg transition-colors duration-200 hover:text-bronze"
              >
                <GithubIcon size={18} aria-hidden />
                {site.stats.publicRepos} repositórios no GitHub
              </a>
              <a
                href={site.social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-fg transition-colors duration-200 hover:text-bronze"
              >
                <LinkedinIcon size={18} aria-hidden />
                LinkedIn
              </a>
            </p>
          </figcaption>
        </motion.figure>
      </div>
    </section>
  )
}
