import React, { useState } from 'react';
import { motion } from 'framer-motion';

interface ProductCardProps {
  id: number;
  title: string;
  price: number;
  image: string;
  category: string;
  rating: number;
  seller: string;
}

const ProductCard: React.FC<ProductCardProps> = ({
  title,
  price,
  image,
  category,
  rating,
  seller,
}) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      whileHover={{ y: -10 }}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 group"
    >
      <div className="relative overflow-hidden">
        <motion.img
          src={image}
          alt={title}
          className="w-full h-64 object-cover"
          whileHover={{ scale: 1.1 }}
          transition={{ duration: 0.4 }}
        />
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: isHovered ? 1 : 0 }}
          className="absolute inset-0 bg-black/20 flex items-center justify-center"
        >
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            className="px-6 py-3 bg-[#E60023] text-white rounded-full font-semibold shadow-lg"
          >
            Voir les détails
          </motion.button>
        </motion.div>
        <div className="absolute top-4 right-4">
          <motion.div
            whileHover={{ scale: 1.2, rotate: 15 }}
            className="w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-lg cursor-pointer"
          >
            <svg
              className="w-5 h-5 text-[#E60023]"
              fill="currentColor"
              viewBox="0 0 20 20"
            >
              <path
                fillRule="evenodd"
                d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z"
                clipRule="evenodd"
              />
            </svg>
          </motion.div>
        </div>
        <div className="absolute top-4 left-4">
          <span className="px-3 py-1 bg-[#4CAF50] text-white text-xs font-semibold rounded-full">
            {category}
          </span>
        </div>
      </div>

      <div className="p-5">
        <h3 className="text-lg font-bold text-gray-800 mb-2 line-clamp-2">
          {title}
        </h3>
        <div className="flex items-center mb-2">
          <div className="flex text-yellow-400">
            {[...Array(5)].map((_, i) => (
              <svg
                key={i}
                className={`w-4 h-4 ${i < Math.floor(rating) ? 'fill-current' : 'text-gray-300'}`}
                viewBox="0 0 20 20"
              >
                <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
              </svg>
            ))}
          </div>
          <span className="ml-2 text-sm text-gray-600">({rating})</span>
        </div>
        <p className="text-sm text-gray-500 mb-3">Par {seller}</p>
        <div className="flex items-center justify-between">
          <div>
            <span className="text-2xl font-bold text-[#E60023]">
              {price.toFixed(2)} €
            </span>
          </div>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-6 py-2 bg-[#FF6F00] text-white rounded-full font-semibold hover:bg-[#E60023] transition-colors duration-300 shadow-md"
          >
            Ajouter
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
};

export default ProductCard;
