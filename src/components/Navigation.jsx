import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { CreditCard, Smartphone, Home, Wallet } from 'lucide-react';

const TopNavigation = () => {
  const location = useLocation();

  const navItems = [
    { path: '/', label: 'Accueil', icon: Home },
    { path: '/recharge', label: 'Recharge', icon: CreditCard },
    { path: '/payment', label: 'Paiement', icon: Smartphone },
  ];

  return (
    <nav className="gradient-dark shadow-lg hidden md:block">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex items-center space-x-3"
          >
            <div className="w-10 h-10 gradient-orange rounded-lg flex items-center justify-center">
                <Wallet className="text-white" size={24}/>
            </div>
            <span className="text-white font-bold text-xl">MeBracelet</span>
          </motion.div>

          <div className="flex space-x-1">
            {navItems.map((item, index) => {
              const Icon = item.icon;
              const isActive = location.pathname === item.path;
              
              return (
                <motion.div
                  key={item.path}
                  initial={{ opacity: 0, y: -20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <Link
                    to={item.path}
                    className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-all duration-200 ${
                      isActive
                        ? 'bg-orange-500 text-white shadow-lg'
                        : 'text-gray-300 hover:text-white hover:bg-gray-700'
                    }`}
                  >
                    <Icon size={18} />
                    <span className="font-medium">{item.label}</span>
                  </Link>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </nav>
  );
};

export const BottomNavigation = () => {
  const location = useLocation();

  const navItems = [
    { path: '/', label: 'Accueil', icon: Home },
    { path: '/recharge', label: 'Recharge', icon: CreditCard },
    { path: '/payment', label: 'Paiement', icon: Smartphone },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 h-16 gradient-dark shadow-lg md:hidden z-50">
      <div className="container mx-auto px-4 h-full">
        <div className="flex justify-around items-center h-full">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.path;

            return (
              <Link
                key={item.path}
                to={item.path}
                className="flex flex-col items-center justify-center space-y-1 w-full"
              >
                <motion.div
                  animate={{ scale: isActive ? 1.2 : 1, y: isActive ? -5 : 0 }}
                  transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                  className={`p-2 rounded-full transition-colors duration-200 ${isActive ? 'bg-orange-500' : 'bg-transparent'}`}
                >
                  <Icon size={22} className="text-white" />
                </motion.div>
                <span className={`text-xs ${isActive ? 'text-white font-bold' : 'text-gray-400'}`}>
                  {item.label}
                </span>
              </Link>
            );
          })}
        </div>
      </div>
    </nav>
  );
};


export default TopNavigation;