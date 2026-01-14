"use client";

import { useState } from 'react';
import Image from 'next/image';

const ArticleCard = ({ imageUrl, date, title }) => {
  const [currentSrc, setCurrentSrc] = useState(imageUrl);
  const dummyFallback = 'https://placehold.co/400x300/E2E8F0/64748B?text=Image+Unavailable';

  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300">
      <Image
        src={currentSrc}
        alt={title}
        width={400}
        height={300}
        className="w-full h-40 object-cover"
        unoptimized={true}

        onError={() => {
            setCurrentSrc(dummyFallback);
        }}
      />
      <div className="p-4">
        <p className="text-xs text-gray-500 mb-2">{date}</p>
        <h3 className="font-semibold text-gray-800">{title}</h3>
      </div>
    </div>
  );
};

export default ArticleCard;