/**
 * @file App.jsx
 * Root component. Owns the top-level view state and wires together the three main views:
 * Landing, ModulePage and CertificatePage. Navigation is managed via a `view` string rather
 * than React Router so the built app works from `file://` URLs without a server.
 */

import { useState } from 'react';
import { useProgress } from './hooks/useProgress';
import { MODULES } from './data/courseData';
import Layout from './components/Layout';
import Landing from './pages/Landing';
import ModulePage from './pages/ModulePage';
import CertificatePage from './pages/CertificatePage';
import CMFloatAd from './cmFloatAd';

export default function App() {
  const {
    progress, setFirstName, setFullName, startFresh, completeModule,
    isModuleUnlocked, isModuleComplete, getNextIncompleteModule, allModulesComplete, resetProgress
  } = useProgress();

  const [view, setView] = useState('landing');
  const [currentModuleId, setCurrentModuleId] = useState(1);
  const [showComplete, setShowComplete] = useState(false);

  const currentModule = MODULES.find(m => m.id === currentModuleId);

  const handleStart = (name) => {
    if (name) startFresh(name);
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
        onStart={handleStart}
        onContinue={handleContinue}
        onGoToModule={handleGoToModule}
        isModuleUnlocked={isModuleUnlocked}
        isModuleComplete={isModuleComplete}
      />
      <CMFloatAd bgColor="transparent" color='white'/>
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
      <CMFloatAd bgColor="transparent"/>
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
        onModuleComplete={handleModuleComplete}
        onGoHome={handleGoHome}
        isLast={currentModuleId === MODULES.length}
      />
    </Layout>
    <CMFloatAd bgColor="transparent"/>
    </>
  );
}
