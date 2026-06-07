"use client";

import { motion } from "framer-motion";
import Link from "next/link";

const plans = [
  {
    name: "벽걸이형",
    price: "50,000",
    popular: false,
    features: [
      "완전 분해 세척",
      "필터 세척 포함",
      "항균·살균 처리",
      "친환경 세제 사용",
      "작업 후 시운전 확인",
      "작업 시간 약 1시간",
    ],
  },
  {
    name: "스탠드형",
    price: "80,000",
    popular: true,
    features: [
      "완전 분해 세척",
      "필터·팬 분리 세척",
      "항균·살균 처리",
      "친환경 세제 사용",
      "작업 후 시운전 확인",
      "드레인팬 세척 포함",
      "작업 시간 약 1.5시간",
    ],
  },
  {
    name: "시스템(천장형)",
    price: "100,000",
    popular: false,
    features: [
      "완전 분해 세척",
      "열교환기 고압 세척",
      "항균·살균 처리",
      "친환경 세제 사용",
      "작업 후 시운전 확인",
      "드레인 배관 청소",
      "천장 마감재 보호",
      "작업 시간 약 2시간",
    ],
  },
];

const includes = [
  {
    title: "완전 분해 세척",
    desc: "외부 커버부터 내부 열교환기까지 완전 분해 후 고압 세척",
    icon: (
      <svg
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
      >
        <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" />
      </svg>
    ),
  },
  {
    title: "항균·살균 처리",
    desc: "세척 후 항균·살균 코팅으로 곰팡이·세균 번식 방지",
    icon: (
      <svg
        width="24"
        height="24"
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
    title: "친환경 세제",
    desc: "인체에 무해한 친환경 전용 세제만 사용합니다",
    icon: (
      <svg
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
      >
        <path d="M12 22c4.97 0 9-2.69 9-6v-2c0-3.31-4.03-6-9-6s-9 2.69-9 6v2c0 3.31 4.03 6 9 6z" />
        <path d="M12 8V2" />
        <path d="M8 4l4-2 4 2" />
      </svg>
    ),
  },
  {
    title: "7일 재시공 보장",
    desc: "청소 후 7일 이내 문제 발생 시 무료 재시공 보장",
    icon: (
      <svg
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
      >
        <polyline points="20 6 9 17 4 12" />
      </svg>
    ),
  },
];

export default function PricingPage() {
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
            PRICING
          </motion.span>
          <motion.h1
            className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-dark leading-tight tracking-tight"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            요금 안내
          </motion.h1>
          <motion.p
            className="mt-6 text-lg sm:text-xl text-gray-500 leading-relaxed max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            추가 비용 없는 투명한 가격,
            <br className="hidden sm:block" />
            합리적인 요금으로 깨끗한 공기를 제공합니다.
          </motion.p>
        </div>
      </section>

      {/* Pricing Cards */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {plans.map((plan, i) => (
              <motion.div
                key={plan.name}
                className={`relative bg-white rounded-3xl p-8 shadow-sm hover:shadow-xl transition-shadow ${
                  plan.popular ? "ring-2 ring-primary" : ""
                }`}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
              >
                {/* Popular badge */}
                {plan.popular && (
                  <span className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 bg-primary text-white text-xs font-bold rounded-full">
                    인기
                  </span>
                )}

                <div className="text-center mb-8">
                  <h3 className="text-xl font-bold text-dark mb-4">
                    {plan.name}
                  </h3>
                  <div className="flex items-baseline justify-center gap-1">
                    <span className="text-4xl sm:text-5xl font-extrabold text-dark">
                      {plan.price}
                    </span>
                    <span className="text-lg text-gray-500">원~</span>
                  </div>
                  <p className="text-sm text-gray-400 mt-2">1대 기준</p>
                </div>

                {/* Features */}
                <ul className="space-y-3 mb-8">
                  {plan.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-start gap-3 text-sm text-gray-600"
                    >
                      <svg
                        className="flex-shrink-0 w-5 h-5 text-primary mt-0.5"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                      >
                        <polyline points="20 6 9 17 4 12" />
                      </svg>
                      {feature}
                    </li>
                  ))}
                </ul>

                {/* CTA */}
                <Link
                  href="/contact"
                  className={`block w-full text-center px-6 py-3.5 rounded-full font-semibold transition-colors ${
                    plan.popular
                      ? "bg-primary text-white hover:bg-primary-dark"
                      : "bg-gray-100 text-dark hover:bg-gray-200"
                  }`}
                >
                  견적 문의하기
                </Link>
              </motion.div>
            ))}
          </div>

          <motion.p
            className="text-center text-sm text-gray-400 mt-10"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            *정확한 견적은 에어컨 상태에 따라 달라질 수 있습니다
          </motion.p>
        </div>
      </section>

      {/* What's Included */}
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
              모든 요금에 포함된 서비스
            </h2>
            <p className="mt-4 text-gray-500 text-lg">
              추가 비용 없이 기본 제공됩니다
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl mx-auto">
            {includes.map((item, i) => (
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
                <h3 className="text-lg font-bold text-dark mb-2">
                  {item.title}
                </h3>
                <p className="text-sm text-gray-500 leading-relaxed">
                  {item.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* B2B Section */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className="bg-dark rounded-3xl p-8 sm:p-12 text-center relative overflow-hidden"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <div className="absolute top-6 right-8 text-8xl font-extrabold text-white/5 select-none pointer-events-none">
              B2B
            </div>
            <div className="relative">
              <span className="inline-block px-3 py-1 bg-white/10 text-white text-xs font-semibold rounded-full mb-4">
                기업 고객
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-white mb-4">
                기업 맞춤 견적
              </h2>
              <p className="text-gray-400 leading-relaxed max-w-xl mx-auto mb-8">
                사무실, 매장, 프랜차이즈 등 기업 고객을 위한 맞춤 견적을
                제공합니다. 에어컨 대수, 종류, 정기 계약 여부에 따라 합리적인
                단가를 안내드립니다.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <Link
                  href="/contact"
                  className="w-full sm:w-auto px-8 py-4 bg-primary text-white font-semibold rounded-full hover:bg-primary-dark transition-colors text-center"
                >
                  기업 견적 문의
                </Link>
                <a
                  href="tel:010-1234-5678"
                  className="w-full sm:w-auto px-8 py-4 border-2 border-white text-white font-semibold rounded-full hover:bg-white hover:text-dark transition-colors text-center"
                >
                  전화 상담
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="py-24 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-3xl sm:text-4xl font-extrabold text-dark mb-4">
              지금 바로 견적 받으세요
            </h2>
            <p className="text-gray-500 text-lg mb-10">
              무료 상담으로 정확한 견적을 확인하세요.
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center px-8 py-4 bg-primary text-white font-semibold rounded-full hover:bg-primary-dark transition-colors"
            >
              무료 견적 받기
              <svg
                className="ml-2"
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </Link>
          </motion.div>
        </div>
      </section>
    </main>
  );
}
