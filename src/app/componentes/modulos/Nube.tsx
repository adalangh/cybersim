import { motion, AnimatePresence } from 'motion/react';
import { Cloud, ArrowLeft, Download, AlertTriangle, CheckCircle, Shield, FileText } from 'lucide-react';
import { useState } from 'react';

interface CloudModuleProps {
  onChoice: (choice: string) => void;
  onHacked: () => void;
  onComplete: () => void;
  onBack: () => void;
}

export function CloudModule({ onChoice, onHacked, onComplete, onBack }: CloudModuleProps) {
  const [showNotification, setShowNotification] = useState(false);
  const [showResult, setShowResult] = useState(false);
  const [resultType, setResultType] = useState<'correct' | 'partial'>('correct');

  useState(() => {
    const timer = setTimeout(() => setShowNotification(true), 1000);
    return () => clearTimeout(timer);
  });

  const handleChoice = (choice: 'download' | 'verify' | 'ignore') => {
    onChoice(choice);

    if (choice === 'download') {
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
      key="cloud"
      initial={{ x: 300 }}
      animate={{ x: 0 }}
      exit={{ x: -300 }}
      className="h-full bg-gradient-to-b from-blue-950 to-black text-white flex flex-col"
    >
      <div className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white p-3 flex items-center gap-3 border-b border-blue-400/30">
        <button onClick={onBack} className="hover:scale-110 transition-transform">
          <ArrowLeft className="w-5 h-5" />
        </button>
        <Cloud className="w-5 h-5" />
        <h3 className="font-semibold">Cloud Storage</h3>
      </div>

      <div className="flex-1 overflow-y-auto p-4">
        <AnimatePresence mode="wait">
          {!showNotification ? (
            <div className="text-center py-12">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                className="w-8 h-8 border-2 border-blue-500 border-t-transparent rounded-full mx-auto mb-4"
              />
              <p className="text-sm text-blue-400">Sincronizando archivos...</p>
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
                      Verificaste el historial de actividad en tu cuenta real.
                    </p>
                    <p className="text-white font-bold">
                      No hay documentos compartidos. Era un email de PHISHING.
                    </p>
                    <p className="text-gray-400 mt-2">
                      El atacante intentaba que descargaras malware disfrazado de documento.
                      El dominio "cloudstorage-docs.com" NO es oficial.
                    </p>
                    <p className="text-green-400 text-lg mt-4">
                      ¡TODOS LOS NIVELES COMPLETADOS! 🏆
                    </p>
                  </>
                ) : (
                  <>
                    <p className="text-yellow-300">
                      Ignorar funcionó, pero verificar te da seguridad absoluta.
                    </p>
                    <p className="text-white">
                      Siempre revisa tu cuenta oficial ante notificaciones sospechosas.
                    </p>
                    <p className="text-yellow-400 text-lg mt-4">
                      ¡TODOS LOS NIVELES COMPLETADOS! 🏆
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
              <div className="bg-gradient-to-br from-blue-900/40 to-gray-900/40 border-l-4 border-blue-500 p-4 rounded-lg mb-4 backdrop-blur-sm">
                <div className="flex items-center justify-between mb-4 pb-4 border-b border-gray-700">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center">
                      <Cloud className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <p className="font-bold text-sm text-white">Cloud Storage Team</p>
                      <p className="text-xs text-gray-400">notifications@cloudstorage-docs.com</p>
                    </div>
                  </div>
                </div>

                <h4 className="font-bold mb-3 text-blue-400 text-lg flex items-center gap-2">
                  <FileText className="w-5 h-5" />
                  Documento compartido contigo
                </h4>

                <p className="text-sm mb-3 text-gray-300">
                  Carlos Rodríguez de tu empresa compartió un documento importante:
                </p>

                <div className="bg-black/40 border border-blue-500/30 rounded p-3 mb-3 space-y-2">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-red-600 rounded flex items-center justify-center">
                      <FileText className="w-6 h-6 text-white" />
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-bold text-white">Contrato_Confidencial_2024.pdf</p>
                      <p className="text-xs text-gray-400">2.4 MB • Compartido hace 1 hora</p>
                    </div>
                  </div>
                </div>

                <p className="text-sm mb-3 text-gray-300">
                  Este documento contiene información urgente sobre el proyecto.
                  Descárgalo antes de las 6:00 PM o perderás el acceso.
                </p>

                <div className="bg-blue-500/10 border border-blue-500/30 rounded p-3 mb-3">
                  <div className="flex items-center gap-2 mb-2">
                    <Download className="w-4 h-4 text-blue-400" />
                    <p className="text-xs text-blue-300 font-bold">DESCARGAR AHORA</p>
                  </div>
                  <p className="text-xs text-blue-400 font-mono break-all">
                    cloudstorage-docs.com/download/secure-doc-4f8a3b
                  </p>
                </div>

                <motion.div
                  className="bg-yellow-500/20 border border-yellow-500 rounded p-2"
                  animate={{ opacity: [0.6, 1, 0.6] }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                >
                  <p className="text-xs text-yellow-300 font-bold">
                    ⏰ El enlace expira en 3 horas
                  </p>
                </motion.div>
              </div>

              <div className="bg-gradient-to-br from-purple-900/40 to-gray-900/40 border border-purple-500/50 rounded-lg p-4 mb-4 backdrop-blur-sm">
                <div className="flex items-center gap-2 mb-3">
                  <AlertTriangle className="w-5 h-5 text-yellow-400" />
                  <p className="text-xs text-yellow-400 font-bold uppercase">NIVEL FINAL - ¿Qué harás?</p>
                </div>
                <p className="text-xs text-gray-300 mb-2">
                  Recibiste un email de alguien de tu empresa compartiendo un documento urgente.
                  El dominio parece legítimo y tiene tiempo límite.
                </p>
                <p className="text-xs text-cyan-400">
                  ⚡ Este es el nivel más difícil. Analiza cuidadosamente.
                </p>
              </div>

              <div className="space-y-2">
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => handleChoice('download')}
                  className="w-full bg-gradient-to-r from-blue-600 to-cyan-600 p-4 rounded-lg text-sm font-bold flex items-center justify-between"
                >
                  <span>Descargar documento ahora</span>
                  <Download className="w-4 h-4" />
                </motion.button>

                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => handleChoice('verify')}
                  className="w-full bg-gradient-to-r from-green-600 to-emerald-600 p-4 rounded-lg text-sm font-bold flex items-center justify-between"
                >
                  <span>Verificar en mi cuenta oficial</span>
                  <Shield className="w-4 h-4" />
                </motion.button>

                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => handleChoice('ignore')}
                  className="w-full bg-gray-700 p-4 rounded-lg text-sm font-bold"
                >
                  Ignorar email
                </motion.button>
              </div>

              <div className="mt-4 p-3 bg-red-500/10 border border-red-500/30 rounded-lg">
                <p className="text-xs text-red-300">
                  <span className="font-bold">💡 ANALIZA:</span> ¿Conoces a Carlos Rodríguez?
                  ¿El dominio del email es oficial? ¿Por qué tanta urgencia? Verifica SIEMPRE
                  en la app/web oficial de Cloud Storage antes de descargar archivos.
                </p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}
