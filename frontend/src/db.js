import { createClient } from '@supabase/supabase-js';

// 1. 초기화 설정 및 환경변수 로드
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

// Supabase 실시간 연동이 정상 활성화되었는지 판단하는 플래그
export const isSupabaseConfigured = !!(supabaseUrl && supabaseAnonKey && supabaseUrl !== 'YOUR_SUPABASE_PROJECT_URL');

let supabase = null;
if (isSupabaseConfigured) {
  supabase = createClient(supabaseUrl, supabaseAnonKey);
}

// 2. 고품질 오프라인 Mock 데이터베이스
const MOCK_COMPANIES = [
  {
    id: "11111111-1111-1111-1111-111111111111",
    name: "네오넥서스 테크놀로지",
    registration_number: "120-81-12345",
    representative: "김태우",
    category: "인공지능 및 빅데이터 솔루션 개발",
    revenue: 15400000000, // 154억
    employees: 142,
    address: "서울특별시 강남구 테헤란로 419, 타워 10층",
    founded_date: "2018-04-12",
    description: "네오넥서스는 최첨단 생성형 AI 모델과 맞춤형 엔터프라이즈 데이터 엔지니어링 솔루션을 제공하는 혁신 IT 선두 기업입니다.",
    website: "https://example.com/neonexus"
  },
  {
    id: "22222222-2222-2222-2222-222222222222",
    name: "그린에코 에너텍",
    registration_number: "214-86-98765",
    representative: "박소희",
    category: "친환경 및 태양광 에너지 부품 제조",
    revenue: 32000000000, // 320억
    employees: 210,
    address: "경기도 성남시 분당구 판교역로 152",
    founded_date: "2015-09-21",
    description: "지속 가능한 미래를 위해 고효율 친환경 재생 에너지 장비와 ESS 솔루션을 지속적으로 혁신하고 개발해 나가는 탄소중립 파트너입니다.",
    website: "https://example.com/greeneco"
  },
  {
    id: "33333333-3333-3333-3333-333333333333",
    name: "블루웨이브 로지스틱스",
    registration_number: "504-81-04321",
    representative: "이재철",
    category: "스마트 풀필먼트 및 물류 자동화",
    revenue: 8900000000, // 89억
    employees: 68,
    address: "인천광역시 중구 공항동로 112번길 42",
    founded_date: "2021-11-05",
    description: "IoT 및 자율 주행 로봇 기반의 물류 트래킹 및 첨단 스마트 풀필먼트 센터 통합 대시보드 관리 솔루션을 운영하고 있는 차세대 유통 기업입니다.",
    website: "https://example.com/bluewave"
  },
  {
    id: "44444444-4444-4444-4444-444444444444",
    name: "하이퍼큐브 크리에이티브",
    registration_number: "105-87-11111",
    representative: "최윤아",
    category: "모바일 게임 및 가상 현실(VR) 게임 제작",
    revenue: 4500000000, // 45억
    employees: 35,
    address: "서울특별시 마포구 월드컵북로 396, 누리꿈스퀘어",
    founded_date: "2022-03-15",
    description: "가상 세계와 현실의 경계를 지우는 독창적인 세계관의 모바일 서브컬처 및 혼합현실 캐주얼 게임을 설계하는 디자인 중심의 게임 스튜디오입니다.",
    website: "https://example.com/hypercube"
  }
];

// 3. 통합 검색 인터페이스 함수
/**
 * 기업 검색 및 다이나믹 필터링 API
 * @param {Object} filters
 * @param {string} filters.keyword - 검색어 (기업명 또는 업종)
 * @param {string} filters.category - 선택된 특정 업종 카테고리 (전체인 경우 "")
 * @param {number} filters.revenueMin - 최소 매출액 (단위: 원)
 * @param {number} filters.employeesMin - 최소 직원 수 (명)
 * @returns {Promise<Array>} 기업 리스트 결과 배열
 */
export async function searchCompanies({ keyword = '', category = '', revenueMin = 0, employeesMin = 0 } = {}) {
  // Supabase가 활성화된 경우 데이터베이스에 직접 쿼리 수행
  if (isSupabaseConfigured) {
    try {
      let query = supabase.from('companies').select('*');

      if (keyword) {
        // 기업명 또는 업종에 키워드가 포함되는 조건
        query = query.or(`name.ilike.%${keyword}%,category.ilike.%${keyword}%`);
      }

      if (category) {
        query = query.eq('category', category);
      }

      if (revenueMin > 0) {
        query = query.gte('revenue', revenueMin);
      }

      if (employeesMin > 0) {
        query = query.gte('employees', employeesMin);
      }

      // 최신 등록 순 정렬
      const { data, error } = await query.order('created_at', { ascending: false });
      
      if (error) throw error;
      return data || [];
    } catch (err) {
      console.warn('Supabase fetch failed, falling back to local Mock database:', err);
      // 백엔드 통신 에러 시 로컬 mock 데이터베이스로 복원 동작
    }
  }

  // 오프라인 Mock 데이터베이스 검색 및 다이나믹 필터링 처리
  return new Promise((resolve) => {
    // 실제 서버 딜레이를 체감할 수 있도록 약간의 대기 추가 (UX 마이크로 애니메이션 시각화용)
    setTimeout(() => {
      const filtered = MOCK_COMPANIES.filter(company => {
        // 1) 키워드 매칭 (이름 또는 업종)
        const matchKeyword = !keyword || 
          company.name.toLowerCase().includes(keyword.toLowerCase()) || 
          company.category.toLowerCase().includes(keyword.toLowerCase());

        // 2) 카테고리 셀렉터 매칭
        const matchCategory = !category || company.category === category;

        // 3) 최소 매출액 필터링
        const matchRevenue = company.revenue >= revenueMin;

        // 4) 최소 직원수 필터링
        const matchEmployees = company.employees >= employeesMin;

        return matchKeyword && matchCategory && matchRevenue && matchEmployees;
      });

      resolve(filtered);
    }, 150);
  });
}

/**
 * 기업 상세 정보 개별 조회 API
 * @param {string} id - 기업의 UUID
 * @returns {Promise<Object|null>} 기업 객체 또는 null
 */
export async function getCompanyById(id) {
  if (isSupabaseConfigured) {
    try {
      const { data, error } = await supabase
        .from('companies')
        .select('*')
        .eq('id', id)
        .single();
      if (error) throw error;
      return data;
    } catch (err) {
      console.warn(`Supabase single fetch failed for id ${id}, falling back to Mock:`, err);
    }
  }

  return new Promise((resolve) => {
    const company = MOCK_COMPANIES.find(c => c.id === id);
    resolve(company || null);
  });
}

/**
 * 고유 업종 리스트 추출 API (필터 셀렉터 채우기용)
 */
export async function getCategories() {
  if (isSupabaseConfigured) {
    try {
      const { data, error } = await supabase
        .from('companies')
        .select('category');
      if (error) throw error;
      const unique = [...new Set(data.map(item => item.category))];
      return unique;
    } catch (err) {
      console.warn('Supabase distinct category fetch failed, falling back to Mock:', err);
    }
  }

  const unique = [...new Set(MOCK_COMPANIES.map(c => c.category))];
  return unique;
}
