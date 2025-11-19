# API 문서

## 개요
할 일 관리 애플리케이션의 함수 API 문서입니다.

---

## app.js 함수

### init()
앱을 초기화합니다.

- **설명**: 저장된 할 일을 불러오고, 이벤트 리스너를 등록한 후 초기 렌더링을 수행합니다.
- **파라미터**: 없음
- **반환값**: `void`
- **사용 예시**:
```javascript
document.addEventListener('DOMContentLoaded', init);
```

---

### handleAddTodo(e)
할 일을 추가합니다.

- **설명**: 폼 제출 시 입력값을 검증하고 새 할 일을 추가합니다.
- **파라미터**:
  - `e` (Event): 폼 제출 이벤트
- **반환값**: `void`
- **사용 예시**:
```javascript
todoForm.addEventListener('submit', handleAddTodo);
```

---

### handleTodoClick(e)
할 일 항목 클릭을 처리합니다.

- **설명**: 체크박스 클릭 시 완료 토글, 삭제 버튼 클릭 시 삭제를 처리합니다.
- **파라미터**:
  - `e` (Event): 클릭 이벤트
- **반환값**: `void`
- **사용 예시**:
```javascript
todoList.addEventListener('click', handleTodoClick);
```

---

### toggleTodo(id)
할 일의 완료 상태를 토글합니다.

- **설명**: 지정된 ID의 할 일 완료 상태를 반전시킵니다.
- **파라미터**:
  - `id` (string): 할 일 고유 ID
- **반환값**: `void`
- **사용 예시**:
```javascript
toggleTodo('lx1abc123');
```

---

### deleteTodo(id)
할 일을 삭제합니다.

- **설명**: 지정된 ID의 할 일을 목록에서 제거합니다.
- **파라미터**:
  - `id` (string): 삭제할 할 일의 고유 ID
- **반환값**: `void`
- **사용 예시**:
```javascript
deleteTodo('lx1abc123');
```

---

### handleFilterClick(e)
필터를 변경합니다.

- **설명**: 클릭된 필터 버튼에 따라 표시할 항목을 필터링합니다.
- **파라미터**:
  - `e` (Event): 클릭 이벤트
- **반환값**: `void`
- **사용 예시**:
```javascript
filterButtons.forEach(btn => {
    btn.addEventListener('click', handleFilterClick);
});
```

---

### handleClearCompleted()
완료된 항목을 모두 삭제합니다.

- **설명**: 사용자 확인 후 완료된 모든 할 일을 삭제합니다.
- **파라미터**: 없음
- **반환값**: `void`
- **사용 예시**:
```javascript
clearCompletedBtn.addEventListener('click', handleClearCompleted);
```

---

### render()
화면을 렌더링합니다.

- **설명**: 필터링된 할 일 목록을 렌더링하고, 통계를 업데이트합니다.
- **파라미터**: 없음
- **반환값**: `void`
- **사용 예시**:
```javascript
render(); // 상태 변경 후 호출
```

---

### renderTodoList(todos)
할 일 목록을 DOM에 렌더링합니다.

- **설명**: 전달된 할 일 배열을 HTML로 변환하여 표시합니다.
- **파라미터**:
  - `todos` (Array<Object>): 렌더링할 할 일 배열
- **반환값**: `void`
- **사용 예시**:
```javascript
const filtered = filterTodos(todos, 'pending');
renderTodoList(filtered);
```

---

### updateStats()
통계를 업데이트합니다.

- **설명**: 전체, 완료, 미완료 개수를 화면에 표시합니다.
- **파라미터**: 없음
- **반환값**: `void`
- **사용 예시**:
```javascript
updateStats(); // 할 일 변경 후 호출
```

---

### toggleEmptyMessage(show)
빈 상태 메시지를 토글합니다.

- **설명**: 할 일이 없을 때 안내 메시지를 표시/숨깁니다.
- **파라미터**:
  - `show` (boolean): 메시지 표시 여부
- **반환값**: `void`
- **사용 예시**:
```javascript
toggleEmptyMessage(todos.length === 0);
```

---

## utils.js 함수

### loadTodos()
LocalStorage에서 할 일을 불러옵니다.

- **설명**: 저장된 할 일 데이터를 파싱하여 반환합니다.
- **파라미터**: 없음
- **반환값**: `Array<Object>` - 할 일 배열
- **예외**: JSON 파싱 실패 시 빈 배열 반환
- **사용 예시**:
```javascript
const todos = loadTodos();
console.log(todos); // [{id: '...', text: '...', completed: false, createdAt: '...'}]
```

---

### saveTodos(todos)
LocalStorage에 할 일을 저장합니다.

- **설명**: 할 일 배열을 JSON으로 변환하여 저장합니다.
- **파라미터**:
  - `todos` (Array<Object>): 저장할 할 일 배열
- **반환값**: `void`
- **사용 예시**:
```javascript
todos.push(newTodo);
saveTodos(todos);
```

---

### generateId()
고유 ID를 생성합니다.

- **설명**: 타임스탬프와 난수를 조합한 고유 ID를 생성합니다.
- **파라미터**: 없음
- **반환값**: `string` - 고유 ID
- **사용 예시**:
```javascript
const id = generateId();
console.log(id); // 'lx1abc123def'
```

---

### formatDate(date)
날짜를 포맷팅합니다.

- **설명**: Date 객체 또는 ISO 문자열을 'YYYY-MM-DD HH:mm' 형식으로 변환합니다.
- **파라미터**:
  - `date` (Date|string): 날짜 객체 또는 ISO 문자열
- **반환값**: `string` - 포맷된 날짜 문자열
- **사용 예시**:
```javascript
const formatted = formatDate(new Date());
console.log(formatted); // '2025-01-16 14:30'
```

---

### calculateStats(todos)
할 일 통계를 계산합니다.

- **설명**: 전체, 완료, 미완료 개수를 계산합니다.
- **파라미터**:
  - `todos` (Array<Object>): 할 일 배열
- **반환값**: `{total: number, completed: number, pending: number}`
- **사용 예시**:
```javascript
const stats = calculateStats(todos);
console.log(stats); // {total: 5, completed: 2, pending: 3}
```

---

### filterTodos(todos, filter)
할 일을 필터링합니다.

- **설명**: 지정된 필터 타입에 따라 할 일을 필터링합니다.
- **파라미터**:
  - `todos` (Array<Object>): 할 일 배열
  - `filter` ('all'|'pending'|'completed'): 필터 타입
- **반환값**: `Array<Object>` - 필터된 할 일 배열
- **사용 예시**:
```javascript
const pending = filterTodos(todos, 'pending');
const completed = filterTodos(todos, 'completed');
const all = filterTodos(todos, 'all');
```

---

### escapeHtml(text)
HTML을 이스케이프합니다.

- **설명**: XSS 공격을 방지하기 위해 특수 문자를 이스케이프합니다.
- **파라미터**:
  - `text` (string): 원본 텍스트
- **반환값**: `string` - 이스케이프된 텍스트
- **사용 예시**:
```javascript
const safe = escapeHtml('<script>alert("XSS")</script>');
console.log(safe); // '&lt;script&gt;alert("XSS")&lt;/script&gt;'
```

---

### debounce(func, wait)
함수를 디바운스합니다.

- **설명**: 연속 호출을 방지하고 마지막 호출만 실행합니다.
- **파라미터**:
  - `func` (Function): 실행할 함수
  - `wait` (number): 대기 시간 (ms)
- **반환값**: `Function` - 디바운스된 함수
- **사용 예시**:
```javascript
const debouncedSave = debounce(saveTodos, 300);
// 빠른 연속 호출 시 마지막 호출만 실행됨
debouncedSave(todos);
debouncedSave(todos);
debouncedSave(todos); // 300ms 후 이것만 실행
```

---

## 데이터 구조

### Todo 객체
```javascript
{
    id: string,        // 고유 ID (예: 'lx1abc123')
    text: string,      // 할 일 내용
    completed: boolean, // 완료 여부
    createdAt: string  // 생성 시간 (ISO 8601)
}
```

### 예시
```javascript
{
    id: 'lx1abc123def',
    text: '프로젝트 문서 작성',
    completed: false,
    createdAt: '2025-01-16T14:30:00.000Z'
}
```
