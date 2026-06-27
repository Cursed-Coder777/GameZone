const footerLinks = [
  {
    heading: "Explore",
    links: [
      { label: "Article", href: "https://tympanus.net/codrops/?p=74333" },
      { label: "All Demos", href: "https://tympanus.net/codrops/demos/" },
      { label: "Tutorials", href: "https://tympanus.net/codrops/category/tutorials/" },
      { label: "Blog", href: "https://tympanus.net/codrops/category/articles/" },
    ],
  },
  {
    heading: "Related",
    links: [
      { label: "On-Scroll Columns", href: "https://tympanus.net/Development/OnScrollColumnsRows/" },
      { label: "3D Grid", href: "http://tympanus.net/Development/Scroll3DGrid/" },
      { label: "SVG Filter", href: "http://tympanus.net/Development/OnScrollFilter/" },
      { label: "Pixel Gooey", href: "https://tympanus.net/Development/PixelGooeyTooltip" },
    ],
  },
  {
    heading: "Social",
    links: [
      { label: "Twitter / X", href: "https://twitter.com/codrops" },
      { label: "GitHub", href: "https://github.com/codrops" },
      { label: "CodePen", href: "https://codepen.io/codrops" },
      { label: "Dribbble", href: "https://dribbble.com/codrops" },
    ],
  },
  {
    heading: "More",
    links: [
      { label: "About", href: "https://tympanus.net/codrops/about/" },
      { label: "Contact", href: "https://tympanus.net/codrops/contact/" },
      { label: "Privacy", href: "https://tympanus.net/codrops/privacy-policy/" },
      { label: "RSS Feed", href: "https://tympanus.net/codrops/feed/" },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="relative mt-[40vh] pt-32 pb-16 text-center overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-[var(--color-bg)] via-[var(--color-bg-alt)]/30 to-[var(--color-bg)] pointer-events-none" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-16 bg-gradient-to-b from-transparent to-white/20" />

      <div className="relative z-10 max-w-5xl mx-auto px-6">
        <div className="mb-16">
          <p className="font-[AlphaLyrae,sans-serif] text-4xl sm:text-5xl uppercase leading-none mb-4 tracking-wide">
            <span className="inline-block transition-all duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)] hover:scale-110 hover:[text-shadow:0_0_40px_rgba(255,255,255,0.6)]">
              Xtynct
            </span>
          </p>
          <p className="font-[Tenon,sans-serif] text-xs uppercase tracking-[0.3em] text-white/30">
            On-Scroll Shape Morph &mdash; A Codrops Demo
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-10 text-left mb-16">
          {footerLinks.map((group) => (
            <div key={group.heading}>
              <h3 className="font-[Tenon,sans-serif] text-xs uppercase tracking-widest text-white/50 mb-5">
                {group.heading}
              </h3>
              <ul className="space-y-3">
                {group.links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group relative inline-block font-[Tenon,sans-serif] text-sm text-white/60 transition-colors duration-300 hover:text-white"
                    >
                      {link.label}
                      <span className="absolute -bottom-px left-0 h-px w-full bg-white origin-left scale-x-0 transition-transform duration-300 ease-out group-hover:scale-x-100" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="relative pt-10">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-24 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" />
          <div className="flex flex-wrap justify-center gap-x-8 gap-y-2 font-[Tenon,sans-serif] text-xs text-white/25">
            <span>&copy; {new Date().getFullYear()} Codrops</span>
            <span>Built with Next.js &amp; GSAP</span>
            <span>Fonts: AlphaLyrae &amp; Tenon</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
