/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'suitmedia.static.suitdev.com',
      },
      // TAMBAHKAN OBJEK BARU DI BAWAH INI
      {
        protocol: 'https',
        hostname: 'assets.suitdev.com',
      },
    ],
  },
  // ... sisa konfigurasi Anda (jika ada) ...
};

export default nextConfig;