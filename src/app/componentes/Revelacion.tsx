import { motion } from 'motion/react';
import { Eye, CheckCircle, XCircle, Shield, Lightbulb, TrendingUp } from 'lucide-react';

interface RevelationScreenProps {
  onContinue: () => void;
}

export function RevelationScreen({ onContinue }: RevelationScreenProps) {
  return (
    <div className="min-h-screen bg-black text-white relative overflow-hidden">
      <motion.div
        initial={{ opacity: 1 }}
        animate={{ opacity: 0 }}
        transition={{ duration: 2 }}
        className="absolute inset-0 bg-black z-50"
      />

      <div className="min-h-screen flex items-center justify-center p-6">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ scale: 0, rotate: -180 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ delay: 2, type: "spring", stiffness: 100 }}
            className="flex justify-center mb-12"
          >
            <Eye className="w-28 h-28 text-purple-500" />
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 2.5 }}
            className="text-center mb-16"
          >
            <h1 className="text-6xl md:text-7xl mb-6 uppercase tracking-wider">
              Esto no fue un juego
            </h1>
            <div className="h-1 w-64 mx-auto bg-gradient-to-r from-transparent via-purple-500 to-transparent mb-8" />
            <p className="text-3xl text-gray-400">
              Esto pasa todos los días. A personas reales. Con consecuencias reales.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 3 }}
            className="bg-gradient-to-br from-gray-900 to-black border border-gray-800 p-10 mb-8 backdrop-blur-sm"
          >
            <div className="flex items-center gap-4 mb-8 pb-6 border-b border-gray-800">
              <Shield className="w-10 h-10 text-yellow-500" />
              <h2 className="text-3xl uppercase tracking-wider">Análisis del Ataque</h2>
            </div>

            <div className="space-y-8">
              <div>
                <h3 className="text-2xl text-purple-400 mb-4 flex items-center gap-3">
                  <div className="w-1 h-8 bg-purple-500" />
                  Ataque de Phishing por Email
                </h3>
                <p className="text-gray-400 text-lg">
                  Un correo electrónico diseñado meticulosamente para imitar comunicaciones
                  oficiales de Instagram. Los atacantes usan ingeniería social para
                  manipular tus emociones y forzar decisiones apresuradas.
                </p>
              </div>

              <div className="border-t border-gray-800 pt-8">
                <h3 className="text-xl mb-6 flex items-center gap-3 text-red-400">
                  <XCircle className="w-6 h-6" />
                  SEÑALES DE ALERTA QUE DEBISTE DETECTAR
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <AlertItem
                    title="Dominio falso"
                    description="instagram-verify.com NO es oficial. El dominio real es @instagram.com"
                  />
                  <AlertItem
                    title="Urgencia artificial"
                    description="24 horas es una táctica de presión psicológica para evitar que pienses"
                  />
                  <AlertItem
                    title="Amenaza de pérdida"
                    description="Suspensión permanente genera miedo y pánico para manipularte"
                  />
                  <AlertItem
                    title="Enlaces externos"
                    description="Instagram NUNCA te pedirá verificar tu cuenta por email"
                  />
                </div>
              </div>

              <div className="border-t border-gray-800 pt-8">
                <h3 className="text-xl mb-6 flex items-center gap-3 text-green-400">
                  <CheckCircle className="w-6 h-6" />
                  CÓMO PROTEGERTE
                </h3>
                <div className="space-y-4">
                  <ProtectionItem text="Verifica SIEMPRE el dominio del remitente antes de actuar" />
                  <ProtectionItem text="NO hagas clic en enlaces de correos urgentes o amenazantes" />
                  <ProtectionItem text="Ve directamente a la app/sitio oficial para verificar notificaciones" />
                  <ProtectionItem text="Activa autenticación de dos factores (2FA) en todas tus cuentas críticas" />
                  <ProtectionItem text="Usa gestores de contraseñas para evitar reutilizar credenciales" />
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 3.2 }}
            className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8"
          >
            <div className="bg-gradient-to-br from-purple-900/30 to-transparent border border-purple-500/30 p-6 backdrop-blur-sm">
              <Lightbulb className="w-8 h-8 text-purple-500 mb-3" />
              <p className="text-lg">
                <span className="text-purple-400 font-bold">91%</span> de los ciberataques
                comienzan con un email de phishing
              </p>
            </div>

            <div className="bg-gradient-to-br from-red-900/30 to-transparent border border-red-500/30 p-6 backdrop-blur-sm">
              <TrendingUp className="w-8 h-8 text-red-500 mb-3" />
              <p className="text-lg">
                <span className="text-red-400 font-bold">$12,000</span> es el costo promedio
                de un ataque de phishing exitoso
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 3.4 }}
            className="text-center space-y-4"
          >
            <motion.button
              whileHover={{ scale: 1.05, boxShadow: '0 0 30px rgba(168, 85, 247, 0.5)' }}
              whileTap={{ scale: 0.95 }}
              onClick={onContinue}
              className="bg-purple-600 hover:bg-purple-700 px-12 py-5 text-xl uppercase tracking-widest transition-all block w-full md:w-auto md:inline-block"
            >
              Ver mi Perfil de Riesgo →
            </motion.button>
          </motion.div>
        </div>
      </div>
    </div>
  );
}

function AlertItem({ title, description }: { title: string; description: string }) {
  return (
    <div className="bg-red-500/10 border border-red-500/30 p-4">
      <p className="text-red-400 mb-1 uppercase tracking-wider text-sm">{title}</p>
      <p className="text-gray-400 text-sm">{description}</p>
    </div>
  );
}

function ProtectionItem({ text }: { text: string }) {
  return (
    <div className="flex items-start gap-3 bg-green-500/5 border-l-2 border-green-500 p-4">
      <CheckCircle className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
      <p className="text-gray-300">{text}</p>
    </div>
  );
}
