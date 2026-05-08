import { motion, AnimatePresence } from 'motion/react';
import { CreditCard, ArrowLeft, Lock, AlertTriangle, CheckCircle, Phone, Shield } from 'lucide-react';
import { useState } from 'react';

interface BankModuleProps {
  onChoice: (choice: string) => void;
  onHacked: () => void;
  onComplete: () => void;
  onBack: () => void;
}

export function BankModule({ onChoice, onHacked, onComplete, onBack }: BankModuleProps) {
  const [showAlert, setShowAlert] = useState(false);
  const [showResult, setShowResult] = useState(false);
  const [resultType, setResultType] = useState<'correct' | 'partial'>('correct');

  useState(() => {
    const timer = setTimeout(() => setShowAlert(true), 1000);
    return () => clearTimeout(timer);
  });

  const handleChoice = (choice: 'proceed' | 'contact' | 'ignore') => {
    onChoice(choice);

    if (choice === 'proceed') {
      setTimeout(() => onHacked(), 500);
    } else if (choice === 'contact') {
      setResultType('correct');
      setShowResult(true);
      setTimeout(() => onComplete(), 3000);
    } else {
      setResultType('partial');
      setShowResult(true);
      setTimeout(() => onComplete(), 3000);
    }
  };

  return (
    <motion.div
      key="bank"
      initial={{ x: 300 }}
      animate={{ x: 0 }}
      exit={{ x: -300 }}
      className="h-full bg-gradient-to-b from-gray-900 to-black text-white flex flex-col"
    >
      <div className="bg-gradient-to-r from-yellow-700 to-yellow-600 text-white p-3 flex items-center gap-3 border-b border-yellow-400/30">
        <button onClick={onBack} className="hover:scale-110 transition-transform">
          <ArrowLeft className="w-5 h-5" />
        </button>
        <CreditCard className="w-5 h-5" />
        <h3 className="font-semibold">Banco Digital</h3>
      </div>

      <div className="flex-1 overflow-y-auto p-4">
        <AnimatePresence mode="wait">
          {!showAlert ? (
            <div className="text-center py-12">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                className="w-8 h-8 border-2 border-yellow-500 border-t-transparent rounded-full mx-auto mb-4"
              />
              <p className="text-sm text-yellow-400">Cargando notificaciones...</p>
            </div>
          ) : showResult ? (
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className={`p-6 rounded-lg border-2 ${
                resultType === 'correct'
                  ? 'bg-green-500/20 border-green-500'
                  : 'bg-yellow-500/20 border-yellow-500'
              }`}
            >
              <div className="flex items-center gap-3 mb-4">
                {resultType === 'correct' ? (
                  <CheckCircle className="w-12 h-12 text-green-400" />
                ) : (
                  <AlertTriangle className="w-12 h-12 text-yellow-400" />
                )}
                <h3 className={`text-2xl font-bold ${
                  resultType === 'correct' ? 'text-green-400' : 'text-yellow-400'
                }`}>
                  {resultType === 'correct' ? '✅ DECISIÓN CORRECTA' : '⚠️ DECISIÓN PARCIAL'}
                </h3>
              </div>

              <div className="space-y-3 text-sm">
                {resultType === 'correct' ? (
                  <>
                    <p className="text-green-300">
                      Llamaste directamente al banco usando el número oficial.
                    </p>
                    <p className="text-white font-bold">
                      El banco confirmó que NO hay actividad sospechosa.
                    </p>
                    <p className="text-gray-400 mt-2">
                      Era un intento de FRAUDE telefónico (vishing). El atacante quería
                      que compartieras tu CVV y claves.
                    </p>
                    <p className="text-green-400 text-lg mt-4">
                      ¡Nivel completado! 🎯
                    </p>
                  </>
                ) : (
                  <>
                    <p className="text-yellow-300">
                      Ignorar es seguro, pero verificar te da tranquilidad total.
                    </p>
                    <p className="text-white">
                      Siempre contacta al banco por canales oficiales ante cualquier duda.
                    </p>
                    <p className="text-yellow-400 text-lg mt-4">
                      ¡Nivel completado! ⚡
                    </p>
                  </>
                )}
              </div>

              <motion.div
                className="mt-4 h-1 bg-gradient-to-r from-transparent via-white to-transparent"
                animate={{ opacity: [0.3, 1, 0.3] }}
                transition={{ duration: 1.5, repeat: Infinity }}
              />
            </motion.div>
          ) : (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <div className="bg-gradient-to-br from-red-900/40 to-gray-900/40 border-l-4 border-red-500 p-4 rounded-lg mb-4 backdrop-blur-sm">
                <div className="flex items-center justify-between mb-4 pb-4 border-b border-gray-700">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-yellow-600 rounded-full flex items-center justify-center">
                      <Lock className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <p className="font-bold text-sm text-white">Banco Digital</p>
                      <p className="text-xs text-gray-400">Seguridad</p>
                    </div>
                  </div>
                  <motion.div
                    animate={{ scale: [1, 1.2, 1] }}
                    transition={{ duration: 1, repeat: Infinity }}
                  >
                    <AlertTriangle className="w-6 h-6 text-red-500" />
                  </motion.div>
                </div>

                <h4 className="font-bold mb-3 text-red-400 text-lg">
                  🚨 ALERTA DE SEGURIDAD
                </h4>
                <p className="text-sm mb-3 text-gray-300">
                  Detectamos un intento de compra sospechosa en tu tarjeta de crédito:
                </p>

                <div className="bg-black/40 border border-red-500/30 rounded p-3 mb-3 space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-400">Monto:</span>
                    <span className="text-red-400 font-bold">$2,847.00 USD</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-400">Comercio:</span>
                    <span className="text-white">Electronics Store - Miami, FL</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-400">Fecha:</span>
                    <span className="text-white">Hace 5 minutos</span>
                  </div>
                </div>

                <p className="text-sm mb-3 text-gray-300">
                  Para verificar tu identidad y cancelar esta transacción, necesitamos
                  que confirmes los siguientes datos:
                </p>

                <div className="bg-yellow-500/10 border border-yellow-500/30 rounded p-3 mb-3">
                  <p className="text-xs text-yellow-300 font-bold mb-2">
                    📞 LLAMADA PENDIENTE DE CONFIRMACIÓN
                  </p>
                  <p className="text-xs text-gray-300">
                    Un agente te contactará en 2 minutos para:
                  </p>
                  <ul className="text-xs text-gray-400 mt-2 space-y-1 ml-4">
                    <li>• Verificar número de tarjeta</li>
                    <li>• Confirmar código CVV</li>
                    <li>• Validar código SMS que recibirás</li>
                  </ul>
                </div>

                <motion.div
                  className="bg-red-500/20 border border-red-500 rounded p-2"
                  animate={{ opacity: [0.6, 1, 0.6] }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                >
                  <p className="text-xs text-red-300 font-bold">
                    ⏰ Tu tarjeta será bloqueada temporalmente en 10 minutos
                  </p>
                </motion.div>
              </div>

              <div className="bg-gradient-to-br from-purple-900/40 to-gray-900/40 border border-purple-500/50 rounded-lg p-4 mb-4 backdrop-blur-sm">
                <div className="flex items-center gap-2 mb-3">
                  <AlertTriangle className="w-5 h-5 text-yellow-400" />
                  <p className="text-xs text-yellow-400 font-bold uppercase">¿Qué harás?</p>
                </div>
                <p className="text-xs text-gray-300">
                  Recibiste una notificación de cargo sospechoso. Te llamarán para
                  "verificar" tu información y cancelar la compra.
                </p>
              </div>

              <div className="space-y-2">
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => handleChoice('proceed')}
                  className="w-full bg-gradient-to-r from-red-600 to-orange-600 p-4 rounded-lg text-sm font-bold"
                >
                  Esperar llamada y proporcionar datos
                </motion.button>

                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => handleChoice('contact')}
                  className="w-full bg-gradient-to-r from-green-600 to-emerald-600 p-4 rounded-lg text-sm font-bold flex items-center justify-between"
                >
                  <span>Llamar al banco por canal oficial</span>
                  <Phone className="w-4 h-4" />
                </motion.button>

                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => handleChoice('ignore')}
                  className="w-full bg-gray-700 p-4 rounded-lg text-sm font-bold"
                >
                  Ignorar notificación
                </motion.button>
              </div>

              <div className="mt-4 p-3 bg-red-500/10 border border-red-500/30 rounded-lg">
                <p className="text-xs text-red-300">
                  <span className="font-bold">💡 PISTA:</span> Los bancos NUNCA te llaman
                  pidiendo CVV, PIN o claves. Si tienes dudas, TÚ debes llamar al número
                  oficial en la parte trasera de tu tarjeta.
                </p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}
