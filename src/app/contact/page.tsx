"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { motion } from "framer-motion";
import { supabase } from "@/lib/supabase";

type FormData = {
  name: string;
  phone: string;
  email: string;
  customerType: "B2C" | "B2B";
  acType: string;
  acCount: number;
  preferredDate: string;
  region: string;
  message: string;
};

export default function ContactPage() {
  const [isSubmitting, setIsSubmitting] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<FormData>({
    defaultValues: {
      customerType: "B2C",
      acType: "",
      acCount: 1,
    },
  });

  const acTypeMap: Record<string, string> = {
    "벽걸이형": "wall",
    "스탠드형": "stand",
    "시스템(천장형)": "system",
    "실외기": "outdoor",
  };

  const onSubmit = async (data: FormData) => {
    setIsSubmitting(true);
    const { error } = await supabase.from("inquiries").insert({
      name: data.name,
      phone: data.phone,
      email: data.email || null,
      inquiry_type: data.customerType === "B2C" ? "b2c" : "b2b",
      ac_type: acTypeMap[data.acType] || "wall",
      ac_count: data.acCount,
      address: data.region || null,
      message: data.message || null,
    });
    if (error) {
      alert("문의 접수에 실패했습니다. 다시 시도해 주세요.");
      setIsSubmitting(false);
      return;
    }
    alert("문의가 접수되었습니다. 빠른 시일 내에 연락드리겠습니다.");
    reset();
    setIsSubmitting(false);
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
            CONTACT
          </motion.span>
          <motion.h1
            className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-dark leading-tight tracking-tight"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            견적 &middot; 예약 문의
          </motion.h1>
          <motion.p
            className="mt-6 text-lg sm:text-xl text-gray-500 leading-relaxed max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            간단한 정보를 입력하시면 빠르게 견적을 안내드립니다.
          </motion.p>
        </div>
      </section>

      {/* Form + Side Info */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Form */}
            <motion.div
              className="lg:col-span-2"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <div className="bg-white rounded-3xl p-8 sm:p-10 shadow-sm">
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                  {/* 이름 & 연락처 */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-semibold text-dark mb-2">
                        이름 <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="text"
                        placeholder="홍길동"
                        className={`w-full px-4 py-3 border rounded-xl text-dark bg-white placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-colors ${
                          errors.name ? "border-red-400" : "border-gray-200"
                        }`}
                        {...register("name", {
                          required: "이름을 입력해 주세요.",
                        })}
                      />
                      {errors.name && (
                        <p className="mt-1 text-xs text-red-500">
                          {errors.name.message}
                        </p>
                      )}
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-dark mb-2">
                        연락처 <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="tel"
                        placeholder="010-1234-5678"
                        className={`w-full px-4 py-3 border rounded-xl text-dark bg-white placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-colors ${
                          errors.phone ? "border-red-400" : "border-gray-200"
                        }`}
                        {...register("phone", {
                          required: "연락처를 입력해 주세요.",
                          pattern: {
                            value:
                              /^01[016789]-?\d{3,4}-?\d{4}$/,
                            message: "올바른 전화번호를 입력해 주세요.",
                          },
                        })}
                      />
                      {errors.phone && (
                        <p className="mt-1 text-xs text-red-500">
                          {errors.phone.message}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* 이메일 */}
                  <div>
                    <label className="block text-sm font-semibold text-dark mb-2">
                      이메일 <span className="text-gray-400">(선택)</span>
                    </label>
                    <input
                      type="email"
                      placeholder="example@email.com"
                      className={`w-full px-4 py-3 border rounded-xl text-dark bg-white placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-colors ${
                        errors.email ? "border-red-400" : "border-gray-200"
                      }`}
                      {...register("email", {
                        pattern: {
                          value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                          message: "올바른 이메일을 입력해 주세요.",
                        },
                      })}
                    />
                    {errors.email && (
                      <p className="mt-1 text-xs text-red-500">
                        {errors.email.message}
                      </p>
                    )}
                  </div>

                  {/* 고객 유형 */}
                  <div>
                    <label className="block text-sm font-semibold text-dark mb-3">
                      고객 유형
                    </label>
                    <div className="flex gap-6">
                      <label className="flex items-center gap-2 cursor-pointer">
                        <input
                          type="radio"
                          value="B2C"
                          className="w-4 h-4 text-primary accent-primary"
                          {...register("customerType")}
                        />
                        <span className="text-sm text-gray-700">
                          가정용 (B2C)
                        </span>
                      </label>
                      <label className="flex items-center gap-2 cursor-pointer">
                        <input
                          type="radio"
                          value="B2B"
                          className="w-4 h-4 text-primary accent-primary"
                          {...register("customerType")}
                        />
                        <span className="text-sm text-gray-700">
                          기업용 (B2B)
                        </span>
                      </label>
                    </div>
                  </div>

                  {/* 에어컨 종류 & 대수 */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-semibold text-dark mb-2">
                        에어컨 종류
                      </label>
                      <select
                        className="w-full px-4 py-3 border border-gray-200 rounded-xl text-dark bg-white focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-colors"
                        {...register("acType")}
                      >
                        <option value="">선택해 주세요</option>
                        <option value="벽걸이형">벽걸이형</option>
                        <option value="스탠드형">스탠드형</option>
                        <option value="시스템(천장형)">시스템(천장형)</option>
                        <option value="실외기">실외기</option>
                        <option value="기타">기타</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-dark mb-2">
                        에어컨 대수
                      </label>
                      <input
                        type="number"
                        min="1"
                        max="100"
                        placeholder="1"
                        className="w-full px-4 py-3 border border-gray-200 rounded-xl text-dark bg-white placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-colors"
                        {...register("acCount", {
                          min: { value: 1, message: "1대 이상 입력해 주세요." },
                        })}
                      />
                      {errors.acCount && (
                        <p className="mt-1 text-xs text-red-500">
                          {errors.acCount.message}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* 희망 날짜 & 지역 */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-semibold text-dark mb-2">
                        희망 날짜
                      </label>
                      <input
                        type="date"
                        className="w-full px-4 py-3 border border-gray-200 rounded-xl text-dark bg-white focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-colors"
                        {...register("preferredDate")}
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-dark mb-2">
                        지역
                      </label>
                      <input
                        type="text"
                        placeholder="서울시 강남구"
                        className="w-full px-4 py-3 border border-gray-200 rounded-xl text-dark bg-white placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-colors"
                        {...register("region")}
                      />
                    </div>
                  </div>

                  {/* 추가 요청사항 */}
                  <div>
                    <label className="block text-sm font-semibold text-dark mb-2">
                      추가 요청사항
                    </label>
                    <textarea
                      rows={4}
                      placeholder="추가로 전달하고 싶은 내용을 입력해 주세요."
                      className="w-full px-4 py-3 border border-gray-200 rounded-xl text-dark bg-white placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-colors resize-none"
                      {...register("message")}
                    />
                  </div>

                  {/* Submit */}
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-4 bg-primary text-white font-semibold rounded-full hover:bg-primary-dark transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                  >
                    {isSubmitting ? (
                      <>
                        <svg
                          className="animate-spin w-5 h-5"
                          viewBox="0 0 24 24"
                          fill="none"
                        >
                          <circle
                            className="opacity-25"
                            cx="12"
                            cy="12"
                            r="10"
                            stroke="currentColor"
                            strokeWidth="4"
                          />
                          <path
                            className="opacity-75"
                            fill="currentColor"
                            d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
                          />
                        </svg>
                        접수 중...
                      </>
                    ) : (
                      "견적 문의하기"
                    )}
                  </button>
                </form>
              </div>
            </motion.div>

            {/* Side Info */}
            <motion.div
              className="lg:col-span-1"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <div className="space-y-6 lg:sticky lg:top-28">
                {/* 전화 */}
                <div className="bg-white rounded-2xl p-6 sm:p-8 shadow-sm">
                  <div className="flex items-center gap-4 mb-4">
                    <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center text-primary">
                      <svg
                        width="24"
                        height="24"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.5"
                      >
                        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                      </svg>
                    </div>
                    <div>
                      <p className="text-xs text-gray-400 mb-0.5">전화 문의</p>
                      <a
                        href="tel:010-1234-5678"
                        className="text-lg font-bold text-dark hover:text-primary transition-colors"
                      >
                        010-1234-5678
                      </a>
                    </div>
                  </div>
                </div>

                {/* 카카오톡 */}
                <div className="bg-white rounded-2xl p-6 sm:p-8 shadow-sm">
                  <div className="flex items-center gap-4 mb-4">
                    <div className="w-12 h-12 bg-yellow-400/10 rounded-xl flex items-center justify-center text-yellow-500">
                      <svg
                        width="24"
                        height="24"
                        viewBox="0 0 24 24"
                        fill="currentColor"
                      >
                        <path d="M12 3C6.48 3 2 6.58 2 10.94c0 2.8 1.86 5.27 4.66 6.67-.15.56-.96 3.6-.99 3.83 0 0-.02.17.09.24.11.06.24.01.24.01.32-.05 3.7-2.44 4.28-2.86.55.08 1.13.12 1.72.12 5.52 0 10-3.58 10-7.94C22 6.58 17.52 3 12 3z" />
                      </svg>
                    </div>
                    <div>
                      <p className="text-xs text-gray-400 mb-0.5">
                        카카오톡 상담
                      </p>
                      <p className="text-lg font-bold text-dark">@쾌적하마</p>
                    </div>
                  </div>
                </div>

                {/* 운영시간 */}
                <div className="bg-white rounded-2xl p-6 sm:p-8 shadow-sm">
                  <div className="flex items-center gap-4 mb-4">
                    <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center text-primary">
                      <svg
                        width="24"
                        height="24"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.5"
                      >
                        <circle cx="12" cy="12" r="10" />
                        <polyline points="12 6 12 12 16 14" />
                      </svg>
                    </div>
                    <div>
                      <p className="text-xs text-gray-400 mb-0.5">운영 시간</p>
                      <p className="text-sm font-bold text-dark">
                        평일 09:00 ~ 18:00
                      </p>
                    </div>
                  </div>
                  <div className="mt-3 space-y-1.5 text-sm text-gray-500">
                    <p>토요일 09:00 ~ 14:00</p>
                    <p>일요일 &middot; 공휴일 휴무</p>
                  </div>
                </div>

                {/* Quick note */}
                <div className="bg-primary/5 rounded-2xl p-6 sm:p-8 border border-primary/10">
                  <p className="text-sm text-gray-600 leading-relaxed">
                    <span className="font-semibold text-dark">
                      빠른 답변을 원하시나요?
                    </span>
                    <br />
                    전화 또는 카카오톡으로 문의하시면 실시간 상담이 가능합니다.
                    온라인 폼은 영업일 기준 1일 이내 답변드립니다.
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </main>
  );
}
