"use client";

import { useState } from "react";
import { PersonaData, PersonaSegment, FormData } from "@/types";

interface Props {
  persona: PersonaData | null;
  loading: boolean;
  formData: FormData;
  onReset: () => void;
}

function SkeletonCard() {
  return (
    <div
      className="rounded-2xl p-6 card-glow"
      style={{ background: "rgba(255,255,255,0.04)" }}
    >
      <div className="flex items-center gap-3 mb-4">
        <div className="w-12 h-12 rounded-full skeleton" />
        <div className="space-y-2 flex-1">
          <div className="h-4 w-24 rounded skeleton" />
          <div className="h-3 w-40 rounded skeleton" />
        </div>
        <div className="h-8 w-16 rounded-full skeleton" />
      </div>
      <div className="space-y-2">
        <div className="h-3 w-full rounded skeleton" />
        <div className="h-3 w-3/4 rounded skeleton" />
        <div className="h-3 w-5/6 rounded skeleton" />
      </div>
    </div>
  );
}

function ScoreBar({ score }: { score: number }) {
  return (
    <div className="progress-bar mt-2">
      <div
        className="progress-fill"
        style={{
          width: `${score}%`,
          background: `linear-gradient(90deg, #6366f1, #8b5cf6)`,
        }}
      />
    </div>
  );
}

function PersonaCard({
  segment,
  index,
}: {
  segment: PersonaSegment;
  index: number;
}) {
  const [expanded, setExpanded] = useState(false);

  return (
    <div
      className="rounded-2xl p-6 card-glow cursor-pointer transition-all duration-200 hover:bg-white/[0.07] animate-fade-in"
      style={{
        background: "rgba(255,255,255,0.04)",
        animationDelay: `${index * 0.1}s`,
        opacity: 0,
      }}
      onClick={() => setExpanded(!expanded)}
    >
      {/* Header */}
      <div className="flex items-start gap-3">
        <div
          className="w-12 h-12 rounded-2xl flex items-center justify-center text-2xl flex-shrink-0"
          style={{ background: segment.color + "22" }}
        >
          {segment.emoji}
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between">
            <h3 className="font-bold text-white text-lg">{segment.name}</h3>
            <span className="text-xs text-[#a5b4fc] font-semibold bg-[rgba(99,102,241,0.15)] px-2 py-1 rounded-full">
              匹配 {segment.matchScore}%
            </span>
          </div>
          <div className="flex items-center gap-3 mt-1">
            <span className="text-sm text-white/40">{segment.age}</span>
            <span className="text-white/20">·</span>
            <span className="text-sm text-white/40">{segment.gender}</span>
            <span className="text-white/20">·</span>
            <span className="text-sm text-white/40">{segment.occupation}</span>
          </div>
          <ScoreBar score={segment.matchScore} />
        </div>
      </div>

      {/* Copy angle — always visible */}
      <div
        className="mt-4 px-4 py-3 rounded-xl"
        style={{ background: "rgba(99,102,241,0.1)" }}
      >
        <span className="text-xs text-[#a5b4fc] font-semibold mr-2">
          投放文案角度
        </span>
        <span className="text-sm text-white/70">{segment.copyAngle}</span>
      </div>

      {/* Expanded details */}
      {expanded && (
        <div className="mt-4 space-y-4 animate-fade-in">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <p className="text-xs text-white/30 uppercase tracking-wider mb-2">
                兴趣标签
              </p>
              <div className="flex flex-wrap gap-1.5">
                {segment.interests.map((tag) => (
                  <span
                    key={tag}
                    className="px-2.5 py-1 rounded-full text-xs font-medium"
                    style={{
                      background: segment.color + "22",
                      color: segment.color,
                    }}
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
            <div>
              <p className="text-xs text-white/30 uppercase tracking-wider mb-2">
                核心痛点
              </p>
              <div className="space-y-1">
                {segment.painPoints.map((pt) => (
                  <div key={pt} className="flex items-start gap-1.5">
                    <span className="text-orange-400 mt-0.5 text-xs">▶</span>
                    <span className="text-sm text-white/60">{pt}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div>
            <p className="text-xs text-white/30 uppercase tracking-wider mb-2">
              触达渠道
            </p>
            <div className="flex flex-wrap gap-1.5">
              {segment.channels.map((c) => (
                <span
                  key={c}
                  className="px-2.5 py-1 rounded-full text-xs bg-white/10 text-white/60"
                >
                  {c}
                </span>
              ))}
            </div>
          </div>

          <div className="flex items-center justify-between text-xs text-white/30 pt-2 border-t border-white/5">
            <span>月收入：{segment.income}</span>
          </div>
        </div>
      )}

      <div className="mt-3 text-center text-xs text-white/20">
        {expanded ? "收起 ↑" : "展开详情 ↓"}
      </div>
    </div>
  );
}

export default function PersonaResult({
  persona,
  loading,
  formData,
  onReset,
}: Props) {
  if (loading) {
    return (
      <div className="animate-fade-in space-y-6">
        {/* Loading header */}
        <div
          className="rounded-2xl p-6 card-glow text-center"
          style={{ background: "rgba(255,255,255,0.04)" }}
        >
          <div className="w-12 h-12 rounded-full bg-[rgba(99,102,241,0.2)] flex items-center justify-center mx-auto mb-3 animate-pulse-ring">
            <span className="text-2xl">🧠</span>
          </div>
          <h2 className="text-lg font-bold text-white mb-1">AI 正在分析中</h2>
          <p className="text-sm text-white/40">
            正在基于「{formData.productName}」生成受众画像...
          </p>
        </div>
        <SkeletonCard />
        <SkeletonCard />
        <SkeletonCard />
      </div>
    );
  }

  if (!persona) return null;

  return (
    <div className="animate-fade-in space-y-5">
      {/* Summary */}
      <div
        className="rounded-2xl p-6 card-glow"
        style={{
          background:
            "linear-gradient(135deg, rgba(99,102,241,0.15) 0%, rgba(139,92,246,0.1) 100%)",
        }}
      >
        <div className="flex items-start justify-between mb-4">
          <div>
            <h2 className="text-xl font-bold text-white">
              {formData.productName}
            </h2>
            <p className="text-sm text-white/50 mt-0.5">{formData.productCategory}</p>
          </div>
          <div className="text-right">
            <div className="text-2xl font-bold text-[#a5b4fc]">
              {persona.totalReach}
            </div>
            <div className="text-xs text-white/40 mt-0.5">潜在触达人群</div>
          </div>
        </div>
        <p className="text-sm text-white/60 leading-relaxed">{persona.summary}</p>
        <div className="mt-4 flex gap-4">
          <div
            className="flex-1 rounded-xl px-4 py-3"
            style={{ background: "rgba(0,0,0,0.2)" }}
          >
            <div className="text-xs text-white/30 mb-1">最优平台</div>
            <div className="text-sm font-semibold text-white">
              {persona.bestPlatform}
            </div>
          </div>
          <div
            className="flex-[2] rounded-xl px-4 py-3"
            style={{ background: "rgba(0,0,0,0.2)" }}
          >
            <div className="text-xs text-white/30 mb-1">关键洞察</div>
            <div className="text-sm font-semibold text-white">
              {persona.topInsight}
            </div>
          </div>
        </div>
      </div>

      {/* Segment label */}
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-semibold text-white/40 uppercase tracking-wider">
          受众分群 · {persona.segments.length} 个画像
        </h3>
        <span className="text-xs text-white/25">点击展开详情</span>
      </div>

      {/* Persona Cards */}
      {persona.segments.map((seg, i) => (
        <PersonaCard key={seg.name} segment={seg} index={i} />
      ))}

      {/* Actions */}
      <div className="flex gap-3 pt-2">
        <button
          onClick={onReset}
          className="flex-1 py-4 rounded-2xl bg-white/5 text-white/60 font-semibold hover:bg-white/10 active:scale-[0.98] transition-all duration-150"
        >
          重新生成
        </button>
        <button
          onClick={() => {
            const text = persona.segments
              .map(
                (s) =>
                  `【${s.name}】${s.age} · ${s.occupation}\n文案角度：${s.copyAngle}\n兴趣：${s.interests.join("、")}\n痛点：${s.painPoints.join("、")}`
              )
              .join("\n\n");
            navigator.clipboard?.writeText(text);
            alert("已复制到剪贴板！");
          }}
          className="flex-[2] py-4 rounded-2xl bg-[#6366f1] text-white font-semibold hover:bg-[#4f52d4] active:scale-[0.98] transition-all duration-150"
        >
          复制画像报告 📋
        </button>
      </div>
    </div>
  );
}
