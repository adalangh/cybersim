import { motion } from 'motion/react';
import { Trophy, Star, Award, ArrowRight, RefreshCw } from 'lucide-react';

interface CompletionScreenProps {
  completedLevels: number;
  onViewProfile: () => void;
  onRestart: () => void;
}

export function CompletionScreen({ completedLevels, onViewProfile, onRestart }: CompletionScreenProps) {
  return (
    <div className="min-h-screen bg-black text-white relative overflow-hidden">
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(139,92,246,0.2)_0%,transparent_70%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_20%,rgba(236,72,153,0.15)_0%,transparent_50%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_80%,rgba(59,130,246,0.15)_0%,transparent_50%)]" />
      </div>

      <motion.div
        className="absolute inset-0"
        style={{
          backgroundImage: `repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(139,92,246,0.1) 2px, rgba(139,92,246,0.1) 4px)`
        }}
        animate={{ y: [0, 20] }}
        transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
      />

      <div className="relative z-10 min-h-screen flex items-center justify-center p-6">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ scale: 0, rotate: -180 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ type: "spring", stiffness: 100, delay: 0.2 }}
            className="mb-12"
          >
            <motion.div
              animate={{
                scale: [1, 1.1, 1],
                rotate: [0, 5, -5, 0]
              }}
              transition={{ duration: 3, repeat: Infinity }}
              className="inline-block"
            >
              <Trophy className="w-32 h-32 mx-auto text-yellow-500" />
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="mb-12"
          >
            <h1 className="text-6xl md:text-7xl mb-6 uppercase tracking-wider bg-gradient-to-r from-yellow-400 via-pink-500 to-purple-500 bg-clip-text text-transparent">
              ¡FELICITACIONES!
            </h1>
            <div className="h-1 w-96 mx-auto bg-gradient-to-r from-transparent via-purple-500 to-transparent mb-8" />
            <p className="text-3xl text-gray-300 mb-4">
              Has completado todos los niveles de CyberSim
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.8 }}
            className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-12"
          >
            {['WhatsApp', 'Instagram', 'Correo', 'Banco', 'Cloud'].map((level, index) => (
              <motion.div
                key={level}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1 + index * 0.1 }}
                className="bg-gradient-to-br from-green-900/30 to-emerald-900/30 border border-green-500/50 p-6 rounded-lg backdrop-blur-sm"
              >
                <Star className="w-8 h-8 text-yellow-500 mx-auto mb-3" />
                <p className="text-sm font-bold text-green-400">NIVEL {index + 1}</p>
                <p className="text-xs text-gray-400 mt-1">{level}</p>
              </motion.div>
            ))}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.5 }}
            className="bg-gradient-to-br from-purple-900/50 to-pink-900/50 border-2 border-purple-500/50 rounded-xl p-8 mb-12 backdrop-blur-sm"
          >
            <Award className="w-16 h-16 mx-auto mb-4 text-purple-400" />
            <h2 className="text-3xl mb-4 uppercase tracking-wider">Logro Desbloqueado</h2>
            <p className="text-xl text-purple-300 mb-2">🏆 DEFENSOR CIBERNÉTICO</p>
            <p className="text-gray-400">
              Demostraste habilidades excepcionales identificando y evitando amenazas digitales
              en múltiples escenarios de alta complejidad.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 2 }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <motion.button
              whileHover={{ scale: 1.05, boxShadow: '0 0 30px rgba(168, 85, 247, 0.5)' }}
              whileTap={{ scale: 0.95 }}
              onClick={onViewProfile}
              className="flex items-center justify-center gap-3 bg-gradient-to-r from-purple-600 to-pink-600 px-12 py-5 rounded-lg text-xl uppercase tracking-wider"
            >
              Ver Perfil de Riesgo
              <ArrowRight className="w-6 h-6" />
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.05, boxShadow: '0 0 30px rgba(75, 85, 99, 0.5)' }}
              whileTap={{ scale: 0.95 }}
              onClick={onRestart}
              className="flex items-center justify-center gap-3 bg-gray-700 hover:bg-gray-600 px-12 py-5 rounded-lg text-xl uppercase tracking-wider"
            >
              <RefreshCw className="w-6 h-6" />
              Jugar de Nuevo
            </motion.button>
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 2.5 }}
            className="mt-12 text-gray-600 text-xs uppercase tracking-[0.3em]"
          >
            // Tu criterio digital es ahora tu mejor defensa
          </motion.p>
        </div>
      </div>
    </div>
  );
}
