import './style.css';
import { 
  searchCompanies, 
  getCompanyById, 
  getCategories, 
  isSupabaseConfigured 
} from './db.js';

// ========================================================
// 유틸리티 함수 (금액 및 단어 포맷팅)
// ========================================================

/**
 * 숫자를 한국어 금액 표현(억/천만 단위)으로 변환하는 고급 포맷터
 * 예: 15400000000 -> 154억 원 / 8900000000 -> 89억 원
 */
function formatKoreanCurrency(value) {
  if (value === 0) return '0원';
  
  const uk = Math.floor(value / 100000000);
  const remain = value % 100000000;
  const chunMan = Math.floor(remain / 10000000);
  
  let result = '';
  if (uk > 0) {
    result += `${uk}억`;
  }
  if (chunMan > 0) {
    result += ` ${chunMan}천만`;
  }
  return `${result.trim()} 원`;
}

/**
 * 숫자에 세 자리 천 단위 컴마 추가
 */
function formatNumberWithCommas(num) {
  return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
}

/**
 * 기업 카테고리별 프리미엄 다이내믹 SVG 로고 생성기 (Aura Intelligence 팔레트 튜닝)
 */
function generateCompanyLogoSVG(category, name) {
  const firstLetter = name ? name.trim().charAt(0) : 'C';
  
  if (category.includes('인공지능') || category.includes('AI')) {
    return `
      <svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg" style="width:100%; height:100%; display:block;">
        <defs>
          <linearGradient id="aiGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#c0c1ff" />
            <stop offset="100%" stop-color="#ddb7ff" />
          </linearGradient>
        </defs>
        <rect width="40" height="40" rx="8" fill="url(#aiGrad)" />
        <circle cx="20" cy="20" r="10" stroke="rgba(16,0,169,0.15)" stroke-width="1.5" />
        <path d="M15 15L25 25M25 15L15 25" stroke="#1000a9" stroke-width="2" stroke-linecap="round" />
        <circle cx="20" cy="20" r="4.5" fill="#1000a9" />
      </svg>
    `;
  }
  
  if (category.includes('에너지') || category.includes('친환경')) {
    return `
      <svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg" style="width:100%; height:100%; display:block;">
        <defs>
          <linearGradient id="ecoGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#a7f3d0" />
            <stop offset="100%" stop-color="#10b981" />
          </linearGradient>
        </defs>
        <rect width="40" height="40" rx="8" fill="url(#ecoGrad)" />
        <path d="M20 10C20 10 14 16 14 22C14 25.5 17 28.5 20 29.5C23 28.5 26 25.5 26 22C26 16 20 10 20 10Z" fill="rgba(255,255,255,0.25)" />
        <path d="M20 13V27" stroke="#047857" stroke-width="2" stroke-linecap="round" />
        <path d="M20 18C22 18 23.5 16.5 24 15.5" stroke="#047857" stroke-width="2" stroke-linecap="round" />
      </svg>
    `;
  }
  
  if (category.includes('로지스틱스') || category.includes('물류')) {
    return `
      <svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg" style="width:100%; height:100%; display:block;">
        <defs>
          <linearGradient id="shipGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#ffb783" />
            <stop offset="100%" stop-color="#ddb7ff" />
          </linearGradient>
        </defs>
        <rect width="40" height="40" rx="8" fill="url(#shipGrad)" />
        <path d="M12 17H28V26C28 27.1 27.1 28 26 28H14C12.9 28 12 27.1 12 26V17Z" fill="rgba(79,37,0,0.15)" />
        <path d="M11 17L20 12L29 17" stroke="#4f2500" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
        <path d="M16 22H24" stroke="#4f2500" stroke-width="1.5" stroke-linecap="round" />
      </svg>
    `;
  }
  
  if (category.includes('게임') || category.includes('VR')) {
    return `
      <svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg" style="width:100%; height:100%; display:block;">
        <defs>
          <linearGradient id="gameGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#ffdcc5" />
            <stop offset="100%" stop-color="#ffb783" />
          </linearGradient>
        </defs>
        <rect width="40" height="40" rx="8" fill="url(#gameGrad)" />
        <rect x="11" y="15" width="18" height="11" rx="3" fill="rgba(255,255,255,0.25)" stroke="#452000" stroke-width="2" />
        <circle cx="15" cy="20.5" r="1.5" fill="#452000" />
        <circle cx="23" cy="20.5" r="1" fill="#452000" />
        <circle cx="25" cy="19.5" r="1" fill="#452000" />
      </svg>
    `;
  }
  
  // 기본 텍스트 이니셜 엠블럼 (Aura Midnight 스타일 통합)
  return `
    <svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg" style="width:100%; height:100%; display:block;">
      <defs>
        <linearGradient id="defGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#34343d" />
          <stop offset="100%" stop-color="#1f1f27" />
        </linearGradient>
      </defs>
      <rect width="40" height="40" rx="8" fill="url(#defGrad)" stroke="rgba(255,255,255,0.1)" stroke-width="1" />
      <text x="20" y="25" fill="#e4e1ed" font-family="'Outfit', sans-serif" font-size="16" font-weight="700" text-anchor="middle">${firstLetter}</text>
    </svg>
  `;
}


// ========================================================
// DOM 요소 객체 캐싱
// ========================================================
const elStatus = document.getElementById('connectionStatus');
const elStatusText = document.getElementById('connectionStatusText');

const elSearchInput = document.getElementById('searchInput');
const elFilterToggleBtn = document.getElementById('filterToggleBtn');
const elFiltersPanel = document.getElementById('filtersPanel');
const elSuggestionsPanel = document.getElementById('suggestionsPanel');

const elCategoryFilter = document.getElementById('categoryFilter');
const elRevenueFilter = document.getElementById('revenueFilter');
const elRevenueVal = document.getElementById('revenueVal');
const elEmployeesFilter = document.getElementById('employeesFilter');
const elEmployeesVal = document.getElementById('employeesVal');
const elResetFiltersBtn = document.getElementById('resetFiltersBtn');

const elCompaniesGrid = document.getElementById('companiesGrid');
const elEmptyState = document.getElementById('emptyState');

// 통계 지표 카드들
const elStatTotal = document.getElementById('statTotalCompanies');
const elStatAvgRevenue = document.getElementById('statAvgRevenue');
const elStatAvgEmployees = document.getElementById('statAvgEmployees');

// 상세 정보 모달창들
const elCompanyModal = document.getElementById('companyModal');
const elModalCloseBtn = document.getElementById('modalCloseBtn');
const elModalLogo = document.getElementById('modalLogo');
const elModalName = document.getElementById('modalCompanyName');
const elModalCategory = document.getElementById('modalCompanyCategory');
const elModalDesc = document.getElementById('modalCompanyDesc');
const elModalRep = document.getElementById('modalCompanyRep');
const elModalRegNum = document.getElementById('modalCompanyRegNum');
const elModalFounded = document.getElementById('modalCompanyFounded');
const elModalWeb = document.getElementById('modalCompanyWeb');
const elModalRevenue = document.getElementById('modalCompanyRevenue');
const elModalEmployees = document.getElementById('modalCompanyEmployees');
const elModalAddress = document.getElementById('modalCompanyAddress');

// 모바일 레이아웃 제어 엘리먼트
const elMobileMenuToggle = document.getElementById('mobileMenuToggle');
const elNavDrawer = document.getElementById('navDrawer');


// ========================================================
// 비즈니스 렌더링 및 제어 로직
// ========================================================

// 1. 데이터베이스 상태 배지 업데이트
function updateConnectionBadge() {
  if (isSupabaseConfigured) {
    elStatus.className = 'connection-status online';
    elStatusText.textContent = 'Supabase 실시간 온라인';
  } else {
    elStatus.className = 'connection-status offline';
    elStatusText.textContent = '로컬 Mock 데이터베이스';
  }
}

// 2. 검색 필터 카테고리 셀렉터 항목 채우기
async function initializeCategories() {
  const categories = await getCategories();
  categories.forEach(cat => {
    const opt = document.createElement('option');
    opt.value = cat;
    opt.textContent = cat;
    elCategoryFilter.appendChild(opt);
  });
}

// 3. 미니 통계 지표 위젯 계산 및 렌더링
function updateMetrics(companies) {
  const total = companies.length;
  elStatTotal.textContent = `${total}개`;

  if (total === 0) {
    elStatAvgRevenue.textContent = '0원';
    elStatAvgEmployees.textContent = '0명';
    return;
  }

  const sumRevenue = companies.reduce((acc, c) => acc + (c.revenue || 0), 0);
  const sumEmployees = companies.reduce((acc, c) => acc + (c.employees || 0), 0);

  const avgRevenue = Math.round(sumRevenue / total);
  const avgEmployees = Math.round(sumEmployees / total);

  elStatAvgRevenue.textContent = formatKoreanCurrency(avgRevenue);
  elStatAvgEmployees.textContent = `${formatNumberWithCommas(avgEmployees)}명`;
}

// 4. 기업 목록 카드들 렌더링
function renderCompanyCards(companies) {
  elCompaniesGrid.innerHTML = '';

  if (companies.length === 0) {
    elCompaniesGrid.style.display = 'none';
    elEmptyState.style.display = 'block';
    return;
  }

  elCompaniesGrid.style.display = 'grid';
  elEmptyState.style.display = 'none';

  companies.forEach(company => {
    const card = document.createElement('div');
    card.className = 'company-card glassmorphic';
    card.setAttribute('data-id', company.id);

    const logoSVG = generateCompanyLogoSVG(company.category, company.name);

    card.innerHTML = `
      <div class="card-top">
        <div class="company-meta">
          <span class="category-tag">${company.category.split(' ')[0]}</span>
          <h2>${company.name}</h2>
        </div>
        <div class="card-logo-placeholder">${logoSVG}</div>
      </div>
      <p class="company-brief">${company.description}</p>
      <div class="card-bottom-metrics">
        <div class="sub-metric">
          <span class="sub-metric-label">연 매출</span>
          <span class="sub-metric-val font-outfit" style="color: var(--color-primary);">${formatKoreanCurrency(company.revenue)}</span>
        </div>
        <div class="sub-metric">
          <span class="sub-metric-label">임직원</span>
          <span class="sub-metric-val font-outfit" style="color: var(--color-on-surface);">${company.employees}명</span>
        </div>
      </div>
    `;

    // 카드 선택 시 상세 정보 모달 활성화 연동
    card.addEventListener('click', () => openCompanyDetail(company.id));
    elCompaniesGrid.appendChild(card);
  });
}

// 5. 통합 검색 실행 (모든 조건 디바운싱 없이 실시간 매칭)
async function performSearch() {
  const keyword = elSearchInput.value.trim();
  const category = elCategoryFilter.value;
  const revenueMin = parseInt(elRevenueFilter.value, 10);
  const employeesMin = parseInt(elEmployeesFilter.value, 10);

  const results = await searchCompanies({
    keyword,
    category,
    revenueMin,
    employeesMin
  });

  renderCompanyCards(results);
  updateMetrics(results);
}

// 6. 실시간 자동완성 추천 드롭다운 패널 제어
async function updateSuggestions() {
  const query = elSearchInput.value.trim();
  if (query.length < 1) {
    elSuggestionsPanel.classList.remove('show');
    return;
  }

  // 전체 검색 조건에서 검색어만 매칭
  const matching = await searchCompanies({ keyword: query });
  
  if (matching.length === 0) {
    elSuggestionsPanel.classList.remove('show');
    return;
  }

  elSuggestionsPanel.innerHTML = '';
  
  // 추천 항목은 최대 5개까지만 노출해 가독성 극대화
  matching.slice(0, 5).forEach(company => {
    const item = document.createElement('div');
    item.className = 'suggestion-item';
    item.innerHTML = `
      <span class="suggestion-name">${company.name}</span>
      <span class="suggestion-category">${company.category.split(' ')[0]}</span>
    `;

    item.addEventListener('click', (e) => {
      e.stopPropagation(); // 부모 컨테이너 전파 차단
      elSearchInput.value = company.name;
      elSuggestionsPanel.classList.remove('show');
      performSearch();
    });

    elSuggestionsPanel.appendChild(item);
  });

  elSuggestionsPanel.classList.add('show');
}

// 7. 특정 기업 정보 모달 활성화 및 내용 매핑
async function openCompanyDetail(id) {
  const company = await getCompanyById(id);
  if (!company) return;

  const logoSVG = generateCompanyLogoSVG(company.category, company.name);

  elModalLogo.innerHTML = logoSVG;
  elModalName.textContent = company.name;
  elModalCategory.textContent = company.category;
  elModalDesc.textContent = company.description;
  elModalRep.textContent = company.representative;
  elModalRegNum.textContent = company.registration_number;
  elModalFounded.textContent = company.founded_date;
  elModalRevenue.textContent = formatKoreanCurrency(company.revenue);
  elModalEmployees.textContent = `${formatNumberWithCommas(company.employees)}명`;
  elModalAddress.textContent = company.address;

  if (company.website) {
    elModalWeb.href = company.website;
    elModalWeb.textContent = company.website.replace('https://', '');
    elModalWeb.style.display = 'inline-block';
  } else {
    elModalWeb.style.display = 'none';
  }

  elCompanyModal.classList.add('show');
  document.body.style.overflow = 'hidden'; // 뒷배경 스크롤 방지
}

// 8. 모달 비활성화
function closeCompanyDetail() {
  elCompanyModal.classList.remove('show');
  document.body.style.overflow = ''; // 스크롤 복구
}


// ========================================================
// 이벤트 리스너 통합 등록
// ========================================================

// 필터 영역 토글 제어
elFilterToggleBtn.addEventListener('click', () => {
  const isOpen = elFiltersPanel.classList.toggle('show');
  elFilterToggleBtn.classList.toggle('active', isOpen);
});

// 검색 인풋 핸들러
elSearchInput.addEventListener('input', () => {
  performSearch();
  updateSuggestions();
});

// 실시간 포커스 진입 시에도 제안 리스트 체크
elSearchInput.addEventListener('focus', () => {
  updateSuggestions();
});

// 외부 스페이스 클릭 시 자동완성 패널 숨김 처리
document.addEventListener('click', (e) => {
  if (!elSearchInput.contains(e.target) && !elSuggestionsPanel.contains(e.target)) {
    elSuggestionsPanel.classList.remove('show');
  }
});

// 슬라이더 변경 감지 및 동적 숫자 표시 업데이트
elRevenueFilter.addEventListener('input', () => {
  const val = parseInt(elRevenueFilter.value, 10);
  elRevenueVal.textContent = val === 0 ? '전체' : formatKoreanCurrency(val);
  performSearch();
});

// 임직원 수 변경 감지
elEmployeesFilter.addEventListener('input', () => {
  const val = parseInt(elEmployeesFilter.value, 10);
  elEmployeesVal.textContent = val === 0 ? '전체' : `${val}명 이상`;
  performSearch();
});

// 업종 카테고리 필터 변경 핸들러
elCategoryFilter.addEventListener('change', performSearch);

// 필터 조건 완전 초기화
elResetFiltersBtn.addEventListener('click', () => {
  elCategoryFilter.value = '';
  elRevenueFilter.value = 0;
  elRevenueVal.textContent = '전체';
  elEmployeesFilter.value = 0;
  elEmployeesVal.textContent = '전체';
  elSearchInput.value = '';
  
  performSearch();
});

// 모달 닫기 제어
elModalCloseBtn.addEventListener('click', closeCompanyDetail);

elCompanyModal.addEventListener('click', (e) => {
  if (e.target === elCompanyModal) {
    closeCompanyDetail();
  }
});

// ESC 버튼 누르면 상세 모달 닫힘 지원 (UX 디테일)
window.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    closeCompanyDetail();
    elSuggestionsPanel.classList.remove('show');
  }
});

// 모바일 사이드바 드로어 토글 제어
if (elMobileMenuToggle && elNavDrawer) {
  elMobileMenuToggle.addEventListener('click', (e) => {
    e.stopPropagation();
    elNavDrawer.classList.toggle('open');
  });

  // 드로어 밖을 클릭하면 드로어 닫힘 지원 (UX 디테일)
  document.addEventListener('click', (e) => {
    if (elNavDrawer.classList.contains('open') && !elNavDrawer.contains(e.target) && !elMobileMenuToggle.contains(e.target)) {
      elNavDrawer.classList.remove('open');
    }
  });

  // 드로어 내부 메뉴 아이템 클릭 시 닫기
  const elNavItems = elNavDrawer.querySelectorAll('.nav-item');
  elNavItems.forEach(item => {
    item.addEventListener('click', () => {
      elNavDrawer.classList.remove('open');
    });
  });
}


// ========================================================
// 대시보드 애플리케이션 초기화 구동
// ========================================================
async function initDashboard() {
  updateConnectionBadge();
  await initializeCategories();
  await performSearch();
}

initDashboard();
