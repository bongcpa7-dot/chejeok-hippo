import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-dark text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Company Info */}
          <div>
            <h3 className="text-xl font-extrabold mb-4">쾌적하마</h3>
            <p className="text-gray-400 text-sm leading-relaxed">
              에어컨 청소, 이제 하마에게 맡기세요.
              <br />
              가정부터 빌딩까지, 검증된 전문가가 방문합니다.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold mb-4 text-gray-200">서비스</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li>
                <Link href="/service/home" className="hover:text-white transition-colors">
                  가정용 에어컨 청소
                </Link>
              </li>
              <li>
                <Link href="/service/business" className="hover:text-white transition-colors">
                  기업용 에어컨 청소
                </Link>
              </li>
              <li>
                <Link href="/process" className="hover:text-white transition-colors">
                  청소 과정
                </Link>
              </li>
              <li>
                <Link href="/pricing" className="hover:text-white transition-colors">
                  요금 안내
                </Link>
              </li>
            </ul>
          </div>

          {/* Service Area */}
          <div>
            <h4 className="font-semibold mb-4 text-gray-200">서비스 지역</h4>
            <p className="text-sm text-gray-400 leading-relaxed">
              서울 전 지역 / 경기 전 지역
              <br />
              인천 / 수원 / 성남 / 용인
              <br />
              기타 지역 문의 가능
            </p>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold mb-4 text-gray-200">문의</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li>
                <a href="tel:1588-0000" className="hover:text-white transition-colors">
                  대표번호: 1588-0000
                </a>
              </li>
              <li>
                <a href="mailto:info@chejeok-hippo.kr" className="hover:text-white transition-colors">
                  이메일: info@chejeok-hippo.kr
                </a>
              </li>
              <li className="pt-2">
                <Link
                  href="/contact"
                  className="inline-block px-4 py-2 border border-white/20 rounded-full text-white text-sm hover:bg-white/10 transition-colors"
                >
                  무료 견적 문의
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-xs text-gray-500">
            <p>상호: 쾌적하마 | 대표: 홍길동 | 사업자등록번호: 000-00-00000</p>
            <p className="mt-1">주소: 서울특별시 강남구 테헤란로 000, 0층</p>
          </div>
          <div className="flex gap-4 text-xs text-gray-500">
            <Link href="#" className="hover:text-white transition-colors">
              개인정보처리방침
            </Link>
            <Link href="#" className="hover:text-white transition-colors">
              이용약관
            </Link>
          </div>
        </div>

        <p className="mt-6 text-center text-xs text-gray-600">
          &copy; 2024 쾌적하마. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
