import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { testimonials } from '../../data/wines';

const Testimonials: React.FC = () => {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % testimonials.length);
    }, 6000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section id="testimonials" className="py-20 bg-[#FAF3E0]">
      <div className="container mx-auto px-4">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-[#1C1C1C] mb-6">
            Ce qu'en disent nos <span className="text-[#8B0000]">clients</span>
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto text-lg">
            Découvrez les témoignages de nos clients satisfaits et rejoignez notre communauté d'amateurs de vin.
          </p>
        </motion.div>

        <div className="relative max-w-4xl mx-auto">
          {/* Background decoration */}
          <motion.div 
            className="absolute -top-10 -left-10 text-8xl text-[#8B0000] opacity-10 z-0"
            initial={{ opacity: 0, rotate: -15 }}
            whileInView={{ opacity: 0.1, rotate: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
          >
            "
          </motion.div>

          {/* Testimonials carousel */}
          <div className="relative z-10">
            <AnimatePresence mode="wait">
              <motion.div
                key={current}
                className="flex flex-col md:flex-row items-center p-4"
                initial={{ opacity: 0, x: 100 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -100 }}
                transition={{ duration: 0.8 }}
              >
                <div className="md:w-1/3 mb-6 md:mb-0 flex justify-center">
                  <motion.div
                    className="relative"
                    initial={{ scale: 0.9 }}
                    animate={{ scale: 1 }}
                    transition={{ duration: 0.5 }}
                  >
                    <div className="w-40 h-40 rounded-full overflow-hidden border-4 border-[#8B0000] shadow-lg">
                      <img
                        src={testimonials[current].avatar}
                        alt={testimonials[current].name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="absolute -bottom-2 -right-2 bg-white rounded-full p-2 shadow-lg">
                      <div className="flex">
                        {[...Array(testimonials[current].rating)].map((_, i) => (
                          <svg
                            key={i}
                            className="w-4 h-4 text-yellow-500"
                            fill="currentColor"
                            viewBox="0 0 20 20"
                            xmlns="http://www.w3.org/2000/svg"
                          >
                            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                          </svg>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                </div>

                <div className="md:w-2/3 md:pl-8">
                  <motion.p
                    className="text-lg text-gray-600 italic mb-6"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                  >
                    "{testimonials[current].comment}"
                  </motion.p>
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.4 }}
                  >
                    <h4 className="text-xl font-bold text-gray-800">{testimonials[current].name}</h4>
                    <p className="text-[#8B0000]">{testimonials[current].role}</p>
                  </motion.div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Navigation dots */}
          <div className="flex justify-center space-x-3 mt-8">
            {testimonials.map((_, index) => (
              <button
                key={index}
                className={`w-3 h-3 rounded-full transition-all duration-300 ${
                  current === index ? 'bg-[#8B0000] w-8' : 'bg-gray-300'
                }`}
                onClick={() => setCurrent(index)}
                aria-label={`Voir le témoignage ${index + 1}`}
              />
            ))}
          </div>
        </div>

        {/* CTA Section */}
        <motion.div 
          className="mt-16 text-center bg-white rounded-xl shadow-xl p-8 max-w-3xl mx-auto"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h3 className="text-2xl md:text-3xl font-bold text-gray-800 mb-6">
            Rejoignez notre club d'amateurs de vin
          </h3>
          <p className="text-gray-600 mb-8">
            Abonnez-vous à notre newsletter pour recevoir nos sélections exclusives, 
            des conseils de dégustation et des offres spéciales.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
            <input 
              type="email" 
              placeholder="Votre adresse email" 
              className="flex-1 px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#8B0000]"
            />
            <motion.button
              className="bg-[#8B0000] text-white py-3 px-6 rounded-lg font-medium transition-all duration-300 hover:bg-[#6b0000]"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              S'inscrire
            </motion.button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Testimonials;
