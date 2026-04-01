"use client";

import { useState } from "react";
import StepOne from "@/components/StepOne";
import StepTwo from "@/components/StepTwo";
import PersonaResult from "@/components/PersonaResult";
import { PersonaData, FormData } from "@/types";

export default function Home() {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState<FormData>({
    productName: "",
    productCategory: "",
    productDescription: "",
    goals: [],
    budget: "",
    platforms: [],
  });
  const [persona, setPersona] = useState<PersonaData | null>(null);
  const [loading, setLoading] = useState(false);

  const handleStepOne = (data: Partial<FormData>) => {
    setFormData((prev) => ({ ...prev, ...data }));
    setStep(2);
  };

  const handleStepTwo = async (data: Partial<FormData>) => {
    const finalData = { ...formData, ...data };
    setFormData(finalData);
    setLoading(true);
    setStep(3);

    try {
      const res = await fetch("/api/generate-persona", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(finalData),
      });
      const result = await res.json();
      setPersona(result.persona);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setStep(1);
    setPersona(null);
    setFormData({
      productName: "",
      productCategory: "",
      productDescription: "",
      goals: [],
      budget: "",
      platforms: [],
    });
  };

  return (
    <main className="min-h-screen flex flex-col items-center justify-start px-4 py-10">
      {/* Header */}
      <div className="w-full max-w-2xl mb-8 animate-fade-in">
        <div className="flex items-center gap-3 mb-2">
          <div className="w-8 h-8 rounded-lg bg-[#6366f1] flex items-center justify-center text-sm font-bold">
            A
          </div>
          <span className="text-sm text-white/40 font-medium tracking-widest uppercase">
            Audience AI
          </span>
        </div>
        <h1 className="text-4xl font-bold tracking-tight text-white leading-tight">
          受众画像生成器
        </h1>
        <p className="mt-2 text-white/50 text-base">
          输入你的产品信息，AI 自动生成精准投流受众画像
        </p>
      </div>

      {/* Step Indicator */}
      {step < 3 && (
        <div className="w-full max-w-2xl mb-8 animate-fade-in">
          <div className="flex items-center gap-2">
            {[1, 2].map((s) => (
              <div key={s} className="flex items-center gap-2">
                <div
                  className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-semibold transition-all duration-300 ${
                    step >= s
                      ? "bg-[#6366f1] text-white"
                      : "bg-white/10 text-white/30"
                  }`}
                >
                  {s}
                </div>
                <span
                  className={`text-sm font-medium transition-colors duration-300 ${
                    step >= s ? "text-white/80" : "text-white/25"
                  }`}
                >
                  {s === 1 ? "产品信息" : "投放目标"}
                </span>
                {s < 2 && (
                  <div
                    className={`w-12 h-px mx-1 transition-all duration-300 ${
                      step > s ? "bg-[#6366f1]" : "bg-white/10"
                    }`}
                  />
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Content */}
      <div className="w-full max-w-2xl">
        {step === 1 && (
          <StepOne initialData={formData} onNext={handleStepOne} />
        )}
        {step === 2 && (
          <StepTwo
            initialData={formData}
            onNext={handleStepTwo}
            onBack={() => setStep(1)}
          />
        )}
        {step === 3 && (
          <PersonaResult
            persona={persona}
            loading={loading}
            formData={formData}
            onReset={handleReset}
          />
        )}
      </div>
    </main>
  );
}
