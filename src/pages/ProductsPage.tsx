import { AnimatePresence, motion, useMotionValue, useReducedMotion, useSpring } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { useEffect, useState, type PointerEvent } from 'react'
import { Reveal } from '../components/Reveal'
import { allProducts, moreProducts, productGroups, type Product } from '../data/products'
import { waLink } from '../data/site'

const outside = { target: '_blank', rel: 'noopener noreferrer' } as const

export function ProductsPage() {
  useEffect(() => {
    const before = document.title
    document.title = 'Produtos · Lucas Matos'
    return () => {
      document.title = before
    }
  }, [])

  return (
    <main className="px-4 pt-28 pb-24 md:px-8 md:pt-36 md:pb-40">
      <div className="mx-auto max-w-[1376px]">
        <Index />

        {productGroups.map((g) => (
          <section key={g.id} id={g.id} className="scroll-mt-24 pt-24 md:pt-36" aria-labelledby={`${g.id}-t`}>
            <Reveal>
              <h2
                id={`${g.id}-t`}
                className="font-serif text-[2.5rem] font-light leading-[1] tracking-[-0.04em] text-fg md:text-[3.5rem]"
              >
                {g.title}
              </h2>
              <p className="mt-4 max-w-[48ch] text-[1.0625rem] leading-[1.6] text-soft">{g.note}</p>
            </Reveal>
            {g.items.length > 2 ? (
              <>
                <Lead product={g.items[0]} />
                <ul className="mt-14 grid gap-x-6 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
                  {g.items.slice(1).map((p, i) => (
                    <Card key={p.id} product={p} delay={(i % 3) * 0.06} />
                  ))}
                </ul>
              </>
            ) : (
              <ul className="mt-10 grid gap-x-6 gap-y-14 md:grid-cols-2">
                {g.items.map((p, i) => (
                  <Card key={p.id} product={p} delay={i * 0.06} />
                ))}
              </ul>
            )}
          </section>
        ))}

        <section className="pt-24 md:pt-36">
          <Reveal>
            <h2 className="font-serif text-[1.75rem] font-light leading-tight tracking-[-0.03em] text-fg">
              Também no ar
            </h2>
            <ul className="mt-6 grid gap-x-10 sm:grid-cols-2 lg:grid-cols-4">
              {moreProducts.map((p) => (
                <li key={p.name}>
                  <a href={p.url} {...outside} className="group block py-3">
                    <span className="block text-[1.0625rem] text-fg transition-colors duration-200 group-hover:text-bronze">
                      {p.name}
                    </span>
                    <span className="block text-[0.9375rem] text-soft">{p.line}</span>
                  </a>
                </li>
              ))}
            </ul>
          </Reveal>
        </section>

        <Reveal className="mt-24 bg-panel-2 px-5 py-10 md:mt-36 md:px-12 md:py-16">
          <h2 className="max-w-[20ch] font-serif text-[2.5rem] font-light leading-[1.02] tracking-[-0.04em] text-fg md:text-[3.5rem]">
            Precisa de um só seu?
          </h2>
          <p className="mt-5 max-w-[52ch] text-[1.0625rem] leading-[1.6] text-fg">
            Posso adaptar um destes produtos ao seu negócio ou criar um do zero.
            Me conte o que você precisa.
          </p>
          <a
            href={waLink('Olá, Lucas! Vi a página de produtos e quero conversar sobre um projeto.')}
            {...outside}
            className="mt-8 inline-flex min-h-12 items-center bg-bronze px-6 py-3 text-[1.0625rem] font-medium text-bg transition-[background-color,transform] duration-200 hover:bg-paper active:scale-[0.97]"
          >
            Conversar no WhatsApp
          </a>
        </Reveal>
      </div>
    </main>
  )
}

/** Every product name set as one running text; hovering a name shows its screen beside the pointer. */
function Index() {
  const [shown, setShown] = useState<Product | null>(null)
  const reduced = useReducedMotion()
  const px = useMotionValue(0)
  const py = useMotionValue(0)
  const x = useSpring(px, { stiffness: 320, damping: 34 })
  const y = useSpring(py, { stiffness: 320, damping: 34 })

  const track = (e: PointerEvent, jump = false) => {
    if (e.pointerType !== 'mouse') return
    // Keep the 320×200 preview inside the window, below the pointer when there is room.
    const nx = Math.min(e.clientX + 24, window.innerWidth - 344)
    const ny = e.clientY + 240 > window.innerHeight ? e.clientY - 224 : e.clientY + 28
    px.set(nx)
    py.set(ny)
    if (jump || reduced) {
      x.jump(nx)
      y.jump(ny)
    }
  }

  return (
    <header>
      <Reveal>
        <h1 className="font-serif text-[clamp(3.5rem,11vw,8.5rem)] font-light leading-[0.9] tracking-[-0.05em] text-fg">
          Produtos
        </h1>
        <p className="mt-6 max-w-[46ch] text-[1.25rem] leading-[1.5] text-fg">
          Tudo o que criei e mantenho no ar, em um lugar só. Escolha um nome
          para ir direto a ele.
        </p>
      </Reveal>
      <Reveal delay={0.08}>
        <ul
          className="mt-10 flex flex-wrap gap-x-[0.9em] gap-y-1 font-serif text-[1.75rem] font-light leading-[1.3] tracking-[-0.03em] md:mt-14 md:text-[2.5rem]"
          onPointerMove={(e) => track(e)}
          onPointerLeave={() => setShown(null)}
        >
          {allProducts.map((p) => (
            <li key={p.id}>
              <a
                href={`#${p.id}`}
                onPointerEnter={(e) => {
                  if (e.pointerType !== 'mouse') return
                  if (!shown) track(e, true)
                  setShown(p)
                }}
                onClick={() => setShown(null)}
                className={`transition-colors duration-200 hover:text-bronze ${
                  shown && shown.id !== p.id ? 'text-soft/50' : 'text-fg'
                }`}
              >
                {p.name}
              </a>
            </li>
          ))}
        </ul>
      </Reveal>
      <AnimatePresence>
        {shown && (
          <motion.div
            className="pointer-events-none fixed top-0 left-0 z-40 w-[320px] overflow-hidden"
            style={{ x, y }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.15 }}
            aria-hidden
          >
            <img
              src={`/projects/${shown.id}-d1.jpg`}
              alt=""
              width={1440}
              height={900}
              className="aspect-[16/10] w-full object-cover object-top"
            />
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}

/** Desktop screen with the phone screen standing in its corner. */
function Screens({ product, eager }: { product: Product; eager?: boolean }) {
  return (
    <div className="relative overflow-hidden bg-panel-2 pr-[9%] pt-[6%]">
      <img
        src={`/projects/${product.id}-d1.jpg`}
        alt={`${product.name} no computador`}
        width={1440}
        height={900}
        loading={eager ? undefined : 'lazy'}
        className="aspect-[16/10] w-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.02] motion-reduce:transform-none"
      />
      <img
        src={`/projects/${product.id}-m1.jpg`}
        alt={`${product.name} no celular`}
        width={780}
        height={1688}
        loading={eager ? undefined : 'lazy'}
        className="absolute right-[3%] bottom-0 aspect-[9/16] w-[22%] rounded-t-[8px] object-cover object-top outline-4 outline-panel-2 transition-transform duration-500 ease-out group-hover:-translate-y-2 motion-reduce:transform-none"
      />
    </div>
  )
}

function Actions({ product }: { product: Product }) {
  return (
    <p className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-[1.0625rem]">
      <a
        href={product.url}
        {...outside}
        className="inline-flex items-center gap-1.5 py-1 text-bronze underline decoration-1 underline-offset-[6px] transition-colors duration-200 hover:text-paper"
      >
        {product.action}
        <ArrowUpRight size={17} aria-hidden />
      </a>
      {product.extra && (
        <a
          href={product.extra.url}
          {...outside}
          className="py-1 text-fg underline decoration-1 underline-offset-[6px] transition-colors duration-200 hover:text-bronze"
        >
          {product.extra.label}
        </a>
      )}
    </p>
  )
}

function Lead({ product }: { product: Product }) {
  return (
    <Reveal className="mt-10">
      <article
        id={product.id}
        className="group grid scroll-mt-32 gap-x-6 gap-y-6 lg:grid-cols-12 lg:items-end"
      >
        <a href={product.url} {...outside} tabIndex={-1} aria-hidden className="block lg:col-span-8">
          <Screens product={product} />
        </a>
        <div className="lg:col-span-4 lg:pl-4">
          <h3 className="font-serif text-[2.5rem] font-light leading-[1] tracking-[-0.04em] text-fg">
            {product.name}
          </h3>
          <p className="mt-3 text-[1.25rem] leading-snug text-fg">{product.line}</p>
          <p className="mt-4 max-w-[52ch] text-[1.0625rem] leading-[1.6] text-fg">{product.text}</p>
          <p className="mt-3 text-[0.9375rem] text-soft">{product.runs}</p>
          <Actions product={product} />
        </div>
      </article>
    </Reveal>
  )
}

function Card({ product, delay }: { product: Product; delay: number }) {
  return (
    <li id={product.id} className="scroll-mt-24">
      <Reveal delay={delay}>
        <article className="group">
          <a href={product.url} {...outside} tabIndex={-1} aria-hidden className="block">
            <Screens product={product} />
          </a>
          <h3 className="mt-5 text-[1.25rem] font-medium leading-tight text-fg">{product.name}</h3>
          <p className="mt-1 text-[1.0625rem] text-soft">{product.line}</p>
          <p className="mt-3 max-w-[52ch] text-[1.0625rem] leading-[1.55] text-fg">{product.text}</p>
          <p className="mt-3 text-[0.9375rem] text-soft">{product.runs}</p>
          <Actions product={product} />
        </article>
      </Reveal>
    </li>
  )
}
