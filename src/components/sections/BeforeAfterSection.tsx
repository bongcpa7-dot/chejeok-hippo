"use client";

import { useState } from "react";
import { motion } from "framer-motion";

const tabs = [
  { id: "wall", label: "벽걸이형" },
  { id: "stand", label: "스탠드형" },
  { id: "system", label: "시스템(천장형)" },
  { id: "outdoor", label: "실외기" },
];

const beforeAfterData: Record<string, { badges: string[]; beforeDesc: string; afterDesc: string }> = {
  wall: {
    badges: ["곰팡이 제거", "냄새 개선", "냉방 효율 향상"],
    beforeDesc: "필터 안쪽에 쌓인 곰팡이와 먼지",
    afterDesc: "완전 분해 후 고압 세척 완료",
  },
  stand: {
    badges: ["내부 세균 제거", "소음 개선", "에너지 절감"],
    beforeDesc: "열교환기에 쌓인 먼지와 오염물",
    afterDesc: "분해 세척 후 새것 같은 상태",
  },
  system: {
    badges: ["천장 매립형 전문", "드레인 청소", "전체 분해"],
    beforeDesc: "천장형 내부 오염 심각",
    afterDesc: "전문 장비로 완전 세척 완료",
  },
  outdoor: {
    badges: ["열교환 효율 회복", "수명 연장", "소음 감소"],
    beforeDesc: "실외기 핀에 쌓인 이물질",
    afterDesc: "고압 세척으로 핀 정리 완료",
  },
};

export default function BeforeAfterSection() {
  const [activeTab, setActiveTab] = useState("wall");
  const [sliderPos, setSliderPos] = useState(50);

  const data = beforeAfterData[activeTab];

  return (
    <section className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="text-3xl sm:text-4xl font-extrabold text-dark">
            Before &amp; After
          </h2>
          <p className="mt-4 text-gray-500 text-lg">
            직접 확인하세요, 이것이 분해 청소입니다
          </p>
        </motion.div>

        {/* Tabs */}
        <div className="flex flex-wrap justify-center gap-2 mb-10">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => { setActiveTab(tab.id); setSliderPos(50); }}
              className={`px-5 py-2.5 rounded-full text-sm font-medium transition-colors ${
                activeTab === tab.id
                  ? "bg-dark text-white"
                  : "bg-white text-gray-600 hover:bg-gray-100"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Slider Comparison */}
        <motion.div
          className="max-w-3xl mx-auto"
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <div className="relative aspect-[16/10] bg-gray-200 rounded-2xl overflow-hidden select-none">
            {/* Before Side */}
            <div className="absolute inset-0 flex items-center justify-center bg-gray-300">
              <div className="text-center">
                <p className="text-gray-600 font-bold text-xl mb-2">Before</p>
                <p className="text-gray-500 text-sm">{data.beforeDesc}</p>
              </div>
            </div>

            {/* After Side */}
            <div
              className="absolute inset-0 flex items-center justify-center bg-white"
              style={{ clipPath: `inset(0 ${100 - sliderPos}% 0 0)` }}
            >
              <div className="text-center">
                <p className="text-primary font-bold text-xl mb-2">After</p>
                <p className="text-gray-500 text-sm">{data.afterDesc}</p>
              </div>
            </div>

            {/* Slider Handle */}
            <div
              className="absolute top-0 bottom-0 w-1 bg-primary cursor-ew-resize"
              style={{ left: `${sliderPos}%` }}
            >
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 bg-primary rounded-full flex items-center justify-center shadow-lg">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
                  <path d="M18 8l4 4-4 4M6 8l-4 4 4 4" />
                </svg>
              </div>
            </div>

            {/* Range Input */}
            <input
              type="range"
              min="0"
              max="100"
              value={sliderPos}
              onChange={(e) => setSliderPos(Number(e.target.value))}
              className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize"
            />
          </div>

          {/* Badges */}
          <div className="flex flex-wrap justify-center gap-2 mt-6">
            {data.badges.map((badge) => (
              <span
                key={badge}
                className="px-3 py-1 bg-primary/10 text-primary text-sm font-medium rounded-full"
              >
                {badge}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
