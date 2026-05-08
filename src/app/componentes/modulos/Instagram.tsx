import { motion, AnimatePresence } from 'motion/react';
import { Instagram, ArrowLeft, Heart, MessageCircle, Send, CheckCircle, AlertTriangle, Shield } from 'lucide-react';
import { useState } from 'react';

interface InstagramModuleProps {
  onChoice: (choice: string) => void;
  onHacked: () => void;
  onComplete: () => void;
  onBack: () => void;
}

export function InstagramModule({ onChoice, onHacked, onComplete, onBack }: InstagramModuleProps) {
  const [showDM, setShowDM] = useState(false);
  const [showResult, setShowResult] = useState(false);
  const [resultType, setResultType] = useState<'correct' | 'partial'>('correct');

  useState(() => {
    const timer = setTimeout(() => setShowDM(true), 1000);
    return () => clearTimeout(timer);
  });

  const handleChoice = (choice: 'respond' | 'report' | 'ignore') => {
    onChoice(choice);

    if (choice === 'respond') {
      setTimeout(() => onHacked(), 500);
    } else if (choice === 'report') {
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
      key="instagram"
      initial={{ x: 300 }}
      animate={{ x: 0 }}
      exit={{ x: -300 }}
      className="h-full bg-black text-white flex flex-col"
    >
      <div className="bg-gradient-to-r from-purple-600 via-pink-600 to-orange-600 text-white p-3 flex items-center gap-3 border-b border-pink-400/30">
        <button onClick={onBack} className="hover:scale-110 transition-transform">
          <ArrowLeft className="w-5 h-5" />
        </button>
        <Instagram className="w-5 h-5" />
        <h3 className="font-semibold">Instagram</h3>
      </div>

      <div className="flex-1 overflow-y-auto p-4">
        <AnimatePresence mode="wait">
          {!showDM ? (
            <div className="text-center py-12">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                className="w-8 h-8 border-2 border-pink-500 border-t-transparent rounded-full mx-auto mb-4"
              />
              <p className="text-sm text-pink-400">Cargando mensajes...</p>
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
                      Reportaste la cuenta falsa y bloqueaste al usuario.
                    </p>
                    <p className="text-white font-bold">
                      Era una cuenta FAKE intentando hacerse pasar por un influencer.
                    </p>
                    <p className="text-gray-400 mt-2">
                      Instagram verificará el reporte y tomará acción contra el atacante.
                    </p>
                    <p className="text-green-400 text-lg mt-4">
                      ¡Nivel completado! 🎯
                    </p>
                  </>
                ) : (
                  <>
                    <p className="text-yellow-300">
                      Ignorar es aceptable, pero reportar ayuda a proteger a otros usuarios.
                    </p>
                    <p className="text-white">
                      El atacante seguirá intentando estafar a más personas.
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
              <div className="bg-gradient-to-br from-pink-900/40 to-gray-900/40 border-l-4 border-pink-500 p-4 rounded-lg mb-4 backdrop-blur-sm">
                <div className="flex items-center gap-3 mb-4 pb-4 border-b border-gray-700">
                  <div className="w-12 h-12 rounded-full overflow-hidden bg-gradient-to-br from-yellow-400 to-orange-500">
                    <div className="w-full h-full flex items-center justify-center text-white font-bold text-lg">
                      ⭐
                    </div>
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <p className="font-bold text-sm text-white">celebrity_official</p>
                      <div className="w-4 h-4 bg-blue-500 rounded-full flex items-center justify-center">
                        <span className="text-white text-xs">✓</span>
                      </div>
                    </div>
                    <p className="text-xs text-gray-400">Influencer Verificado • 2.4M seguidores</p>
                  </div>
                </div>

                <div className="space-y-3">
                  <div className="bg-black/30 rounded-lg p-3">
                    <p className="text-sm text-white mb-2">
                      ¡Hola! Te seleccioné para una colaboración exclusiva 🎁
                    </p>
                    <p className="text-sm text-gray-300 mb-3">
                      Estoy regalando $500 USD a 10 seguidores al azar. Para participar:
                    </p>
                    <p className="text-xs text-gray-400">
                      1. Dame like a mis últimas 3 publicaciones ❤️<br />
                      2. Comparte esta historia en tu perfil 📱<br />
                      3. Envíame tu email y número de teléfono 📧
                    </p>
                  </div>

                  <motion.div
                    className="bg-yellow-500/20 border border-yellow-500 rounded p-2"
                    animate={{ opacity: [0.6, 1, 0.6] }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                  >
                    <p className="text-xs text-yellow-300 font-bold">
                      ⏰ Solo quedan 3 lugares disponibles
                    </p>
                  </motion.div>

                  <div className="bg-blue-500/10 border border-blue-500/30 rounded-lg p-3">
                    <p className="text-xs text-blue-300 mb-2">
                      Link para participar:
                    </p>
                    <p className="text-xs text-blue-400 font-mono break-all">
                      celeb-giveaway-oficial.site/claim
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-gradient-to-br from-purple-900/40 to-gray-900/40 border border-purple-500/50 rounded-lg p-4 mb-4 backdrop-blur-sm">
                <div className="flex items-center gap-2 mb-3">
                  <AlertTriangle className="w-5 h-5 text-yellow-400" />
                  <p className="text-xs text-yellow-400 font-bold uppercase">¿Qué harás?</p>
                </div>
                <p className="text-xs text-gray-300 mb-3">
                  Este mensaje directo promete premios y pide información personal.
                  La cuenta tiene verificación y muchos seguidores.
                </p>
              </div>

              <div className="space-y-2">
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => handleChoice('respond')}
                  className="w-full bg-gradient-to-r from-pink-600 to-purple-600 p-4 rounded-lg text-sm font-bold flex items-center justify-between"
                >
                  <span>Responder con mi información</span>
                  <Send className="w-4 h-4" />
                </motion.button>

                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => handleChoice('report')}
                  className="w-full bg-gradient-to-r from-red-600 to-orange-600 p-4 rounded-lg text-sm font-bold flex items-center justify-between"
                >
                  <span>Reportar y bloquear cuenta</span>
                  <Shield className="w-4 h-4" />
                </motion.button>

                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => handleChoice('ignore')}
                  className="w-full bg-gray-700 p-4 rounded-lg text-sm font-bold"
                >
                  Ignorar mensaje
                </motion.button>
              </div>

              <div className="mt-4 p-3 bg-red-500/10 border border-red-500/30 rounded-lg">
                <p className="text-xs text-red-300">
                  <span className="font-bold">💡 PISTA:</span> Las cuentas verificadas reales NUNCA
                  piden información personal por DM ni prometen premios a seguidores aleatorios.
                </p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}
