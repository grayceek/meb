import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { CreditCard, Smartphone, Home } from 'lucide-react';

const BottomNavigation = () => {
  const location = useLocation();

  const navItems = [
    { path: '/', label: 'Accueil', icon: Home },
    { path: '/recharge', label: 'Recharge', icon: CreditCard },
    { path: '/payment', label: 'Paiement', icon: Smartphone },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 h-16 gradient-dark shadow-[0_-2px_10px_rgba(0,0,0,0.1)] md:hidden z-50">
      <div className="container mx-auto px-4 h-full">
        <div className="flex justify-around items-center h-full">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.path;

            return (
              <Link
                key={item.path}
                to={item.path}
                className="flex flex-col items-center justify-center space-y-1 w-full h-full"
              >
                <motion.div
                  animate={{ scale: isActive ? 1.2 : 1, y: isActive ? -5 : 0 }}
                  transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                  className={`p-2 rounded-full transition-colors duration-200 ${isActive ? 'bg-orange-500' : 'bg-transparent'}`}
                >
                  <Icon size={22} className="text-white" />
                </motion.div>
                <span className={`text-xs transition-colors duration-200 ${isActive ? 'text-white font-bold' : 'text-gray-400'}`}>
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


export default BottomNavigation;