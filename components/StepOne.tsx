"use client";

import { useState } from "react";
import { FormData } from "@/types";

const CATEGORIES = [
  { label: "电商零售", emoji: "🛍️" },
  { label: "教育培训", emoji: "📚" },
  { label: "游戏娱乐", emoji: "🎮" },
  { label: "金融理财", emoji: "💰" },
  { label: "健康医疗", emoji: "🏥" },
  { label: "美妆个护", emoji: "💄" },
  { label: "旅游出行", emoji: "✈️" },
  { label: "食品饮料", emoji: "🍜" },
  { label: "科技数码", emoji: "💻" },
  { label: "家居生活", emoji: "🏠" },
  { label: "汽车交通", emoji: "🚗" },
  { label: "其他", emoji: "📦" },
];

interface Props {
  initialData: FormData;
  onNext: (data: Partial<FormData>) => void;
}

export default function StepOne({ initialData, onNext }: Props) {
  const [productName, setProductName] = useState(initialData.productName);
  const [productCategory, setProductCategory] = useState(
    initialData.productCategory
  );
  const [productDescription, setProductDescription] = useState(
    initialData.productDescription
  );
  const [error, setError] = useState("");

  const handleNext = () => {
    if (!productName.trim()) {
      setError("请输入产品名称");
      return;
    }
    if (!productCategory) {
      setError("请选择产品分类");
      return;
    }
    if (!productDescription.trim()) {
      setError("请输入产品描述");
      return;
    }
    setError("");
    onNext({ productName, productCategory, productDescription });
  };

  return (
    <div className="animate-fade-in space-y-6">
      {/* Product Name */}
      <div
        className="rounded-2xl p-6 card-glow"
        style={{ background: "rgba(255,255,255,0.04)" }}
      >
        <label className="block text-sm font-semibold text-white/60 mb-3 uppercase tracking-wider">
          产品名称
        </label>
        <input
          type="text"
          value={productName}
          onChange={(e) => {
            setProductName(e.target.value);
            setError("");
          }}
          placeholder="例如：极光健身 App"
          className="w-full bg-transparent text-white text-lg placeholder-white/20 outline-none border-b border-white/10 focus:border-[#6366f1] pb-2 transition-colors duration-200"
        />
      </div>

      {/* Category */}
      <div
        className="rounded-2xl p-6 card-glow"
        style={{ background: "rgba(255,255,255,0.04)" }}
      >
        <label className="block text-sm font-semibold text-white/60 mb-4 uppercase tracking-wider">
          产品分类
        </label>
        <div className="grid grid-cols-3 gap-2">
          {CATEGORIES.map((cat) => (
            <button
              key={cat.label}
              onClick={() => {
                setProductCategory(cat.label);
                setError("");
              }}
              className={`flex items-center gap-2 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-150 ${
                productCategory === cat.label
                  ? "bg-[#6366f1] text-white"
                  : "bg-white/5 text-white/50 hover:bg-white/10 hover:text-white/80"
              }`}
            >
              <span>{cat.emoji}</span>
              <span>{cat.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Description */}
      <div
        className="rounded-2xl p-6 card-glow"
        style={{ background: "rgba(255,255,255,0.04)" }}
      >
        <label className="block text-sm font-semibold text-white/60 mb-3 uppercase tracking-wider">
          产品描述
        </label>
        <textarea
          value={productDescription}
          onChange={(e) => {
            setProductDescription(e.target.value);
            setError("");
          }}
          placeholder="简单描述你的产品特色、目标用户、核心卖点..."
          rows={4}
          className="w-full bg-transparent text-white placeholder-white/20 outline-none resize-none text-base leading-relaxed"
        />
        <div className="mt-2 text-right text-xs text-white/25">
          {productDescription.length} / 200
        </div>
      </div>

      {/* Error */}
      {error && (
        <p className="text-red-400 text-sm animate-slide-in">{error}</p>
      )}

      {/* Next Button */}
      <button
        onClick={handleNext}
        className="w-full py-4 rounded-2xl bg-[#6366f1] text-white font-semibold text-base hover:bg-[#4f52d4] active:scale-[0.98] transition-all duration-150"
      >
        下一步 →
      </button>
    </div>
  );
}
