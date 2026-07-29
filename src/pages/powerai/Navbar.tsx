import { ChevronDown } from 'lucide-react'

const NAV_ITEMS = [
  { label: 'Features', hasDropdown: true },
  { label: 'Solutions', hasDropdown: false },
  { label: 'Plans', hasDropdown: false },
  { label: 'Learning', hasDropdown: true },
]

export default function Navbar() {
  return (
    <nav className="w-full py-5 px-8 flex items-center justify-between relative z-10">
      <div className="flex items-center">
        <span className="text-xl font-bold tracking-tight" style={{ color: 'hsl(var(--foreground))' }}>
          PowerAI
        </span>
      </div>

      <div className="hidden md:flex items-center gap-8">
        {NAV_ITEMS.map((item) => (
          <button
            key={item.label}
            className="flex items-center gap-1 text-sm font-medium transition-colors hover:opacity-70 cursor-pointer"
            style={{ color: 'hsl(var(--foreground) / 0.9)' }}
          >
            {item.label}
            {item.hasDropdown && <ChevronDown size={14} />}
          </button>
        ))}
      </div>

      <div>
        <button
          className="liquid-glass rounded-full px-4 py-2 text-sm font-medium transition-all hover:scale-105 cursor-pointer"
          style={{ color: 'hsl(var(--foreground))' }}
        >
          Sign Up
        </button>
      </div>

      {/* Divider */}
      <div
        className="absolute bottom-0 left-0 right-0 h-px mt-[3px]"
        style={{
          background: 'linear-gradient(to right, transparent, hsl(var(--foreground) / 0.2), transparent)',
        }}
      />
    </nav>
  )
}
