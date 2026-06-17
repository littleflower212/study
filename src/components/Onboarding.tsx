import { useState } from 'react';
import { initProgress } from '../services/progressService';

interface Props {
  onComplete: () => void;
}

export default function Onboarding({ onComplete }: Props) {
  const [name, setName] = useState('');

  const handleStart = () => {
    if (name.trim()) {
      initProgress(name.trim());
      onComplete();
    }
  };

  return (
    <div className="onboarding">
      <div className="onboarding-emoji">⭐</div>
      <h1>小星星启蒙学</h1>
      <p>
        英语、拼音、数学<br />
        三科启蒙，每天一点点！
      </p>
      <input
        className="name-input"
        placeholder="小朋友叫什么名字？"
        value={name}
        onChange={(e) => setName(e.target.value)}
        onKeyDown={(e) => e.key === 'Enter' && handleStart()}
      />
      <button className="btn btn-primary btn-block" onClick={handleStart} disabled={!name.trim()}>
        开始学习 🚀
      </button>
    </div>
  );
}
