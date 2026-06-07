"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";

const faqs = [
  {
    question: "에어컨 청소는 얼마나 자주 해야 하나요?",
    answer:
      "에어컨 청소는 1년에 1~2회 권장합니다. 특히 여름 냉방 시즌 시작 전에 한 번, 사용이 끝난 후 한 번 청소하면 깨끗한 공기를 유지할 수 있습니다. 반려동물이 있거나 미세먼지가 심한 지역은 더 자주 청소하는 것이 좋습니다.",
  },
  {
    question: "청소 시간은 얼마나 걸리나요?",
    answer:
      "에어컨 종류에 따라 다릅니다. 벽걸이형은 약 1시간, 스탠드형은 약 1.5시간, 시스템(천장형)은 약 2시간 내외가 소요됩니다. 에어컨 상태에 따라 다소 차이가 있을 수 있습니다.",
  },
  {
    question: "예약 후 당일 시공이 가능한가요?",
    answer:
      "일정에 따라 당일 시공이 가능한 경우도 있습니다. 다만, 원하시는 날짜와 시간에 시공받으시려면 사전 예약을 권장드립니다. 전화 또는 온라인 폼으로 예약해 주세요.",
  },
  {
    question: "청소 후 보증은 있나요?",
    answer:
      "네, 청소 완료 후 7일 이내에 문제가 발생할 경우 무료 재시공을 보장합니다. 청소 직후 시운전을 통해 정상 작동을 확인하며, 이후에도 문제가 생기면 즉시 연락 주세요.",
  },
  {
    question: "어떤 세제를 사용하나요?",
    answer:
      "인체에 무해한 친환경 전용 세제만을 사용합니다. 유아, 반려동물이 있는 가정에서도 안심하고 사용할 수 있으며, 강력한 세정력으로 곰팡이와 세균을 효과적으로 제거합니다.",
  },
  {
    question: "기업(B2B) 정기 계약은 어떻게 하나요?",
    answer:
      "전화(010-1234-5678) 또는 온라인 문의 폼을 통해 상담하실 수 있습니다. 에어컨 대수, 종류, 희망 주기(월간·분기·반기)를 알려주시면 맞춤 견적을 안내드립니다. 세금계산서 발행도 가능합니다.",
  },
  {
    question: "실외기도 청소해야 하나요?",
    answer:
      "네, 실외기 청소도 매우 중요합니다. 실외기에 먼지와 이물질이 쌓이면 열교환 효율이 떨어져 에너지 소비가 증가하고, 냉방 성능이 저하됩니다. 실내기와 함께 실외기도 정기적으로 청소하시는 것을 권장합니다.",
  },
];

export default function FaqPage() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleFaq = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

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
            FAQ
          </motion.span>
          <motion.h1
            className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-dark leading-tight tracking-tight"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            자주 묻는 질문
          </motion.h1>
          <motion.p
            className="mt-6 text-lg sm:text-xl text-gray-500 leading-relaxed max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            궁금한 점이 있으시면 먼저 확인해 보세요
          </motion.p>
        </div>
      </section>

      {/* FAQ Accordion */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-4">
            {faqs.map((faq, i) => (
              <motion.div
                key={i}
                className="bg-white rounded-2xl overflow-hidden shadow-sm"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.05 }}
              >
                {/* Question */}
                <button
                  onClick={() => toggleFaq(i)}
                  className="w-full flex items-center justify-between px-6 sm:px-8 py-5 sm:py-6 text-left hover:bg-gray-50 transition-colors"
                >
                  <span className="text-base sm:text-lg font-semibold text-dark pr-4">
                    {faq.question}
                  </span>
                  <motion.svg
                    className="flex-shrink-0 w-5 h-5 text-gray-400"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    animate={{ rotate: openIndex === i ? 180 : 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <polyline points="6 9 12 15 18 9" />
                  </motion.svg>
                </button>

                {/* Answer */}
                <AnimatePresence initial={false}>
                  {openIndex === i && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: "easeInOut" }}
                      className="overflow-hidden"
                    >
                      <div className="px-6 sm:px-8 pb-5 sm:pb-6">
                        <div className="pt-2 border-t border-gray-100">
                          <p className="text-gray-500 leading-relaxed mt-4 text-sm sm:text-base">
                            {faq.answer}
                          </p>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))}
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
              더 궁금한 점이 있으신가요?
            </h2>
            <p className="text-gray-500 text-lg mb-10">
              전화, 카카오톡, 또는 문의 폼으로 편하게 연락 주세요.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                href="/contact"
                className="w-full sm:w-auto px-8 py-4 bg-primary text-white font-semibold rounded-full hover:bg-primary-dark transition-colors text-center"
              >
                문의하기
              </Link>
              <a
                href="tel:010-1234-5678"
                className="w-full sm:w-auto px-8 py-4 border-2 border-dark text-dark font-semibold rounded-full hover:bg-dark hover:text-white transition-colors text-center"
              >
                전화 상담
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </main>
  );
}
