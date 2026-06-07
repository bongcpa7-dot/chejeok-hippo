"use client";

import { motion } from "framer-motion";
import Link from "next/link";

const pricingCards = [
  {
    type: "벽걸이형",
    price: "50,000",
    unit: "원~",
    features: ["필터 청소", "열교환기 고압 세척", "살균·항균 처리", "시운전 확인"],
    popular: false,
  },
  {
    type: "스탠드형",
    price: "80,000",
    unit: "원~",
    features: ["완전 분해 청소", "열교환기 세척", "드레인판 청소", "살균·항균 처리", "시운전 확인"],
    popular: true,
  },
  {
    type: "시스템(천장형)",
    price: "100,000",
    unit: "원~",
    features: ["천장형 분해 청소", "열교환기 세척", "드레인 배관 청소", "살균·항균 처리", "시운전 확인"],
    popular: false,
  },
];

export default function PricingPreview() {
  return (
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
            투명한 요금 안내
          </h2>
          <p className="mt-4 text-gray-500 text-lg">
            정확한 견적은 무료 상담으로 안내드립니다
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {pricingCards.map((card, i) => (
            <motion.div
              key={card.type}
              className={`relative rounded-2xl p-8 ${
                card.popular
                  ? "bg-dark text-white ring-2 ring-primary"
                  : "bg-white"
              }`}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
            >
              {card.popular && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 bg-primary text-white text-xs font-bold rounded-full">
                  인기
                </span>
              )}
              <h3
                className={`text-lg font-bold mb-4 ${
                  card.popular ? "text-white" : "text-dark"
                }`}
              >
                {card.type}
              </h3>
              <div className="mb-6">
                <span
                  className={`text-4xl font-extrabold ${
                    card.popular ? "text-white" : "text-dark"
                  }`}
                >
                  {card.price}
                </span>
                <span
                  className={`text-base ml-1 ${
                    card.popular ? "text-gray-300" : "text-gray-500"
                  }`}
                >
                  {card.unit}
                </span>
              </div>
              <ul className="space-y-3 mb-8">
                {card.features.map((f) => (
                  <li
                    key={f}
                    className={`flex items-center gap-2 text-sm ${
                      card.popular ? "text-gray-300" : "text-gray-500"
                    }`}
                  >
                    <svg
                      width="16"
                      height="16"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke={card.popular ? "#2563EB" : "#2563EB"}
                      strokeWidth="2"
                    >
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                    {f}
                  </li>
                ))}
              </ul>
              <Link
                href="/contact"
                className={`block text-center py-3 rounded-full font-semibold transition-colors ${
                  card.popular
                    ? "bg-primary text-white hover:bg-primary-dark"
                    : "bg-gray-100 text-dark hover:bg-gray-200"
                }`}
              >
                견적 문의
              </Link>
            </motion.div>
          ))}
        </div>

        <p className="mt-8 text-center text-sm text-gray-400">
          * B2B(기업용)는 수량·정기 계약에 따라 맞춤 견적을 드립니다.
        </p>
      </div>
    </section>
  );
}
