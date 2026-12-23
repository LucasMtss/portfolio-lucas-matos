import { useEffect } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import { Navbar } from '../components/Navbar'
import { Footer } from '../components/Footer'
import { WhatsAppStub } from '../components/WhatsAppStub'

export function MainLayout() {
  const { pathname } = useLocation()

  // A new page starts at the top, or at the section its link names.
  useEffect(() => {
    const target = window.location.hash && document.getElementById(window.location.hash.slice(1))
    if (target) target.scrollIntoView({ behavior: 'instant' })
    else window.scrollTo({ top: 0, behavior: 'instant' })
  }, [pathname])

  return (
    <div className="room">
      <Navbar />
      {/* The page slides away to uncover the footer, which waits underneath. */}
      <div className="relative z-10 bg-bg">
        <Outlet />
      </div>
      <Footer />
      <WhatsAppStub />
    </div>
  )
}
