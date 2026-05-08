import { Shield, Zap, Code } from 'lucide-react';
import { motion } from 'motion/react';
import { GlitchText } from './efectos/TextoGlitch';
import { ScanLine } from './efectos/LineaEscaneo';

interface WelcomeScreenProps {
  onStart: () => void;
}

export function WelcomeScreen({ onStart }: WelcomeScreenProps) {
  return (
    <div className="min-h-screen bg-black text-white relative overflow-hidden">
      <ScanLine />

      {/* Background Effects */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(0,255,255,0.15)_0%,transparent_50%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_80%,rgba(255,0,255,0.15)_0%,transparent_50%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(0,255,0,0.1)_0%,transparent_70%)]" />
      </div>

      {/* Animated Grid */}
      <motion.div
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage: `
            repeating-linear-gradient(
              0deg,
              transparent,
              transparent 2px,
              rgba(0,255,255,0.3) 2px,
              rgba(0,255,255,0.3) 4px
            )
          `
        }}
        animate={{ y: [0, 20] }}
        transition={{
          duration: 2,
          repeat: Infinity,
          ease: "linear"
        }}
      />

{/* CTRL + ALT + ELITE */}
<div
  className="
    absolute
    top-4
    right-4
    sm:top-6
    sm:right-6
    md:top-8
    md:right-10
    z-20
  "
>
  <div
    className="
      text-[10px]
      sm:text-sm
      md:text-xl
      lg:text-2xl
      font-bold
      tracking-[0.2em]
      md:tracking-[0.3em]
      uppercase
      text-cyan-400
    "
  >
    CTRL + ALT + ELITE
  </div>
</div>

      {/* Main Content */}
      <div className="min-h-screen flex items-center justify-center relative z-10 px-4 py-10 sm:px-6">
        <div className="w-full max-w-6xl mx-auto text-center">

          {/* Logo */}
          <motion.div
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{
              duration: 0.8,
              type: "spring"
            }}
            className="mb-8 sm:mb-10 flex justify-center"
          >
            <div className="relative">

              <motion.div
                animate={{ rotate: 360 }}
                transition={{
                  duration: 20,
                  repeat: Infinity,
                  ease: "linear"
                }}
                className="
                  absolute
                  inset-0
                  border-2
                  border-cyan-500/30
                  rounded-full
                  w-28 h-28
                  sm:w-36 sm:h-36
                  md:w-40 md:h-40
                  blur-sm
                "
              />

              <motion.div
                animate={{ rotate: -360 }}
                transition={{
                  duration: 15,
                  repeat: Infinity,
                  ease: "linear"
                }}
                className="
                  absolute
                  inset-3
                  sm:inset-4
                  border-2
                  border-magenta-500/30
                  rounded-full
                  blur-sm
                "
              />

              <div className="
                relative
                w-28 h-28
                sm:w-36 sm:h-36
                md:w-40 md:h-40
                flex items-center justify-center
                bg-gradient-to-br
                from-cyan-500
                via-purple-500
                to-magenta-500
                rounded-full
                p-1
              ">
                <div className="bg-black rounded-full w-full h-full flex items-center justify-center">
                  <Code className="w-12 h-12 sm:w-16 sm:h-16 md:w-20 md:h-20 text-cyan-400" />
                </div>
              </div>

            </div>
          </motion.div>

          {/* CyberSim */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            className="mb-4 sm:mb-6"
          >
            <motion.h1
              animate={{
                textShadow: [
                  "0 0 10px #00ffff",
                  "0 0 25px #ff00ff",
                  "0 0 15px #00ff00",
                  "0 0 30px #00ffff",
                ],
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
              }}
              className="
                text-5xl
                sm:text-6xl
                md:text-8xl
                lg:text-[9rem]
                font-black
                tracking-wide
                sm:tracking-widest
                uppercase
                bg-gradient-to-r
                from-cyan-400
                via-magenta-500
                to-green-400
                bg-clip-text
                text-transparent
                leading-none
                break-words
              "
            >
              CyberSim
            </motion.h1>
          </motion.div>

          {/* Divider */}
          <motion.div
            className="h-1 w-full max-w-xs sm:max-w-md md:max-w-2xl mx-auto mb-6 sm:mb-8"
            style={{
              background:
                'linear-gradient(90deg, transparent, #00ffff, #ff00ff, #00ff00, transparent)'
            }}
            animate={{
              opacity: [0.5, 1, 0.5]
            }}
            transition={{
              duration: 2,
              repeat: Infinity
            }}
          />

          {/* Description */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="space-y-4 sm:space-y-6 mb-10 sm:mb-12"
          >
            <p className="
              text-xl
              sm:text-2xl
              md:text-4xl
              text-transparent
              bg-gradient-to-r
              from-cyan-300
              via-white
              to-magenta-300
              bg-clip-text
              uppercase
              tracking-wide
            ">
              Simulador de Ciberamenazas de Élite
            </p>

            <p className="
              text-sm
              sm:text-base
              md:text-xl
              text-gray-400
              max-w-3xl
              mx-auto
              border-l-4
              border-cyan-500
              pl-4
              sm:pl-6
              text-left
              leading-relaxed
            ">
              Entrena tu mente contra los ataques más sofisticados del
              ciberespacio. Cada decisión tiene consecuencias.
              ¿Tienes lo necesario para ser élite?
            </p>
          </motion.div>

          {/* Features */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.9 }}
            className="
              flex
              flex-col
              sm:flex-row
              flex-wrap
              gap-4
              justify-center
              items-center
              mb-10
              sm:mb-12
              text-sm
            "
          >

            {/* Feature 1 */}
            <motion.div
              whileHover={{
                scale: 1.05,
                y: -5,
              }}
              className="
                w-full
                sm:w-auto
                max-w-xs
                group
                relative
                flex items-center justify-center
                gap-2
                px-5 py-3
                rounded-lg
                backdrop-blur-sm
                border border-cyan-500/40
                bg-cyan-500/10
                overflow-hidden
                cursor-pointer
                transition-all duration-500
                hover:bg-cyan-500/20
                hover:shadow-[0_0_25px_rgba(0,255,255,0.7)]
              "
            >
              <Zap className="w-5 h-5 text-cyan-400" />
              <span className="uppercase tracking-wider text-cyan-300 text-center">
                Simulación Realista
              </span>
            </motion.div>

            {/* Feature 2 */}
            <motion.div
              whileHover={{
                scale: 1.05,
                y: -5,
              }}
              className="
                w-full
                sm:w-auto
                max-w-xs
                group
                relative
                flex items-center justify-center
                gap-2
                px-5 py-3
                rounded-lg
                backdrop-blur-sm
                border border-magenta-500/40
                bg-magenta-500/10
                overflow-hidden
                cursor-pointer
                transition-all duration-500
                hover:bg-magenta-500/20
                hover:shadow-[0_0_25px_rgba(255,0,255,0.7)]
              "
            >
              <Shield className="w-5 h-5 text-magenta-400" />
              <span className="uppercase tracking-wider text-magenta-300 text-center">
                Entrena tu Criterio
              </span>
            </motion.div>

            {/* Feature 3 */}
            <motion.div
              whileHover={{
                scale: 1.05,
                y: -5,
              }}
              className="
                w-full
                sm:w-auto
                max-w-xs
                group
                relative
                flex items-center justify-center
                gap-2
                px-5 py-3
                rounded-lg
                backdrop-blur-sm
                border border-green-500/40
                bg-green-500/10
                overflow-hidden
                cursor-pointer
                transition-all duration-500
                hover:bg-green-500/20
                hover:shadow-[0_0_25px_rgba(0,255,0,0.7)]
              "
            >
              <Code className="w-5 h-5 text-green-400" />
              <span className="uppercase tracking-wider text-green-300 text-center">
                Experiencia Inmersiva
              </span>
            </motion.div>

          </motion.div>

          {/* Button */}
          <motion.button
            onClick={onStart}
            whileHover={{
              scale: 1.05,
              boxShadow: '0 0 40px rgba(0,255,255,0.6)'
            }}
            whileTap={{
              scale: 0.95
            }}
            className="
              relative
              group
              w-full
              sm:w-auto
              px-8
              sm:px-14
              md:px-16
              py-4
              sm:py-5
              text-sm
              sm:text-lg
              md:text-xl
              uppercase
              tracking-widest
              overflow-hidden
              rounded-lg
              font-bold
            "
          >
            <div className="absolute inset-0 bg-gradient-to-r from-cyan-500 via-magenta-500 to-green-500 animate-[gradient_3s_infinite]" />

            <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-white/10" />

            <span className="relative z-10 text-black">
              Iniciar Entrenamiento
            </span>
          </motion.button>

          {/* Footer */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.5 }}
            className="
              mt-10
              sm:mt-14
              flex
              flex-col
              items-center
              justify-center
              space-y-3
              sm:space-y-4
              px-4
            "
          >

            <p className="
              text-gray-400
              text-xs
              sm:text-sm
              tracking-wide
              text-center
              leading-relaxed
            ">
              Desarrollado por{" "}
              <span className="text-cyan-400 font-semibold">
                Duvan Hernandez
              </span>
              {" & "}
              <span className="text-magenta-400 font-semibold">
                Adalberto Lang
              </span>
            </p>

            <p className="
              text-gray-500
              text-[10px]
              sm:text-xs
              tracking-[0.15em]
              text-center
              leading-relaxed
            ">
              Universidad Nacional Abierta y a Distancia | UNAD
            </p>

            <motion.p
              animate={{
                opacity: [0.5, 1, 0.5],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
              }}
              className="
                text-[10px]
                sm:text-[11px]
                uppercase
                tracking-[0.25em]
                sm:tracking-[0.4em]
                text-cyan-400
                text-center
              "
            >
              La élite no nace, se entrena
            </motion.p>

          </motion.div>

        </div>
      </div>
    </div>
  );
}