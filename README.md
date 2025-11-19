# 할 일 관리 (Todo App)

간단하고 직관적인 웹 기반 할 일 관리 애플리케이션입니다.

## 주요 기능

- **할 일 추가**: 새로운 할 일을 입력하여 추가
- **완료 처리**: 체크박스를 클릭하여 완료 상태 토글
- **삭제**: 개별 항목 삭제 또는 완료된 항목 일괄 삭제
- **필터링**: 전체/미완료/완료 항목 필터링
- **통계 표시**: 총 개수, 완료 개수, 미완료 개수 표시
- **데이터 저장**: LocalStorage를 사용한 영구 저장

## 파일 구조

```
todo-web/
├── index.html      # 메인 HTML 파일
├── styles.css      # 스타일시트
├── app.js          # 메인 애플리케이션 로직
├── utils.js        # 유틸리티 함수
└── README.md       # 설명 문서
```

## 실행 방법

1. `index.html` 파일을 웹 브라우저에서 열기
2. 또는 로컬 서버 사용:
   ```bash
   # Python 3
   python -m http.server 8000

   # Node.js (npx)
   npx serve
   ```
3. 브라우저에서 `http://localhost:8000` 접속

## 파일 설명

### index.html
- 애플리케이션의 기본 구조
- 입력 폼, 필터 버튼, 할 일 목록, 통계 표시

### styles.css
- 모던하고 깔끔한 UI 스타일
- 반응형 디자인 (모바일 지원)
- 그라데이션 배경 및 애니메이션 효과

### app.js
- 메인 애플리케이션 로직
- 할 일 CRUD 기능
- 이벤트 핸들러
- 화면 렌더링

### utils.js
- 재사용 가능한 유틸리티 함수
- LocalStorage 관리
- 데이터 필터링 및 통계 계산
- XSS 방지를 위한 이스케이프 함수

## 기술 스택

- HTML5
- CSS3 (Flexbox, Grid, 애니메이션)
- Vanilla JavaScript (ES6+)
- LocalStorage API

## 브라우저 지원

- Chrome (권장)
- Firefox
- Safari
- Edge

## 라이선스

MIT License
