
import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { CreditCard, Plus, CheckCircle, AlertCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card } from '@/components/ui/card';
import { toast } from '@/components/ui/use-toast';

const RechargePage = () => {
  const [braceletId, setBraceletId] = useState('');
  const [amount, setAmount] = useState('');
  const [currentBalance, setCurrentBalance] = useState(0);
  const [isLoading, setIsLoading] = useState(false);

  // Charger le solde du bracelet depuis le localStorage
  const loadBalance = (id) => {
    if (!id) return 0;
    const balance = localStorage.getItem(`bracelet_${id}`);
    return balance ? parseFloat(balance) : 0;
  };

  // Sauvegarder le solde dans le localStorage
  const saveBalance = (id, balance) => {
    localStorage.setItem(`bracelet_${id}`, balance.toString());
  };

  // Mettre à jour le solde quand l'ID change
  useEffect(() => {
    setCurrentBalance(loadBalance(braceletId));
  }, [braceletId]);

  const handleRecharge = async () => {
    if (!braceletId.trim()) {
      toast({
        title: "Erreur",
        description: "Veuillez saisir un identifiant de bracelet",
        variant: "destructive"
      });
      return;
    }

    if (!amount || parseFloat(amount) <= 0) {
      toast({
        title: "Erreur",
        description: "Veuillez saisir un montant valide",
        variant: "destructive"
      });
      return;
    }

    setIsLoading(true);

    // Simulation d'une transaction
    setTimeout(() => {
      const rechargeAmount = parseFloat(amount);
      const newBalance = currentBalance + rechargeAmount;
      
      saveBalance(braceletId, newBalance);
      setCurrentBalance(newBalance);
      
      toast({
        title: "✅ Recharge réussie !",
        description: `${rechargeAmount.toFixed(2)}€ ajoutés au bracelet ${braceletId}`,
        className: "bg-green-50 border-green-200"
      });

      setAmount('');
      setIsLoading(false);
    }, 1500);
  };

  const quickAmounts = [5, 10, 20, 50];

  return (
    <div className="max-w-2xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <div className="text-center mb-8">
          <motion.div
            className="w-16 h-16 gradient-orange rounded-full mx-auto mb-4 flex items-center justify-center"
            whileHover={{ scale: 1.1 }}
          >
            <CreditCard className="text-white" size={28} />
          </motion.div>
          <h1 className="text-3xl font-bold text-gray-800 mb-2">Recharge Bracelet</h1>
          <p className="text-gray-600">Ajoutez du crédit à votre bracelet cashless</p>
        </div>

        <Card className="glass-effect shadow-custom p-8">
          <div className="space-y-6">
            {/* Identifiant du bracelet */}
            <div className="space-y-2">
              <Label htmlFor="braceletId" className="text-gray-700 font-medium">
                Identifiant du Bracelet
              </Label>
              <Input
                id="braceletId"
                type="text"
                placeholder="Ex: ABC123456"
                value={braceletId}
                onChange={(e) => setBraceletId(e.target.value.toUpperCase())}
                className="text-lg font-mono border-2 focus:border-orange-500 rounded-lg"
              />
            </div>

            {/* Solde actuel */}
            {braceletId && (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-white rounded-lg p-4 border-2 border-gray-200"
              >
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">Solde actuel :</span>
                  <span className="text-2xl font-bold text-green-600">
                    {currentBalance.toFixed(2)} €
                  </span>
                </div>
              </motion.div>
            )}

            {/* Montant à recharger */}
            <div className="space-y-2">
              <Label htmlFor="amount" className="text-gray-700 font-medium">
                Montant à recharger (€)
              </Label>
              <Input
                id="amount"
                type="number"
                step="0.01"
                min="0"
                placeholder="0.00"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                className="text-lg border-2 focus:border-orange-500 rounded-lg"
              />
            </div>

            {/* Montants rapides */}
            <div className="space-y-2">
              <Label className="text-gray-700 font-medium">Montants rapides</Label>
              <div className="grid grid-cols-4 gap-2">
                {quickAmounts.map((quickAmount) => (
                  <Button
                    key={quickAmount}
                    variant="outline"
                    onClick={() => setAmount(quickAmount.toString())}
                    className="border-2 border-gray-300 hover:border-orange-500 hover:bg-orange-50 transition-all duration-200"
                  >
                    {quickAmount}€
                  </Button>
                ))}
              </div>
            </div>

            {/* Nouveau solde prévu */}
            {amount && parseFloat(amount) > 0 && (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-orange-50 rounded-lg p-4 border-2 border-orange-200"
              >
                <div className="flex items-center justify-between">
                  <span className="text-orange-700">Nouveau solde :</span>
                  <span className="text-2xl font-bold text-orange-600">
                    {(currentBalance + parseFloat(amount)).toFixed(2)} €
                  </span>
                </div>
              </motion.div>
            )}

            {/* Bouton de recharge */}
            <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
              <Button
                onClick={handleRecharge}
                disabled={isLoading || !braceletId || !amount}
                className="w-full gradient-orange text-white py-3 text-lg font-semibold rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 disabled:opacity-50"
              >
                {isLoading ? (
                  <div className="flex items-center">
                    <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                    Traitement en cours...
                  </div>
                ) : (
                  <div className="flex items-center">
                    <Plus className="mr-2" size={20} />
                    Recharger le Bracelet
                  </div>
                )}
              </Button>
            </motion.div>
          </div>
        </Card>

        {/* Informations */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="mt-8 bg-blue-50 rounded-lg p-4 border border-blue-200"
        >
          <div className="flex items-start space-x-3">
            <AlertCircle className="text-blue-500 mt-0.5" size={20} />
            <div>
              <h3 className="font-medium text-blue-800 mb-1">Information</h3>
              <p className="text-blue-700 text-sm">
                Ce système utilise un stockage local pour la démonstration. 
                Les données sont conservées dans votre navigateur.
              </p>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
};

export default RechargePage;
