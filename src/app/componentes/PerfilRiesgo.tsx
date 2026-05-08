import { motion } from 'motion/react';
import { AlertCircle, Award, RefreshCw, Share2, Trophy, Target, BookOpen, CheckCircle } from 'lucide-react';

interface RiskProfileProps {
  choices: string[];
  completedLevels: number;
  onRestart: () => void;
}

export function RiskProfile({ choices, completedLevels, onRestart }: RiskProfileProps) {
  const hasAnyWrong = choices.some(c => c === 'open' || c === 'respond' || c === 'click' || c === 'proceed');
  const hasAllCorrect = choices.filter(c => c === 'verify' || c === 'report' || c === 'contact').length === completedLevels;

  const riskLevel = hasAnyWrong ? 'high' : hasAllCorrect ? 'low' : 'medium';

  const profiles = {
    high: {
      level: 'OBJETIVO FÁCIL',
      color: 'red',
      gradient: 'from-red-600 to-red-800',
      bgGradient: 'from-red-950/50 to-black',
      description: 'Caíste en uno o más ataques. Eres extremadamente vulnerable a la ingeniería social. Los atacantes pueden manipularte usando presión psicológica, urgencia y miedo.',
      score: 25,
      icon: '🔴',
      recommendations: [
        'Completa un curso de concientización en ciberseguridad urgentemente',
        'Activa 2FA en TODAS tus cuentas (WhatsApp, Instagram, Email, Banco)',
        'NUNCA compartas CVV, PIN o códigos SMS con nadie',
        'Implementa un gestor de contraseñas y usa contraseñas únicas',
        'Ante cualquier urgencia, verifica SIEMPRE con la fuente oficial',
      ]
    },
    medium: {
      level: 'VULNERABLE',
      color: 'yellow',
      gradient: 'from-yellow-600 to-yellow-800',
      bgGradient: 'from-yellow-950/50 to-black',
      description: 'Tienes nociones básicas pero inconsistentes. Algunas decisiones fueron correctas, otras no. Necesitas desarrollar criterio constante para detectar amenazas.',
      score: 60,
      icon: '🟡',
      recommendations: [
        'Practica identificación de phishing regularmente',
        'Aprende a verificar dominios y remitentes sistemáticamente',
        'Desarrolla escepticismo ante mensajes urgentes o amenazantes',
        'Reporta intentos de fraude a las autoridades correspondientes',
        'Educa a tu círculo cercano sobre estas amenazas',
      ]
    },
    low: {
      level: 'USUARIO SEGURO',
      color: 'green',
      gradient: 'from-green-600 to-green-800',
      bgGradient: 'from-green-950/50 to-black',
      description: '¡Excelente! Tomaste las decisiones correctas en todos los niveles. Demostraste criterio superior al verificar antes de actuar. Tu comportamiento digital es ejemplar.',
      score: 95,
      icon: '🟢',
      recommendations: [
        'Mantente actualizado sobre nuevas tácticas de cibercrimen',
        'Comparte este conocimiento con amigos y familiares vulnerables',
        'Considera certificaciones profesionales en ciberseguridad',
        'Participa en programas comunitarios de concientización',
        'Mantén tu nivel de alerta sin volverse paranoico',
      ]
    }
  };

  const profile = profiles[riskLevel];

  return (
    <div className="min-h-screen bg-black text-white relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(139,92,246,0.1)_0%,transparent_70%)]" />

      <div className="relative z-10 max-w-5xl mx-auto px-6 py-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <motion.div
            initial={{ scale: 0, rotate: -180 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ type: "spring", stiffness: 150 }}
            className="mb-8"
          >
            <Trophy className="w-24 h-24 mx-auto text-purple-500" />
          </motion.div>
          <h1 className="text-5xl md:text-6xl mb-4 uppercase tracking-wider">
            Análisis de Perfil de Riesgo
          </h1>
          <div className="h-1 w-96 mx-auto bg-gradient-to-r from-transparent via-purple-500 to-transparent mb-6" />
          <p className="text-gray-500 text-xl">Completaste {completedLevels} de 5 niveles</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-8"
        >
          {['WhatsApp', 'Instagram', 'Correo', 'Banco', 'Cloud'].map((app, idx) => (
            <div
              key={app}
              className={`p-4 rounded border ${
                idx < completedLevels
                  ? 'bg-green-500/10 border-green-500/30'
                  : 'bg-gray-800/30 border-gray-700'
              }`}
            >
              <div className="flex items-center justify-between mb-2">
                <p className="text-sm">{app}</p>
                {idx < completedLevels && <CheckCircle className="w-4 h-4 text-green-500" />}
              </div>
              <p className="text-xs text-gray-500">
                {idx < completedLevels ? 'Completado' : 'Bloqueado'}
              </p>
            </div>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.4 }}
          className={`bg-gradient-to-br ${profile.bgGradient} border-2 border-${profile.color}-500/50 p-12 mb-8 backdrop-blur-sm`}
        >
          <div className="text-center mb-10">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.6, type: "spring" }}
              className="text-8xl mb-6"
            >
              {profile.icon}
            </motion.div>
            <h2 className="text-5xl mb-6 uppercase tracking-wider">{profile.level}</h2>

            <div className="max-w-2xl mx-auto mb-8">
              <div className="relative h-6 bg-gray-900 overflow-hidden border border-gray-700">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${profile.score}%` }}
                  transition={{ duration: 1.5, delay: 0.8, ease: "easeOut" }}
                  className={`h-full bg-gradient-to-r ${profile.gradient} relative`}
                >
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent"
                    animate={{ x: ['-200%', '200%'] }}
                    transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                  />
                </motion.div>
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="text-sm font-bold text-white mix-blend-difference">
                    PUNTUACIÓN: {profile.score}/100
                  </span>
                </div>
              </div>
            </div>
          </div>

          <p className="text-xl text-gray-300 text-center leading-relaxed">
            {profile.description}
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="bg-gradient-to-br from-gray-900 to-black border border-gray-800 p-10 mb-8 backdrop-blur-sm"
        >
          <div className="flex items-center gap-4 mb-8 pb-6 border-b border-gray-800">
            <Target className="w-8 h-8 text-purple-500" />
            <h3 className="text-3xl uppercase tracking-wider">Plan de Mejora Personalizado</h3>
          </div>
          <div className="space-y-4">
            {profile.recommendations.map((rec, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.8 + index * 0.1 }}
                className="flex items-start gap-4 bg-gray-800/30 border-l-4 border-purple-500 p-5"
              >
                <div className="flex-shrink-0 w-8 h-8 rounded-full bg-purple-500/20 flex items-center justify-center text-purple-400 font-bold">
                  {index + 1}
                </div>
                <p className="text-gray-300 text-lg flex-1">{rec}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1 }}
          className="bg-gradient-to-r from-purple-900/30 via-pink-900/30 to-purple-900/30 border border-purple-500/30 p-8 mb-8 backdrop-blur-sm text-center"
        >
          <Award className="w-16 h-16 mx-auto mb-4 text-purple-400" />
          <h3 className="text-2xl mb-3 uppercase tracking-wider">Certificado de Experiencia</h3>
          <p className="text-gray-300 mb-2">
            Has completado {completedLevels}/4 niveles de <span className="text-purple-400 font-bold">CyberSim</span>
          </p>
          <div className="inline-block bg-purple-500/20 border border-purple-500/50 px-6 py-3 mt-4">
            <p className="text-purple-300 uppercase tracking-widest">
              Sobreviviente Digital - Nivel {completedLevels}
            </p>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
          className="space-y-6"
        >
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <motion.button
              whileHover={{ scale: 1.05, boxShadow: '0 0 30px rgba(168, 85, 247, 0.5)' }}
              whileTap={{ scale: 0.95 }}
              onClick={onRestart}
              className="flex items-center justify-center gap-3 bg-purple-600 hover:bg-purple-700 px-10 py-5 text-lg uppercase tracking-wider transition-all"
            >
              <RefreshCw className="w-5 h-5" />
              Volver al Inicio
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.05, boxShadow: '0 0 30px rgba(75, 85, 99, 0.5)' }}
              whileTap={{ scale: 0.95 }}
              onClick={() => alert('¡Comparte tu resultado en redes sociales!\n\nFuncionalidad próximamente.')}
              className="flex items-center justify-center gap-3 bg-gray-700 hover:bg-gray-600 px-10 py-5 text-lg uppercase tracking-wider transition-all"
            >
              <Share2 className="w-5 h-5" />
              Compartir Resultado
            </motion.button>
          </div>

          <div className="text-center">
            <motion.button
              whileHover={{ scale: 1.05, boxShadow: '0 0 30px rgba(59, 130, 246, 0.5)' }}
              whileTap={{ scale: 0.95 }}
              onClick={() => alert('📚 Recursos de Aprendizaje\n\n• Cursos de ciberseguridad\n• Guías de protección digital\n• Tips de seguridad diaria\n\nPróximamente disponible.')}
              className="flex items-center justify-center gap-3 bg-blue-700 hover:bg-blue-600 px-10 py-5 text-lg uppercase tracking-wider transition-all inline-flex"
            >
              <BookOpen className="w-5 h-5" />
              Recursos de Aprendizaje
            </motion.button>
          </div>
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.4 }}
          className="text-center text-gray-600 mt-12 text-xs uppercase tracking-[0.3em]"
        >
          // Las personas no cambian por información. Cambian por experiencia.
        </motion.p>
      </div>
    </div>
  );
}
