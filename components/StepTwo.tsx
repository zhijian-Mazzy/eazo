"use client";

import { useState } from "react";
import { FormData } from "@/types";

const GOALS = [
  { label: "品牌曝光", emoji: "📢", desc: "扩大品牌知名度" },
  { label: "获客转化", emoji: "🎯", desc: "直接获取新用户" },
  { label: "促销带货", emoji: "🛒", desc: "推动即时购买" },
  { label: "用户留存", emoji: "🔄", desc: "激活老用户回流" },
  { label: "内容种草", emoji: "🌱", desc: "建立用户心智" },
  { label: "应用下载", emoji: "📲", desc: "增加 App 安装量" },
];

const BUDGETS = [
  { label: "1K - 5K / 天", value: "1k-5k" },
  { label: "5K - 2W / 天", value: "5k-20k" },
  { label: "2W - 10W / 天", value: "20k-100k" },
  { label: "10W+ / 天", value: "100k+" },
];

const PLATFORMS = [
  { label: "抖音", emoji: "🎵" },
  { label: "微信", emoji: "💬" },
  { label: "小红书", emoji: "📕" },
  { label: "快手", emoji: "⚡" },
  { label: "B站", emoji: "📺" },
  { label: "微博", emoji: "🌐" },
  { label: "腾讯广告", emoji: "🔵" },
  { label: "百度", emoji: "🔍" },
];

interface Props {
  initialData: FormData;
  onNext: (data: Partial<FormData>) => void;
  onBack: () => void;
}

export default function StepTwo({ initialData, onNext, onBack }: Props) {
  const [goals, setGoals] = useState<string[]>(initialData.goals);
  const [budget, setBudget] = useState(initialData.budget);
  const [platforms, setPlatforms] = useState<string[]>(initialData.platforms);
  const [error, setError] = useState("");

  const toggleGoal = (label: string) => {
    setGoals((prev) =>
      prev.includes(label) ? prev.filter((g) => g !== label) : [...prev, label]
    );
    setError("");
  };

  const togglePlatform = (label: string) => {
    setPlatforms((prev) =>
      prev.includes(label) ? prev.filter((p) => p !== label) : [...prev, label]
    );
    setError("");
  };

  const handleNext = () => {
    if (goals.length === 0) {
      setError("请至少选择一个投放目标");
      return;
    }
    if (!budget) {
      setError("请选择每日预算范围");
      return;
    }
    if (platforms.length === 0) {
      setError("请至少选择一个投放平台");
      return;
    }
    setError("");
    onNext({ goals, budget, platforms });
  };

  return (
    <div className="animate-fade-in space-y-6">
      {/* Goals */}
      <div
        className="rounded-2xl p-6 card-glow"
        style={{ background: "rgba(255,255,255,0.04)" }}
      >
        <label className="block text-sm font-semibold text-white/60 mb-4 uppercase tracking-wider">
          投放目标 <span className="text-white/30 normal-case">(可多选)</span>
        </label>
        <div className="grid grid-cols-2 gap-2">
          {GOALS.map((goal) => (
            <button
              key={goal.label}
              onClick={() => toggleGoal(goal.label)}
              className={`flex items-start gap-3 p-3 rounded-xl text-left transition-all duration-150 ${
                goals.includes(goal.label)
                  ? "bg-[rgba(99,102,241,0.2)] border border-[rgba(99,102,241,0.5)]"
                  : "bg-white/5 border border-transparent hover:bg-white/10"
              }`}
            >
              <span className="text-xl">{goal.emoji}</span>
              <div>
                <div
                  className={`text-sm font-semibold ${
                    goals.includes(goal.label)
                      ? "text-[#a5b4fc]"
                      : "text-white/70"
                  }`}
                >
                  {goal.label}
                </div>
                <div className="text-xs text-white/30 mt-0.5">{goal.desc}</div>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Budget */}
      <div
        className="rounded-2xl p-6 card-glow"
        style={{ background: "rgba(255,255,255,0.04)" }}
      >
        <label className="block text-sm font-semibold text-white/60 mb-4 uppercase tracking-wider">
          每日预算
        </label>
        <div className="grid grid-cols-2 gap-2">
          {BUDGETS.map((b) => (
            <button
              key={b.value}
              onClick={() => {
                setBudget(b.value);
                setError("");
              }}
              className={`py-3 px-4 rounded-xl text-sm font-semibold transition-all duration-150 ${
                budget === b.value
                  ? "bg-[#6366f1] text-white"
                  : "bg-white/5 text-white/50 hover:bg-white/10 hover:text-white/80"
              }`}
            >
              {b.label}
            </button>
          ))}
        </div>
      </div>

      {/* Platforms */}
      <div
        className="rounded-2xl p-6 card-glow"
        style={{ background: "rgba(255,255,255,0.04)" }}
      >
        <label className="block text-sm font-semibold text-white/60 mb-4 uppercase tracking-wider">
          投放平台 <span className="text-white/30 normal-case">(可多选)</span>
        </label>
        <div className="grid grid-cols-4 gap-2">
          {PLATFORMS.map((p) => (
            <button
              key={p.label}
              onClick={() => togglePlatform(p.label)}
              className={`flex flex-col items-center gap-1.5 py-3 rounded-xl text-xs font-medium transition-all duration-150 ${
                platforms.includes(p.label)
                  ? "bg-[rgba(99,102,241,0.2)] border border-[rgba(99,102,241,0.5)] text-[#a5b4fc]"
                  : "bg-white/5 border border-transparent text-white/40 hover:bg-white/10 hover:text-white/70"
              }`}
            >
              <span className="text-xl">{p.emoji}</span>
              {p.label}
            </button>
          ))}
        </div>
      </div>

      {/* Error */}
      {error && (
        <p className="text-red-400 text-sm animate-slide-in">{error}</p>
      )}

      {/* Buttons */}
      <div className="flex gap-3">
        <button
          onClick={onBack}
          className="flex-1 py-4 rounded-2xl bg-white/5 text-white/60 font-semibold text-base hover:bg-white/10 active:scale-[0.98] transition-all duration-150"
        >
          ← 上一步
        </button>
        <button
          onClick={handleNext}
          className="flex-[2] py-4 rounded-2xl bg-[#6366f1] text-white font-semibold text-base hover:bg-[#4f52d4] active:scale-[0.98] transition-all duration-150"
        >
          生成受众画像 ✨
        </button>
      </div>
    </div>
  );
}
