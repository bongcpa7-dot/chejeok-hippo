"use client";

import { motion } from "framer-motion";

const stats = [
  { number: "12,000+", label: "누적 시공 건수" },
  { number: "87%", label: "재방문율" },
  { number: "당일", label: "예약 가능" },
  { number: "100%", label: "분해 청소" },
];

export default function TrustBar() {
  return (
    <section className="bg-dark py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              className="text-center"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
            >
              <p className="text-3xl sm:text-4xl font-extrabold text-white">
                {stat.number}
              </p>
              <p className="mt-2 text-sm text-gray-400">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
