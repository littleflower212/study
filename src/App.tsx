import { useState, useEffect } from 'react';
import type { UserProgress } from './types';
import { loadProgress } from './services/progressService';
import Onboarding from './components/Onboarding';
import HomePage from './pages/HomePage';
import LearnPage, { type LearnSubject } from './pages/LearnPage';
import PinyinPage from './pages/PinyinPage';
import MathPage from './pages/MathPage';
import EnglishPage from './pages/EnglishPage';
import AlphabetPage from './pages/AlphabetPage';
import SongsPage from './pages/SongsPage';
import ProgressPage from './pages/ProgressPage';
import GamePage from './pages/GamePage';
import InstallBanner from './components/InstallBanner';
import AppIcon, { type AppIconName } from './components/AppIcon';
import { isNativeApp } from './utils/platform';

type Tab = 'home' | 'learn' | 'game' | 'profile';
type LearnView = 'hub' | LearnSubject | 'alphabet' | 'songs';

export default function App() {
  const [progress, setProgress] = useState<UserProgress | null>(null);
  const [tab, setTab] = useState<Tab>('home');
  const [learnView, setLearnView] = useState<LearnView>('hub');
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const saved = loadProgress();
    if (saved?.childName) setProgress(saved);
    setReady(true);
  }, []);

  if (!ready) return null;

  if (!progress?.childName) {
    return <Onboarding onComplete={() => setProgress(loadProgress())} />;
  }

  const tabs: { id: Tab; icon: AppIconName; label: string }[] = [
    { id: 'home', icon: 'home', label: '今日' },
    { id: 'learn', icon: 'learn', label: '课程' },
    { id: 'game', icon: 'game', label: '游戏' },
    { id: 'profile', icon: 'profile', label: '我的' },
  ];

  const handleTabChange = (id: Tab) => {
    setTab(id);
    if (id === 'learn') setLearnView('hub');
  };

  const renderLearn = () => {
    if (learnView === 'pinyin') {
      return (
        <>
          <button className="back-btn" onClick={() => setLearnView('hub')}>← 课程</button>
          <PinyinPage progress={progress} />
        </>
      );
    }

    if (learnView === 'math') {
      return (
        <>
          <button className="back-btn" onClick={() => setLearnView('hub')}>← 课程</button>
          <MathPage progress={progress} />
        </>
      );
    }

    if (learnView === 'alphabet') {
      return (
        <>
          <button className="back-btn" onClick={() => setLearnView('english')}>← 英语</button>
          <AlphabetPage progress={progress} />
        </>
      );
    }

    if (learnView === 'songs') {
      return (
        <>
          <button className="back-btn" onClick={() => setLearnView('english')}>← 英语</button>
          <SongsPage progress={progress} />
        </>
      );
    }

    if (learnView === 'english') {
      return (
        <>
          <button className="back-btn" onClick={() => setLearnView('hub')}>← 课程</button>
          <EnglishPage
            progress={progress}
            onNavigate={(page) => setLearnView(page)}
          />
        </>
      );
    }

    return (
      <LearnPage
        progress={progress}
        onNavigate={(subject) => setLearnView(subject)}
      />
    );
  };

  return (
    <>
      <div className="app-container">
        {!isNativeApp && <InstallBanner />}
        {tab === 'home' && (
          <HomePage progress={progress} onProgressUpdate={setProgress} />
        )}
        {tab === 'learn' && renderLearn()}
        {tab === 'game' && (
          <GamePage progress={progress} onProgressUpdate={setProgress} />
        )}
        {tab === 'profile' && <ProgressPage progress={progress} />}
      </div>

      <nav className="bottom-nav bottom-nav-4">
        {tabs.map((t) => (
          <button
            key={t.id}
            className={`nav-item ${tab === t.id ? 'active' : ''}`}
            onClick={() => handleTabChange(t.id)}
          >
            <span className="nav-icon">
              <AppIcon name={t.icon} size={26} />
            </span>
            {t.label}
          </button>
        ))}
      </nav>
    </>
  );
}
