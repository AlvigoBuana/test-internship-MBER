'use client';

import { useEffect, useState, Suspense } from 'react';
import { useSearchParams, useRouter, usePathname } from 'next/navigation';

import Navbar from "@/components/navbar";
import Hero from "@/components/hero";
import ArticleCard from "@/components/articlecard";
import Pagination from '@/components/pagination';

function IdeasPageContent() {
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
        
<div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 text-sm text-gray-700 gap-4 md:gap-0">
  {/* Bagian Kiri: Info Halaman */}
  <p>
    {!isLoading && meta.total ?
      `Showing ${meta.from} - ${meta.to} of ${meta.total}` : 'Loading...'}
  </p>

  {/* Bagian Kanan: Filter Dropdown */}
  <div className="flex items-center border border-gray-300 rounded-full px-4 py-1.5">
    {/* Filter "Show per page" */}
    <div className="flex items-center space-x-2 relative pr-4 border-r border-gray-300">
      <label htmlFor="size">Show per page:</label>
      <select 
        id="size"
        value={currentSize} 
        onChange={(e) => handleFilterChange('size', e.target.value)} 
        className="font-semibold appearance-none bg-transparent pr-5 focus:outline-none cursor-pointer"
      >
        <option value="10">10</option>
        <option value="20">20</option>
        <option value="50">50</option>
      </select>
      <svg className="w-4 h-4 absolute right-0 top-1/2 -translate-y-1/2 pointer-events-none" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
    </div>
    {/* Filter "Sort by" */}
    <div className="flex items-center space-x-2 relative pl-4">
      <label htmlFor="sort">Sort by:</label>
      <select 
        id="sort"
        value={currentSort} 
        onChange={(e) => handleFilterChange('sort', e.target.value)} 
        className="font-semibold appearance-none bg-transparent pr-5 focus:outline-none cursor-pointer"
      >
        <option value="-published_at">Newest</option>
        <option value="published_at">Oldest</option>
      </select>
      <svg className="w-4 h-4 absolute right-0 top-1/2 -translate-y-1/2 pointer-events-none" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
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

// Bungkus dengan Suspense karena menggunakan useSearchParams
export default function Home() {
  return (
    <Suspense fallback={<div>Loading Page...</div>}>
      <IdeasPageContent />
    </Suspense>
  );
}