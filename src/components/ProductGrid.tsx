import React from 'react';
import { motion } from 'framer-motion';
import ProductCard from './ProductCard';

const mockProducts = [
  {
    id: 1,
    title: 'Smartphone Premium 128GB',
    price: 599.99,
    image: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=800&q=80',
    category: 'Électronique',
    rating: 4.5,
    seller: 'TechStore',
  },
  {
    id: 2,
    title: 'Casque Audio Sans Fil',
    price: 129.99,
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&q=80',
    category: 'Audio',
    rating: 4.8,
    seller: 'SoundPro',
  },
  {
    id: 3,
    title: 'Montre Connectée Sport',
    price: 249.99,
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800&q=80',
    category: 'Sport',
    rating: 4.6,
    seller: 'FitGear',
  },
  {
    id: 4,
    title: 'Sac à Dos Professionnel',
    price: 79.99,
    image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=800&q=80',
    category: 'Mode',
    rating: 4.7,
    seller: 'StyleBag',
  },
  {
    id: 5,
    title: 'Enceinte Bluetooth Portable',
    price: 89.99,
    image: 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=800&q=80',
    category: 'Audio',
    rating: 4.4,
    seller: 'AudioMax',
  },
  {
    id: 6,
    title: 'Lunettes de Soleil Design',
    price: 149.99,
    image: 'https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=800&q=80',
    category: 'Mode',
    rating: 4.9,
    seller: 'SunStyle',
  },
  {
    id: 7,
    title: 'Appareil Photo Compact',
    price: 399.99,
    image: 'https://images.unsplash.com/photo-1502920917128-1aa500764cbd?w=800&q=80',
    category: 'Photo',
    rating: 4.5,
    seller: 'PhotoPro',
  },
  {
    id: 8,
    title: 'Tapis de Yoga Premium',
    price: 49.99,
    image: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=800&q=80',
    category: 'Sport',
    rating: 4.6,
    seller: 'YogaLife',
  },
];

const ProductGrid: React.FC = () => {
  const categories = ['Tous', 'Électronique', 'Mode', 'Sport', 'Audio', 'Photo'];

  return (
    <section id="produits" className="py-20 bg-gradient-to-b from-white to-gray-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl sm:text-5xl font-bold mb-4">
            <span className="bg-gradient-to-r from-[#E60023] to-[#FF6F00] bg-clip-text text-transparent">
              Produits Populaires
            </span>
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Découvrez notre sélection de produits tendance, soigneusement
            choisis pour vous
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex flex-wrap justify-center gap-3 mb-12"
        >
          {categories.map((category, index) => (
            <motion.button
              key={category}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
              className={`px-6 py-2 rounded-full font-semibold transition-all duration-300 ${
                index === 0
                  ? 'bg-[#E60023] text-white shadow-lg'
                  : 'bg-white text-gray-700 hover:bg-[#E60023] hover:text-white shadow-md'
              }`}
            >
              {category}
            </motion.button>
          ))}
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {mockProducts.map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <ProductCard {...product} />
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="text-center mt-12"
        >
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-8 py-4 bg-gradient-to-r from-[#E60023] to-[#FF6F00] text-white rounded-full font-semibold text-lg shadow-xl hover:shadow-2xl transition-all duration-300"
          >
            Voir tous les produits
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
};

export default ProductGrid;
