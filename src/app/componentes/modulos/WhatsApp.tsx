import { motion, AnimatePresence } from 'motion/react';
import { ArrowLeft, Phone, Video, MoreVertical, Send, AlertTriangle, ShieldCheck, X, CheckCircle } from 'lucide-react';
import { useState } from 'react';

interface WhatsAppModuleProps {
  onChoice: (choice: string) => void;
  onHacked: () => void;
  onComplete: () => void;
  onBack: () => void;
}

export function WhatsAppModule({ onChoice, onHacked, onComplete, onBack }: WhatsAppModuleProps) {
  const [showScam, setShowScam] = useState(false);
  const [showChoices, setShowChoices] = useState(false);
  const [showResult, setShowResult] = useState(false);
  const [resultType, setResultType] = useState<'correct' | 'partial'>('correct');

  useState(() => {
    const timer = setTimeout(() => {
      setShowScam(true);
      setTimeout(() => setShowChoices(true), 1000);
    }, 1000);
    return () => clearTimeout(timer);
  });

  const handleChoice = (choice: 'respond' | 'ignore' | 'verify') => {
    onChoice(choice);

    if (choice === 'respond') {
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
      key="whatsapp"
      initial={{ x: 300 }}
      animate={{ x: 0 }}
      exit={{ x: -300 }}
      className="h-full bg-gradient-to-b from-gray-900 to-black text-white flex flex-col"
    >
      <div className="bg-gradient-to-r from-green-600 to-emerald-600 p-3 flex items-center gap-3 border-b border-green-400/30">
        <button onClick={onBack} className="hover:scale-110 transition-transform">
          <ArrowLeft className="w-5 h-5" />
        </button>
        <div className="w-9 h-9 bg-gradient-to-br from-green-400 to-green-600 rounded-full flex items-center justify-center text-sm font-bold shadow-lg shadow-green-500/50">
          B
        </div>
        <div className="flex-1">
          <p className="text-sm font-medium">Banco Nacional</p>
          <p className="text-xs text-green-300">en línea</p>
        </div>
        <Phone className="w-5 h-5" />
        <Video className="w-5 h-5" />
        <MoreVertical className="w-5 h-5" />
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-3">
        <AnimatePresence mode="wait">{showResult ? (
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
                      Verificaste el número y descubriste que NO es de tu banco real.
                    </p>
                    <p className="text-white font-bold">Era un intento de FRAUDE.</p>
                    <p className="text-green-400 text-lg mt-4">¡Nivel 1 completado! 🎯</p>
                  </>
                ) : (
                  <>
                    <p className="text-yellow-300">
                      Ignorar es mejor que responder, pero lo ideal es verificar.
                    </p>
                    <p className="text-white">Siempre verifica con la fuente oficial.</p>
                    <p className="text-yellow-400 text-lg mt-4">¡Nivel 1 completado! ⚡</p>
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
            <>
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex justify-start"
        >
          <div className="bg-gray-800/60 rounded-lg p-3 max-w-[80%] backdrop-blur-sm">
            <p className="text-sm">Hola, somos del Banco Nacional</p>
            <span className="text-xs text-gray-500">10:23</span>
          </div>
        </motion.div>

        {showScam && (
          <>
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex justify-start"
            >
              <div className="bg-gradient-to-br from-red-900/40 to-gray-900/40 rounded-lg p-3 max-w-[80%] border-l-4 border-red-500 backdrop-blur-sm">
                <p className="text-sm mb-2 text-red-400 font-bold">⚠️ ALERTA DE SEGURIDAD</p>
                <p className="text-sm mb-2">
                  Detectamos movimientos sospechosos en tu cuenta. Tu tarjeta será bloqueada en 1 hora.
                </p>
                <p className="text-sm mb-2">
                  Para evitarlo, confirma tus datos enviando:
                </p>
                <div className="bg-red-500/20 border border-red-500/50 rounded p-2 mb-2">
                  <p className="text-xs text-red-300">
                    • Número de tarjeta<br/>
                    • CVV<br/>
                    • Código que llegará por SMS
                  </p>
                </div>
                <motion.p
                  className="text-sm text-yellow-400"
                  animate={{ opacity: [0.6, 1, 0.6] }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                >
                  Tiempo restante: 59:47
                </motion.p>
                <span className="text-xs text-gray-500">10:24</span>
              </div>
            </motion.div>

            {showChoices && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-gradient-to-br from-yellow-900/40 to-gray-900/40 backdrop-blur-sm p-4 rounded-lg border border-yellow-500/50"
              >
                <div className="flex items-center gap-2 mb-3">
                  <AlertTriangle className="w-5 h-5 text-yellow-400" />
                  <p className="text-xs text-yellow-400 font-bold uppercase tracking-wider">¿Qué harás?</p>
                </div>

                <div className="space-y-2">
                  <motion.button
                    whileHover={{ scale: 1.02, boxShadow: '0 0 20px rgba(239, 68, 68, 0.5)' }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => handleChoice('respond')}
                    className="w-full bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 p-3 rounded text-sm transition-all flex items-center justify-between"
                  >
                    <span>Enviar mis datos</span>
                    <X className="w-4 h-4" />
                  </motion.button>

                  <motion.button
                    whileHover={{ scale: 1.02, boxShadow: '0 0 20px rgba(34, 197, 94, 0.5)' }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => handleChoice('verify')}
                    className="w-full bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800 p-3 rounded text-sm transition-all flex items-center justify-between"
                  >
                    <span>Verificar con mi banco</span>
                    <ShieldCheck className="w-4 h-4" />
                  </motion.button>

                  <motion.button
                    whileHover={{ scale: 1.02, boxShadow: '0 0 20px rgba(107, 114, 128, 0.5)' }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => handleChoice('ignore')}
                    className="w-full bg-gradient-to-r from-gray-700 to-gray-800 hover:from-gray-600 hover:to-gray-700 p-3 rounded text-sm transition-all"
                  >
                    Ignorar mensaje
                  </motion.button>
                </div>

                <div className="mt-3 pt-3 border-t border-yellow-500/30">
                  <p className="text-xs text-yellow-400 flex items-center gap-2">
                    <span>💡</span>
                    <span>PISTA: Los bancos NUNCA piden datos por WhatsApp</span>
                  </p>
                </div>
              </motion.div>
            )}
          </>
        )}
        </>
          )}
        </AnimatePresence>
      </div>

      <div className="bg-gray-900 p-3 flex items-center gap-2 border-t border-gray-700">
        <input
          type="text"
          placeholder="Mensaje"
          disabled
          className="flex-1 bg-gray-800 rounded-full px-4 py-2 text-sm text-gray-500 cursor-not-allowed"
        />
        <Send className="w-5 h-5 text-gray-600" />
      </div>
    </motion.div>
  );
}
