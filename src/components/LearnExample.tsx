import { speakSentence } from '../services/speech';

interface Props {
  en: string;
  cn: string;
}

export default function LearnExample({ en, cn }: Props) {
  return (
    <div className="learn-example">
      <div className="learn-example-row">
        <div className="learn-example-en">{en}</div>
        <button
          type="button"
          className="learn-example-speak"
          onClick={() => speakSentence(en)}
          aria-label="听例句"
        >
          🔊
        </button>
      </div>
      <div className="learn-example-cn">{cn}</div>
    </div>
  );
}
