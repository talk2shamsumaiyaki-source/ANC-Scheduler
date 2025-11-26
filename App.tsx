import React, { useState, useEffect, useMemo } from 'react';
import BottomNav from './components/BottomNav';
import Scheduler from './components/Scheduler';
import FirstAid from './components/FirstAid';
import KickCounter from './components/KickCounter';
import Checklist from './components/Checklist';
import Notes from './components/Notes';
import HomePage from './components/HomePage';
import { HEALTH_TIPS } from './constants';
import type { Page } from './types';

const App: React.FC = () => {
  const [activePage, setActivePage] = useState<Page>('Scheduler');
  const [showHome, setShowHome] = useState(true);
  
  const dailyTip = useMemo(() => {
    return HEALTH_TIPS[Math.floor(Math.random() * HEALTH_TIPS.length)];
  }, []);

  const renderPage = () => {
    switch (activePage) {
      case 'Scheduler':
        return <Scheduler dailyTip={dailyTip} />;
      case 'First Aid':
        return <FirstAid />;
      case 'Kick Counter':
        return <KickCounter />;
      case 'Checklist':
        return <Checklist />;
      case 'Notes':
        return <Notes />;
      default:
        return <Scheduler dailyTip={dailyTip} />;
    }
  };

  if (showHome) {
    return <HomePage onGetStarted={() => setShowHome(false)} />;
  }

  return (
    <div className="min-h-screen bg-slate-900 text-gray-200 flex flex-col">
      <main className="flex-grow p-4 pb-24">
        <div className="max-w-4xl mx-auto">
          {renderPage()}
        </div>
      </main>
      <BottomNav activePage={activePage} setActivePage={setActivePage} />
    </div>
  );
};

export default App;