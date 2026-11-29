import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { PORTFOLIO_CONFIG } from '@/data/portfolio';

export const Navigation: React.FC = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  const links = [
    { href: '#about', label: 'About', visible: PORTFOLIO_CONFIG.sectionVisibility.about },
    { href: '#services', label: 'Services', visible: PORTFOLIO_CONFIG.sectionVisibility.services },
    { href: '#stack', label: 'Stack', visible: PORTFOLIO_CONFIG.sectionVisibility.technicalStack },
    { href: '#process', label: 'Process', visible: PORTFOLIO_CONFIG.sectionVisibility.workflow },
    { href: '#creare-mind', label: 'Creare Mind', visible: PORTFOLIO_CONFIG.sectionVisibility.company },
    { href: '#contact', label: 'Contact', visible: PORTFOLIO_CONFIG.sectionVisibility.contact },
  ].filter((l) => l.visible);

  return (
    <nav
      aria-label="Portfolio sections"
      className="sticky top-0 z-40 border-b border-[#0B090E]/10 bg-[#F4F1F7]/90 backdrop-blur-md"
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 sm:px-8 py-3.5">
        <a
          href="#top"
          onClick={() => setMenuOpen(false)}
          className="shrink-0 font-sans text-sm sm:text-base font-black tracking-tight text-[#0B090E] whitespace-nowrap"
        >
          {PORTFOLIO_CONFIG.identity.displayName}
          <span className="text-[#7047FF]">.</span>
        </a>

        {/* Desktop navigation links */}
        <div className="hidden md:flex items-center gap-6">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="font-mono text-[11px] uppercase tracking-wider text-[#0B090E]/70 transition hover:text-[#7047FF] whitespace-nowrap"
            >
              {link.label}
            </a>
          ))}
        </div>

        {/* Mobile menu button */}
        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-expanded={menuOpen}
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="inline-flex md:hidden items-center justify-center rounded-lg border border-[#0B090E]/15 p-2 text-[#0B090E] transition hover:border-[#7047FF] hover:text-[#7047FF]"
        >
          {menuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
        </button>
      </div>

      {/* Mobile dropdown menu */}
      {menuOpen && (
        <div className="md:hidden border-t border-[#0B090E]/10 bg-[#F4F1F7] px-4 py-3">
          <div className="flex flex-col gap-1">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="rounded-lg px-3 py-2.5 font-mono text-xs uppercase tracking-wider text-[#0B090E]/80 transition hover:bg-[#0B090E]/5 hover:text-[#7047FF]"
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
};
