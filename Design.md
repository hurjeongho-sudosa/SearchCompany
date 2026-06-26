# Aura Intelligence Design System

이 문서는 **SearchCompany** 프로젝트의 공식 **Aura Intelligence** 디자인 시스템 가이드라인을 정의합니다. 프론트엔드의 비주얼 레이아웃 및 스타일을 구현할 때 이 규격을 철저히 준수해야 합니다.

---

## 🎨 1. 색상 팔레트 (Color Palette)

Aura Intelligence는 깊이감 있는 "Midnight Navy"와 "Obsidian"을 바탕으로 고안되었으며, 파스텔 톤의 네온 액센트 색상을 사용해 혁신적이고 테크니컬한 경험을 제공합니다.

### 1.1 기본 표면 및 배경 (Surface & Background)
*   **Background**: `#13131b` (Obsidian Midnight - 전체 앱 배경)
*   **Surface Dim**: `#13131b`
*   **Surface**: `#13131b` (또는 글래스모피즘 표면 처리)
*   **Surface Container**: `#1f1f27` (elevated 컨테이너 및 카드)
*   **Surface Container Low**: `#1b1b23`
*   **Surface Container High**: `#292932`
*   **Surface Container Highest**: `#34343d`
*   **Surface Bright**: `#393841`

### 1.2 핵심 브랜드 및 엑센트 (Brand & Accents)
*   **Primary (Indigo)**: `#c0c1ff` (고대비 전용 및 핵심 하이라이트)
*   **Secondary (Purple)**: `#ddb7ff` (보조 비주얼 포인트)
*   **Tertiary (Amber)**: `#ffb783` (경고 및 세컨더리 정보 포인트)
*   **Error**: `#ffb4ab`
*   **On-Surface**: `#e4e1ed` (주요 텍스트)
*   **On-Surface Variant**: `#c7c4d7` (보조 텍스트, 설명글)
*   **Outline**: `#908fa0`
*   **Outline Variant**: `#464554`

---

## 📐 2. 레이아웃 & 스페이싱 (Layout & Spacing)

프론트엔드 전체는 **Fluid-Fixed Hybrid Grid** 시스템을 사용합니다.

*   **Fixed Sidebar (사이드바)**: 데스크톱 환경(`1440px+`)에서 **280px 고정 폭**을 유지합니다.
*   **Fluid Content (콘텐츠 영역)**: 사이드바를 제외한 나머지 화면에서 **12-column 유동 그리드**를 적용합니다.
*   **Desktop Spacing**: 외곽 여백(`outer margins`)은 **48px**, 거터(`gutters`)는 **24px**입니다.
*   **Tablet Spacing (768px - 1024px)**: 외곽 여백 **32px**, 거터 **16px**. 사이드바는 아이콘 전용 레일로 변환되거나 햄버거 토글 메뉴를 지원합니다.
*   **Mobile Spacing (<768px)**: 외곽 여백 **16px**로 동작하며 콘텐츠는 단일 컬럼으로 수직 정렬됩니다.
*   **수직 리듬**: 모든 정렬 및 컴포넌트의 안여백/바깥여백은 `4px`/`8px` 기본 베이스라인 그리드 단위를 기반으로 합니다.

---

## 🖋️ 3. 타이포그래피 (Typography)

신선함과 기하학적 균형을 동시에 만족하기 위해 두 가지 상이한 폰트 패밀리를 매핑하는 이중 타이포그래피 전술을 구사합니다.

### 3.1 제목 폰트: Outfit
*   **Headline XL**: `48px` (Line Height `56px`), Bold (`700`), **자간 `letter-spacing: -0.02em`** (음수 트래킹을 주어 컴팩트하게 연출)
*   **Headline LG**: `32px` (Line Height `40px`), Semi-Bold (`600`), **자간 `letter-spacing: -0.01em`**
*   **Headline MD**: `24px` (Line Height `32px`), Semi-Bold (`600`)

### 3.2 본문 및 컨트롤: Inter
*   **Body LG**: `18px` (Line Height `28px`), Regular (`400`)
*   **Body MD**: `16px` (Line Height `24px`), Regular (`400`)
*   **Body SM**: `14px` (Line Height `20px`), Regular (`400`)
*   **Label MD**: `12px` (Line Height `16px`), Semi-Bold (`600`), **자간 `letter-spacing: 0.05em`** (양수 트래킹을 주어 소형 라벨의 가독성을 전면 극대화)

---

## 🔮 4. 깊이와 광택 (Elevation & The "Glass" Stroke)

Aura Intelligence는 평면적인 드롭 섀도우를 배제하고 **글래스모피즘**과 **빛의 반사 각도**를 시뮬레이션하여 고품질 레이어 스택을 구축합니다.

### 4.1 글래스 필터 (Backdrop Filter)
*   모든 모달, 팝업, 하이레벨 콘텐츠 카드 등 플로팅 표면은 `backdrop-filter: blur(12px)`를 적용하여 투명하면서도 차분하게 맺히도록 설계합니다.

### 4.2 The "Glass" Stroke (입체적 테두리)
*   표면의 경계를 정의하기 위해 **1px의 미세 내측 테두리**를 구성합니다.
*   **상단 및 좌측 테두리**: 광원이 위에 존재하는 것처럼 연출하기 위해 **20% 투명도**를 적용합니다 (`rgba(255, 255, 255, 0.2)`).
*   **하단 및 우측 테두리**: 그림자가 지는 쪽이므로 흐리게 **5~10% 투명도**로 처리합니다 (`rgba(255, 255, 255, 0.05)` ~ `0.1`).

---

## ⚙️ 5. 핵심 컴포넌트 인터랙션

*   **라운드(Corner Radii)**: 일반 카드, 목록 행, 입력 필드 등은 둥글기 `0.5rem` (`8px`)을 고수합니다. 메인 영역 등 최외각 레이아웃 섹션은 `1.5rem` (`24px`)을 부여할 수 있습니다. 피드백 칩/배지는 완전한 알약(`full pill-shape`) 형태로 대조를 줍니다.
*   **버튼 (Buttons)**: Gradient fill (Indigo-to-Purple: `#c0c1ff` -> `#ddb7ff`). hover 시 그림자 대신 동일 컬러의 2px 미세 글로우 링을 배치하고, active 클릭 시 `0.97` 스케일 다운으로 물리적인 햅틱 반응을 시뮬레이션합니다.
*   **입력 폼 (Inputs)**: 포커스 시 보더가 Primary Indigo로 변환되고 `0px 0px 8px rgba(192, 193, 255, 0.5)` 네온 반사광 효과를 적용합니다.
