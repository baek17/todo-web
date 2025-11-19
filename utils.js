/**
 * 유틸리티 함수 모음
 */

// LocalStorage 키
const STORAGE_KEY = 'todos';

/**
 * LocalStorage에서 할 일 목록 불러오기
 * @returns {Array<Object>} 할 일 배열
 * @throws {Error} JSON 파싱 실패 시 빈 배열 반환
 */
function loadTodos() {
    try {
        const data = localStorage.getItem(STORAGE_KEY);
        return data ? JSON.parse(data) : [];
    } catch (error) {
        console.error('할 일 불러오기 실패:', error);
        return [];
    }
}

/**
 * LocalStorage에 할 일 목록 저장하기
 * @param {Array<Object>} todos - 할 일 배열
 * @returns {void}
 */
function saveTodos(todos) {
    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
    } catch (error) {
        console.error('할 일 저장 실패:', error);
    }
}

/**
 * 고유 ID 생성
 * @returns {string} 고유 ID
 */
function generateId() {
    return Date.now().toString(36) + Math.random().toString(36).slice(2);
}

/**
 * 날짜 포맷팅
 * @param {Date|string} date - 날짜 객체 또는 ISO 문자열
 * @returns {string} 포맷된 날짜 문자열 (YYYY-MM-DD HH:mm)
 */
function formatDate(date) {
    const d = new Date(date);
    const year = d.getFullYear();
    const month = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    const hours = String(d.getHours()).padStart(2, '0');
    const minutes = String(d.getMinutes()).padStart(2, '0');

    return `${year}-${month}-${day} ${hours}:${minutes}`;
}

/**
 * 할 일 통계 계산
 * @param {Array<Object>} todos - 할 일 배열
 * @returns {{total: number, completed: number, pending: number}} 통계 객체
 */
function calculateStats(todos) {
    const total = todos.length;
    const completed = todos.filter(todo => todo.completed).length;
    const pending = total - completed;

    return { total, completed, pending };
}

/**
 * 할 일 필터링
 * @param {Array<Object>} todos - 할 일 배열
 * @param {'all'|'pending'|'completed'} filter - 필터 타입
 * @returns {Array<Object>} 필터된 할 일 배열
 */
function filterTodos(todos, filter) {
    switch (filter) {
        case 'pending':
            return todos.filter(todo => !todo.completed);
        case 'completed':
            return todos.filter(todo => todo.completed);
        default:
            return todos;
    }
}

/**
 * 텍스트 이스케이프 (XSS 방지)
 * @param {string} text - 원본 텍스트
 * @returns {string} 이스케이프된 텍스트
 */
function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

/**
 * 디바운스 함수
 * @param {Function} func - 실행할 함수
 * @param {number} wait - 대기 시간 (ms)
 * @returns {Function} 디바운스된 함수
 */
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}
