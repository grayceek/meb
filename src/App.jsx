import React from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { Helmet } from 'react-helmet';
import { Toaster } from '@/components/ui/toaster';
import TopNavigation from '@/components/TopNavigation';
import BottomNavigation from '@/components/BottomNavigation';
import HomePage from '@/pages/HomePage';
import RechargePage from '@/pages/RechargePage';
import PaymentPage from '@/pages/PaymentPage';

const AppContent = () => {
  const location = useLocation();

  return (
    <div className="flex flex-col min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      <Helmet>
        <title>MeBracelet - Système Cashless</title>
        <meta name="description" content="Système cashless autonome pour événements avec bracelets RFID/NFC" />
      </Helmet>
      
      <TopNavigation />
      
      <main className="flex-grow container mx-auto px-4 py-8 pb-24 md:pb-8">
        <Routes location={location}>
          <Route path="/" element={<HomePage />} />
          <Route path="/recharge" element={<RechargePage />} />
          <Route path="/payment" element={<PaymentPage />} />
        </Routes>
      </main>
      
      <BottomNavigation />
      <Toaster />
    </div>
  );
};

function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  );
}

export default App;