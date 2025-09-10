import React, { useEffect } from 'react';
import { motion, useAnimation } from 'framer-motion';

const HeroSection: React.FC = () => {
  const controls = useAnimation();

  useEffect(() => {
    controls.start('visible');
  }, [controls]);

  const heroVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3,
        delayChildren: 0.3,
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { 
        duration: 0.8, 
        ease: [0.6, 0.05, -0.01, 0.9] 
      } 
    }
  };

  return (
    <section className="relative h-screen w-full overflow-hidden">
      {/* Background image with parallax effect */}
      <div className="absolute inset-0 w-full h-full">
        <motion.div
          className="absolute inset-0 w-full h-full"
          initial={{ scale: 1.2 }}
          animate={{ scale: 1 }}
          transition={{ duration: 5 }}
        >
          <div 
            className="w-full h-full bg-cover bg-center"
            style={{ 
              backgroundImage: "url('https://images.pexels.com/photos/2702805/pexels-photo-2702805.jpeg')",
              filter: "brightness(0.4)"
            }}
          />
        </motion.div>
      </div>

      {/* Overlay gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-black/80" />

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 h-full flex flex-col justify-center">
        <motion.div
          className="max-w-3xl"
          initial="hidden"
          animate={controls}
          variants={heroVariants}
        >
          <motion.span 
            className="inline-block mb-4 px-3 py-1 bg-[#E60023] text-white text-sm font-semibold rounded-full"
            variants={itemVariants}
          >
            Stratégie d'acquisition digitale spécialisée
          </motion.span>

          <motion.h1 
            className="text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-6"
            variants={itemVariants}
          >
            Découvrez l'univers du <span className="text-[#E60023]">vin d'exception</span>
          </motion.h1>

          <motion.p 
            className="text-lg md:text-xl text-gray-300 mb-8"
            variants={itemVariants}
          >
            Explorez notre sélection rigoureuse des meilleurs crus et domaines viticoles du monde entier, sélectionnés par nos experts sommeliers.
          </motion.p>

          <motion.div className="flex flex-col sm:flex-row gap-4" variants={itemVariants}>
            <motion.button
              className="bg-[#E60023] hover:bg-[#ff3341] text-white py-3 px-8 rounded-full text-base font-medium transition-all duration-300 flex items-center justify-center"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Découvrir notre sélection
              <svg className="ml-2 w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
            </motion.button>
            <motion.button
              className="border-2 border-white text-white py-3 px-8 rounded-full text-base font-medium hover:bg-white hover:text-[#1C1C1C] transition-all duration-300 flex items-center justify-center"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              En savoir plus
            </motion.button>
          </motion.div>

          {/* Scroll indicator */}
          <motion.div 
            className="absolute bottom-10 left-1/2 transform -translate-x-1/2"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 2, duration: 1, repeat: Infinity, repeatType: 'reverse' }}
          >
            <div className="flex flex-col items-center">
              <span className="text-white text-sm mb-2">Défiler</span>
              <svg className="w-6 h-6 text-white animate-bounce" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 14l-7 7m0 0l-7-7m7 7V3" />
              </svg>
            </div>
          </motion.div>
        </motion.div>
      </div>

      {/* Floating wine elements */}
      <motion.div 
        className="absolute right-0 bottom-20 hidden lg:block"
        initial={{ opacity: 0, x: 100 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 1, duration: 1 }}
      >
        <img 
          src="https://images.pexels.com/photos/1479706/pexels-photo-1479706.jpeg" 
          alt="Bouteille de vin" 
          className="w-60 h-60 object-cover rounded-full shadow-2xl"
        />
      </motion.div>

      <motion.div 
        className="absolute left-20 bottom-40 hidden lg:block"
        initial={{ opacity: 0, x: -100 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 1.2, duration: 1 }}
      >
        <img 
          src="https://images.pexels.com/photos/2702805/pexels-photo-2702805.jpeg" 
          alt="Verre de vin" 
          className="w-40 h-40 object-cover rounded-full shadow-2xl"
        />
      </motion.div>
    </section>
  );
};

export default HeroSection;
