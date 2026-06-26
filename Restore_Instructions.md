# 복구 및 환경 설정 가이드 (Restore_Instructions.md)

이 문서는 **SearchCompany** 개발 환경을 처음부터 정상 상태로 복구하거나 새로 설정하기 위한 매뉴얼입니다.

---

## 💻 1. 로컬 개발 환경 준비

### 요구 사양
*   **Node.js**: `v18.x` 이상 (LTS 버전 권장)
*   **npm** 또는 **yarn** 필수 설치

---

## 🗄️ 2. Supabase 데이터베이스 구축

개발을 시작하기 전에 Supabase 백엔드가 설정되어 있어야 합니다.

1.  [Supabase 웹 콘솔](https://supabase.com)에 로그인 후 새 프로젝트를 생성합니다.
2.  **Project Settings > API**에서 다음 두 정보를 확보합니다:
    *   `Project API URL`
    *   `anon public key`
3.  **SQL Editor** 메뉴로 이동합니다.
4.  루트 디렉터리에 있는 `supabase_schema.sql` 파일의 전체 스크립트를 복사하여 실행합니다. (이를 통해 기본 테이블 및 샘플 데이터가 로드됩니다.)

---

## 🌐 3. 프론트엔드 환경 변수 및 패키지 설치

### 환경 변수 세팅
`frontend` 디렉터리에 `.env` 파일을 생성하고 아래와 같이 Supabase 접속 정보를 기록합니다:

```env
VITE_SUPABASE_URL=YOUR_SUPABASE_PROJECT_URL
VITE_SUPABASE_ANON_KEY=YOUR_SUPABASE_ANON_KEY
```

### 종속성 패키지 설치 및 실행
```bash
cd frontend
npm install
npm run dev
```

정상적으로 빌드가 실행되면 터미널에 표시되는 로컬 서버 주소(예: `http://localhost:5173`)로 접속해 화면을 확인할 수 있습니다.
