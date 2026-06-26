-- ==========================================
-- SearchCompany Database Schema Specification
-- Target Platform: Supabase (PostgreSQL)
-- ==========================================

-- 1. 테이블 생성 (Companies)
CREATE TABLE IF NOT EXISTS public.companies (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    registration_number VARCHAR(50) UNIQUE,
    representative VARCHAR(100),
    category VARCHAR(150),
    revenue BIGINT, -- 단위: 원 (KRW)
    employees INT DEFAULT 1,
    address TEXT,
    founded_date DATE,
    description TEXT,
    website VARCHAR(255),
    logo_url TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

-- 인덱스 설정 (빠른 검색 및 자동완성을 위해 상호명 및 업종 필드 인덱싱)
CREATE INDEX IF NOT EXISTS idx_companies_name ON public.companies(name);
CREATE INDEX IF NOT EXISTS idx_companies_category ON public.companies(category);

-- 2. 테스트용 기업 데이터 생성 (Mock Data)
INSERT INTO public.companies (name, registration_number, representative, category, revenue, employees, address, founded_date, description, website)
VALUES 
(
    '네오넥서스 테크놀로지', 
    '120-81-12345', 
    '김태우', 
    '인공지능 및 빅데이터 솔루션 개발', 
    15400000000, -- 154억
    142, 
    '서울특별시 강남구 테헤란로 419, 타워 10층', 
    '2018-04-12', 
    '네오넥서스는 최첨단 생성형 AI 모델과 맞춤형 엔터프라이즈 데이터 엔지니어링 솔루션을 제공하는 혁신 IT 선두 기업입니다.', 
    'https://example.com/neonexus'
),
(
    '그린에코 에너텍', 
    '214-86-98765', 
    '박소희', 
    '친환경 및 태양광 에너지 부품 제조', 
    32000000000, -- 320억
    210, 
    '경기도 성남시 분당구 판교역로 152', 
    '2015-09-21', 
    '지속 가능한 미래를 위해 고효율 친환경 재생 에너지 장비와 ESS 솔루션을 지속적으로 혁신하고 개발해 나가는 탄소중립 파트너입니다.', 
    'https://example.com/greeneco'
),
(
    '블루웨이브 로지스틱스', 
    '504-81-04321', 
    '이재철', 
    '스마트 풀필먼트 및 물류 자동화', 
    8900000000, -- 89억
    68, 
    '인천광역시 중구 공항동로 112번길 42', 
    '2021-11-05', 
    'IoT 및 자율 주행 로봇 기반의 물류 트래킹 및 첨단 스마트 풀필먼트 센터 통합 대시보드 관리 솔루션을 운영하고 있는 차세대 유통 기업입니다.', 
    'https://example.com/bluewave'
),
(
    '하이퍼큐브 크리에이티브', 
    '105-87-11111', 
    '최윤아', 
    '모바일 게임 및 가상 현실(VR) 게임 제작', 
    4500000000, -- 45억
    35, 
    '서울특별시 마포구 월드컵북로 396, 누리꿈스퀘어', 
    '2022-03-15', 
    '가상 세계와 현실의 경계를 지우는 독창적인 세계관의 모바일 서브컬처 및 혼합현실 캐주얼 게임을 설계하는 디자인 중심의 게임 스튜디오입니다.', 
    'https://example.com/hypercube'
);
