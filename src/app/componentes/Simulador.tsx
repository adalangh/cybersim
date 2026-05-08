import { useState } from 'react';
import { Battery, Signal, Wifi, MessageCircle, Instagram, Mail, CreditCard, Lock, Cloud } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { WhatsAppModule } from './modulos/WhatsApp';
import { InstagramModule } from './modulos/Instagram';
import { EmailModule } from './modulos/Correo';
import { BankModule } from './modulos/Banco';
import { CloudModule } from './modulos/Nube';

interface PhoneSimulatorProps {
  onChoice: (choice: string) => void;
  onHacked: (appName: string) => void;
  onLevelComplete: (appName: string) => void;
  completedLevels: number;
}

type App = 'home' | 'whatsapp' | 'instagram' | 'email' | 'bank' | 'cloud';

const apps = [
  { id: 'whatsapp', name: 'WhatsApp', icon: MessageCircle, color: 'bg-green-500', level: 0 },
  { id: 'instagram', name: 'Instagram', icon: Instagram, color: 'bg-gradient-to-br from-purple-500 via-pink-500 to-orange-500', level: 1 },
  { id: 'email', name: 'Correo', icon: Mail, color: 'bg-blue-500', level: 2 },
  { id: 'bank', name: 'Banco', icon: CreditCard, color: 'bg-yellow-600', level: 3 },
  { id: 'cloud', name: 'Cloud', icon: Cloud, color: 'bg-indigo-600', level: 4 }
];

export function PhoneSimulator({ onChoice, onHacked, onLevelComplete, completedLevels }: PhoneSimulatorProps) {
  const [currentApp, setCurrentApp] = useState<App>('home');

  const handleAppClick = (app: App, level: number) => {
    if (level <= completedLevels) {
      setCurrentApp(app);
    }
  };

  const handleModuleComplete = (appName: string) => {
    onLevelComplete(appName);
    setCurrentApp('home');
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-900 to-black p-4">
      <div className="relative">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="w-[375px] h-[812px] bg-black rounded-[60px] shadow-2xl shadow-purple-500/20 border-8 border-gray-800 relative overflow-hidden"
        >
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-40 h-7 bg-black rounded-b-3xl z-20" />

          <div className="h-full bg-gradient-to-b from-blue-950 to-purple-950 relative">
            <div className="px-6 pt-3 flex items-center justify-between text-white text-xs">
              <span>9:41</span>
              <div className="flex items-center gap-1">
                <Signal className="w-3 h-3" />
                <Wifi className="w-3 h-3" />
                <Battery className="w-4 h-4" />
              </div>
            </div>

            <AnimatePresence mode="wait">
              {currentApp === 'home' && (
                <motion.div
                  key="home"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="p-8 pt-16"
                >
                  <div className="mb-8">
                    <h2 className="text-white text-2xl text-center mb-2">Tu Vida Digital</h2>
                    <p className="text-gray-400 text-xs text-center">
                      Nivel {completedLevels + 1} de 5
                    </p>
                    <div className="mt-4 flex gap-1 justify-center">
                      {apps.map((app, idx) => (
                        <div
                          key={idx}
                          className={`h-1 w-10 rounded-full ${
                            idx < completedLevels ? 'bg-green-500' : idx === completedLevels ? 'bg-purple-500' : 'bg-gray-700'
                          }`}
                        />
                      ))}
                    </div>
                  </div>

                  <div className="grid grid-cols-3 gap-6">
                    {apps.map((app) => {
                      const isLocked = app.level > completedLevels;
                      const Icon = app.icon;

                      return (
                        <motion.button
                          key={app.id}
                          onClick={() => !isLocked && handleAppClick(app.id as App, app.level)}
                          className="flex flex-col items-center gap-2 relative"
                          whileHover={!isLocked ? { scale: 1.1 } : {}}
                          whileTap={!isLocked ? { scale: 0.95 } : {}}
                        >
                          <div className={`w-16 h-16 ${app.color} rounded-2xl flex items-center justify-center relative ${
                            isLocked ? 'opacity-40' : ''
                          }`}>
                            <Icon className="w-8 h-8 text-white" />
                            {isLocked && (
                              <div className="absolute inset-0 flex items-center justify-center bg-black/60 rounded-2xl">
                                <Lock className="w-6 h-6 text-white" />
                              </div>
                            )}
                          </div>
                          <span className={`text-white text-xs ${isLocked ? 'opacity-40' : ''}`}>
                            {app.name}
                          </span>
                          {app.level === completedLevels && !isLocked && (
                            <motion.div
                              className="absolute -top-1 -right-1 w-5 h-5 bg-purple-500 rounded-full flex items-center justify-center"
                              animate={{ scale: [1, 1.2, 1] }}
                              transition={{ duration: 1, repeat: Infinity }}
                            >
                              <span className="text-white text-xs">!</span>
                            </motion.div>
                          )}
                          {app.level < completedLevels && (
                            <div className="absolute -top-1 -right-1 w-5 h-5 bg-green-500 rounded-full flex items-center justify-center">
                              <span className="text-white text-xs">✓</span>
                            </div>
                          )}
                        </motion.button>
                      );
                    })}
                  </div>

                  <div className={`mt-8 border rounded-lg p-3 ${
                    completedLevels === 5
                      ? 'bg-green-500/10 border-green-500/30'
                      : 'bg-purple-500/10 border-purple-500/30'
                  }`}>
                    <p className={`text-xs text-center ${
                      completedLevels === 5 ? 'text-green-300' : 'text-purple-300'
                    }`}>
                      {completedLevels === 0 && '🎯 Nivel 1: WhatsApp - Identifica mensajes fraudulentos'}
                      {completedLevels === 1 && '🎯 Nivel 2: Instagram - Detecta cuentas falsas'}
                      {completedLevels === 2 && '🎯 Nivel 3: Correo - Reconoce phishing avanzado'}
                      {completedLevels === 3 && '🎯 Nivel 4: Banco - Evita fraudes financieros'}
                      {completedLevels === 4 && '🎯 Nivel 5: Cloud - NIVEL FINAL'}
                      {completedLevels === 5 && '🎉 ¡TODOS LOS NIVELES COMPLETADOS!'}
                    </p>
                  </div>
                </motion.div>
              )}

              {currentApp === 'whatsapp' && (
                <WhatsAppModule
                  onChoice={onChoice}
                  onHacked={() => onHacked('WhatsApp')}
                  onComplete={() => handleModuleComplete('WhatsApp')}
                  onBack={() => setCurrentApp('home')}
                />
              )}

              {currentApp === 'instagram' && (
                <InstagramModule
                  onChoice={onChoice}
                  onHacked={() => onHacked('Instagram')}
                  onComplete={() => handleModuleComplete('Instagram')}
                  onBack={() => setCurrentApp('home')}
                />
              )}

              {currentApp === 'email' && (
                <EmailModule
                  onChoice={onChoice}
                  onHacked={() => onHacked('Correo')}
                  onComplete={() => handleModuleComplete('Correo')}
                  onBack={() => setCurrentApp('home')}
                />
              )}

              {currentApp === 'bank' && (
                <BankModule
                  onChoice={onChoice}
                  onHacked={() => onHacked('Banco')}
                  onComplete={() => handleModuleComplete('Banco')}
                  onBack={() => setCurrentApp('home')}
                />
              )}

              {currentApp === 'cloud' && (
                <CloudModule
                  onChoice={onChoice}
                  onHacked={() => onHacked('Cloud')}
                  onComplete={() => handleModuleComplete('Cloud')}
                  onBack={() => setCurrentApp('home')}
                />
              )}
            </AnimatePresence>
          </div>
        </motion.div>

        <p className="text-gray-400 text-center mt-6 text-sm">
          Completa cada nivel para desbloquear el siguiente
        </p>
      </div>
    </div>
  );
}
