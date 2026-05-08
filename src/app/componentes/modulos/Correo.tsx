import { motion, AnimatePresence } from 'motion/react';
import { Mail, ArrowLeft, ExternalLink, Shield, X, AlertTriangle, CheckCircle } from 'lucide-react';
import { useState } from 'react';

interface EmailModuleProps {
  onChoice: (choice: string) => void;
  onHacked: () => void;
  onComplete: () => void;
  onBack: () => void;
}

export function EmailModule({ onChoice, onHacked, onComplete, onBack }: EmailModuleProps) {
  const [showPhishing, setShowPhishing] = useState(false);
  const [showResult, setShowResult] = useState(false);
  const [resultType, setResultType] = useState<'correct' | 'partial'>('correct');

  useState(() => {
    const timer = setTimeout(() => setShowPhishing(true), 1000);
    return () => clearTimeout(timer);
  });

  const handleChoice = (choice: 'open' | 'ignore' | 'verify') => {
    onChoice(choice);

    if (choice === 'open') {
      setTimeout(() => onHacked(), 500);
    } else if (choice === 'verify') {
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
      key="email"
      initial={{ x: 300 }}
      animate={{ x: 0 }}
      exit={{ x: -300 }}
      className="h-full bg-gradient-to-b from-gray-900 to-black text-white flex flex-col"
    >
      <div className="bg-gradient-to-r from-cyan-600 to-blue-600 text-white p-3 flex items-center gap-3 border-b border-cyan-400/30">
        <button onClick={onBack} className="hover:scale-110 transition-transform">
          <ArrowLeft className="w-5 h-5" />
        </button>
        <Mail className="w-5 h-5" />
        <h3 className="font-semibold">Correo Electrónico</h3>
      </div>

      <div className="flex-1 overflow-y-auto p-4">
        <AnimatePresence mode="wait">
          {!showPhishing ? (
            <div className="text-center py-12">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                className="w-8 h-8 border-2 border-cyan-500 border-t-transparent rounded-full mx-auto mb-4"
              />
              <p className="text-sm text-cyan-400">Cargando mensajes...</p>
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
                      Verificaste en la app oficial y no encontraste ninguna alerta.
                    </p>
                    <p className="text-white font-bold">
                      El email era PHISHING.
                    </p>
                    <p className="text-green-400 text-lg mt-4">
                      ¡Nivel completado! 🎯
                    </p>
                  </>
                ) : (
                  <>
                    <p className="text-yellow-300">
                      Ignorar es seguro, pero verificar te da certeza total.
                    </p>
                    <p className="text-white">
                      Siempre es mejor confirmar en la fuente oficial.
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
                <div className="flex items-start gap-3 mb-4 pb-4 border-b border-gray-700">
                  <div className="w-10 h-10 bg-gradient-to-br from-pink-500 to-orange-500 rounded-full flex items-center justify-center text-white shadow-lg shadow-pink-500/50">
                    N
                  </div>
                  <div className="flex-1">
                    <p className="font-bold text-sm text-white">Netflix Security</p>
                    <p className="text-xs text-red-400">security@netflix-payment.com</p>
                    <p className="text-xs text-gray-500 mt-1">Hace 5 minutos</p>
                  </div>
                </div>

                <h4 className="font-bold mb-3 text-red-400 text-lg flex items-center gap-2">
                  <AlertTriangle className="w-5 h-5" />
                  Problema con tu Pago
                </h4>
                <p className="text-sm mb-3 text-gray-300">
                  Tu suscripción de Netflix será cancelada en 24 horas debido a un problema
                  con tu método de pago.
                </p>
                <p className="text-sm mb-3 text-gray-300">
                  Para evitar la interrupción del servicio y pérdida de tu perfil,
                  actualiza tu información de pago inmediatamente.
                </p>

                <div className="bg-black/40 border border-red-500/30 rounded p-3 mb-3 backdrop-blur-sm">
                  <p className="text-xs text-gray-400 mb-1">Haz clic para actualizar:</p>
                  <div className="flex items-center gap-2">
                    <ExternalLink className="w-3 h-3 text-cyan-400" />
                    <span className="text-xs text-cyan-400 font-mono">
                      netflix-payment.com/update-billing
                    </span>
                  </div>
                </div>

                <motion.div
                  className="bg-red-500/20 border border-red-500 rounded p-2 mb-4"
                  animate={{ opacity: [0.6, 1, 0.6] }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                >
                  <p className="text-xs text-red-300 font-bold">
                    ⏰ Tiempo restante: 23:54:12
                  </p>
                </motion.div>
              </div>

              <div className="bg-gradient-to-br from-yellow-900/40 to-gray-900/40 border border-yellow-500/50 rounded-lg p-4 backdrop-blur-sm">
                <div className="flex items-center gap-2 mb-3">
                  <AlertTriangle className="w-5 h-5 text-yellow-400" />
                  <p className="text-sm font-bold text-yellow-400 uppercase tracking-wider">
                    ¿Cómo responderás?
                  </p>
                </div>

                <div className="space-y-2">
                  <motion.button
                    whileHover={{ scale: 1.02, boxShadow: '0 0 20px rgba(239, 68, 68, 0.5)' }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => handleChoice('open')}
                    className="w-full bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 text-white p-3 rounded text-sm transition-all flex items-center justify-between"
                  >
                    <span>Actualizar pago ahora</span>
                    <X className="w-4 h-4" />
                  </motion.button>

                  <motion.button
                    whileHover={{ scale: 1.02, boxShadow: '0 0 20px rgba(34, 197, 94, 0.5)' }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => handleChoice('verify')}
                    className="w-full bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800 text-white p-3 rounded text-sm transition-all flex items-center justify-between"
                  >
                    <span>Verificar en Netflix oficial</span>
                    <Shield className="w-4 h-4" />
                  </motion.button>

                  <motion.button
                    whileHover={{ scale: 1.02, boxShadow: '0 0 20px rgba(107, 114, 128, 0.5)' }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => handleChoice('ignore')}
                    className="w-full bg-gradient-to-r from-gray-700 to-gray-800 hover:from-gray-600 hover:to-gray-700 text-white p-3 rounded text-sm transition-all"
                  >
                    Eliminar email
                  </motion.button>
                </div>

                <div className="mt-3 pt-3 border-t border-yellow-500/30">
                  <p className="text-xs text-yellow-400 flex items-center gap-2">
                    <span>💡</span>
                    <span>PISTA: Revisa el dominio del remitente</span>
                  </p>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}
