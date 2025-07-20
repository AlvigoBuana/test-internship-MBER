// file: components/ArticleCard.js
import Image from 'next/image';

const ArticleCard = ({ imageUrl, date, title }) => {
  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300">
      <Image src={imageUrl} alt={title} width={400} height={300} className="w-full h-40 object-cover" />
      <div className="p-4">
        <p className="text-xs text-gray-500 mb-2">{date}</p>
        <h3 className="font-semibold text-gray-800">{title}</h3>
      </div>
    </div>
  );
};

export default ArticleCard;