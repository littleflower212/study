import { useState } from 'react';
import type { UserProgress } from '../types';
import {
  canOpenChest,
  hasOpenedChestToday,
  openDailyChest,
} from '../services/progressService';
import AppIcon, { SubjectIcon } from './AppIcon';

interface Props {
  progress: UserProgress;
  taskDate: string;
  allDone: boolean;
  onOpen: (updated: UserProgress) => void;
}

export default function DailyChest({ progress, taskDate, allDone, onOpen }: Props) {
  const [opening, setOpening] = useState(false);
  const [bonus, setBonus] = useState<number | null>(null);
  const opened = hasOpenedChestToday(progress, taskDate);
  const canOpen = canOpenChest(progress, taskDate, allDone);

  const handleOpen = () => {
    if (!canOpen || opening) return;
    setOpening(true);

    setTimeout(() => {
      const { progress: updated, bonusStars } = openDailyChest(progress, taskDate);
      setBonus(bonusStars);
      onOpen(updated);
      setOpening(false);
    }, 1200);
  };

  if (!allDone && !opened) return null;

  const chestIcon = opened ? 'celebrate' : canOpen ? 'gift' : 'lock';

  return (
    <div className={`card daily-chest-card ${canOpen ? 'ready' : ''} ${opened ? 'opened' : ''}`}>
      <div className="daily-chest-header">
        <span className="daily-chest-title stat-value-inline">
          <AppIcon name="gift" size={20} /> 每日宝箱
        </span>
        {opened && bonus !== null && (
          <span className="daily-chest-badge stat-value-inline">
            已领取 +{bonus} <AppIcon name="star" size={14} />
          </span>
        )}
      </div>

      <div className={`daily-chest-body ${opening ? 'shake' : ''}`}>
        <div className={`chest-icon-wrap ${opening ? 'open' : ''} ${opened ? 'done' : ''}`}>
          <SubjectIcon
            name={chestIcon}
            bg={canOpen ? '#fef3c7' : '#f3f4f6'}
            color={canOpen ? '#d97706' : '#9ca3af'}
            size={32}
          />
        </div>

        {opened ? (
          <p className="daily-chest-msg">今天的宝箱已经打开啦，明天再来！</p>
        ) : canOpen ? (
          <>
            <p className="daily-chest-msg">今日任务全部完成！开启宝箱领取奖励吧</p>
            <button className="btn btn-primary chest-open-btn" onClick={handleOpen} disabled={opening}>
              {opening ? '开启中...' : '开启宝箱'}
            </button>
          </>
        ) : (
          <p className="daily-chest-msg">完成今日全部任务后可开启宝箱</p>
        )}
      </div>

      {opening && (
        <div className="chest-sparkles">
          {[0, 1, 2, 3].map((i) => (
            <span key={i} className="sparkle" style={{ animationDelay: `${i * 0.15}s` }}>
              <AppIcon name="sparkle" size={24} />
            </span>
          ))}
        </div>
      )}
    </div>
  );
}
