"use client";

import { motion } from "framer-motion";
import Link from "next/link";

const values = [
  {
    title: "전문성",
    description:
      "교육과 인증을 거친 전문 기사가 최신 장비와 기술로 시공합니다. 끊임없는 교육으로 최고의 서비스 품질을 유지합니다.",
    icon: (
      <svg
        width="28"
        height="28"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
      >
        <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
        <polyline points="22 4 12 14.01 9 11.01" />
      </svg>
    ),
  },
  {
    title: "신뢰",
    description:
      "투명한 가격, 사전 안내, 사후 보장까지. 고객이 안심하고 맡길 수 있는 서비스를 약속합니다.",
    icon: (
      <svg
        width="28"
        height="28"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
      >
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
      </svg>
    ),
  },
  {
    title: "고객 중심",
    description:
      "고객의 일정과 환경에 맞춘 맞춤형 서비스를 제공합니다. 작은 불편도 놓치지 않는 세심한 케어를 실천합니다.",
    icon: (
      <svg
        width="28"
        height="28"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
      >
        <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
      </svg>
    ),
  },
];

const stats = [
  { label: "누적 시공", value: "12,000건+", suffix: "" },
  { label: "전문 기사", value: "50명+", suffix: "" },
  { label: "서비스 지역", value: "수도권 전역", suffix: "" },
];

const milestones = [
  {
    year: "2020",
    title: "쾌적하마 설립",
    description: "에어컨 청소 전문 서비스 브랜드 런칭",
  },
  {
    year: "2021",
    title: "B2B 서비스 시작",
    description: "기업·프랜차이즈 대상 정기 관리 서비스 출시",
  },
  {
    year: "2022",
    title: "시공 5,000건 돌파",
    description: "가정용·기업용 합산 시공 5,000건 달성",
  },
  {
    year: "2023",
    title: "누적 10,000건 돌파",
    description: "시공 누적 10,000건 및 전문 기사 40명 확보",
  },
  {
    year: "2024",
    title: "서비스 지역 확대",
    description: "수도권 전역으로 서비스 지역 확대 및 기사 50명+ 확보",
  },
];

export default function AboutPage() {
  return (
    <main className="pt-20">
      {/* Hero */}
      <section className="py-24 sm:py-32 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.span
            className="inline-block px-4 py-1.5 bg-primary/10 text-primary text-sm font-semibold rounded-full mb-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            ABOUT
          </motion.span>
          <motion.h1
            className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-dark leading-tight tracking-tight"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            회사 소개
          </motion.h1>
          <motion.p
            className="mt-6 text-lg sm:text-xl text-gray-500 leading-relaxed max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            깨끗한 공기를 위한 쾌적하마의 이야기
          </motion.p>
        </div>
      </section>

      {/* Mission */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-dark leading-tight mb-6">
              쾌적한 공기,
              <br />
              <span className="text-primary">하마처럼 꼼꼼하게</span>
            </h2>
            <p className="text-lg text-gray-500 leading-relaxed max-w-2xl mx-auto">
              쾌적하마는 &ldquo;쾌적한 공기&rdquo;와 &ldquo;하마처럼
              꼼꼼하게&rdquo;를 결합한 이름입니다. 에어컨 내부 깊은 곳까지
              놓치지 않는 꼼꼼한 세척으로, 가정과 사무실에 깨끗하고 건강한
              공기를 만들어 드립니다.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Values */}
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
              핵심 가치
            </h2>
            <p className="mt-4 text-gray-500 text-lg">
              쾌적하마가 지키는 세 가지 약속
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {values.map((value, i) => (
              <motion.div
                key={value.title}
                className="bg-gray-50 rounded-3xl p-8 sm:p-10 text-center hover:shadow-xl transition-shadow"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
              >
                <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-6 text-primary">
                  {value.icon}
                </div>
                <h3 className="text-xl font-bold text-dark mb-3">
                  {value.title}
                </h3>
                <p className="text-sm text-gray-500 leading-relaxed">
                  {value.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-24 bg-primary">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 max-w-4xl mx-auto text-center">
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
              >
                <p className="text-4xl sm:text-5xl font-extrabold text-white mb-2">
                  {stat.value}
                </p>
                <p className="text-white/70 text-lg">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* History / Milestones */}
      <section className="py-24 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-3xl sm:text-4xl font-extrabold text-dark">
              연혁
            </h2>
            <p className="mt-4 text-gray-500 text-lg">
              쾌적하마의 성장 이야기
            </p>
          </motion.div>

          <div className="relative">
            {/* Vertical line */}
            <div className="absolute left-6 sm:left-8 top-0 bottom-0 w-px bg-gray-200" />

            <div className="space-y-12">
              {milestones.map((milestone, i) => (
                <motion.div
                  key={milestone.year}
                  className="relative flex gap-6 sm:gap-10"
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                >
                  {/* Year circle */}
                  <div className="flex-shrink-0 relative z-10">
                    <div className="w-12 h-12 sm:w-16 sm:h-16 bg-primary text-white rounded-full flex items-center justify-center text-xs sm:text-sm font-bold shadow-lg shadow-primary/20">
                      {milestone.year}
                    </div>
                  </div>

                  {/* Content */}
                  <div className="flex-1 bg-gray-50 rounded-2xl p-6 sm:p-8">
                    <h3 className="text-lg sm:text-xl font-bold text-dark mb-1">
                      {milestone.title}
                    </h3>
                    <p className="text-sm text-gray-500 leading-relaxed">
                      {milestone.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-3xl sm:text-4xl font-extrabold text-dark mb-4">
              쾌적하마와 함께하세요
            </h2>
            <p className="text-gray-500 text-lg mb-10">
              깨끗한 공기, 지금 바로 시작하세요.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                href="/contact"
                className="w-full sm:w-auto px-8 py-4 bg-primary text-white font-semibold rounded-full hover:bg-primary-dark transition-colors text-center"
              >
                무료 견적 받기
              </Link>
              <Link
                href="/service"
                className="w-full sm:w-auto px-8 py-4 border-2 border-dark text-dark font-semibold rounded-full hover:bg-dark hover:text-white transition-colors text-center"
              >
                서비스 보기
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </main>
  );
}
