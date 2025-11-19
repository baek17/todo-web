/**
 * 할 일 관리 애플리케이션
 */

// TODO: 로컬스토리지에 저장 기능 추가
// TODO: 할 일 수정 기능 구현
// FIXME: 삭제 버튼 이벤트 리스너 중복 문제

// 상태 관리
let todos = [];
let currentFilter = 'all';

// DOM 요소
const todoForm = document.getElementById('todo-form');
const todoInput = document.getElementById('todo-input');
const todoList = document.getElementById('todo-list');
const emptyMessage = document.getElementById('empty-message');
const totalCount = document.getElementById('total-count');
const completedCount = document.getElementById('completed-count');
const pendingCount = document.getElementById('pending-count');
const filterButtons = document.querySelectorAll('.btn-filter');
const clearCompletedBtn = document.getElementById('clear-completed');

/**
 * 앱 초기화
 * @description 저장된 할 일을 불러오고, 이벤트 리스너를 등록한 후 초기 렌더링을 수행합니다.
 * @returns {void}
 */
function init() {
    // 저장된 할 일 불러오기
    todos = loadTodos();

    // 이벤트 리스너 등록
    todoForm.addEventListener('submit', handleAddTodo);
    todoList.addEventListener('click', handleTodoClick);
    filterButtons.forEach(btn => {
        btn.addEventListener('click', handleFilterClick);
    });
    clearCompletedBtn.addEventListener('click', handleClearCompleted);

    // 초기 렌더링
    render();
}

/**
 * 할 일 추가 핸들러
 * @param {Event} e - 폼 제출 이벤트
 * @returns {void}
 */
function handleAddTodo(e) {
    e.preventDefault();

    const text = todoInput.value.trim();

    // 입력값 검증
    if (!text) {
        alert('할 일을 입력해주세요!');
        todoInput.focus();
        return;
    }

    const newTodo = {
        id: generateId(),
        text: text,
        completed: false,
        createdAt: new Date().toISOString()
    };

    todos.push(newTodo);
    saveTodos(todos);

    todoInput.value = '';
    todoInput.focus();

    render();
}

/**
 * 할 일 항목 클릭 핸들러
 * @param {Event} e - 클릭 이벤트
 * @returns {void}
 */
function handleTodoClick(e) {
    const target = e.target;
    const todoItem = target.closest('.todo-item');

    if (!todoItem) return;

    const todoId = todoItem.dataset.id;

    // 체크박스 클릭 - 완료 토글
    if (target.classList.contains('todo-checkbox')) {
        toggleTodo(todoId);
    }

    // 삭제 버튼 클릭
    if (target.classList.contains('todo-delete')) {
        deleteTodo(todoId);
    }
}

/**
 * 할 일 완료 상태 토글
 * @param {string} id - 할 일 고유 ID
 * @returns {void}
 */
function toggleTodo(id) {
    todos = todos.map(todo => {
        if (todo.id === id) {
            return { ...todo, completed: !todo.completed };
        }
        return todo;
    });

    saveTodos(todos);
    render();
}

/**
 * 할 일 삭제
 * @param {string} id - 삭제할 할 일의 고유 ID
 * @returns {void}
 */
function deleteTodo(id) {
    todos = todos.filter(todo => todo.id !== id);
    saveTodos(todos);
    render();
}

/**
 * 필터 버튼 클릭 핸들러
 * @param {Event} e - 클릭 이벤트
 * @returns {void}
 */
function handleFilterClick(e) {
    const filter = e.target.dataset.filter;
    currentFilter = filter;

    // 활성 버튼 스타일 업데이트
    filterButtons.forEach(btn => {
        btn.classList.toggle('active', btn.dataset.filter === filter);
    });

    render();
}

/**
 * 완료된 항목 모두 삭제
 * @returns {void}
 */
function handleClearCompleted() {
    const completedTodos = todos.filter(todo => todo.completed);

    if (completedTodos.length === 0) {
        alert('완료된 항목이 없습니다.');
        return;
    }

    if (confirm(`완료된 ${completedTodos.length}개 항목을 삭제하시겠습니까?`)) {
        todos = todos.filter(todo => !todo.completed);
        saveTodos(todos);
        render();
    }
}

/**
 * 화면 렌더링
 * @description 필터링된 할 일 목록을 렌더링하고, 통계를 업데이트합니다.
 * @returns {void}
 */
function render() {
    // 필터링된 할 일 목록
    const filteredTodos = filterTodos(todos, currentFilter);

    // 목록 렌더링
    renderTodoList(filteredTodos);

    // 통계 업데이트
    updateStats();

    // 빈 상태 메시지 표시/숨김
    toggleEmptyMessage(filteredTodos.length === 0);
}

/**
 * 할 일 목록 렌더링
 * @param {Array<Object>} todos - 렌더링할 할 일 배열
 * @returns {void}
 */
function renderTodoList(todos) {
    todoList.innerHTML = todos.map(todo => `
        <li class="todo-item ${todo.completed ? 'completed' : ''}" data-id="${todo.id}">
            <input
                type="checkbox"
                class="todo-checkbox"
                ${todo.completed ? 'checked' : ''}
            >
            <span class="todo-text">${escapeHtml(todo.text)}</span>
            <button class="todo-delete" title="삭제">×</button>
        </li>
    `).join('');
}

/**
 * 통계 업데이트
 * @description 전체, 완료, 미완료 개수를 화면에 표시합니다.
 * @returns {void}
 */
function updateStats() {
    const stats = calculateStats(todos);
    totalCount.textContent = stats.total;
    completedCount.textContent = stats.completed;
    pendingCount.textContent = stats.pending;
}

/**
 * 빈 상태 메시지 토글
 * @param {boolean} show - 메시지 표시 여부
 * @returns {void}
 */
function toggleEmptyMessage(show) {
    emptyMessage.classList.toggle('show', show);
}

// 앱 시작
document.addEventListener('DOMContentLoaded', init);
