"use client";

import { motion } from "framer-motion";
import Link from "next/link";

export default function ServiceSplitSection() {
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
            어떤 서비스가 필요하신가요?
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* B2C Card */}
          <motion.div
            className="relative bg-gray-50 rounded-3xl p-10 lg:p-14 overflow-hidden group hover:shadow-xl transition-shadow"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <div className="absolute top-6 right-6 text-8xl font-extrabold text-gray-200 select-none">
              B2C
            </div>
            <div className="relative">
              <span className="inline-block px-3 py-1 bg-primary/10 text-primary text-xs font-semibold rounded-full mb-4">
                가정용
              </span>
              <h3 className="text-2xl sm:text-3xl font-bold text-dark mb-4">
                우리 집 에어컨,
                <br />
                간편하게
              </h3>
              <ul className="space-y-2 text-gray-500 mb-8">
                <li className="flex items-center gap-2">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#2563EB" strokeWidth="2"><polyline points="20 6 9 17 4 12" /></svg>
                  1대부터 당일 방문
                </li>
                <li className="flex items-center gap-2">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#2563EB" strokeWidth="2"><polyline points="20 6 9 17 4 12" /></svg>
                  벽걸이 · 스탠드 · 시스템
                </li>
                <li className="flex items-center gap-2">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#2563EB" strokeWidth="2"><polyline points="20 6 9 17 4 12" /></svg>
                  투명한 가격 · 사후 보장
                </li>
              </ul>
              <Link
                href="/service/home"
                className="inline-flex items-center px-6 py-3 bg-primary text-white font-semibold rounded-full hover:bg-primary-dark transition-colors"
              >
                가정용 견적
                <svg className="ml-2" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 12h14M12 5l7 7-7 7" /></svg>
              </Link>
            </div>
          </motion.div>

          {/* B2B Card */}
          <motion.div
            className="relative bg-dark rounded-3xl p-10 lg:p-14 overflow-hidden group hover:shadow-xl transition-shadow"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <div className="absolute top-6 right-6 text-8xl font-extrabold text-white/5 select-none">
              B2B
            </div>
            <div className="relative">
              <span className="inline-block px-3 py-1 bg-white/10 text-white text-xs font-semibold rounded-full mb-4">
                기업용
              </span>
              <h3 className="text-2xl sm:text-3xl font-bold text-white mb-4">
                사무실 · 매장 · 프랜차이즈
                <br />
                단체 관리
              </h3>
              <ul className="space-y-2 text-gray-400 mb-8">
                <li className="flex items-center gap-2">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#2563EB" strokeWidth="2"><polyline points="20 6 9 17 4 12" /></svg>
                  정기 계약 · 세금계산서 발행
                </li>
                <li className="flex items-center gap-2">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#2563EB" strokeWidth="2"><polyline points="20 6 9 17 4 12" /></svg>
                  다수 에어컨 동시 시공
                </li>
                <li className="flex items-center gap-2">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#2563EB" strokeWidth="2"><polyline points="20 6 9 17 4 12" /></svg>
                  맞춤 일정 · 전담 매니저
                </li>
              </ul>
              <Link
                href="/service/business"
                className="inline-flex items-center px-6 py-3 border-2 border-white text-white font-semibold rounded-full hover:bg-white hover:text-dark transition-colors"
              >
                기업 문의하기
                <svg className="ml-2" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 12h14M12 5l7 7-7 7" /></svg>
              </Link>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
