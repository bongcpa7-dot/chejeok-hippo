"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const reviews = [
  {
    name: "김○○",
    type: "벽걸이형",
    rating: 5,
    text: "에어컨에서 나던 퀴퀴한 냄새가 완전히 사라졌어요. 분해해서 보여주시니까 확실히 믿음이 가더라고요.",
  },
  {
    name: "이○○",
    type: "스탠드형",
    rating: 5,
    text: "아이가 있어서 걱정이 많았는데, 친환경 세제 사용하시고 꼼꼼하게 해주셔서 만족합니다.",
  },
  {
    name: "박○○",
    type: "시스템(천장형)",
    rating: 5,
    text: "사무실 에어컨 10대 정기 계약했는데, 스케줄 맞춰서 알아서 해주시니 너무 편해요.",
  },
  {
    name: "최○○",
    type: "벽걸이형",
    rating: 4,
    text: "예약부터 시공까지 정말 빠르고 깔끔했습니다. 냉방 효율이 확실히 좋아진 느낌이에요.",
  },
  {
    name: "정○○",
    type: "스탠드형",
    rating: 5,
    text: "다른 업체보다 가격도 합리적이고, 작업 후 사진까지 보내주셔서 믿음이 갑니다.",
  },
  {
    name: "한○○",
    type: "시스템(천장형)",
    rating: 5,
    text: "프랜차이즈 매장 에어컨을 한번에 관리해주셔서 정말 편리합니다. 세금계산서도 깔끔하게 처리해주세요.",
  },
];

export default function ReviewSection() {
  const [page, setPage] = useState(0);
  const perPage = 3;
  const totalPages = Math.ceil(reviews.length / perPage);

  const currentReviews = reviews.slice(page * perPage, (page + 1) * perPage);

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
            고객 후기
          </h2>
          <p className="mt-4 text-gray-500 text-lg">
            쾌적하마를 경험한 고객님의 이야기
          </p>
        </motion.div>

        <AnimatePresence mode="wait">
          <motion.div
            key={page}
            className="grid grid-cols-1 md:grid-cols-3 gap-6"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
          >
            {currentReviews.map((review) => (
              <div
                key={review.name + review.type}
                className="bg-gray-50 rounded-2xl p-8"
              >
                {/* Stars */}
                <div className="flex gap-1 mb-4">
                  {Array.from({ length: 5 }).map((_, j) => (
                    <svg
                      key={j}
                      width="16"
                      height="16"
                      viewBox="0 0 24 24"
                      fill={j < review.rating ? "#2563EB" : "#e5e7eb"}
                    >
                      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                    </svg>
                  ))}
                </div>
                <p className="text-gray-600 text-sm leading-relaxed mb-6">
                  &ldquo;{review.text}&rdquo;
                </p>
                <div className="flex items-center justify-between">
                  <span className="text-sm font-semibold text-dark">
                    {review.name}
                  </span>
                  <span className="text-xs text-gray-400 bg-gray-200 px-2 py-1 rounded-full">
                    {review.type}
                  </span>
                </div>
              </div>
            ))}
          </motion.div>
        </AnimatePresence>

        {/* Pagination */}
        <div className="flex justify-center gap-2 mt-10">
          {Array.from({ length: totalPages }).map((_, i) => (
            <button
              key={i}
              onClick={() => setPage(i)}
              className={`w-3 h-3 rounded-full transition-colors ${
                page === i ? "bg-primary" : "bg-gray-300"
              }`}
              aria-label={`후기 페이지 ${i + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
