import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { MessageCircle } from 'lucide-react'
import { useEffect, useState } from 'react'
import { waLink } from '../data/site'

/**
 * What the hero card leaves behind: once the first screen has scrolled away,
 * a ticket-sized stub stays in the bottom-right corner with the one action.
 */
export function WhatsAppStub() {
  const [show, setShow] = useState(false)
  const reduced = useReducedMotion()

  useEffect(() => {
    const onScroll = () => {
      const past = window.scrollY > window.innerHeight * 0.75
      const nearEnd =
        window.innerHeight + window.scrollY >
        document.documentElement.scrollHeight - window.innerHeight * 0.9
      setShow(past && !nearEnd)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])

  return (
    <AnimatePresence>
      {show && (
        <motion.a
          href={waLink('Olá, Lucas! Vim pelo seu portfólio e quero um orçamento.')}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chamar Lucas no WhatsApp"
          className="group fixed right-4 bottom-4 z-40 flex items-center gap-3 bg-panel-2 py-2 pl-3 pr-2 text-fg md:bottom-6 md:right-8"
          initial={reduced ? { opacity: 0 } : { opacity: 0, y: 24, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={reduced ? { opacity: 0 } : { opacity: 0, y: 24, scale: 0.9 }}
          transition={{ type: 'spring', stiffness: 380, damping: 30 }}
          whileTap={reduced ? undefined : { scale: 0.96 }}
        >
          <span className="hidden text-[0.9375rem] leading-tight sm:block">
            Lucas Matos
            <span className="block text-soft">Orçamento sem compromisso</span>
          </span>
          <span className="inline-flex h-11 items-center gap-2 bg-bronze px-4 font-medium text-bg transition-colors duration-200 group-hover:bg-paper">
            <MessageCircle size={18} aria-hidden />
            WhatsApp
          </span>
        </motion.a>
      )}
    </AnimatePresence>
  )
}
