import { useState, useEffect } from 'react';
import type { UserProgress } from './types';
import { loadProgress } from './services/progressService';
import Onboarding from './components/Onboarding';
import HomePage from './pages/HomePage';
import PinyinPage from './pages/PinyinPage';
import MathPage from './pages/MathPage';
import EnglishPage from './pages/EnglishPage';
import AlphabetPage from './pages/AlphabetPage';
import SongsPage from './pages/SongsPage';
import ProgressPage from './pages/ProgressPage';
import GamePage from './pages/GamePage';
import InstallBanner from './components/InstallBanner';
import { isNativeApp } from './utils/platform';

type Tab = 'home' | 'pinyin' | 'english' | 'math' | 'game' | 'profile';
type EnglishSub = 'hub' | 'alphabet' | 'songs';

export default function App() {
  const [progress, setProgress] = useState<UserProgress | null>(null);
  const [tab, setTab] = useState<Tab>('home');
  const [englishSub, setEnglishSub] = useState<EnglishSub>('hub');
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

  const tabs: { id: Tab; icon: string; label: string }[] = [
    { id: 'home', icon: '🏠', label: '今日' },
    { id: 'pinyin', icon: '🀄', label: '拼音' },
    { id: 'english', icon: '🔤', label: '英语' },
    { id: 'math', icon: '🔢', label: '数学' },
    { id: 'game', icon: '🎮', label: '游戏' },
    { id: 'profile', icon: '⭐', label: '我的' },
  ];

  const handleTabChange = (id: Tab) => {
    setTab(id);
    if (id === 'english') setEnglishSub('hub');
  };

  const renderEnglish = () => {
    if (englishSub === 'alphabet') {
      return (
        <>
          <button className="back-btn" onClick={() => setEnglishSub('hub')}>← 英语</button>
          <AlphabetPage progress={progress} />
        </>
      );
    }
    if (englishSub === 'songs') {
      return (
        <>
          <button className="back-btn" onClick={() => setEnglishSub('hub')}>← 英语</button>
          <SongsPage progress={progress} />
        </>
      );
    }
    return (
      <EnglishPage progress={progress} onNavigate={(page) => setEnglishSub(page)} />
    );
  };

  return (
    <>
      <div className="app-container">
        {!isNativeApp && <InstallBanner />}
        {tab === 'home' && (
          <HomePage progress={progress} onProgressUpdate={setProgress} />
        )}
        {tab === 'pinyin' && <PinyinPage progress={progress} />}
        {tab === 'english' && renderEnglish()}
        {tab === 'math' && <MathPage progress={progress} />}
        {tab === 'game' && (
          <GamePage progress={progress} onProgressUpdate={setProgress} />
        )}
        {tab === 'profile' && <ProgressPage progress={progress} />}
      </div>

      <nav className="bottom-nav bottom-nav-6">
        {tabs.map((t) => (
          <button
            key={t.id}
            className={`nav-item ${tab === t.id ? 'active' : ''}`}
            onClick={() => handleTabChange(t.id)}
          >
            <span className="nav-icon">{t.icon}</span>
            {t.label}
          </button>
        ))}
      </nav>
    </>
  );
}
