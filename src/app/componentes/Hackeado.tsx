import { motion } from 'motion/react';
import { AlertTriangle, Instagram, MessageCircle, CreditCard, Users, Skull, Activity, DollarSign } from 'lucide-react';
import { useState, useEffect } from 'react';

interface HackedScreenProps {
  appName: string;
  onContinue: () => void;
}

export function HackedScreen({ appName, onContinue }: HackedScreenProps) {
  const [stage, setStage] = useState(0);
  const [glitchActive, setGlitchActive] = useState(false);

  useEffect(() => {
    setGlitchActive(true);
    const glitchInterval = setInterval(() => {
      setGlitchActive(prev => !prev);
    }, 200);

    const timer1 = setTimeout(() => setStage(1), 1500);
    const timer2 = setTimeout(() => setStage(2), 3000);
    const timer3 = setTimeout(() => setStage(3), 4500);
    const timer4 = setTimeout(() => setStage(4), 6000);

    return () => {
      clearInterval(glitchInterval);
      clearTimeout(timer1);
      clearTimeout(timer2);
      clearTimeout(timer3);
      clearTimeout(timer4);
    };
  }, []);

  const getEvents = () => {
    switch (appName) {
      case 'WhatsApp':
        return [
          { icon: <Activity className="w-6 h-6" />, text: 'Acceso a WhatsApp comprometido', critical: true },
          { icon: <MessageCircle className="w-6 h-6" />, text: 'Leyendo todos tus mensajes privados...' },
          { icon: <Users className="w-6 h-6" />, text: 'Extrayendo lista de contactos (247 personas)...' },
          { icon: <MessageCircle className="w-6 h-6" />, text: 'Enviando malware a tus grupos familiares...' }
        ];
      case 'Instagram':
        return [
          { icon: <Activity className="w-6 h-6" />, text: 'Cuenta de Instagram hackeada', critical: true },
          { icon: <Instagram className="w-6 h-6" />, text: 'Cambiando contraseña y email de recuperación...' },
          { icon: <Users className="w-6 h-6" />, text: 'Publicando contenido fraudulento en tu perfil...' },
          { icon: <MessageCircle className="w-6 h-6" />, text: 'Enviando enlaces maliciosos a 156 seguidores...' }
        ];
      case 'Correo':
        return [
          { icon: <Activity className="w-6 h-6" />, text: 'Acceso total a tu correo electrónico', critical: true },
          { icon: <MessageCircle className="w-6 h-6" />, text: 'Accediendo a emails bancarios y personales...' },
          { icon: <Users className="w-6 h-6" />, text: 'Recopilando datos de cuentas vinculadas...' },
          { icon: <AlertTriangle className="w-6 h-6" />, text: 'Intentando resetear contraseñas de otras apps...' }
        ];
      case 'Banco':
        return [
          { icon: <Activity className="w-6 h-6" />, text: 'ACCESO BANCARIO COMPROMETIDO', critical: true },
          { icon: <CreditCard className="w-6 h-6" />, text: 'Extrayendo datos de tarjeta completos...' },
          { icon: <DollarSign className="w-6 h-6" />, text: 'Realizando transferencia de $5,420.00...' },
          { icon: <AlertTriangle className="w-6 h-6" />, text: 'Vendiendo tus datos en la dark web...' }
        ];
      default:
        return [];
    }
  };

  const events = getEvents();

  return (
    <div className="min-h-screen bg-black text-white relative overflow-hidden">
      <motion.div
        className="absolute inset-0 bg-red-600"
        animate={{ opacity: glitchActive ? [0.3, 0.5, 0.3] : 0.3 }}
        transition={{ duration: 0.1 }}
      />

      {glitchActive && (
        <>
          <motion.div
            className="absolute inset-0"
            style={{
              background: 'repeating-linear-gradient(0deg, transparent 0px, rgba(255,0,0,0.1) 2px, transparent 4px)',
            }}
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 0.1, repeat: Infinity }}
          />
          <motion.div
            className="absolute inset-0 mix-blend-overlay"
            animate={{ opacity: [0, 0.5, 0] }}
            transition={{ duration: 0.05, repeat: Infinity }}
            style={{
              background: 'linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.1) 50%, transparent 100%)',
            }}
          />
        </>
      )}

      <div className="relative z-10 min-h-screen flex items-center justify-center p-6">
        <div className="max-w-3xl w-full">
          <motion.div
            initial={{ scale: 0, rotate: -180 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ type: "spring", stiffness: 200 }}
            className="flex justify-center mb-8"
          >
            <motion.div
              animate={{
                rotate: [0, 5, -5, 5, 0],
                scale: [1, 1.1, 1, 1.1, 1]
              }}
              transition={{ duration: 0.5, repeat: Infinity, repeatDelay: 1 }}
            >
              <Skull className="w-32 h-32 text-white" />
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-12"
          >
            <motion.h1
              className="text-6xl md:text-8xl mb-6 uppercase tracking-wider"
              animate={{ textShadow: glitchActive ? ['0 0 10px #fff', '0 0 20px #f00', '0 0 10px #fff'] : '0 0 10px #fff' }}
            >
              ACCESO COMPROMETIDO
            </motion.h1>
            <motion.div
              className="h-1 w-96 mx-auto bg-white mb-8"
              animate={{ scaleX: [1, 0.8, 1] }}
              transition={{ duration: 1, repeat: Infinity }}
            />
            <p className="text-2xl text-red-100">
              {appName.toUpperCase()} - SISTEMA INFILTRADO
            </p>
          </motion.div>

          <div className="space-y-3 mb-12">
            {events.map((event, index) => (
              <EventLog
                key={index}
                icon={event.icon}
                text={event.text}
                show={stage >= index}
                critical={event.critical}
              />
            ))}
          </div>

          {stage >= 4 && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center"
            >
              <div className="bg-black/50 border border-white/20 p-8 backdrop-blur-sm mb-8">
                <p className="text-xl mb-4">
                  {appName === 'Banco'
                    ? 'Tu dinero está siendo transferido en este momento.'
                    : 'Tu información personal está siendo vendida mientras lees esto.'}
                </p>
                <p className="text-red-300">
                  Una mala decisión. Consecuencias irreversibles.
                </p>
              </div>

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={onContinue}
                className="bg-white text-red-600 px-12 py-4 text-xl uppercase tracking-wider hover:bg-gray-100 transition-colors"
              >
                Continuar →
              </motion.button>
            </motion.div>
          )}
        </div>
      </div>
    </div>
  );
}

function EventLog({ icon, text, show, critical = false }: {
  icon: React.ReactNode;
  text: string;
  show: boolean;
  critical?: boolean;
}) {
  if (!show) return null;

  return (
    <motion.div
      initial={{ opacity: 0, x: -50 }}
      animate={{ opacity: 1, x: 0 }}
      className={`flex items-center gap-4 p-5 border-l-4 ${
        critical
          ? 'bg-red-900/50 border-white'
          : 'bg-white/10 border-red-400'
      } backdrop-blur-sm`}
    >
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
        className="flex-shrink-0"
      >
        {icon}
      </motion.div>
      <p className="flex-1 text-lg">{text}</p>
      <motion.div
        animate={{ scale: [1, 1.5, 1], opacity: [1, 0.5, 1] }}
        transition={{ duration: 1, repeat: Infinity }}
        className="w-3 h-3 rounded-full bg-red-500 flex-shrink-0"
      />
    </motion.div>
  );
}
