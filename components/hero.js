'use client';

import { useState, useEffect } from 'react';

const Hero = () => {
  const [offsetY, setOffsetY] = useState(0);
  const handleScroll = () => setOffsetY(window.scrollY);

  useEffect(() => {
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    // 'bg-black' dihapus dari sini.
    // 'clip-path' ditambahkan langsung menggunakan Tailwind untuk efek miring.
    <section 
      className="h-[450px] text-center text-white relative isolate overflow-hidden [clip-path:polygon(0_0,100%_0,100%_85%,0_100%)]"
    >
      
      {/* Gambar sebagai background, tidak akan tertutup lagi */}
      <img
          src="/banner.png"
          alt="Banner"
          className="absolute inset-0 w-full h-full object-cover -z-10"
      />
      
      {/* Lapisan overlay hitam transparan */}
      <div className="absolute inset-0 bg-black/50"></div>

      {/* Konten teks */}
      <div className="relative h-full flex flex-col justify-center items-center px-4">
        <div style={{ transform: `translateY(${offsetY * 0.3}px)` }}>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold">Ideas</h1>
          <p className="mt-2 text-base md:text-lg">Where all our great things begin</p>
        </div>
      </div>

    </section>
  );
};

export default Hero;