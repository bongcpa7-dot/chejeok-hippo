"use client";

import { motion } from "framer-motion";
import Link from "next/link";

const steps = [
  {
    number: 1,
    title: "예약 / 견적",
    subtitle: "온라인 · 전화로 간편 예약",
    description:
      "전화, 카카오톡, 또는 온라인 폼을 통해 간편하게 예약하세요. 에어컨 종류와 대수를 알려주시면 정확한 견적을 안내드립니다.",
    details: [
      "온라인 폼, 전화, 카카오톡 예약 가능",
      "에어컨 종류·대수에 따른 견적 안내",
      "원하는 날짜·시간 선택",
      "추가 비용 없이 투명한 가격 안내",
    ],
  },
  {
    number: 2,
    title: "방문 / 진단",
    subtitle: "에어컨 상태 진단",
    description:
      "전문 기사가 약속된 시간에 방문하여 에어컨의 현재 상태를 꼼꼼하게 진단합니다. 오염도와 작동 상태를 체크합니다.",
    details: [
      "약속 시간 준수 방문",
      "에어컨 내부 오염도 점검",
      "필터·열교환기·드레인 상태 확인",
      "추가 작업 필요 시 사전 안내",
    ],
  },
  {
    number: 3,
    title: "완전 분해",
    subtitle: "부품별 완전 분해",
    description:
      "외부 커버부터 내부 부품까지 하나하나 완전 분해합니다. 겉만 닦는 것이 아닌, 보이지 않는 곳까지 꼼꼼하게 청소하기 위한 핵심 단계입니다.",
    details: [
      "전면 커버·필터·루버 분리",
      "열교환기(증발기) 노출",
      "팬·드레인팬 분리",
      "각 부품별 개별 세척 준비",
    ],
  },
  {
    number: 4,
    title: "고압 세척 · 살균",
    subtitle: "전문 장비 고압 세척 + 항균 처리",
    description:
      "전문 고압 세척 장비로 열교환기, 팬, 드레인 등을 강력하게 세척합니다. 이후 항균·살균 처리로 곰팡이와 세균까지 제거합니다.",
    details: [
      "고압 스팀 & 워터젯 세척",
      "인체 무해 친환경 전용 세제 사용",
      "항균·살균 코팅 처리",
      "악취 제거 및 곰팡이 방지",
    ],
  },
  {
    number: 5,
    title: "조립 / 시운전",
    subtitle: "조립 후 정상 작동 확인",
    description:
      "세척이 완료된 부품을 꼼꼼하게 조립한 뒤, 시운전을 통해 냉방 성능과 정상 작동 여부를 최종 확인합니다. 작업 현장도 깔끔하게 정리합니다.",
    details: [
      "분해 역순 정밀 조립",
      "냉방·송풍 정상 작동 테스트",
      "이상 소음·누수 여부 확인",
      "작업 현장 정리 및 고객 확인",
    ],
  },
];

export default function ProcessPage() {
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
            PROCESS
          </motion.span>
          <motion.h1
            className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-dark leading-tight tracking-tight"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            청소 과정
          </motion.h1>
          <motion.p
            className="mt-6 text-lg sm:text-xl text-gray-500 leading-relaxed max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            5단계 전문 프로세스로 새것처럼
          </motion.p>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative">
            {/* Vertical line */}
            <div className="absolute left-6 sm:left-8 top-0 bottom-0 w-px bg-gray-200" />

            <div className="space-y-16">
              {steps.map((step, i) => (
                <motion.div
                  key={step.number}
                  className="relative flex gap-6 sm:gap-10"
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.6, delay: i * 0.1 }}
                >
                  {/* Number circle */}
                  <div className="flex-shrink-0 relative z-10">
                    <div className="w-12 h-12 sm:w-16 sm:h-16 bg-primary text-white rounded-full flex items-center justify-center text-lg sm:text-xl font-bold shadow-lg shadow-primary/20">
                      {step.number}
                    </div>
                  </div>

                  {/* Content */}
                  <div className="flex-1 bg-white rounded-2xl p-6 sm:p-8 shadow-sm">
                    <span className="inline-block px-3 py-1 bg-primary/10 text-primary text-xs font-semibold rounded-full mb-3">
                      STEP {step.number}
                    </span>
                    <h3 className="text-xl sm:text-2xl font-bold text-dark mb-1">
                      {step.title}
                    </h3>
                    <p className="text-primary font-medium text-sm mb-4">
                      {step.subtitle}
                    </p>
                    <p className="text-gray-500 leading-relaxed mb-5">
                      {step.description}
                    </p>
                    <ul className="space-y-2">
                      {step.details.map((detail) => (
                        <li
                          key={detail}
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
                          {detail}
                        </li>
                      ))}
                    </ul>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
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
              깨끗한 에어컨, 지금 시작하세요
            </h2>
            <p className="text-gray-500 text-lg mb-10">
              전문 기사가 5단계 프로세스로 새것처럼 만들어 드립니다.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                href="/contact"
                className="w-full sm:w-auto px-8 py-4 bg-primary text-white font-semibold rounded-full hover:bg-primary-dark transition-colors text-center"
              >
                무료 견적 받기
              </Link>
              <Link
                href="/pricing"
                className="w-full sm:w-auto px-8 py-4 border-2 border-dark text-dark font-semibold rounded-full hover:bg-dark hover:text-white transition-colors text-center"
              >
                요금 안내 보기
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </main>
  );
}
