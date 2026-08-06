// src/components/Navbar.jsx
import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { HiMenu, HiX } from 'react-icons/hi';

const navLinks = [
  { name: 'Home', href: '#home' },
  { name: 'About', href: '#about' },
  { name: 'Skills', href: '#skills' },
  { name: 'Education', href: '#education' },
  { name: 'Projects', href: '#projects' },
  { name: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const location = useLocation();

  // Scroll-spy: highlight whichever section's band is crossing the middle
  // of the viewport. Only meaningful on the home page, where the sections exist.
  useEffect(() => {
    if (location.pathname !== '/') return undefined;

    const sections = navLinks
      .map((link) => document.getElementById(link.href.slice(1)))
      .filter(Boolean);
    if (sections.length === 0) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveSection(entry.target.id);
        });
      },
      { rootMargin: '-96px 0px -55% 0px', threshold: 0 }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [location.pathname]);

  const isActive = (href) => location.pathname === '/' && activeSection === href.slice(1);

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
                className={`text-xs md:text-sm font-semibold tracking-wide whitespace-nowrap pb-1 border-b-2 transition-colors duration-200 ${
                  isActive(link.href)
                    ? 'text-[#00df9a] border-[#00df9a]'
                    : 'text-slate-300 border-transparent hover:text-[#00df9a]'
                }`}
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
              className={`block font-medium transition-colors py-1 ${
                isActive(link.href) ? 'text-[#00df9a]' : 'text-slate-300 hover:text-[#00df9a]'
              }`}
            >
              {link.name}
            </Link>
          ))}
        </div>
      )}
    </nav>
  );
}
