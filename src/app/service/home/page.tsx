"use client";

import { motion } from "framer-motion";
import Link from "next/link";

const serviceTypes = [
  {
    name: "벽걸이형",
    desc: "가정에서 가장 많이 사용하는 벽걸이 에어컨을 완전 분해하여 세척합니다.",
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <rect x="2" y="4" width="20" height="8" rx="2" />
        <path d="M6 12v4" />
        <path d="M10 12v6" />
        <path d="M14 12v4" />
        <path d="M18 12v6" />
      </svg>
    ),
  },
  {
    name: "스탠드형",
    desc: "대형 거실에 적합한 스탠드 에어컨 내부의 곰팡이와 먼지를 제거합니다.",
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <rect x="6" y="2" width="12" height="20" rx="2" />
        <line x1="6" y1="6" x2="18" y2="6" />
        <circle cx="12" cy="14" r="3" />
      </svg>
    ),
  },
  {
    name: "시스템(천장형)",
    desc: "천장에 매립된 시스템 에어컨을 전문 장비로 분해 세척합니다.",
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <rect x="2" y="3" width="20" height="6" rx="1" />
        <path d="M6 9v3" />
        <path d="M12 9v5" />
        <path d="M18 9v3" />
        <line x1="2" y1="3" x2="22" y2="3" />
      </svg>
    ),
  },
  {
    name: "실외기",
    desc: "실외기 내부 팬과 열교환기의 먼지를 제거하여 효율을 높입니다.",
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <rect x="3" y="3" width="18" height="18" rx="2" />
        <circle cx="12" cy="12" r="5" />
        <path d="M12 7v5l3 3" />
      </svg>
    ),
  },
];

const processSteps = [
  {
    step: "01",
    title: "간편 예약",
    desc: "온라인 또는 전화로 원하는 날짜와 시간을 예약하세요.",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
        <line x1="16" y1="2" x2="16" y2="6" />
        <line x1="8" y1="2" x2="8" y2="6" />
        <line x1="3" y1="10" x2="21" y2="10" />
      </svg>
    ),
  },
  {
    step: "02",
    title: "전문가 방문",
    desc: "교육을 이수한 전문 기사가 약속된 시간에 방문합니다.",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <polyline points="16 11 18 13 22 9" />
      </svg>
    ),
  },
  {
    step: "03",
    title: "분해 청소",
    desc: "에어컨을 완전 분해하여 고압 세척 및 살균 처리합니다.",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z" />
      </svg>
    ),
  },
  {
    step: "04",
    title: "완료 확인",
    desc: "조립 후 시운전을 거쳐 깨끗해진 결과를 확인합니다.",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
        <polyline points="22 4 12 14.01 9 11.01" />
      </svg>
    ),
  },
];

const benefits = [
  {
    title: "곰팡이 제거",
    desc: "에어컨 내부에 번식한 곰팡이와 세균을 완벽히 제거하여 가족 건강을 지킵니다.",
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
      </svg>
    ),
  },
  {
    title: "에너지 절감",
    desc: "깨끗한 에어컨은 냉방 효율이 높아져 전기세를 절약할 수 있습니다.",
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
      </svg>
    ),
  },
  {
    title: "쾌적한 공기",
    desc: "악취와 미세먼지를 제거하여 집안 공기를 상쾌하게 만듭니다.",
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M9.59 4.59A2 2 0 1 1 11 8H2" />
        <path d="M12.59 19.41A2 2 0 1 0 14 16H2" />
        <path d="M17.73 7.73A2.5 2.5 0 1 1 19.5 12H2" />
      </svg>
    ),
  },
];

export default function ServiceHomePage() {
  return (
    <main className="pt-20">
      {/* Hero */}
      <section className="py-24 sm:py-32 bg-white relative overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-[0.03]">
          <div
            className="absolute inset-0"
            style={{
              backgroundImage: "radial-gradient(circle at 1px 1px, #0A0A0A 1px, transparent 0)",
              backgroundSize: "40px 40px",
            }}
          />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.span
            className="inline-block px-4 py-1.5 bg-primary/10 text-primary text-sm font-semibold rounded-full mb-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            B2C &middot; 가정용
          </motion.span>
          <motion.h1
            className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-dark leading-tight tracking-tight"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            가정용 에어컨 청소
          </motion.h1>
          <motion.p
            className="mt-6 text-lg sm:text-xl text-gray-500 leading-relaxed max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            벽걸이부터 시스템 에어컨까지,
            <br className="hidden sm:block" />
            전문가가 완전 분해하여 새것처럼 되돌려드립니다.
          </motion.p>
          <motion.div
            className="mt-10"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <Link
              href="/contact"
              className="inline-flex items-center px-8 py-4 bg-primary text-white font-semibold rounded-full hover:bg-primary-dark transition-colors"
            >
              무료 견적 받기
              <svg className="ml-2" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Service Types */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-3xl sm:text-4xl font-extrabold text-dark">
              에어컨 종류별 청소
            </h2>
            <p className="mt-4 text-gray-500 text-lg">
              모든 타입의 가정용 에어컨을 전문적으로 청소합니다
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {serviceTypes.map((type, i) => (
              <motion.div
                key={type.name}
                className="bg-white rounded-2xl p-8 text-center hover:shadow-lg transition-shadow"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
              >
                <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-6 text-primary">
                  {type.icon}
                </div>
                <h3 className="text-xl font-bold text-dark mb-3">{type.name}</h3>
                <p className="text-sm text-gray-500 leading-relaxed">{type.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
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
              서비스 진행 과정
            </h2>
            <p className="mt-4 text-gray-500 text-lg">
              간편한 4단계로 깨끗한 에어컨을 만나세요
            </p>
          </motion.div>

          <div className="relative">
            {/* Timeline line (desktop) */}
            <div className="hidden lg:block absolute top-12 left-0 right-0 h-0.5 bg-gray-200" />

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {processSteps.map((s, i) => (
                <motion.div
                  key={s.step}
                  className="relative text-center"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                >
                  <div className="relative z-10 w-24 h-24 mx-auto bg-gray-50 rounded-full flex items-center justify-center border-2 border-gray-200 mb-6">
                    <div className="text-primary">{s.icon}</div>
                  </div>
                  <span className="text-xs font-bold text-primary tracking-wider">
                    STEP {s.step}
                  </span>
                  <h3 className="mt-2 text-lg font-bold text-dark">{s.title}</h3>
                  <p className="mt-2 text-sm text-gray-500 leading-relaxed">{s.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-3xl sm:text-4xl font-extrabold text-dark">
              에어컨 청소, 왜 해야 할까요?
            </h2>
            <p className="mt-4 text-gray-500 text-lg">
              정기적인 청소가 가져다주는 변화
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {benefits.map((b, i) => (
              <motion.div
                key={b.title}
                className="bg-white rounded-3xl p-10 text-center hover:shadow-lg transition-shadow"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
              >
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6 text-primary">
                  {b.icon}
                </div>
                <h3 className="text-xl font-bold text-dark mb-3">{b.title}</h3>
                <p className="text-gray-500 leading-relaxed">{b.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-dark">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white mb-4">
              우리 집 에어컨, 지금 청소하세요
            </h2>
            <p className="text-gray-400 text-lg mb-10">
              간편하게 예약하고, 전문가에게 맡기세요.
              <br className="hidden sm:block" />
              쾌적한 공기가 달라집니다.
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center px-8 py-4 bg-primary text-white font-semibold rounded-full hover:bg-primary-dark transition-colors"
            >
              무료 견적 받기
              <svg className="ml-2" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </Link>
          </motion.div>
        </div>
      </section>
    </main>
  );
}
