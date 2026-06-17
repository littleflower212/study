import { useState } from "react";
import { initProgress } from "../services/progressService";
import { SubjectIcon } from "./AppIcon";

interface Props {
  onComplete: () => void;
}

export default function Onboarding({ onComplete }: Props) {
  const [name, setName] = useState("");

  const handleStart = () => {
    if (name.trim()) {
      initProgress(name.trim());
      onComplete();
    }
  };

  return (
    <div className="onboarding">
      <div className="onboarding-icon">
        <SubjectIcon name="star" bg="#fef3c7" color="#f59e0b" size={36} />
      </div>
      <h1>小花启蒙学</h1>
      <p>
        英语、拼音、数学
        <br />
        三科启蒙，每天一点点！
      </p>
      <input
        className="name-input"
        placeholder="小朋友叫什么名字？"
        value={name}
        onChange={(e) => setName(e.target.value)}
        onKeyDown={(e) => e.key === "Enter" && handleStart()}
      />
      <button
        className="btn btn-primary btn-block"
        onClick={handleStart}
        disabled={!name.trim()}
      >
        开始学习
      </button>
    </div>
  );
}
