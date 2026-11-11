import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ArrowUpRight, Check, Send } from 'lucide-react'
import {
  useCallback,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react'
import {
  businessKinds,
  services,
  site,
  waLink,
  type Service,
  type ServiceId,
} from '../data/site'
import { Reveal } from './Reveal'

const article: Record<ServiceId, string> = {
  site: 'um site',
  sistema: 'um sistema',
  automacao: 'uma automação',
  app: 'um app',
}

type NoteKey = ServiceId | 'pieces' | 'send'

/** Which side of the panel each note sits on, and which control it explains. */
const left: NoteKey[] = ['site', 'automacao', 'pieces']
const right: NoteKey[] = ['sistema', 'app', 'send']

export function Services() {
  const reduced = useReducedMotion()
  const [serviceId, setServiceId] = useState<ServiceId>('site')
  const [business, setBusiness] = useState<string>(businessKinds[0])
  const [picked, setPicked] = useState<Record<ServiceId, string[]>>({
    site: ['Botão de WhatsApp', 'Aparecer no Google'],
    sistema: ['Agendamento online', 'Painel administrativo'],
    automacao: ['Mensagens no WhatsApp'],
    app: ['Android', 'iPhone'],
  })
  const [name, setName] = useState('')
  const [focus, setFocus] = useState<NoteKey | null>(null)

  const service = services.find((s) => s.id === serviceId)!
  const pieces = picked[serviceId]

  const togglePiece = (piece: string) =>
    setPicked((prev) => {
      const list = prev[serviceId]
      return {
        ...prev,
        [serviceId]: list.includes(piece)
          ? list.filter((p) => p !== piece)
          : [...list, piece],
      }
    })

  const message = useMemo(() => {
    const who = name.trim() ? ` Sou ${name.trim()}.` : ''
    const forWhom =
      business === 'Outro' ? '' : ` para ${business.toLowerCase()}`
    const lines = [
      `Olá, Lucas!${who} Quero ${article[serviceId]}${forWhom}.`,
    ]
    if (pieces.length) {
      lines.push('', 'O que preciso:', ...pieces.map((p) => `• ${p}`))
    }
    lines.push('', 'Pode me passar um orçamento?')
    return lines.join('\n')
  }, [name, business, serviceId, pieces])

  /* ---- margin notes level with the control they explain ---- */
  const stageRef = useRef<HTMLDivElement>(null)
  const targets = useRef<Partial<Record<NoteKey, HTMLElement | null>>>({})
  const notes = useRef<Partial<Record<NoteKey, HTMLElement | null>>>({})
  const [tops, setTops] = useState<Partial<Record<NoteKey, number>>>({})

  const place = useCallback(() => {
    const stage = stageRef.current
    if (!stage || window.innerWidth < 1024) return
    const base = stage.getBoundingClientRect().top
    const next: Partial<Record<NoteKey, number>> = {}
    for (const side of [left, right]) {
      let floor = 72 // leave room for the heading
      for (const key of side) {
        const t = targets.current[key]
        const n = notes.current[key]
        if (!t || !n) continue
        const top = Math.max(t.getBoundingClientRect().top - base, floor)
        next[key] = Math.round(top)
        floor = top + n.offsetHeight + 24
      }
    }
    setTops((prev) => (JSON.stringify(prev) === JSON.stringify(next) ? prev : next))
  }, [])

  useLayoutEffect(() => {
    place()
    const ro = new ResizeObserver(place)
    if (stageRef.current) ro.observe(stageRef.current)
    window.addEventListener('resize', place)
    // The panel rises into place as it is revealed; re-measure while scrolling.
    let frame = 0
    const onScroll = () => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(place)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      ro.disconnect()
      cancelAnimationFrame(frame)
      window.removeEventListener('resize', place)
      window.removeEventListener('scroll', onScroll)
    }
  }, [place])

  const noteProps = (key: NoteKey) => ({
    ref: (el: HTMLElement | null) => {
      notes.current[key] = el
    },
    onMouseEnter: () => setFocus(key),
    onMouseLeave: () => setFocus(null),
    onFocus: () => setFocus(key),
    onBlur: () => setFocus(null),
    style: tops[key] !== undefined ? { top: tops[key] } : undefined,
  })

  const renderNote = (key: NoteKey, align: 'left' | 'right') => {
    const cls = `lg:absolute lg:w-[24ch] ${
      align === 'left' ? 'lg:right-0 lg:text-right' : 'lg:left-0'
    }`
    if (key === 'pieces') {
      return (
        <Note key={key} className={`hidden lg:block ${cls}`} {...noteProps(key)} title="Peças do projeto">
          Marque o que o projeto precisa. Cada peça entra na mensagem, e o
          orçamento já começa certo.
        </Note>
      )
    }
    if (key === 'send') {
      return (
        <Note key={key} className={`hidden lg:block ${cls}`} {...noteProps(key)} title="Direto no meu WhatsApp">
          A mensagem abre pronta no seu WhatsApp. Você revisa, envia, e a
          conversa é direto comigo.
        </Note>
      )
    }
    const s = services.find((x) => x.id === key)!
    return (
      <ServiceNote
        key={key}
        service={s}
        active={serviceId === s.id}
        onPick={() => setServiceId(s.id)}
        className={cls}
        align={align}
        {...noteProps(key)}
      />
    )
  }

  return (
    <section
      id="servicos"
      className="scroll-mt-20 px-4 pt-28 pb-24 md:px-8 md:pt-40 md:pb-40"
    >
      <div className="mx-auto max-w-[1376px]">
        {/* phone + tablet heading */}
        <Reveal className="lg:hidden">
          <h2 className="font-serif text-[2.5rem] font-light leading-[1] tracking-[-0.04em] text-fg md:text-[3.5rem]">
            O que eu faço
          </h2>
          <p className="mt-4 max-w-[46ch] text-[1.0625rem] leading-[1.6] text-fg">
            Quatro serviços, uma pessoa do começo ao fim. Escolha um e monte seu
            pedido de orçamento no painel.
          </p>
        </Reveal>

        <div
          ref={stageRef}
          className="mt-12 grid gap-12 lg:mt-0 lg:grid-cols-12 lg:gap-6"
        >
          {/* left margin */}
          <div className="relative order-1 grid gap-10 sm:grid-cols-2 lg:order-none lg:col-span-4 lg:block">
            <Reveal className="hidden lg:block lg:text-right">
              <h2 className="font-serif text-[clamp(2.5rem,3.6vw,3.5rem)] font-light leading-[1] tracking-[-0.04em] text-fg">
                O que eu faço
              </h2>
            </Reveal>
            {left.map((k) => renderNote(k, 'left'))}
          </div>

          {/* the panel: the live thing */}
          <Reveal className="order-3 lg:order-none lg:col-span-4" delay={0.08}>
            <div
              data-ui
              className="mx-auto w-full max-w-[420px] overflow-hidden rounded-[18px] bg-panel text-fg"
            >
              <header className="flex items-center gap-3 bg-panel-2 px-4 py-3">
                <img
                  src="/img/lucas-matos-face.jpg"
                  alt=""
                  width={40}
                  height={40}
                  className="size-10 rounded-full object-cover"
                />
                <div className="leading-tight">
                  <p className="text-[1.0625rem] font-medium">Lucas Matos</p>
                  <p className="text-[0.9375rem] text-soft">
                    Monte seu pedido de orçamento
                  </p>
                </div>
              </header>

              <div className="space-y-6 px-4 pt-5 pb-4">
                <fieldset>
                  <legend className="mb-2 text-[0.9375rem] text-soft">
                    O que você precisa?
                  </legend>
                  <div role="radiogroup" className="space-y-1.5">
                    {services.map((s) => (
                      <PanelRow
                        key={s.id}
                        ref={(el) => {
                          targets.current[s.id] = el
                        }}
                        service={s}
                        selected={serviceId === s.id}
                        hinted={focus === s.id}
                        onSelect={() => setServiceId(s.id)}
                      />
                    ))}
                  </div>
                </fieldset>

                <fieldset>
                  <legend className="mb-2 text-[0.9375rem] text-soft">
                    Para qual negócio?
                  </legend>
                  <div className="flex flex-wrap gap-1.5">
                    {businessKinds.map((b) => (
                      <Chip
                        key={b}
                        on={business === b}
                        onClick={() => setBusiness(b)}
                      >
                        {b}
                      </Chip>
                    ))}
                  </div>
                </fieldset>

                <fieldset
                  ref={(el) => {
                    targets.current.pieces = el
                  }}
                  className={`-mx-2 rounded-xl px-2 py-1 transition-colors duration-300 ${
                    focus === 'pieces' ? 'bg-panel-2' : ''
                  }`}
                >
                  <legend className="mb-2 px-0 text-[0.9375rem] text-soft">
                    Peças do projeto
                  </legend>
                  <AnimatePresence mode="popLayout" initial={false}>
                    <motion.div
                      key={serviceId}
                      className="flex flex-wrap gap-1.5"
                      initial={reduced ? false : { opacity: 0, x: 24 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={reduced ? undefined : { opacity: 0, x: -24 }}
                      transition={{ duration: 0.25 }}
                    >
                      {service.pieces.map((p) => (
                        <Chip
                          key={p}
                          on={pieces.includes(p)}
                          onClick={() => togglePiece(p)}
                          check
                        >
                          {p}
                        </Chip>
                      ))}
                    </motion.div>
                  </AnimatePresence>
                </fieldset>

                <label className="block">
                  <span className="mb-2 block text-[0.9375rem] text-soft">
                    Seu nome
                  </span>
                  <input
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Opcional"
                    autoComplete="given-name"
                    className="h-11 w-full rounded-lg border border-panel-2 bg-bg px-3 text-[1.0625rem] text-fg placeholder:text-soft focus:border-bronze focus:outline-none"
                  />
                </label>
              </div>

              {/* the message, assembling itself */}
              <div
                ref={(el) => {
                  targets.current.send = el
                }}
                className="bg-bg/60 px-4 pt-4 pb-4"
              >
                <motion.div
                  layout={!reduced}
                  className={`ml-auto w-[88%] rounded-xl rounded-tr-sm bg-panel-2 px-3.5 py-3 text-[0.9375rem] leading-[1.45] transition-colors duration-300 ${
                    focus === 'send' ? 'ring-1 ring-bronze' : ''
                  }`}
                  aria-live="polite"
                >
                  <Message text={message} reduced={!!reduced} />
                </motion.div>
                <a
                  href={waLink(message)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 flex h-13 items-center justify-center gap-2 rounded-lg bg-bronze text-[1.0625rem] font-medium text-bg transition-[background-color,transform] duration-200 hover:bg-paper active:scale-[0.98]"
                >
                  <Send size={18} aria-hidden />
                  Enviar no WhatsApp
                </a>
              </div>
            </div>
          </Reveal>

          {/* right margin */}
          <div className="relative order-2 -mt-2 grid gap-10 sm:grid-cols-2 lg:order-none lg:mt-0 lg:col-span-4 lg:block">
            {right.map((k) => renderNote(k, 'right'))}
          </div>
        </div>
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------ */

type NoteDomProps = {
  ref: (el: HTMLElement | null) => void
  onMouseEnter: () => void
  onMouseLeave: () => void
  onFocus: () => void
  onBlur: () => void
  style?: React.CSSProperties
}

function Note({
  title,
  children,
  className,
  ref,
  style,
  ...rest
}: NoteDomProps & { title: string; children: ReactNode; className: string }) {
  return (
    <div ref={ref} style={style} {...rest} className={`${className} transition-[top] duration-300`}>
      <Reveal>
        <h3 className="text-[1.25rem] font-medium leading-tight text-fg">{title}</h3>
        <p className="mt-1.5 text-[1.0625rem] leading-[1.5] text-soft">{children}</p>
      </Reveal>
    </div>
  )
}

function ServiceNote({
  service,
  active,
  onPick,
  className,
  align,
  ref,
  style,
  ...rest
}: NoteDomProps & {
  service: Service
  active: boolean
  onPick: () => void
  className: string
  align: 'left' | 'right'
}) {
  return (
    <div ref={ref} style={style} className={`${className} transition-[top] duration-300`} {...rest}>
      <Reveal>
        <h3>
          <button
            type="button"
            onClick={onPick}
            aria-pressed={active}
            className={`group inline-flex cursor-pointer items-baseline gap-2 font-serif text-[1.75rem] font-light leading-tight tracking-[-0.03em] transition-colors duration-200 hover:text-bronze ${
              active ? 'text-bronze' : 'text-fg'
            } ${align === 'left' ? 'lg:flex-row-reverse' : ''}`}
          >
            {service.name}
          </button>
        </h3>
        <p className="mt-1.5 text-[1.0625rem] leading-[1.5] text-fg">{service.note}</p>
        <p className="mt-1 text-[0.9375rem] leading-[1.5] text-soft">
          Ex.: {service.examples}
        </p>
        <a
          href={waLink(service.ask)}
          target="_blank"
          rel="noopener noreferrer"
          className={`group mt-2 inline-flex items-center gap-1 text-[0.9375rem] text-bronze transition-colors duration-200 hover:text-paper ${
            align === 'left' ? 'lg:flex-row-reverse' : ''
          }`}
        >
          Orçamento de {service.name.toLowerCase()}
          <ArrowUpRight
            size={15}
            className="transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            aria-hidden
          />
        </a>
      </Reveal>
    </div>
  )
}

function PanelRow({
  service,
  selected,
  hinted,
  onSelect,
  ref,
}: {
  service: Service
  selected: boolean
  hinted: boolean
  onSelect: () => void
  ref: (el: HTMLButtonElement | null) => void
}) {
  return (
    <button
      ref={ref}
      type="button"
      role="radio"
      aria-checked={selected}
      onClick={onSelect}
      className={`flex w-full cursor-pointer items-center gap-3 rounded-xl px-3 py-2.5 text-left transition-colors duration-200 ${
        selected
          ? 'bg-panel-2'
          : hinted
            ? 'bg-panel-2/60'
            : 'hover:bg-panel-2/60'
      }`}
    >
      <span
        className={`grid size-5 shrink-0 place-items-center rounded-full border-2 transition-colors duration-200 ${
          selected ? 'border-bronze bg-bronze' : 'border-soft'
        }`}
        aria-hidden
      >
        {selected && <span className="size-2 rounded-full bg-bg" />}
      </span>
      <span className="leading-tight">
        <span className="block text-[1.0625rem] font-medium">{service.name}</span>
        <span className="block text-[0.9375rem] text-soft">{service.short}</span>
      </span>
    </button>
  )
}

function Chip({
  on,
  onClick,
  check,
  children,
}: {
  on: boolean
  onClick: () => void
  check?: boolean
  children: ReactNode
}) {
  return (
    <motion.button
      type="button"
      aria-pressed={on}
      onClick={onClick}
      whileTap={{ scale: 0.94 }}
      className={`inline-flex min-h-9 cursor-pointer items-center gap-1.5 rounded-lg px-3 py-1.5 text-[0.9375rem] transition-colors duration-200 ${
        on ? 'bg-bronze text-bg' : 'bg-panel-2 text-fg hover:bg-paper-soft'
      }`}
    >
      {check && on && <Check size={14} aria-hidden />}
      {children}
    </motion.button>
  )
}

function Message({ text, reduced }: { text: string; reduced: boolean }) {
  const lines = text.split('\n')
  return (
    <div>
      <AnimatePresence initial={false} mode="popLayout">
        {lines.map((line, i) =>
          line === '' ? (
            <motion.div layout={!reduced} key={`gap-${lines.slice(0, i).filter((l) => l === '').length}`} className="h-2" />
          ) : (
            <motion.p
              key={i === 0 ? 'greeting' : line}
              layout={!reduced}
              initial={reduced ? false : { opacity: 0, x: 16 }}
              animate={{ opacity: 1, x: 0 }}
              exit={reduced ? undefined : { opacity: 0, transition: { duration: 0.12 } }}
              transition={{ type: 'spring', stiffness: 500, damping: 34 }}
            >
              {line}
            </motion.p>
          ),
        )}
      </AnimatePresence>
    </div>
  )
}
