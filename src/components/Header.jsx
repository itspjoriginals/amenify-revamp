import React from 'react';
import { ArrowRight } from 'lucide-react';
import { Button } from './ui/button';
import { Card, CardHeader, CardTitle, CardContent } from './ui/card';

function Header() {
  const nav = [
    { label: "Services", href: "#services" },
    { label: "Work", href: "#work" },
    { label: "Process", href: "#process" },
    { label: "Tech (VR/AR/AI)", href: "#tech" },
    { label: "FAQ", href: "#faq" },
  ];

  return (
    <header className="sticky top-0 z-50 backdrop-blur bg-white/70 border-b border-neutral-200">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <a href="#" className="flex items-center gap-3 group">
          <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-black text-white font-bold">A</span>
          <span className="text-lg font-semibold tracking-tight group-hover:opacity-80">Amenify India</span>
        </a>

        <nav className="hidden md:flex items-center gap-8">
          {nav.map((n) => (
            <a key={n.href} href={n.href} className="text-sm font-medium text-neutral-700 hover:text-neutral-950 transition-colors">
              {n.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a href="#contact" className="hidden sm:inline-flex">
            <Button className="rounded-2xl">Free Consult</Button>
          </a>
          <Button variant="outline" className="rounded-2xl md:hidden" asChild>
            <a href="#contact">
              <ArrowRight className="mr-2 h-4 w-4" /> Contact
            </a>
          </Button>
        </div>
      </div>
    </header>
  );
}

export default Header;