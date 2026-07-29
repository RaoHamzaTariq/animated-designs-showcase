import { useState } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import { Menu, X } from 'lucide-react'

const NAV_ITEMS = ['service', 'patient resources', 'about us', 'education center']

function FlowerLogo({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="#1a1a1a" xmlns="http://www.w3.org/2000/svg">
      <path d="M12 2C9.5 2 7.5 4 7.5 6.5C7.5 7.4 7.8 8.2 8.3 8.9C6.7 9.2 5.3 10.5 5 12.1C4.9 12 4.7 12 4.5 12C2.6 12 1 13.6 1 15.5C1 17.4 2.6 19 4.5 19C4.7 19 4.9 19 5.1 18.9C5.4 20.5 6.8 21.8 8.5 22C8.3 22.4 8.2 22.8 8.2 23.2C8.2 24.2 9 25 10 25C11 25 12 24.4 12.5 23.5C13 24.4 14 25 15 25C16 25 16.8 24.2 16.8 23.2C16.8 22.8 16.7 22.4 16.5 22C18.2 21.8 19.6 20.5 19.9 18.9C20.1 19 20.3 19 20.5 19C22.4 19 24 17.4 24 15.5C24 13.6 22.4 12 20.5 12C20.3 12 20.1 12 19.9 12.1C19.6 10.5 18.2 9.2 16.5 8.9C17 8.2 17.3 7.4 17.3 6.5C17.3 4 15.3 2 12.8 2H12Z" />
      <circle cx="12" cy="11" r="2.5" fill="white" />
    </svg>
  )
}

export default function Navbar() {
  const [open, setOpen] = useState(false)

  return (
    <nav className="fixed top-0 left-0 w-full z-50 py-6 md:py-10 bg-gradient-to-b from-[#f1f1f1]/80 to-transparent backdrop-blur-[2px]">
      <div className="grid grid-cols-12 max-w-7xl mx-auto px-8 md:px-16 lg:px-20">
        {/* Logo */}
        <div className="col-span-3 md:col-span-3 flex items-center gap-2">
          <FlowerLogo className="w-5 h-5" />
          <span className="text-sm font-display tracking-tight text-[#1a1a1a]">mėntality</span>
        </div>

        {/* Center nav */}
        <div className="hidden md:flex col-span-6 items-center justify-center gap-6 lg:gap-10">
          {NAV_ITEMS.map((item) => (
            <a
              key={item}
              href={`#${item.replace(/\s+/g, '-')}`}
              className="text-xs lowercase tracking-wide text-zinc-500 hover:text-[#1a1a1a] no-underline transition-colors"
            >
              {item}
            </a>
          ))}
        </div>

        {/* Right */}
        <div className="col-span-9 md:col-span-3 flex items-center justify-end gap-3">
          <a href="#find-help" className="hidden sm:inline text-xs lowercase tracking-wide text-zinc-500 hover:text-[#1a1a1a] no-underline transition-colors">
            find help
          </a>
          <button className="hidden sm:block bg-[#1a1a1a] text-white text-xs rounded-[6px] px-4 py-2 font-medium hover:opacity-90 transition-opacity cursor-pointer border-none">
            get started &rarr;
          </button>
          <button
            onClick={() => setOpen(!open)}
            className="md:hidden text-[#1a1a1a] cursor-pointer bg-transparent border-none p-1"
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
            className="md:hidden mx-4 mt-4 bg-white/90 backdrop-blur-md rounded-xl border border-black/[0.04] shadow-sm p-3"
          >
            {NAV_ITEMS.map((item) => (
              <a
                key={item}
                href={`#${item.replace(/\s+/g, '-')}`}
                className="block px-3 py-2.5 text-sm text-zinc-600 hover:text-[#1a1a1a] no-underline rounded-lg hover:bg-black/[0.02] transition-colors"
              >
                {item}
              </a>
            ))}
            <hr className="border-black/[0.04] my-2" />
            <a href="#find-help" className="block px-3 py-2.5 text-sm text-zinc-600 no-underline">find help</a>
            <button className="w-full mt-2 bg-[#1a1a1a] text-white text-sm rounded-[6px] px-4 py-2.5 font-medium cursor-pointer border-none">
              get started &rarr;
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  )
}
