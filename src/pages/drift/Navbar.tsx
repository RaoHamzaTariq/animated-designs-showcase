import { useState } from 'react'

const NAV_LINKS = ['Features', 'Drift AI', 'FAQ']

export default function Navbar() {
  const [open, setOpen] = useState(false)

  return (
    <div className="absolute top-6 left-1/2 -translate-x-1/2 z-50">
      <button
        onClick={() => setOpen(!open)}
        className="flex items-center gap-3 bg-white rounded-full shadow-lg px-5 py-3 cursor-pointer"
      >
        <span className="text-lg font-bold tracking-tight text-black">Drift.</span>
        <div className="relative w-5 h-5 flex items-center justify-center">
          <span
            className="absolute w-5 h-[1.5px] bg-black rounded-full"
            style={{
              transform: open ? 'rotate(45deg)' : 'rotate(0deg)',
              transition: 'transform 300ms cubic-bezier(0.77,0,0.175,1)',
            }}
          />
          <span
            className="absolute w-5 h-[1.5px] bg-black rounded-full"
            style={{
              transform: open ? 'rotate(-45deg)' : 'rotate(0deg)',
              transition: 'transform 300ms cubic-bezier(0.77,0,0.175,1)',
            }}
          />
        </div>
      </button>

      {open && (
        <div
          className="absolute top-full left-1/2 -translate-x-1/2 mt-3 bg-white rounded-2xl shadow-xl overflow-hidden min-w-[160px]"
          style={{
            animation: 'fadeInDown 0.2s ease-out',
          }}
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link}
              href={`#${link.toLowerCase().replace(/\s+/g, '-')}`}
              onClick={() => setOpen(false)}
              className="block px-6 py-3 text-sm font-medium text-black hover:bg-gray-50 transition-colors"
            >
              {link}
            </a>
          ))}
        </div>
      )}
    </div>
  )
}
