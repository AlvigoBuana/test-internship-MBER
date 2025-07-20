'use client'; // Wajib ditambahkan karena kita menggunakan hooks

import { useState, useEffect } from 'react';
import { usePathname } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';

const Navbar = () => {
  // PENAMBAHAN: State untuk mengontrol buka/tutup menu mobile
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  // --- SEMUA LOGIKA SCROLL ANDA TETAP DI SINI, TIDAK ADA YANG DIUBAH ---
  const [isScrolled, setIsScrolled] = useState(false);
  const [lastScrollY, setLastScrollY] = useState(0);
  const [isVisible, setIsVisible] = useState(true);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      if (currentScrollY > 100) {
        setIsScrolled(true);
        if (currentScrollY > lastScrollY) {
          setIsVisible(false);
        } else {
          setIsVisible(true);
        }
      } else {
        setIsScrolled(false);
        setIsVisible(true);
      }
      setLastScrollY(currentScrollY);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [lastScrollY]);

  const navLinks = [
    { href: '/work', label: 'Work' },
    { href: '/about', label: 'About' },
    { href: '/services', label: 'Services' },
    { href: '/', label: 'Ideas' },
    { href: '/careers', label: 'Careers' },
    { href: '/contact', label: 'Contact' },
  ];

  return (
    <header className={`
      fixed top-0 w-full z-50 transition-transform duration-300 
      ${isVisible ? 'translate-y-0' : '-translate-y-full'} 
      ${isScrolled ? 'bg-orange-500/90 backdrop-blur-sm' : 'bg-orange-500'}
    `}>
      <nav className="container mx-auto px-6 py-3 flex justify-between items-center">
        
        <Link href="/">
          <Image
            src="/suitmedia.svg"
            alt="Suitmedia Logo"
            width={40}
            height={40}
            priority
            className="transform scale-350 origin-left"
          />
        </Link>
        
        {/* MODIFIKASI: Menu ini hanya tampil di layar besar (large) */}
        <ul className="hidden lg:flex items-center space-x-8">
          {navLinks.map((link) => (
            <li key={link.href}>
              <Link href={link.href} className={`
                text-white font-semibold pb-1 transition-all duration-300
                ${pathname === link.href ? 'border-b-2 border-white' : 'opacity-80 hover:opacity-100'}
              `}>
                {link.label}
              </Link>
            </li>
          ))}
        </ul>

        {/* PENAMBAHAN: Tombol hamburger ini hanya tampil di layar kecil */}
        <div className="lg:hidden">
          <button onClick={() => setIsMenuOpen(!isMenuOpen)} aria-label="Toggle menu">
            <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d={isMenuOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"}></path>
            </svg>
          </button>
        </div>
      </nav>

      {/* PENAMBAHAN: Menu dropdown ini hanya muncul jika isMenuOpen true di layar kecil */}
      {isMenuOpen && (
        <div className="lg:hidden bg-orange-500 absolute w-full shadow-lg">
          <ul className="flex flex-col">
            {navLinks.map((link) => (
              <li key={link.href} className="w-full text-center">
                <Link
                  href={link.href}
                  onClick={() => setIsMenuOpen(false)} // Otomatis tutup menu saat link diklik
                  className={`block text-white font-semibold py-3 transition-colors ${pathname === link.href ? 'bg-orange-600' : 'hover:bg-orange-400'}`}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  );
};

export default Navbar;