import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { CreditCard, Smartphone, Zap, Shield, Users, Clock, Wallet, Activity } from 'lucide-react';
import { Button } from '@/components/ui/button';

const HomePage = () => {
  const features = [
    {
      icon: Zap,
      title: 'Paiements Instantanés',
      description: 'Transactions ultra-rapides avec bracelets RFID/NFC'
    },
    {
      icon: Shield,
      title: 'Sécurisé',
      description: 'Système autonome et fiable pour vos événements'
    },
    {
      icon: Users,
      title: 'Multi-utilisateurs',
      description: 'Gestion simultanée de milliers de participants'
    },
    {
      icon: Clock,
      title: 'Temps Réel',
      description: 'Suivi des transactions et des soldes en direct'
    }
  ];

  return (
    <div className="max-w-6xl mx-auto">
      {/* Hero Section */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-center mb-16"
      >
        <div className="mb-8">
          <motion.div
            className="w-24 h-24 gradient-orange rounded-full mx-auto mb-6 flex items-center justify-center animate-float"
            whileHover={{ scale: 1.1 }}
          >
            <Wallet className="text-white" size={48} />
          </motion.div>
          
          <h1 className="text-5xl font-bold text-gray-800 mb-4 text-shadow">
            MeBracelet
          </h1>
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            La solution cashless autonome pour les événements.
            Simplifiez vos paiements et rechargez en toute sécurité.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
            <Link to="/recharge">
              <Button className="gradient-orange text-white px-8 py-3 text-lg font-semibold rounded-xl shadow-lg hover:shadow-xl transition-all duration-300">
                <CreditCard className="mr-2" size={20} />
                Recharger un Bracelet
              </Button>
            </Link>
          </motion.div>
          
          <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
            <Link to="/payment">
              <Button variant="outline" className="border-2 border-gray-800 text-gray-800 px-8 py-3 text-lg font-semibold rounded-xl hover:bg-gray-800 hover:text-white transition-all duration-300">
                <Smartphone className="mr-2" size={20} />
                Effectuer un Paiement
              </Button>
            </Link>
          </motion.div>
        </div>
      </motion.div>

      {/* Features Grid */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.2 }}
        className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16"
      >
        {features.map((feature, index) => {
          const Icon = feature.icon;
          return (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 + 0.3 }}
              whileHover={{ y: -5 }}
              className="glass-effect rounded-xl p-6 shadow-custom hover:shadow-lg transition-all duration-300"
            >
              <div className="w-12 h-12 gradient-orange rounded-lg flex items-center justify-center mb-4">
                <Icon className="text-white" size={24} />
              </div>
              <h3 className="font-semibold text-gray-800 mb-2">{feature.title}</h3>
              <p className="text-gray-600 text-sm">{feature.description}</p>
            </motion.div>
          );
        })}
      </motion.div>

      {/* Live Activity Section */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.4 }}
        className="glass-effect rounded-2xl p-8 shadow-custom"
      >
        <h2 className="text-3xl font-bold text-gray-800 mb-6 text-center">
          Activité Récente
        </h2>
        <div className="space-y-4 max-w-lg mx-auto">
          <div className="flex items-center bg-white p-3 rounded-lg shadow-sm">
            <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center mr-4">
              <CreditCard className="text-green-600" size={20} />
            </div>
            <div>
              <p className="font-medium text-gray-800">Recharge de 50.00 €</p>
              <p className="text-sm text-gray-500">Bracelet XYZ789 vient d'être rechargé.</p>
            </div>
          </div>
          <div className="flex items-center bg-white p-3 rounded-lg shadow-sm">
            <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center mr-4">
              <Smartphone className="text-blue-600" size={20} />
            </div>
            <div>
              <p className="font-medium text-gray-800">Paiement de 8.50 €</p>
              <p className="text-sm text-gray-500">Achat effectué au stand "Bar Principal".</p>
            </div>
          </div>
          <div className="flex items-center bg-white p-3 rounded-lg shadow-sm">
             <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center mr-4">
              <CreditCard className="text-green-600" size={20} />
            </div>
            <div>
              <p className="font-medium text-gray-800">Recharge de 20.00 €</p>
              <p className="text-sm text-gray-500">Bracelet ABC123 vient d'être rechargé.</p>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default HomePage;