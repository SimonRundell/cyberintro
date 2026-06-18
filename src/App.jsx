import { useState, useEffect } from 'react';
import { useProgress } from './hooks/useProgress';
import { MODULES } from './data/courseData';
import Layout from './components/Layout';
import Landing from './pages/Landing';
import ModulePage from './pages/ModulePage';
import CertificatePage from './pages/CertificatePage';
import CMFloatAd from './cmFloatAd';

/**
 * Fetches /.config.json and renders the app once the config is available.
 * Falls back to a sensible default if the fetch fails.
 */
export default function App() {
  const [config, setConfig] = useState(null);

  useEffect(() => {
    fetch('/.config.json')
      .then(r => r.json())
      .then(setConfig)
      .catch(() => setConfig({ apiBase: '/api' }));
  }, []);

  if (!config) return null;

  return <AppInner config={config} />;
}

/**
 * Main application shell. Receives the loaded config and manages all
 * navigation state and progress logic.
 *
 * @param {{ config: { apiBase: string } }} props
 */
function AppInner({ config }) {
  const {
    progress, status, apiError, lastAccessed,
    initialize, proceed, startCourse, setFullName, completeExercise, completeModule,
    isModuleUnlocked, isModuleComplete, getNextIncompleteModule, allModulesComplete,
    logout,
  } = useProgress(config.apiBase);

  const [view, setView] = useState('landing');
  const [currentModuleId, setCurrentModuleId] = useState(1);

  const currentModule = MODULES.find(m => m.id === currentModuleId);

  const handleCodeSubmit = (code) => {
    initialize(code);
  };

  const handleStartCourse = () => {
    startCourse();
    setCurrentModuleId(1);
    setView('module');
  };

  const handleContinue = () => {
    const next = getNextIncompleteModule();
    if (next) {
      setCurrentModuleId(next);
      setView('module');
    } else {
      setView('certificate');
    }
  };

  const handleGoToModule = (id) => {
    setCurrentModuleId(id);
    setView('module');
  };

  const handleModuleComplete = (moduleId, score, total) => {
    const passed = completeModule(moduleId, score, total);
    if (!passed) return;

    const nextId = moduleId + 1;
    if (nextId > MODULES.length) {
      setView('certificate');
    } else {
      setCurrentModuleId(nextId);
      setView('module');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleGoHome = () => {
    setView('landing');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (view === 'landing') {
    return (
      <>
        <Landing
          progress={progress}
          status={status}
          apiError={apiError}
          lastAccessed={lastAccessed}
          onCodeSubmit={handleCodeSubmit}
          onProceed={proceed}
          onStartCourse={handleStartCourse}
          onContinue={handleContinue}
          onGoToModule={handleGoToModule}
          onLogout={logout}
          isModuleUnlocked={isModuleUnlocked}
          isModuleComplete={isModuleComplete}
        />
        <CMFloatAd bgColor="transparent" color="white" />
      </>
    );
  }

  if (view === 'certificate') {
    return (
      <>
        <CertificatePage
          progress={progress}
          onGoHome={handleGoHome}
          onSetFullName={setFullName}
        />
        <CMFloatAd bgColor="transparent" />
      </>
    );
  }

  return (
    <>
      <Layout progress={progress} onGoHome={handleGoHome} currentModuleId={currentModuleId}>
        <ModulePage
          key={currentModuleId}
          module={currentModule}
          progress={progress}
          onExerciseComplete={completeExercise}
          onModuleComplete={handleModuleComplete}
          onGoHome={handleGoHome}
          isLast={currentModuleId === MODULES.length}
        />
      </Layout>
      <CMFloatAd bgColor="transparent" />
    </>
  );
}
