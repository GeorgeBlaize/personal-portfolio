// src/components/Navbar.jsx
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { HiMenu, HiX } from 'react-icons/hi';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Skills', href: '#skills' },
    { name: 'Education', href: '#education' },
    { name: 'Projects', href: '#projects' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <nav className="fixed top-0 left-0 w-full bg-[#050a12] text-white z-50 border-b border-slate-900 shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        <div className="flex items-center justify-between h-20">

          {/* Brand Logo */}
          <Link to="/#home" className="flex-shrink-0 flex items-center gap-2.5 group">
            <span className="w-9 h-9 rounded-lg bg-[#00df9a] text-[#050a12] font-black text-sm flex items-center justify-center group-hover:scale-105 transition-transform duration-200">
              JP
            </span>
            <span className="font-black text-lg tracking-wide text-white">
              Jonathan<span className="text-[#00df9a]">.P</span>
            </span>
          </Link>

          {/* Desktop/Laptop Link Menu */}
          {/* REMOVED 'hidden md:flex' / FORCED flex on screens larger than 640px (xs/sm laptop displays) */}
          <div className="hidden min-[640px]:flex items-center gap-x-4 md:gap-x-8">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={`/${link.href}`}
                className="text-slate-300 hover:text-[#00df9a] text-xs md:text-sm font-semibold tracking-wide transition-colors duration-200 whitespace-nowrap"
              >
                {link.name}
              </Link>
            ))}
          </div>

          {/* Mobile Hamburger Button Toggle */}
          <div className="min-[640px]:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-2xl text-slate-300 hover:text-[#00df9a] focus:outline-none transition-colors"
            >
              {isOpen ? <HiX /> : <HiMenu />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Dropdown Panel Drawer */}
      {isOpen && (
        <div className="min-[640px]:hidden bg-[#09101c] border-b border-slate-800 px-6 py-4 space-y-3">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={`/${link.href}`}
              onClick={() => setIsOpen(false)}
              className="block text-slate-300 font-medium hover:text-[#00df9a] transition-colors py-1"
            >
              {link.name}
            </Link>
          ))}
        </div>
      )}
    </nav>
  );
}
