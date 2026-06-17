import {
  Home,
  BookOpen,
  Gamepad2,
  Star,
  Globe,
  BookText,
  Calculator,
  Music,
  Library,
  MessageCircle,
  Target,
  Trophy,
  PartyPopper,
  Gift,
  Lock,
  Sparkles,
  Play,
  CheckCircle2,
  BarChart3,
  Flame,
  type LucideIcon,
} from 'lucide-react';

export type AppIconName =
  | 'home'
  | 'learn'
  | 'game'
  | 'profile'
  | 'english'
  | 'pinyin'
  | 'math'
  | 'music'
  | 'library'
  | 'chat'
  | 'target'
  | 'mixed'
  | 'trophy'
  | 'celebrate'
  | 'gift'
  | 'lock'
  | 'star'
  | 'play'
  | 'check'
  | 'sparkle'
  | 'chart'
  | 'fire';

const ICON_MAP: Record<AppIconName, LucideIcon> = {
  home: Home,
  learn: BookOpen,
  game: Gamepad2,
  profile: Star,
  english: Globe,
  pinyin: BookText,
  math: Calculator,
  music: Music,
  library: Library,
  chat: MessageCircle,
  target: Target,
  mixed: Target,
  trophy: Trophy,
  celebrate: PartyPopper,
  gift: Gift,
  lock: Lock,
  star: Star,
  play: Play,
  check: CheckCircle2,
  sparkle: Sparkles,
  chart: BarChart3,
  fire: Flame,
};

interface Props {
  name: AppIconName;
  size?: number;
  className?: string;
  strokeWidth?: number;
}

export default function AppIcon({ name, size = 24, className = '', strokeWidth = 2.2 }: Props) {
  const Icon = ICON_MAP[name];
  return <Icon size={size} className={className} strokeWidth={strokeWidth} aria-hidden />;
}

interface SubjectProps {
  name: AppIconName;
  color: string;
  bg: string;
  size?: number;
}

/** 带圆角底色的科目 / 导航图标 */
export function SubjectIcon({ name, color, bg, size = 26 }: SubjectProps) {
  return (
    <div className="subject-icon-wrap" style={{ background: bg, color }}>
      <AppIcon name={name} size={size} />
    </div>
  );
}
