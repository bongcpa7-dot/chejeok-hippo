"use client";

import { motion } from "framer-motion";
import Link from "next/link";

const b2cFeatures = [
  {
    title: "1대부터 OK",
    desc: "에어컨 1대만 있어도 전문가가 방문합니다.",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
        <polyline points="9 22 9 12 15 12 15 22" />
      </svg>
    ),
  },
  {
    title: "완전 분해 청소",
    desc: "겉만 닦는 게 아닌 내부까지 분해 세척합니다.",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" />
      </svg>
    ),
  },
  {
    title: "투명한 가격",
    desc: "추가 비용 없이 견적 그대로 진행합니다.",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <line x1="12" y1="1" x2="12" y2="23" />
        <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
      </svg>
    ),
  },
];

const b2bFeatures = [
  {
    title: "정기 계약",
    desc: "연간·분기별 정기 관리로 항상 깨끗하게 유지합니다.",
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
    title: "대량 동시 시공",
    desc: "수십 대 에어컨도 전문 인력이 동시에 시공합니다.",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <rect x="2" y="7" width="20" height="14" rx="2" ry="2" />
        <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
      </svg>
    ),
  },
  {
    title: "세금계산서 발행",
    desc: "법인·사업자 대상 세금계산서를 즉시 발행합니다.",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
        <polyline points="14 2 14 8 20 8" />
        <line x1="16" y1="13" x2="8" y2="13" />
        <line x1="16" y1="17" x2="8" y2="17" />
      </svg>
    ),
  },
];

export default function ServicePage() {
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
            SERVICE
          </motion.span>
          <motion.h1
            className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-dark leading-tight tracking-tight"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            에어컨 청소 서비스
          </motion.h1>
          <motion.p
            className="mt-6 text-lg sm:text-xl text-gray-500 leading-relaxed max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            가정집부터 대형 사무실까지,
            <br className="hidden sm:block" />
            쾌적하마가 깨끗한 공기를 책임집니다.
          </motion.p>
        </div>
      </section>

      {/* Service Cards */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* B2C Card */}
            <motion.div
              className="bg-white rounded-3xl p-8 sm:p-12 shadow-sm hover:shadow-xl transition-shadow relative overflow-hidden"
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <div className="absolute top-6 right-6 text-8xl font-extrabold text-gray-100 select-none pointer-events-none">
                B2C
              </div>
              <div className="relative">
                <span className="inline-block px-3 py-1 bg-primary/10 text-primary text-xs font-semibold rounded-full mb-4">
                  가정용
                </span>
                <h2 className="text-2xl sm:text-3xl font-bold text-dark mb-3">
                  우리 집 에어컨,
                  <br />
                  간편하게 깨끗하게
                </h2>
                <p className="text-gray-500 mb-8 leading-relaxed">
                  벽걸이, 스탠드, 시스템 에어컨까지.
                  <br />
                  1대부터 전문가가 방문하여 완전 분해 청소합니다.
                </p>

                {/* B2C Features */}
                <div className="space-y-4 mb-10">
                  {b2cFeatures.map((f, i) => (
                    <motion.div
                      key={f.title}
                      className="flex items-start gap-4"
                      initial={{ opacity: 0, x: -10 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.4, delay: i * 0.1 }}
                    >
                      <div className="flex-shrink-0 w-10 h-10 bg-primary/10 rounded-xl flex items-center justify-center text-primary">
                        {f.icon}
                      </div>
                      <div>
                        <h3 className="font-semibold text-dark text-sm">{f.title}</h3>
                        <p className="text-sm text-gray-500">{f.desc}</p>
                      </div>
                    </motion.div>
                  ))}
                </div>

                <Link
                  href="/service/home"
                  className="inline-flex items-center px-6 py-3 bg-primary text-white font-semibold rounded-full hover:bg-primary-dark transition-colors"
                >
                  가정용 서비스 보기
                  <svg className="ml-2" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M5 12h14M12 5l7 7-7 7" />
                  </svg>
                </Link>
              </div>
            </motion.div>

            {/* B2B Card */}
            <motion.div
              className="bg-dark rounded-3xl p-8 sm:p-12 shadow-sm hover:shadow-xl transition-shadow relative overflow-hidden"
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <div className="absolute top-6 right-6 text-8xl font-extrabold text-white/5 select-none pointer-events-none">
                B2B
              </div>
              <div className="relative">
                <span className="inline-block px-3 py-1 bg-white/10 text-white text-xs font-semibold rounded-full mb-4">
                  기업용
                </span>
                <h2 className="text-2xl sm:text-3xl font-bold text-white mb-3">
                  사무실 &middot; 매장 &middot; 프랜차이즈
                  <br />
                  체계적 관리
                </h2>
                <p className="text-gray-400 mb-8 leading-relaxed">
                  정기 계약부터 대량 시공까지.
                  <br />
                  전담 매니저가 기업 환경에 맞춰 관리합니다.
                </p>

                {/* B2B Features */}
                <div className="space-y-4 mb-10">
                  {b2bFeatures.map((f, i) => (
                    <motion.div
                      key={f.title}
                      className="flex items-start gap-4"
                      initial={{ opacity: 0, x: 10 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.4, delay: i * 0.1 }}
                    >
                      <div className="flex-shrink-0 w-10 h-10 bg-white/10 rounded-xl flex items-center justify-center text-primary">
                        {f.icon}
                      </div>
                      <div>
                        <h3 className="font-semibold text-white text-sm">{f.title}</h3>
                        <p className="text-sm text-gray-400">{f.desc}</p>
                      </div>
                    </motion.div>
                  ))}
                </div>

                <Link
                  href="/service/business"
                  className="inline-flex items-center px-6 py-3 border-2 border-white text-white font-semibold rounded-full hover:bg-white hover:text-dark transition-colors"
                >
                  기업용 서비스 보기
                  <svg className="ml-2" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M5 12h14M12 5l7 7-7 7" />
                  </svg>
                </Link>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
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
              왜 쾌적하마인가요?
            </h2>
            <p className="mt-4 text-gray-500 text-lg">
              믿고 맡길 수 있는 이유
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                title: "전문 인력",
                desc: "교육·인증을 거친 전문 기사가 직접 시공합니다.",
                icon: (
                  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                    <circle cx="9" cy="7" r="4" />
                    <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
                    <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                  </svg>
                ),
              },
              {
                title: "사후 보장",
                desc: "청소 후 문제 발생 시 무료 재시공을 보장합니다.",
                icon: (
                  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                  </svg>
                ),
              },
              {
                title: "친환경 세제",
                desc: "인체에 무해한 친환경 세제만을 사용합니다.",
                icon: (
                  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <path d="M12 22c4.97 0 9-2.69 9-6v-2c0-3.31-4.03-6-9-6s-9 2.69-9 6v2c0 3.31 4.03 6 9 6z" />
                    <path d="M12 8V2" />
                    <path d="M8 4l4-2 4 2" />
                  </svg>
                ),
              },
              {
                title: "빠른 예약",
                desc: "온라인 예약 후 최단 시간 내 방문합니다.",
                icon: (
                  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <circle cx="12" cy="12" r="10" />
                    <polyline points="12 6 12 12 16 14" />
                  </svg>
                ),
              },
            ].map((item, i) => (
              <motion.div
                key={item.title}
                className="bg-gray-50 rounded-2xl p-8 text-center hover:shadow-lg transition-shadow"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
              >
                <div className="w-14 h-14 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-5 text-primary">
                  {item.icon}
                </div>
                <h3 className="text-lg font-bold text-dark mb-2">{item.title}</h3>
                <p className="text-sm text-gray-500 leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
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
              지금 바로 문의하세요
            </h2>
            <p className="text-gray-500 text-lg mb-10">
              가정용이든 기업용이든, 무료 견적부터 시작하세요.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                href="/contact"
                className="w-full sm:w-auto px-8 py-4 bg-primary text-white font-semibold rounded-full hover:bg-primary-dark transition-colors text-center"
              >
                무료 견적 받기
              </Link>
              <Link
                href="/process"
                className="w-full sm:w-auto px-8 py-4 border-2 border-dark text-dark font-semibold rounded-full hover:bg-dark hover:text-white transition-colors text-center"
              >
                청소 과정 보기
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </main>
  );
}
