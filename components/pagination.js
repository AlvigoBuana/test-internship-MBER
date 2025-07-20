'use client';

const Pagination = ({ currentPage, totalPages, onPageChange }) => {
  
  // Logika untuk menampilkan nomor halaman dengan "..." (tidak diubah)
  const getPageNumbers = () => {
    if (totalPages <= 7) {
      return Array.from({ length: totalPages }, (_, i) => i + 1);
    }
    if (currentPage <= 4) {
      return [1, 2, 3, 4, 5, '...', totalPages];
    }
    if (currentPage > totalPages - 4) {
      return [1, '...', totalPages - 4, totalPages - 3, totalPages - 2, totalPages - 1, totalPages];
    }
    return [1, '...', currentPage - 1, currentPage, currentPage + 1, '...', totalPages];
  };

  const pages = getPageNumbers();

  // --- PERUBAHAN STYLING DI SINI ---
  // Kelas untuk tombol biasa (tanpa border, warna hitam)
  const baseButtonClass = "px-2 py-1 text-sm font-medium text-black hover:text-orange-500 disabled:text-gray-400 disabled:cursor-not-allowed transition-colors";
  
  // Kelas HANYA untuk tombol aktif (dengan background oranye)
  const activeClass = "bg-orange-500 text-white rounded-md hover:text-white";
  
  const ellipsisClass = "px-2 py-1 text-sm font-medium text-gray-500";

  return (
    <nav className="flex justify-center items-center space-x-2">
      <button 
        onClick={() => onPageChange(1)} 
        disabled={currentPage === 1} 
        className={baseButtonClass}
        aria-label="Go to first page"
      >
        &lt;&lt;
      </button>
      <button 
        onClick={() => onPageChange(currentPage - 1)} 
        disabled={currentPage === 1} 
        className={baseButtonClass}
        aria-label="Go to previous page"
      >
        &lt;
      </button>

      {pages.map((page, index) =>
        page === '...' ? (
          <span key={index} className={ellipsisClass}>...</span>
        ) : (
          <button 
            key={index} 
            onClick={() => onPageChange(page)} 
            // Gabungkan kelas dasar dengan kelas aktif jika halamannya cocok
            className={`${baseButtonClass} ${currentPage === page ? activeClass : ''}`}
          >
            {page}
          </button>
        )
      )}

      <button 
        onClick={() => onPageChange(currentPage + 1)} 
        disabled={currentPage === totalPages} 
        className={baseButtonClass}
        aria-label="Go to next page"
      >
        &gt;
      </button>
      <button 
        onClick={() => onPageChange(totalPages)} 
        disabled={currentPage === totalPages} 
        className={baseButtonClass}
        aria-label="Go to last page"
      >
        &gt;&gt;
      </button>
    </nav>
  );
};

export default Pagination;