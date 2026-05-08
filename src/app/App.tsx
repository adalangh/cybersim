import { useState } from 'react';
import { WelcomeScreen } from './componentes/Bienvenida';
import { PhoneSimulator } from './componentes/Simulador';
import { HackedScreen } from './componentes/Hackeado';
import { RevelationScreen } from './componentes/Revelacion';
import { RiskProfile } from './componentes/PerfilRiesgo';
import { CompletionScreen } from './componentes/Completado';

export type GameState = 'welcome' | 'simulator' | 'hacked' | 'revelation' | 'completion' | 'result';

export default function App() {
  const [gameState, setGameState] = useState<GameState>('welcome');
  const [userChoices, setUserChoices] = useState<string[]>([]);
  const [completedLevels, setCompletedLevels] = useState<number>(0);
  const [currentHackedApp, setCurrentHackedApp] = useState<string>('');

  const handleChoice = (choice: string) => {
    setUserChoices([...userChoices, choice]);
  };

  const handleLevelComplete = (appName: string) => {
    const newLevel = completedLevels + 1;
    setCompletedLevels(newLevel);

    if (newLevel === 5) {
      setTimeout(() => {
        setGameState('completion');
      }, 1500);
    }
  };

  const handleHacked = (appName: string) => {
    setCurrentHackedApp(appName);
    setGameState('hacked');
  };

  const resetGame = () => {
    setGameState('welcome');
    setUserChoices([]);
    setCompletedLevels(0);
    setCurrentHackedApp('');
  };

  return (
    <div className="min-h-screen bg-black text-white">
      {gameState === 'welcome' && (
        <WelcomeScreen onStart={() => setGameState('simulator')} />
      )}

      {gameState === 'simulator' && (
        <PhoneSimulator
          onChoice={handleChoice}
          onHacked={handleHacked}
          onLevelComplete={handleLevelComplete}
          completedLevels={completedLevels}
        />
      )}

      {gameState === 'hacked' && (
        <HackedScreen
          appName={currentHackedApp}
          onContinue={() => setGameState('revelation')}
        />
      )}

      {gameState === 'revelation' && (
        <RevelationScreen onContinue={() => setGameState('result')} />
      )}

      {gameState === 'completion' && (
        <CompletionScreen
          completedLevels={completedLevels}
          onViewProfile={() => setGameState('result')}
          onRestart={resetGame}
        />
      )}

      {gameState === 'result' && (
        <RiskProfile
          choices={userChoices}
          completedLevels={completedLevels}
          onRestart={resetGame}
        />
      )}
    </div>
  );
}
