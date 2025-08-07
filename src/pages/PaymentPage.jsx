
import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Smartphone, QrCode, CheckCircle, XCircle, Scan } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card } from '@/components/ui/card';
import { toast } from '@/components/ui/use-toast';
import QRCodeGenerator from '@/components/QRCodeGenerator';

const PaymentPage = () => {
  const [braceletId, setBraceletId] = useState('');
  const [amount, setAmount] = useState('');
  const [qrData, setQrData] = useState(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [paymentResult, setPaymentResult] = useState(null);

  // Générer le QR code
  const generateQRCode = () => {
    if (!braceletId.trim() || !amount || parseFloat(amount) <= 0) {
      toast({
        title: "Erreur",
        description: "Veuillez remplir tous les champs correctement",
        variant: "destructive"
      });
      return;
    }

    const qrPayload = {
      bracelet: braceletId.trim(),
      montant: parseFloat(amount)
    };

    setQrData(JSON.stringify(qrPayload));
    setPaymentResult(null);

    toast({
      title: "QR Code généré",
      description: "Scannez le code pour effectuer le paiement",
      className: "bg-blue-50 border-blue-200"
    });
  };

  // Simuler le scan automatique
  const simulateScan = async () => {
    if (!qrData) return;

    setIsProcessing(true);
    setPaymentResult(null);

    // Simulation d'un délai de scan
    setTimeout(() => {
      const paymentData = JSON.parse(qrData);
      const currentBalance = parseFloat(localStorage.getItem(`bracelet_${paymentData.bracelet}`) || '0');
      
      if (currentBalance >= paymentData.montant) {
        // Paiement réussi
        const newBalance = currentBalance - paymentData.montant;
        localStorage.setItem(`bracelet_${paymentData.bracelet}`, newBalance.toString());
        
        setPaymentResult({
          success: true,
          message: `Paiement de ${paymentData.montant.toFixed(2)}€ réussi`,
          newBalance: newBalance
        });

        toast({
          title: "✅ Paiement réussi !",
          description: `${paymentData.montant.toFixed(2)}€ débités du bracelet ${paymentData.bracelet}`,
          className: "bg-green-50 border-green-200"
        });
      } else {
        // Solde insuffisant
        setPaymentResult({
          success: false,
          message: `Solde insuffisant (${currentBalance.toFixed(2)}€ disponible)`,
          newBalance: currentBalance
        });

        toast({
          title: "❌ Paiement échoué",
          description: "Solde insuffisant sur le bracelet",
          variant: "destructive"
        });
      }

      setIsProcessing(false);
    }, 2000);
  };

  const resetPayment = () => {
    setBraceletId('');
    setAmount('');
    setQrData(null);
    setPaymentResult(null);
  };

  const quickAmounts = [2.5, 5, 7.5, 10];

  return (
    <div className="max-w-4xl mx-auto">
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
            <Smartphone className="text-white" size={28} />
          </motion.div>
          <h1 className="text-3xl font-bold text-gray-800 mb-2">Point de Vente</h1>
          <p className="text-gray-600">Générez un QR code pour effectuer un paiement</p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Formulaire de paiement */}
          <Card className="glass-effect shadow-custom p-6">
            <h2 className="text-xl font-semibold text-gray-800 mb-6 flex items-center">
              <QrCode className="mr-2 text-orange-500" size={24} />
              Nouvelle Transaction
            </h2>

            <div className="space-y-6">
              {/* ID Bracelet */}
              <div className="space-y-2">
                <Label htmlFor="paymentBraceletId" className="text-gray-700 font-medium">
                  ID du Bracelet
                </Label>
                <Input
                  id="paymentBraceletId"
                  type="text"
                  placeholder="Ex: ABC123456"
                  value={braceletId}
                  onChange={(e) => setBraceletId(e.target.value.toUpperCase())}
                  className="text-lg font-mono border-2 focus:border-orange-500 rounded-lg"
                />
              </div>

              {/* Montant */}
              <div className="space-y-2">
                <Label htmlFor="paymentAmount" className="text-gray-700 font-medium">
                  Montant à débiter (€)
                </Label>
                <Input
                  id="paymentAmount"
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

              {/* Bouton générer QR */}
              <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                <Button
                  onClick={generateQRCode}
                  disabled={!braceletId || !amount}
                  className="w-full gradient-orange text-white py-3 text-lg font-semibold rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 disabled:opacity-50"
                >
                  <QrCode className="mr-2" size={20} />
                  Générer QR Code
                </Button>
              </motion.div>
            </div>
          </Card>

          {/* QR Code et résultat */}
          <Card className="glass-effect shadow-custom p-6">
            <h2 className="text-xl font-semibold text-gray-800 mb-6 flex items-center">
              <Scan className="mr-2 text-orange-500" size={24} />
              Scan & Paiement
            </h2>

            {!qrData ? (
              <div className="text-center py-12">
                <QrCode className="mx-auto text-gray-400 mb-4" size={64} />
                <p className="text-gray-500">Remplissez le formulaire pour générer un QR code</p>
              </div>
            ) : (
              <div className="space-y-6">
                {/* QR Code */}
                <div className="text-center">
                  <QRCodeGenerator data={qrData} />
                  <p className="text-sm text-gray-600 mt-2">
                    QR Code généré pour {JSON.parse(qrData).montant.toFixed(2)}€
                  </p>
                </div>

                {/* Bouton simulation scan */}
                {!paymentResult && (
                  <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                    <Button
                      onClick={simulateScan}
                      disabled={isProcessing}
                      className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 text-lg font-semibold rounded-lg shadow-lg transition-all duration-300"
                    >
                      {isProcessing ? (
                        <div className="flex items-center">
                          <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                          Traitement...
                        </div>
                      ) : (
                        <div className="flex items-center">
                          <Scan className="mr-2" size={20} />
                          Simuler le Scan
                        </div>
                      )}
                    </Button>
                  </motion.div>
                )}

                {/* Résultat du paiement */}
                {paymentResult && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className={`rounded-lg p-4 border-2 ${
                      paymentResult.success
                        ? 'bg-green-50 border-green-200'
                        : 'bg-red-50 border-red-200'
                    }`}
                  >
                    <div className="flex items-center space-x-3">
                      {paymentResult.success ? (
                        <CheckCircle className="text-green-600" size={24} />
                      ) : (
                        <XCircle className="text-red-600" size={24} />
                      )}
                      <div>
                        <p className={`font-medium ${
                          paymentResult.success ? 'text-green-800' : 'text-red-800'
                        }`}>
                          {paymentResult.message}
                        </p>
                        <p className={`text-sm ${
                          paymentResult.success ? 'text-green-600' : 'text-red-600'
                        }`}>
                          Nouveau solde: {paymentResult.newBalance.toFixed(2)}€
                        </p>
                      </div>
                    </div>
                  </motion.div>
                )}

                {/* Bouton reset */}
                <Button
                  onClick={resetPayment}
                  variant="outline"
                  className="w-full border-2 border-gray-300 hover:bg-gray-50 transition-all duration-200"
                >
                  Nouvelle Transaction
                </Button>
              </div>
            )}
          </Card>
        </div>

        {/* Informations techniques */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="mt-8 bg-gray-50 rounded-lg p-6 border border-gray-200"
        >
          <h3 className="font-medium text-gray-800 mb-3">Données QR Code</h3>
          {qrData ? (
            <pre className="bg-white p-3 rounded border text-sm text-gray-700 overflow-x-auto">
              {JSON.stringify(JSON.parse(qrData), null, 2)}
            </pre>
          ) : (
            <p className="text-gray-500 text-sm">Aucun QR code généré</p>
          )}
        </motion.div>
      </motion.div>
    </div>
  );
};

export default PaymentPage;
