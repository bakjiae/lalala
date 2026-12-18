---
name: lalala
description: 이미지와 기록이 먼저 보이는 개인 아카이브
colors:
  archive-ground: "#f5f5f2"
  paper: "#ffffff"
  ink: "#111111"
  quiet-ink: "#6f6f6a"
  focus-blue: "#315bff"
  cool-note: "#dce5ff"
  warm-note: "#ffcf4a"
  divider: "#d9d9d4"
typography:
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
- 모바일에서는 세로 읽기와 가로 포스터 탐색을 함께 사용한다.

## Colors

전체 바탕은 차갑지도 노랗지도 않은 오프화이트다. 검은색을 기본 목소리로 쓰고 파랑은 포커스와 체크 상태, 연한 파랑과 노랑은 설명 도식에만 제한한다.

**The Content Color Rule.** 큰 색면은 브랜드 장식이 아니라 해당 기록의 실제 이미지나 정보 구조에서 나와야 한다.

## Typography

제목과 본문 모두 한국어 화면 가독성이 좋은 산세리프 계열을 사용한다. 위계는 과도한 크기보다 굵기, 여백, 배치로 만든다.

- **Headline:** 최대 24px. 페이지의 가장 중요한 제목에만 사용한다.
- **Title:** 14–17px, 600–700. 목록 제목과 섹션 제목에 사용한다.
- **Body:** 15–17px, 줄간격 1.5–1.7. 긴 글은 65–75자 안팎으로 제한한다.
- **Label:** 11–13px. 날짜, 진행 상태, 짧은 보조 설명에 사용한다.

**The 24px Ceiling.** 어떤 화면에서도 글자 크기로 과장하지 않는다. 강조는 이미지 스케일, 여백, 대비로 해결한다.

## Layout

데스크톱 인덱스는 12열 비대칭 그리드를 사용하고 기록마다 다른 너비와 세로 위치를 갖는다. 모바일은 2열 탐색과 전체 너비 항목을 섞되, 본문 페이지는 한 열로 전환한다. 긴 글의 데스크톱 목차는 왼쪽에 고정되고 모바일에서는 가로 스크롤 탐색으로 바뀐다.

## Elevation & Depth

기본 화면에는 그림자를 사용하지 않는다. 깊이는 이미지의 겹침, 크기 차이, 스크롤 위치, 어두운 표면과 밝은 표면의 대비로 만든다.

## Shapes

이미지와 큰 정보 면은 12–16px의 절제된 모서리를 사용한다. 원형은 체크박스, 화살표, 짧은 행동 버튼처럼 작은 조작 요소에만 사용한다. 읽기 영역의 표와 목록은 테두리 상자 대신 1px 구분선을 쓴다.

## Components

### Media tiles

이미지가 전체 면을 채우고 제목과 설명은 바로 아래에 둔다. 호버에서는 이미지가 1.025배 이내로 천천히 확대되며 레이아웃은 움직이지 않는다.

### Compact controls

저장, 초기화처럼 짧은 행동만 캡슐형 외곽선 버튼을 사용한다. 포커스는 3px 파란 외곽선으로 분명하게 표시한다.

### Navigation

인덱스는 브랜드 이름만 남긴 얇은 상단 바를 쓴다. 긴 글에서는 데스크톱 고정 목차와 모바일 가로 목차로 현재 내용을 빠르게 오갈 수 있게 한다.

## Do's and Don'ts

### Do:

- **Do** 실제 이미지의 비율과 색을 그대로 디자인 재료로 사용한다.
- **Do** 기록의 성격에 따라 포스터 열, 긴 글, 체크 목록처럼 구조를 달리한다.
- **Do** 모든 주요 모바일 터치 영역을 최소 44px로 유지한다.
- **Do** 모션 감소 설정에서는 확대와 전환을 제거한다.

### Don't:

- **Don't** 같은 크기의 둥근 카드로 모든 내용을 감싼다.
- **Don't** 의미 없는 라벨, 섹션 번호, 장식용 배경 띠를 반복한다.
- **Don't** 그라데이션, 유리 효과, 보라색 계열을 개인 사이트의 기본 정체성으로 사용한다.
- **Don't** 호버만으로 중요한 기능이나 상태를 전달한다.
