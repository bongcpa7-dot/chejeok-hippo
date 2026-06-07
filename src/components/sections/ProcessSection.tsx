"use client";

import { motion } from "framer-motion";

const steps = [
  {
    step: "01",
    title: "예약 / 견적",
    desc: "온라인 또는 전화로 간편하게 예약. 에어컨 종류와 대수를 알려주세요.",
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
        <line x1="16" y1="2" x2="16" y2="6" />
        <line x1="8" y1="2" x2="8" y2="6" />
        <line x1="3" y1="10" x2="21" y2="10" />
      </svg>
    ),
  },
  {
    step: "02",
    title: "방문 / 진단",
    desc: "전문 기사가 방문하여 에어컨 상태를 꼼꼼하게 진단합니다.",
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <circle cx="11" cy="11" r="8" />
        <line x1="21" y1="21" x2="16.65" y2="16.65" />
      </svg>
    ),
  },
  {
    step: "03",
    title: "완전 분해",
    desc: "에어컨을 완전 분해하여 내부 구석구석까지 접근합니다.",
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" />
      </svg>
    ),
  },
  {
    step: "04",
    title: "고압 세척 · 살균",
    desc: "전문 장비로 고압 세척 후 항균·살균 처리합니다.",
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z" />
      </svg>
    ),
  },
  {
    step: "05",
    title: "조립 / 시운전",
    desc: "깨끗해진 에어컨을 조립하고 정상 작동을 확인합니다.",
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
        <polyline points="22 4 12 14.01 9 11.01" />
      </svg>
    ),
  },
];

export default function ProcessSection() {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="text-3xl sm:text-4xl font-extrabold text-dark">
            청소 과정
          </h2>
          <p className="mt-4 text-gray-500 text-lg">
            5단계 전문 프로세스로 새것처럼
          </p>
        </motion.div>

        <div className="relative">
          {/* Timeline line (desktop) */}
          <div className="hidden lg:block absolute top-12 left-0 right-0 h-0.5 bg-gray-200" />

          <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
            {steps.map((s, i) => (
              <motion.div
                key={s.step}
                className="relative text-center"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
              >
                {/* Step circle */}
                <div className="relative z-10 w-24 h-24 mx-auto bg-gray-50 rounded-full flex items-center justify-center border-2 border-gray-200 mb-6">
                  <div className="text-primary">{s.icon}</div>
                </div>
                <span className="text-xs font-bold text-primary tracking-wider">
                  STEP {s.step}
                </span>
                <h3 className="mt-2 text-lg font-bold text-dark">{s.title}</h3>
                <p className="mt-2 text-sm text-gray-500 leading-relaxed">
                  {s.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
