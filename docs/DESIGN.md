---
name: lalala
description: 이미지와 기록이 먼저 보이는 개인 아카이브
colors:
  archive-ground: "#ffffff"
  paper: "#ffffff"
  ink: "#111111"
  quiet-ink: "#6f6f6a"
  focus-ring: "#111111"
  life-coral: "#ffe4dc"
  work-lilac: "#eee7f8"
  note-gold: "#ffd36a"
  cool-note: "#f2f2f2"
  warm-note: "#dedede"
  divider: "#d9d9d4"
typography:
  wordmark:
    fontFamily: "Yoon Manse, sans-serif"
    fontSize: "36px desktop / 32px mobile"
    fontWeight: 400
    lineHeight: 1
    letterSpacing: "0.025em"
  headline:
    fontFamily: "-apple-system, BlinkMacSystemFont, Pretendard, Noto Sans KR, Arial, sans-serif"
    fontSize: "24px"
    fontWeight: 700
    lineHeight: 1.25
    letterSpacing: "-0.045em"
  title:
    fontFamily: "-apple-system, BlinkMacSystemFont, Pretendard, Noto Sans KR, Arial, sans-serif"
    fontSize: "16px"
    fontWeight: 660
    lineHeight: 1.35
    letterSpacing: "-0.025em"
  body:
    fontFamily: "-apple-system, BlinkMacSystemFont, Pretendard, Noto Sans KR, Arial, sans-serif"
    fontSize: "16px"
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: "-apple-system, BlinkMacSystemFont, Pretendard, Noto Sans KR, Arial, sans-serif"
    fontSize: "12px"
    fontWeight: 500
    lineHeight: 1.45
  fixed-scale:
    metadata-only: "12px"
    control-and-label: "14px"
    body: "16px"
    emphasis: "20px"
    page-title-mobile: "32px"
    page-title-desktop: "40px"
rounded:
  media: "14px"
  compact: "9px"
  control: "999px"
spacing:
  xs: "4px"
  sm: "8px"
  md: "16px"
  lg: "24px"
  xl: "48px"
components:
  media-tile:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.media}"
  compact-control:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.control}"
    padding: "8px 13px"
---

# Design System: lalala

## Overview

**Creative North Star: “살아 있는 핀보드”**

lalala는 서로 다른 형식의 기록이 한 사람의 시선 아래 느슨하게 연결되는 개인 아카이브다. 화면의 정체성은 장식용 브랜드 컬러보다 실제 이미지, 내용에 맞는 크기 차이, 넉넉한 여백에서 나온다. 인터페이스는 뒤로 물러나고 기록 자체가 첫 화면을 만든다.

**Key Characteristics:**

- 이미지와 실제 콘텐츠가 장식보다 먼저 보인다.
- 같은 크기의 카드 반복 대신 기록마다 비율과 밀도를 달리한다.
- 흰색에 가까운 바탕과 검은 글자를 기본으로 하며, 색은 콘텐츠와 상태에만 쓴다.
- 고정 키 컬러를 두지 않는다. 옅은 코럴은 `취향과 생활`, 옅은 라일락은 `일과 생각`, 골드는 주의와 다음 측정에 사용한다.
- 모바일에서는 세로 읽기와 가로 포스터 탐색을 함께 사용한다.

## Colors

전체 바탕은 순백색이다. 검은색을 기본 목소리로 쓰고 회색은 구분선과 보조 정보에만 제한한다.

**The Content Color Rule.** 큰 색면은 브랜드 장식이 아니라 해당 기록의 실제 이미지나 정보 구조에서 나와야 한다.

## Typography

제목과 본문 모두 한국어 화면 가독성이 좋은 산세리프 계열을 사용한다. 위계는 과도한 크기보다 굵기, 여백, 배치로 만든다.

`lalala` 워드마크는 로컬로 보관한 `윤초록우산어린이 만세`를 사용한다. 별도의 심볼을 붙이지 않으며, 작은 영문 설명과 1px 구분선으로만 조합한다.

- **Page title:** 게시글 상세는 PC 40px, 모바일 32px. 페이지당 한 번만 사용한다.
- **Title:** 14–17px, 600–700. 목록 제목과 섹션 제목에 사용한다.
- **Body:** 15–17px, 줄간격 1.5–1.7. 긴 글은 65–75자 안팎으로 제한한다.
- **Label:** 14px. 탭, 버튼, 날짜, 카테고리와 보조 설명에 사용한다.

목록과 카드 내부의 제목은 24px 이하로 유지한다. 32–40px은 게시글 상세의 페이지 제목에만 허용한다.

**The 14px Floor.** 본문은 16px을 기본으로 한다. 탭·버튼·카드 제목·보조 설명은 14px 아래로 내리지 않는다. 날짜·번호·진행률처럼 짧은 메타 정보에만 12px을 허용하며 11px 이하는 사용하지 않는다.

## Layout

데스크톱 인덱스는 썸네일이 과도하게 커지지 않는 3열 그리드를 사용한다. 모바일 인덱스와 본문 페이지는 한 열로 전환한다. 긴 글의 데스크톱 목차는 왼쪽에 고정되고 모바일에서는 가로 스크롤 탐색으로 바뀐다.

- **Shared content width:** 공통 헤더 내부와 모든 페이지 본문은 최대 `1120px`를 사용하고 같은 왼쪽·오른쪽 기준선에 맞춘다.
- **Mobile gutters:** 760px 이하에서는 좌우 `14–16px` 여백을 유지한다. 가로 스크롤 목록도 첫 항목과 마지막 항목이 같은 여백 안에서 완전히 보이게 한다.
- **Line breaking:** 한국어 본문은 어절 단위 줄바꿈(`word-break: keep-all`)을 기본으로 하고, 두 줄 제목은 가능한 한 길이를 맞춘다. 의미 단위가 더 분명한 안내 문구는 명시적으로 줄을 나눈다.

## Elevation & Depth

기본 목록과 보고서 카드에는 그림자를 사용하지 않는다. 깊이는 색면, 1px 구분선, 여백으로 구분하며 기본 Material/Google 계열의 넓고 흐린 그림자를 사용하지 않는다.

## Shapes

이미지와 큰 정보 면은 12–16px의 절제된 모서리를 사용한다. 원형은 체크박스, 화살표, 짧은 행동 버튼처럼 작은 조작 요소에만 사용한다. 읽기 영역의 표와 목록은 테두리 상자 대신 1px 구분선을 쓴다.

## Components

### Media tiles

이미지가 전체 면을 채우고 제목과 설명은 바로 아래에 둔다. 호버에서는 이미지가 1.025배 이내로 천천히 확대되며 레이아웃은 움직이지 않는다.

### Compact controls

저장, 초기화처럼 짧은 행동만 캡슐형 외곽선 버튼을 사용한다. 포커스는 3px 검은 외곽선으로 분명하게 표시한다.

### Navigation

인덱스와 게시글 상세은 `lalala / A PERSONAL ARCHIVE` 공통 헤더를 쓴다. 긴 글에서는 데스크톱 고정 목차와 모바일 가로 목차로 현재 내용을 빠르게 오갈 수 있게 한다.

### Category tabs

카테고리는 `모두 보기 / 취향과 생활 / 일과 생각`으로 쓴다. 독립된 44px 캡슐 탭으로 만들고, 썸네일 이미지 위에는 카테고리 태그를 겹치지 않는다. `취향과 생활`은 옅은 코럴(`#ffe4dc`)과 베리 글자(`#6e294f`), `일과 생각`은 옅은 블루(`#e5eaff`)와 딥 블루 글자(`#18255f`) 계열을 사용한다. 같은 카테고리 안에서는 밝기 단계를 달리할 수 있지만 색 계열은 유지한다.

### Report pages

업무 분석은 공통 헤더 → 제목·날짜·분류 → 핵심 결론 → 번호가 붙은 본문 장 → 실행안 → 분석 한계 순서의 게시글 상세로 구성한다. 과정 카드는 데스크톱 3열, 모바일 1열만 사용한다. 아이콘은 단계 카드의 큰 저대비 워터마크와 업무 유형의 32px 배지로 사용한다. 글래스 효과와 라일락·코럴·골드 그라데이션은 요약·단계·사례처럼 시각적으로 묶을 영역에 한정한다. 그래프는 수치를 만들어내지 않고 `확인됨 / 일부 확인 / 미측정`을 표현한다.

### Poster bingo

드라마 목록은 포스터와 타이포그래피 타일을 같은 2:3 비율로 배치한다. 모바일 3열, 데스크톱 6열을 기본으로 하며 체크한 타일 중앙에 완료 표시를 겹친다. 시청 수와 이미지 저장 행동은 스크롤 중에도 보이는 요약 바에 둔다.

## Do's and Don'ts

### Do:

- **Do** 실제 이미지의 비율과 색을 그대로 디자인 재료로 사용한다.
- **Do** 기록의 성격에 따라 포스터 열, 긴 글, 체크 목록처럼 구조를 달리한다.
- **Do** 모든 주요 모바일 터치 영역을 최소 44px로 유지한다.
- **Do** 모션 감소 설정에서는 확대와 전환을 제거한다.

### Don't:

- **Don't** 같은 크기의 둥근 카드로 모든 내용을 감싼다.
- **Don't** 의미 없는 라벨, 섹션 번호, 장식용 배경 띠를 반복한다.
- **Don't** 의미 없는 그라데이션과 유리 효과를 모든 카드에 반복한다.
- **Don't** 호버만으로 중요한 기능이나 상태를 전달한다.
