import React from 'react';
import { motion } from 'framer-motion';
import { featuredWines, Wine } from '../../data/wines';

const FeaturedWines: React.FC = () => {
  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: [0.6, 0.05, -0.01, 0.9] }
    }
  };

  return (
    <section id="selection" className="py-20 bg-[#FAF3E0]">
      <div className="container mx-auto px-4">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-[#1C1C1C] mb-6">
            Notre Sélection <span className="text-[#8B0000]">d'Exception</span>
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto text-lg">
            Découvrez nos vins soigneusement sélectionnés par nos experts sommeliers pour des expériences gustatives uniques.
          </p>
        </motion.div>

        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          {featuredWines.map((wine, index) => (
            <WineCard key={wine.id} wine={wine} index={index} />
          ))}
        </motion.div>

        <motion.div
          className="mt-16 text-center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          <motion.button
            className="bg-[#8B0000] hover:bg-[#6b0000] text-white py-3 px-8 rounded-full text-base font-medium transition-all duration-300 inline-flex items-center"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Voir toute notre sélection
            <svg className="ml-2 w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
            </svg>
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
};

interface WineCardProps {
  wine: Wine;
  index: number;
}

const WineCard: React.FC<WineCardProps> = ({ wine, index }) => {
  const cardVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, delay: index * 0.1 }
    }
  };

  return (
    <motion.div
      className="bg-white rounded-xl overflow-hidden shadow-lg transform transition-all duration-300 hover:shadow-2xl"
      variants={cardVariants}
      whileHover={{ y: -10 }}
    >
      {/* Image container with overlay */}
      <div className="relative h-64 overflow-hidden">
        <img
          src={wine.image}
          alt={wine.name}
          className="w-full h-full object-cover transition-transform duration-700 hover:scale-110"
        />
        {wine.isPromoted && (
          <div className="absolute top-4 right-4">
            <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-[#8B0000] text-white">
              {wine.discountPercent ? `- ${wine.discountPercent}%` : 'Populaire'}
            </span>
          </div>
        )}
        <div className="absolute inset-0 bg-black bg-opacity-20 opacity-0 hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
          <button className="bg-white bg-opacity-90 text-[#8B0000] py-2 px-4 rounded-lg text-sm font-medium transform translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
            Découvrir
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="p-6">
        <div className="flex justify-between items-start mb-2">
          <h3 className="text-xl font-bold text-gray-900 hover:text-[#8B0000] transition-colors">{wine.name}</h3>
          <span className="text-xl font-bold text-[#8B0000]">{wine.price} €</span>
        </div>
        
        <div className="flex items-center mb-3">
          <span className="text-sm text-gray-600 mr-3">{wine.year}</span>
          <span className="text-sm text-gray-600">{wine.region}</span>
        </div>

        <p className="text-gray-600 mb-4 text-sm line-clamp-2">
          {wine.description}
        </p>

        {/* Rating */}
        <div className="flex justify-between items-center">
          <div className="flex items-center">
            <div className="flex">
              {[...Array(5)].map((_, i) => (
                <svg
                  key={i}
                  className={`w-4 h-4 ${i < Math.floor(wine.rating) ? "text-yellow-500" : "text-gray-300"}`}
                  fill="currentColor"
                  viewBox="0 0 20 20"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
              ))}
            </div>
            <span className="text-xs text-gray-600 ml-1">({wine.rating})</span>
          </div>
          <span className={`text-xs font-semibold ${wine.stock < 10 ? 'text-[#E60023]' : 'text-green-600'}`}>
            {wine.stock < 10 ? `Reste ${wine.stock}` : 'En stock'}
          </span>
        </div>

        <motion.button
          className="w-full mt-5 bg-[#8B0000] text-white py-2 rounded-lg font-medium text-sm transition-colors duration-300 hover:bg-[#6b0000]"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          Ajouter au panier
        </motion.button>
      </div>
    </motion.div>
  );
};

export default FeaturedWines;
