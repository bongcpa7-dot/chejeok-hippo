"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";

type WorkItem = {
  id: number;
  title: string;
  type: string;
  category: string;
  description: string;
};

const categories = ["전체", "벽걸이형", "스탠드형", "시스템(천장형)", "실외기"];

const works: WorkItem[] = [
  {
    id: 1,
    title: "강남구 가정집 벽걸이 청소",
    type: "벽걸이형",
    category: "벽걸이형",
    description:
      "3년간 청소하지 않은 벽걸이 에어컨 완전 분해 세척. 곰팡이·먼지 완벽 제거.",
  },
  {
    id: 2,
    title: "마포구 오피스텔 스탠드 청소",
    type: "스탠드형",
    category: "스탠드형",
    description:
      "사무실 스탠드 에어컨 2대 동시 시공. 냉방 효율 30% 이상 개선.",
  },
  {
    id: 3,
    title: "송파구 카페 시스템 에어컨 청소",
    type: "시스템(천장형)",
    category: "시스템(천장형)",
    description:
      "천장형 시스템 에어컨 4대 정기 청소. 영업 시간 외 야간 시공 완료.",
  },
  {
    id: 4,
    title: "서초구 아파트 벽걸이 3대 청소",
    type: "벽걸이형",
    category: "벽걸이형",
    description:
      "신혼집 벽걸이 에어컨 3대 동시 분해 세척. 아기 있는 가정 친환경 세제 사용.",
  },
  {
    id: 5,
    title: "강서구 프랜차이즈 매장 실외기 청소",
    type: "실외기",
    category: "실외기",
    description:
      "프랜차이즈 5개 매장 실외기 동시 청소. 에너지 효율 대폭 개선.",
  },
  {
    id: 6,
    title: "용산구 사무실 시스템 에어컨 청소",
    type: "시스템(천장형)",
    category: "시스템(천장형)",
    description:
      "대형 사무실 천장형 에어컨 8대 주말 시공. B2B 정기 계약 고객.",
  },
  {
    id: 7,
    title: "분당구 가정집 스탠드 청소",
    type: "스탠드형",
    category: "스탠드형",
    description:
      "거실 대형 스탠드 에어컨 완전 분해. 5년 만에 첫 청소로 내부 곰팡이 완전 제거.",
  },
  {
    id: 8,
    title: "영등포구 빌딩 실외기 청소",
    type: "실외기",
    category: "실외기",
    description:
      "상업용 빌딩 실외기 12대 일괄 고압 세척. 여름철 냉방 성능 복원.",
  },
];

export default function WorksPage() {
  const [activeFilter, setActiveFilter] = useState("전체");

  const filteredWorks =
    activeFilter === "전체"
      ? works
      : works.filter((w) => w.category === activeFilter);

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
            WORKS
          </motion.span>
          <motion.h1
            className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-dark leading-tight tracking-tight"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            시공 사례
          </motion.h1>
          <motion.p
            className="mt-6 text-lg sm:text-xl text-gray-500 leading-relaxed max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            쾌적하마의 실제 시공 사례를 확인하세요
          </motion.p>
        </div>
      </section>

      {/* Filter + Grid */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Filter Tabs */}
          <motion.div
            className="flex flex-wrap justify-center gap-3 mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveFilter(cat)}
                className={`px-5 py-2.5 rounded-full text-sm font-semibold transition-colors ${
                  activeFilter === cat
                    ? "bg-primary text-white"
                    : "bg-white text-gray-600 hover:bg-gray-100"
                }`}
              >
                {cat}
              </button>
            ))}
          </motion.div>

          {/* Grid */}
          <motion.div
            layout
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            <AnimatePresence mode="popLayout">
              {filteredWorks.map((work) => (
                <motion.div
                  key={work.id}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.3 }}
                  className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-shadow"
                >
                  {/* Placeholder image area */}
                  <div className="aspect-[4/3] bg-gray-200 relative flex items-center justify-center">
                    <div className="text-center">
                      <svg
                        className="w-12 h-12 text-gray-400 mx-auto mb-2"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.5"
                      >
                        <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
                        <circle cx="8.5" cy="8.5" r="1.5" />
                        <polyline points="21 15 16 10 5 21" />
                      </svg>
                      <span className="text-xs text-gray-400">
                        Before / After
                      </span>
                    </div>
                    {/* Type badge */}
                    <span className="absolute top-4 left-4 px-3 py-1 bg-primary text-white text-xs font-semibold rounded-full">
                      {work.type}
                    </span>
                  </div>

                  {/* Content */}
                  <div className="p-6">
                    <h3 className="text-lg font-bold text-dark mb-2">
                      {work.title}
                    </h3>
                    <p className="text-sm text-gray-500 leading-relaxed">
                      {work.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-3xl sm:text-4xl font-extrabold text-dark mb-4">
              우리 집 에어컨도 이렇게
            </h2>
            <p className="text-gray-500 text-lg mb-10">
              전문가에게 맡기면 달라지는 공기를 경험하세요.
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
