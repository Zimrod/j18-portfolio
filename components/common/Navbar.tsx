// components/common/Navbar.tsx
"use client";

import { useState } from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";

const COMPANY_NAME = "Journey18Miles";

const products = [
  { name: "Gas", href: "https://gas.journey18miles.com" },
  { name: "Hardware", href: "https://hardware.journey18miles.com" },
  { name: "Grocery", href: "https://grocery.journey18miles.com" },
  { name: "Mining", href: "https://mining.journey18miles.com" },
  { name: "Video Engine", href: "https://video.journey18miles.com" },
  { name: "Accommodation", href: "https://stays.journey18miles.com" },
  { name: "Medical", href: "https://medical.journey18miles.com" },
  { name: "Swipe", href: "https://swipe.journey18miles.com" },
  { name: "Recursive", href: "https://recursive.journey18miles.com" },
  { name: "Finance", href: "https://finance.journey18miles.com" },
  { name: "AI Integration", href: "https://ai.journey18miles.com" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: "Products", href: "#products" },
    { name: "Technology", href: "#technology" },
    { name: "Services", href: "#services" },
    { name: "About", href: "#about" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <nav className="fixed top-0 z-50 w-full border-b border-zinc-800 bg-zinc-950/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">
        <a
          href="/"
          className="font-black text-xl uppercase tracking-tighter text-white"
        >
          {COMPANY_NAME}
        </a>

        <div className="hidden items-center gap-8 lg:flex">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-xs font-mono uppercase tracking-widest text-zinc-400 transition-colors hover:text-white"
            >
              {link.name}
            </a>
          ))}

          <div className="h-5 w-px bg-zinc-800" />

          <a
            href="#products"
            className="flex items-center gap-2 rounded-lg bg-white px-5 py-2.5 text-xs font-bold uppercase tracking-widest text-black transition-all hover:bg-zinc-200"
          >
            Explore Products
            <ArrowUpRight size={14} />
          </a>
        </div>

        <button
          className="text-white lg:hidden"
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle Menu"
        >
          {isOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {isOpen && (
        <div className="border-t border-zinc-800 bg-zinc-950 lg:hidden">
          <div className="flex flex-col gap-6 px-6 py-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="font-semibold uppercase tracking-wide text-zinc-200"
              >
                {link.name}
              </a>
            ))}

            <div className="border-t border-zinc-800 pt-6">
              <p className="mb-4 text-xs uppercase tracking-widest text-zinc-500">
                Products
              </p>

              <div className="grid grid-cols-2 gap-3">
                {products.map((product) => (
                  <a
                    key={product.name}
                    href={product.href}
                    onClick={() => setIsOpen(false)}
                    className="text-sm text-zinc-300 hover:text-white"
                  >
                    {product.name}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
