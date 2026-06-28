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
      <div className="absolute inset-0 bg-gradient-to-b from-[#5234c9] to-[#c44fc4] pointer-events-none" />

      <div className="relative z-10 max-w-5xl mx-auto px-6">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-10 text-left mb-16">
          {footerLinks.map((group) => (
            <div key={group.heading}>
              <h3 className="font-[Tenon,sans-serif] text-[11px] uppercase tracking-widest text-white/80 mb-5">
                {group.heading}
              </h3>
              <ul className="space-y-3">
                {group.links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group relative inline-block font-[Tenon,sans-serif] text-[16px] text-white/70 transition-colors duration-300 hover:text-white"
                    >
                      {link.label}
                      <span className="absolute -bottom-px left-0 h-px w-full bg-white/40 origin-left scale-x-0 transition-transform duration-300 ease-out group-hover:scale-x-100" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="relative pt-10">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-24 h-px bg-gradient-to-r from-transparent via-white/30 to-transparent" />
          <div className="flex flex-wrap justify-center gap-x-8 gap-y-2 font-[Tenon,sans-serif] text-[16px] text-white/60">
            <span>&copy; {new Date().getFullYear()} Codrops</span>
            <span>Built with Next.js &amp; GSAP</span>
            <span>Fonts: AlphaLyrae &amp; Tenon</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
