import { Outlet } from 'react-router-dom'
import { Navbar } from '../components/Navbar'
import { Footer } from '../components/Footer'
import { WhatsAppStub } from '../components/WhatsAppStub'

export function MainLayout() {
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
