const LOGOS = [
  { name: 'Vortex', letter: 'V' },
  { name: 'Nimbus', letter: 'N' },
  { name: 'Prysma', letter: 'P' },
  { name: 'Cirrus', letter: 'C' },
  { name: 'Kynder', letter: 'K' },
  { name: 'Halcyn', letter: 'H' },
]

export default function LogoMarquee() {
  return (
    <div className="w-full pb-10 relative z-10">
      <div className="max-w-5xl mx-auto flex items-center gap-12">
        {/* Left text */}
        <div className="shrink-0 hidden sm:block">
          <p className="text-sm font-medium leading-snug" style={{ color: 'hsl(var(--foreground) / 0.5)' }}>
            Relied on by brands<br />across the globe
          </p>
        </div>

        {/* Marquee */}
        <div className="flex-1 overflow-hidden">
          <div
            className="flex items-center gap-16"
            style={{
              animation: 'powerai-marquee 20s linear infinite',
              width: 'max-content',
            }}
          >
            {/* Duplicate for seamless loop */}
            {[...LOGOS, ...LOGOS].map((logo, i) => (
              <div key={`${logo.name}-${i}`} className="flex items-center gap-3 shrink-0">
                <div
                  className="liquid-glass w-24 h-24 rounded-lg flex items-center justify-center"
                  style={{ color: 'hsl(var(--foreground))' }}
                >
                  <span className="text-3xl font-bold">{logo.letter}</span>
                </div>
                <span className="text-base font-semibold" style={{ color: 'hsl(var(--foreground))' }}>
                  {logo.name}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
