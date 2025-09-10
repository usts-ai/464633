import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { wineRegions } from '../../data/wines';

const WineRegions: React.FC = () => {
  const [hoveredRegion, setHoveredRegion] = useState<string | null>(null);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.3
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 }
    }
  };

  return (
    <section id="regions" className="py-20 bg-[#1C1C1C]">
      <div className="container mx-auto px-4">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-6">
            Explorez nos <span className="text-[#E60023]">régions viticoles</span>
          </h2>
          <p className="text-gray-300 max-w-2xl mx-auto text-lg">
            Voyagez à travers les plus prestigieuses régions viticoles du monde et découvrez leurs caractéristiques uniques.
          </p>
        </motion.div>

        <motion.div
          className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7 gap-4"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          {wineRegions.map((region) => (
            <RegionCard 
              key={region.name} 
              region={region} 
              isHovered={hoveredRegion === region.name} 
              setHovered={setHoveredRegion} 
            />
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
            className="border-2 border-[#E60023] text-[#E60023] hover:bg-[#E60023] hover:text-white py-3 px-8 rounded-full text-base font-medium transition-all duration-300 inline-flex items-center"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Toutes nos régions
            <svg className="ml-2 w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
            </svg>
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
};

interface RegionCardProps {
  region: { name: string; count: number };
  isHovered: boolean;
  setHovered: (regionName: string | null) => void;
}

const RegionCard: React.FC<RegionCardProps> = ({ region, isHovered, setHovered }) => {
  const getBackgroundImage = (regionName: string) => {
    // Mapping régions à des images représentatives (ajustez selon vos besoins)
    const imageMapping: Record<string, string> = {
      'Bordeaux': 'https://images.pexels.com/photos/442116/pexels-photo-442116.jpeg',
      'Bourgogne': 'https://images.pexels.com/photos/1123256/pexels-photo-1123256.jpeg',
      'Champagne': 'https://images.pexels.com/photos/2702805/pexels-photo-2702805.jpeg',
      'Alsace': 'https://images.pexels.com/photos/1407846/pexels-photo-1407846.jpeg',
      'Rhône': 'https://images.pexels.com/photos/3433278/pexels-photo-3433278.jpeg',
      'Loire': 'https://images.pexels.com/photos/2702805/pexels-photo-2702805.jpeg',
      'Languedoc': 'https://images.pexels.com/photos/1407846/pexels-photo-1407846.jpeg',
      'Provence': 'https://images.pexels.com/photos/2702805/pexels-photo-2702805.jpeg',
      'Corse': 'https://images.pexels.com/photos/1123256/pexels-photo-1123256.jpeg',
      'Toscane': 'https://images.pexels.com/photos/442116/pexels-photo-442116.jpeg',
      'Piémont': 'https://images.pexels.com/photos/1407846/pexels-photo-1407846.jpeg',
      'Rioja': 'https://images.pexels.com/photos/3433278/pexels-photo-3433278.jpeg',
      'Porto': 'https://images.pexels.com/photos/1407846/pexels-photo-1407846.jpeg',
      'Mosel': 'https://images.pexels.com/photos/1123256/pexels-photo-1123256.jpeg',
    };

    return imageMapping[regionName] || 'https://images.pexels.com/photos/2702805/pexels-photo-2702805.jpeg';
  };

  return (
    <motion.div
      className="relative overflow-hidden rounded-lg aspect-[4/5] cursor-pointer group"
      onMouseEnter={() => setHovered(region.name)}
      onMouseLeave={() => setHovered(null)}
      whileHover={{ scale: 1.05 }}
      variants={{ 
        hidden: { opacity: 0, y: 20 },
        visible: { opacity: 1, y: 0 }
      }}
    >
      <div 
        className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
        style={{ 
          backgroundImage: `url(${getBackgroundImage(region.name)})`,
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-black/30" />
      
      <div className="absolute inset-0 p-4 flex flex-col justify-end">
        <motion.h3
          className="text-white text-lg font-bold mb-1"
          initial={{ y: 0 }}
          animate={{ y: isHovered ? -10 : 0 }}
          transition={{ duration: 0.3 }}
        >
          {region.name}
        </motion.h3>
        
        <motion.div
          className="flex items-center"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: isHovered ? 1 : 0, y: isHovered ? 0 : 10 }}
          transition={{ duration: 0.3 }}
        >
          <span className="text-white text-sm">{region.count} vins</span>
          <svg className="ml-2 w-4 h-4 text-[#E60023]" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
          </svg>
        </motion.div>
      </div>
    </motion.div>
  );
};

export default WineRegions;
