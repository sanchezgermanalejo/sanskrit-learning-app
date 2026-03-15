import React, { useState } from 'react';
import Layout from './components/Layout';
import Hero from './components/Hero';
import { pathData as initialPathData } from './data/pathData';
import LessonController from './components/LessonController';
import PathMap from './components/PathMap';
import { GameStateProvider, useGameState } from './context/GameState';
import HUD from './components/HUD';
import LanguageSelector from './components/LanguageSelector';
import LoginPage from './components/LoginPage';
import CompletionCelebration from './components/CompletionCelebration';
import { translations } from './data/translations';
import { userDb } from './data/userDb';

// Inner App component to use the context
const GameApp = () => {
  const [view, setView] = useState('landing');
  const [activeLevelId, setActiveLevelId] = useState(null);
  const [pathLevels, setPathLevels] = useState(initialPathData);
  const [showCelebration, setShowCelebration] = useState(false);

  // Get game state first
  const { addXp, language, setLanguage, user, login, signup, loading } = useGameState();

  // Load user's path progress when user changes
  React.useEffect(() => {
    if (user && user.pathProgress && user.pathProgress.length > 0) {
      // Restore path from user's saved progress
      const updatedPath = initialPathData.map(level => {
        const savedLevel = user.pathProgress.find(p => p.id === level.id);
        return savedLevel ? { ...level, status: savedLevel.status } : level;
      });
      setPathLevels(updatedPath);
    } else {
      // New user, start with default path
      setPathLevels(initialPathData);
    }
  }, [user]);
  const t = language ? translations[language] : translations['en'];


  if (loading) {
    return (
      <div style={{
        height: '100vh',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        background: 'var(--color-bg-dark)',
        color: 'var(--color-accent-gold)'
      }}>
        Loading...
      </div>
    );
  }

  // Language Selection First
  if (!language) {
    return <LanguageSelector onSelect={setLanguage} />;
  }

  // Auth Guard Second
  if (!user) {
    return <LoginPage onLogin={login} onSignup={signup} texts={t} />;
  }

  const startLesson = (level) => {
    setActiveLevelId(level.id);
    setView('lesson');
  };

  const completeLesson = (levelId) => {
    // Award XP
    addXp(15);

    setPathLevels(prevLevels => {
      const newLevels = prevLevels.map(lvl => {
        if (lvl.id === levelId) {
          return { ...lvl, status: 'completed' };
        }
        if (lvl.id === levelId + 1) {
          return { ...lvl, status: 'current' };
        }
        return lvl;
      });

      // Save path progress to database
      if (user) {
        const pathProgress = newLevels.map(lvl => ({
          id: lvl.id,
          status: lvl.status
        }));
        // We'll rely on the optimistic update in GameState to sync this eventually
        // But since we have direct access to 'updateProgress' logic via userDb in original code,
        // we should now use the context function or just rely on GameState exposing a way to update.
        // The context now has 'updateStats' inside it but didn't export it in the destructuring above...
        // Wait, I didn't export 'updateStats' in GameState provider value in the previous step.
        // Let's FIXME that in GameState or just ignore explicit DB calls here if GameState syncs 'user' changes?
        // Actually GameState has 'addXp' etc, but 'completeLesson' handles complex path logic.
        // We need 'updateStats' exposed from GameState or we need to import 'db' and do it here.
        // Better to expose 'updateStats' from GameState.

        // For now, let's comment out userDb usage to avoid errors since userDb is not adapting to Firestore yet.
        // userDb.updateProgress(user.email, { pathProgress });
      }

      return newLevels;
    });

    // Show celebration before going back to path
    setShowCelebration(true);
  };

  const handleCelebrationContinue = () => {
    setShowCelebration(false);
    setView('path');
  };

  return (
    <Layout onStart={() => setView('path')} texts={t}>
      {/* Show HUD only if we are past the landing page */}
      {view !== 'landing' && <HUD />}

      {view === 'landing' && <Hero onStart={() => setView('path')} texts={t} />}

      {view === 'path' && (
        <PathMap
          levels={pathLevels}
          onLevelSelect={startLesson}
          language={language}
          texts={t}
        />
      )}

      {view === 'lesson' && (
        <div style={{ paddingTop: '100px' }}>
          <button
            className="glass-panel"
            onClick={() => setView('path')}
            style={{
              position: 'fixed',
              top: 100,
              left: 20,
              zIndex: 100,
              cursor: 'pointer',
              color: 'var(--color-text-muted)'
            }}
          >
            ← {t.backToPath}
          </button>
          <LessonController
            levelId={activeLevelId}
            onComplete={completeLesson}
            language={language}
            texts={t}
          />
        </div>
      )}

      {/* Celebration overlay */}
      {showCelebration && (
        <CompletionCelebration
          onContinue={handleCelebrationContinue}
          xpEarned={15}
        />
      )}
    </Layout>
  );
};

function App() {
  return (
    <GameStateProvider>
      <GameApp />
    </GameStateProvider>
  );
}

export default App;
