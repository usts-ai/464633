import React from 'react';
import { motion } from 'framer-motion';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { salesData, visitorData } from '../../data/wines';

const PerformanceSection: React.FC = () => {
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
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 }
    }
  };

  const stats = [
    { id: 1, value: '+85%', label: 'Taux de conversion', icon: '📈' },
    { id: 2, value: '+210K', label: 'Visiteurs mensuels', icon: '👥' },
    { id: 3, value: '+2.5M€', label: 'Chiffre d\'affaires annuel', icon: '💰' },
    { id: 4, value: '+45%', label: 'Croissance annuelle', icon: '🚀' },
  ];

  return (
    <section id="discover" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-[#1C1C1C] mb-6">
            Notre <span className="text-[#E60023]">performance</span>
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto text-lg">
            Des résultats concrets grâce à notre stratégie d'acquisition digitale optimisée pour la marketplace du vin.
          </p>
        </motion.div>

        {/* Stats Cards */}
        <motion.div
          className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          {stats.map((stat) => (
            <motion.div
              key={stat.id}
              className="bg-white rounded-xl p-6 shadow-lg border border-gray-100"
              variants={itemVariants}
              whileHover={{ 
                y: -10, 
                boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)' 
              }}
            >
              <div className="text-4xl mb-3">{stat.icon}</div>
              <h3 className="text-3xl font-bold text-[#E60023] mb-2">{stat.value}</h3>
              <p className="text-gray-600">{stat.label}</p>
            </motion.div>
          ))}
        </motion.div>

        {/* Charts Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Sales Chart */}
          <motion.div
            className="bg-white rounded-xl p-6 shadow-lg border border-gray-100"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <h3 className="text-xl font-bold text-gray-800 mb-6">Évolution des ventes</h3>
            <div className="h-72">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart
                  data={salesData}
                  margin={{ top: 5, right: 30, left: 20, bottom: 5 }}
                >
                  <defs>
                    <linearGradient id="colorSales" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#E60023" stopOpacity={0.8}/>
                      <stop offset="95%" stopColor="#E60023" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                  <XAxis dataKey="month" stroke="#666" />
                  <YAxis stroke="#666" />
                  <Tooltip />
                  <Area 
                    type="monotone" 
                    dataKey="ventes" 
                    stroke="#E60023" 
                    fillOpacity={1} 
                    fill="url(#colorSales)" 
                    animationDuration={2000}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </motion.div>

          {/* Visitors Chart */}
          <motion.div
            className="bg-white rounded-xl p-6 shadow-lg border border-gray-100"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <h3 className="text-xl font-bold text-gray-800 mb-6">Trafic mensuel</h3>
            <div className="h-72">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart
                  data={visitorData}
                  margin={{ top: 5, right: 30, left: 20, bottom: 5 }}
                >
                  <defs>
                    <linearGradient id="colorVisits" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#1C1C1C" stopOpacity={0.8}/>
                      <stop offset="95%" stopColor="#1C1C1C" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                  <XAxis dataKey="month" stroke="#666" />
                  <YAxis stroke="#666" />
                  <Tooltip />
                  <Area 
                    type="monotone" 
                    dataKey="visiteurs" 
                    stroke="#1C1C1C" 
                    fillOpacity={1} 
                    fill="url(#colorVisits)" 
                    animationDuration={2000}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </motion.div>
        </div>

        {/* Key Metrics */}
        <motion.div
          className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-6"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          <motion.div 
            className="bg-[#FAF3E0] rounded-xl p-8 flex flex-col items-center text-center"
            variants={itemVariants}
          >
            <div className="text-4xl mb-4">🎯</div>
            <h4 className="text-xl font-bold text-gray-800 mb-2">Ciblage précis</h4>
            <p className="text-gray-600">
              Notre stratégie d'acquisition cible les segments à fort potentiel de conversion pour un ROI optimal.
            </p>
          </motion.div>

          <motion.div 
            className="bg-[#FAF3E0] rounded-xl p-8 flex flex-col items-center text-center"
            variants={itemVariants}
          >
            <div className="text-4xl mb-4">📊</div>
            <h4 className="text-xl font-bold text-gray-800 mb-2">Analyse continue</h4>
            <p className="text-gray-600">
              Monitoring et optimisation permanente des campagnes pour maximiser les performances.
            </p>
          </motion.div>

          <motion.div 
            className="bg-[#FAF3E0] rounded-xl p-8 flex flex-col items-center text-center"
            variants={itemVariants}
          >
            <div className="text-4xl mb-4">🔄</div>
            <h4 className="text-xl font-bold text-gray-800 mb-2">Approche multi-canal</h4>
            <p className="text-gray-600">
              Stratégie omnicanale coordonnée pour toucher votre audience sur l'ensemble des points de contact.
            </p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default PerformanceSection;
