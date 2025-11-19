# 할 일 관리 (Todo App)

간단하고 직관적인 웹 기반 할 일 관리 애플리케이션입니다.

## 프로젝트 소개

이 프로젝트는 Vanilla JavaScript로 구현된 할 일 관리 애플리케이션입니다.
LocalStorage를 사용하여 브라우저에 데이터를 영구 저장하며, 모던하고 반응형인 UI를 제공합니다.

### 주요 특징
- 서버 불필요 (클라이언트 사이드만으로 동작)
- LocalStorage를 통한 데이터 영구 저장
- 모바일 친화적인 반응형 디자인
- XSS 공격 방어 내장

---

## 파일 구조

```
todo-web/
├── index.html      # 메인 HTML 파일 (UI 구조)
├── styles.css      # 스타일시트 (디자인, 반응형)
├── app.js          # 메인 애플리케이션 로직 (CRUD, 이벤트)
├── utils.js        # 유틸리티 함수 (저장, 필터링, 통계)
├── API.md          # API 문서
├── README.md       # 프로젝트 설명서
└── .gitignore      # Git 무시 파일 목록
```

### 파일별 역할

| 파일 | 역할 | 주요 내용 |
|------|------|-----------|
| `index.html` | UI 구조 | 입력 폼, 필터 버튼, 할 일 목록, 통계 영역 |
| `styles.css` | 스타일링 | Flexbox 레이아웃, 그라데이션, 애니메이션, 반응형 |
| `app.js` | 핵심 로직 | 11개 함수 (init, CRUD, 이벤트 핸들러, 렌더링) |
| `utils.js` | 유틸리티 | 9개 함수 (저장/로드, ID 생성, 필터링, 통계, XSS 방어) |

---

## 시작 방법

### 방법 1: 파일 직접 열기
`index.html` 파일을 웹 브라우저에서 직접 열기

### 방법 2: 로컬 서버 사용 (권장)

**Python 사용:**
```bash
cd todo-web
python -m http.server 8000
```

**Node.js 사용:**
```bash
npx serve
```

**VS Code Live Server:**
1. VS Code에서 Live Server 확장 설치
2. `index.html` 우클릭 → "Open with Live Server"

서버 실행 후 브라우저에서 `http://localhost:8000` 접속

---

## 주요 기능

### 기본 기능
- **할 일 추가**: 텍스트 입력 후 Enter 또는 추가 버튼 클릭
- **완료 처리**: 체크박스 클릭으로 완료/미완료 토글
- **삭제**: × 버튼 클릭으로 개별 삭제
- **일괄 삭제**: 완료된 항목 한 번에 삭제

### 필터링
- **전체**: 모든 할 일 표시
- **미완료**: 완료되지 않은 항목만 표시
- **완료**: 완료된 항목만 표시

### 통계
- 총 할 일 개수
- 완료된 개수
- 미완료 개수

### 데이터 저장
- LocalStorage에 자동 저장
- 브라우저를 닫아도 데이터 유지

---

## 개발 가이드

### 코드 컨벤션
- **함수**: camelCase (예: `handleAddTodo`)
- **상수**: UPPER_SNAKE_CASE (예: `STORAGE_KEY`)
- **주석**: JSDoc 형식 사용

### 함수 추가 방법
1. 함수 정의
2. JSDoc 주석 추가
3. 필요 시 `utils.js` 또는 `app.js`에 배치

```javascript
/**
 * 함수 설명
 * @param {타입} 파라미터명 - 파라미터 설명
 * @returns {타입} 반환값 설명
 */
function myFunction(param) {
    // 구현
}
```

### 데이터 흐름
```
사용자 입력 → 이벤트 핸들러 → 상태 업데이트 → saveTodos() → render()
```

### 주요 진입점
- `init()`: 앱 초기화 (DOMContentLoaded 시 호출)
- `render()`: 화면 렌더링 (상태 변경 시 호출)

### 상태 관리
```javascript
let todos = [];           // 할 일 목록
let currentFilter = 'all'; // 현재 필터
```

### 이벤트 위임
- `todoList`에 단일 이벤트 리스너로 모든 항목의 클릭 처리
- `e.target`으로 클릭된 요소 판별

---

## 개발 환경

### 필수 요구사항
- 모던 웹 브라우저 (Chrome, Firefox, Safari, Edge)

### 권장 도구
- VS Code + Live Server 확장
- Chrome DevTools

### 지원 브라우저
- Chrome 60+
- Firefox 55+
- Safari 11+
- Edge 79+

---

## 알려진 이슈

### TODO
- [ ] 할 일 수정 기능 구현
- [ ] 로컬스토리지 저장 최적화

### FIXME
- [ ] 삭제 버튼 이벤트 리스너 중복 문제

### 개선 필요
- `formatDate()`, `debounce()` 함수가 정의되었으나 사용되지 않음
- 전역 변수 캡슐화 권장

---

## API 문서

자세한 함수 설명은 [API.md](API.md)를 참조하세요.

### 주요 함수 요약

| 함수 | 파일 | 설명 |
|------|------|------|
| `init()` | app.js | 앱 초기화 |
| `handleAddTodo()` | app.js | 할 일 추가 |
| `toggleTodo()` | app.js | 완료 상태 토글 |
| `deleteTodo()` | app.js | 할 일 삭제 |
| `render()` | app.js | 화면 렌더링 |
| `loadTodos()` | utils.js | 데이터 로드 |
| `saveTodos()` | utils.js | 데이터 저장 |
| `filterTodos()` | utils.js | 필터링 |
| `escapeHtml()` | utils.js | XSS 방어 |

---

## Git 브랜치

- `master`: 안정 버전
- `feature/add-validation`: 입력 검증 기능 개발

### 브랜치 전환
```bash
git checkout master              # 안정 버전
git checkout feature/add-validation  # 개발 중
```

---

## 라이선스

MIT License

---

## 기여 방법

1. Fork 또는 브랜치 생성
2. 기능 개발 또는 버그 수정
3. JSDoc 주석 추가
4. 커밋 및 Pull Request

### 커밋 메시지 형식
```
feat: 새로운 기능 추가
fix: 버그 수정
docs: 문서 수정
style: 코드 포맷팅
refactor: 코드 리팩토링
```

---

## 문의

프로젝트 관련 문의는 이슈를 등록해주세요.
