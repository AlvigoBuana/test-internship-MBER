'use client'; // Pastikan ini selalu ada di baris paling atas

import { useEffect, useState, Suspense } from 'react';
import { useSearchParams, useRouter, usePathname } from 'next/navigation';

import Navbar from "@/components/navbar";
import Hero from "@/components/hero";
import ArticleCard from "@/components/articlecard";
import Pagination from '@/components/pagination';

// Komponen Pembungkus untuk Suspense
function IdeasPage() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const [posts, setPosts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [meta, setMeta] = useState({});

  const currentPage = searchParams.get('page') || '1';
  const currentSize = searchParams.get('size') || '10';
  const currentSort = searchParams.get('sort') || '-published_at';

  useEffect(() => {
    const fetchPosts = async () => {
      setIsLoading(true);
      const params = new URLSearchParams();
      params.append('page[number]', currentPage);
      params.append('page[size]', currentSize);
      params.append('sort', currentSort);
      params.append('append[]', 'small_image');
      params.append('append[]', 'medium_image');

      try {
        const response = await fetch(`/api/ideas?${params.toString()}`);
        const result = await response.json();
        setPosts(result.data || []);
        setMeta(result.meta || {});
      } catch (error) {
        console.error("Gagal mengambil data:", error);
        setPosts([]);
      }
      setIsLoading(false);
    };

    fetchPosts();
  }, [currentPage, currentSize, currentSort]);

  const handleFilterChange = (type, value) => {
    const current = new URLSearchParams(Array.from(searchParams.entries()));
    current.set(type, value);

    if (type === 'size' || type === 'sort') {
      current.set('page', '1');
    }

    const search = current.toString();
    router.push(`${pathname}?${search}`);
  };

  return (
    <div className="bg-gray-50 min-h-screen">
      <Navbar />
      <Hero />
      <div className="container mx-auto px-6 py-10">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
          <p className="text-sm text-gray-600">
            {!isLoading && meta.total ?
              `Showing ${meta.from} - ${meta.to} of ${meta.total}` : 'Loading...'}
          </p>
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2 text-sm text-gray-600">
              <label htmlFor="size">Show per page:</label>
              <select 
                id="size"
                value={currentSize} 
                onChange={(e) => handleFilterChange('size', e.target.value)} 
                className="border border-gray-300 rounded-full px-4 py-1 font-semibold text-gray-800 focus:outline-none focus:ring-1 focus:ring-orange-500"
              >
                <option value="10">10</option>
                <option value="20">20</option>
                <option value="50">50</option>
              </select>
            </div>
            <div className="flex items-center space-x-2 text-sm text-gray-600">
              <label htmlFor="sort">Sort by:</label>
              <select 
                id="sort"
                value={currentSort} 
                onChange={(e) => handleFilterChange('sort', e.target.value)} 
                className="border border-gray-300 rounded-full px-4 py-1 font-semibold text-gray-800 focus:outline-none focus:ring-1 focus:ring-orange-500"
              >
                <option value="-published_at">Newest</option>
                <option value="published_at">Oldest</option>
              </select>
            </div>
          </div>
        </div>
        
        {isLoading ? (
          <p className="text-center col-span-4">Loading posts...</p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {posts.length > 0 ? posts.map((post) => (
              <ArticleCard
                key={post.id}
                title={post.title}
                date={new Date(post.published_at).toLocaleDateString('id-ID', { year: 'numeric', month: 'long', day: 'numeric' })}
                imageUrl={post.small_image[0]?.url || '/images/placeholder.jpg'}
              />
            )) : <p className='col-span-4 text-center'>No posts found.</p>}
          </div>
        )}
        <div className="mt-10">
          {!isLoading && meta.last_page > 1 && (
            <Pagination
              currentPage={meta.current_page}
              totalPages={meta.last_page}
              onPageChange={(page) => handleFilterChange('page', page)}
            />
          )}
        </div>
      </div>
    </div>
  );
}


// Default export yang akan menjadi halaman utama
export default function Home() {
  // `useSearchParams` harus digunakan di dalam `<Suspense>`, jadi kita bungkus komponennya di sini
  return (
    <Suspense fallback={<div className="flex justify-center items-center h-screen">Loading Page...</div>}>
      <IdeasPage />
    </Suspense>
  );
}