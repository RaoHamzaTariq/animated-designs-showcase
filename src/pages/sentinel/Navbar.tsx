import { Button } from '../../components/ui/button'

const NAV_LINKS = ['Services', 'About Us', 'Projects', 'Team', 'Contacts']

export default function Navbar() {
  return (
    <nav className="sentinel fixed top-0 left-0 right-0 z-50 flex justify-between items-center px-8 lg:px-16 py-5">
      <span className="text-foreground text-xl font-semibold tracking-tight">
        SENTINEL
      </span>

      <div className="hidden md:flex items-center gap-8">
        {NAV_LINKS.map((link) => (
          <a
            key={link}
            href={`#${link.toLowerCase().replace(/\s+/g, '-')}`}
            className="text-sm text-muted-foreground hover:text-foreground transition-colors uppercase tracking-widest"
          >
            {link}
          </a>
        ))}
      </div>

      <Button
        variant="navCta"
        size="lg"
        className="hidden md:inline-flex rounded-lg uppercase text-xs tracking-widest px-6"
      >
        Get Quote
      </Button>
    </nav>
  )
}
