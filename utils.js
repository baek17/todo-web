/**
 * 유틸리티 함수 모음
 * @module utils
 */

// LocalStorage 키
const STORAGE_KEY = 'todos';

// 보안 상수
const MAX_TODO_LENGTH = 200;
const MAX_TODOS_COUNT = 100;

// 프로덕션 환경 여부 (실제 배포 시 true로 설정)
const IS_PRODUCTION = false;

/**
 * 안전한 에러 로깅
 * @param {string} message - 에러 메시지
 * @param {Error} [error] - 에러 객체
 */
const safeLog = (message, error) => {
    if (!IS_PRODUCTION) {
        console.error(message, error || '');
    }
};

/**
 * 할 일 객체 유효성 검증
 * @param {Object} todo - 검증할 할 일 객체
 * @returns {boolean} 유효 여부
 */
const isValidTodo = (todo) => {
    return (
        todo &&
        typeof todo === 'object' &&
        typeof todo.id === 'string' &&
        todo.id.length > 0 &&
        todo.id.length <= 50 &&
        typeof todo.text === 'string' &&
        todo.text.length > 0 &&
        todo.text.length <= MAX_TODO_LENGTH &&
        typeof todo.completed === 'boolean' &&
        typeof todo.createdAt === 'string'
    );
};

/**
 * 입력값 검증
 * @param {string} text - 검증할 텍스트
 * @returns {{isValid: boolean, error: string|null}} 검증 결과
 */
const validateTodoInput = (text) => {
    if (!text || typeof text !== 'string') {
        return { isValid: false, error: '할 일을 입력해주세요!' };
    }

    const trimmed = text.trim();

    if (trimmed.length === 0) {
        return { isValid: false, error: '할 일을 입력해주세요!' };
    }

    if (trimmed.length > MAX_TODO_LENGTH) {
        return { isValid: false, error: `할 일은 ${MAX_TODO_LENGTH}자를 초과할 수 없습니다.` };
    }

    // 제어 문자 검사 (탭, 줄바꿈 제외)
    const controlCharRegex = /[\x00-\x08\x0B\x0C\x0E-\x1F\x7F]/;
    if (controlCharRegex.test(trimmed)) {
        return { isValid: false, error: '허용되지 않는 문자가 포함되어 있습니다.' };
    }

    return { isValid: true, error: null };
};

/**
 * Supabase에서 할 일 목록 불러오기
 * @returns {Promise<Array<Object>>} 할 일 배열
 */
const loadTodos = async () => {
    try {
        const { data, error } = await supabase
            .from('todos')
            .select('*')
            .order('created_at', { ascending: false });

        if (error) throw error;

        // Supabase 데이터를 앱 형식으로 변환
        return data.map(todo => ({
            id: todo.id.toString(),
            text: todo.text,
            completed: todo.completed,
            createdAt: todo.created_at
        }));
    } catch (error) {
        safeLog('할 일 불러오기 실패:', error);
        return [];
    }
};

/**
 * Supabase에 할 일 추가하기
 * @param {Object} todo - 할 일 객체
 * @returns {Promise<Object|null>} 추가된 할 일 또는 null
 */
const addTodo = async (todo) => {
    try {
        const { data: { user } } = await supabase.auth.getUser();

        if (!user) throw new Error('로그인이 필요합니다.');

        const { data, error } = await supabase
            .from('todos')
            .insert([{
                text: todo.text,
                completed: todo.completed,
                user_id: user.id
            }])
            .select()
            .single();

        if (error) throw error;

        return {
            id: data.id.toString(),
            text: data.text,
            completed: data.completed,
            createdAt: data.created_at
        };
    } catch (error) {
        safeLog('할 일 추가 실패:', error);
        return null;
    }
};

/**
 * Supabase에서 할 일 수정하기
 * @param {string} id - 할 일 ID
 * @param {Object} updates - 수정할 내용
 * @returns {Promise<boolean>} 성공 여부
 */
const updateTodo = async (id, updates) => {
    try {
        const { error } = await supabase
            .from('todos')
            .update(updates)
            .eq('id', parseInt(id));

        if (error) throw error;
        return true;
    } catch (error) {
        safeLog('할 일 수정 실패:', error);
        return false;
    }
};

/**
 * Supabase에서 할 일 삭제하기
 * @param {string} id - 할 일 ID
 * @returns {Promise<boolean>} 성공 여부
 */
const deleteTodoFromDB = async (id) => {
    try {
        const { error } = await supabase
            .from('todos')
            .delete()
            .eq('id', parseInt(id));

        if (error) throw error;
        return true;
    } catch (error) {
        safeLog('할 일 삭제 실패:', error);
        return false;
    }
};

/**
 * @deprecated LocalStorage 저장은 더 이상 사용하지 않음
 */
const saveTodos = (todos) => {
    console.warn('saveTodos는 더 이상 사용되지 않습니다. addTodo, updateTodo, deleteTodoFromDB를 사용하세요.');
};

/**
 * 고유 ID 생성
 * @returns {string} 고유 ID
 */
const generateId = () =>
    Date.now().toString(36) + Math.random().toString(36).slice(2);

/**
 * 날짜 포맷팅
 * @param {Date|string} date - 날짜 객체 또는 ISO 문자열
 * @returns {string} 포맷된 날짜 문자열 (YYYY-MM-DD HH:mm)
 */
const formatDate = (date) => {
    const d = new Date(date);
    const year = d.getFullYear();
    const month = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    const hours = String(d.getHours()).padStart(2, '0');
    const minutes = String(d.getMinutes()).padStart(2, '0');

    return `${year}-${month}-${day} ${hours}:${minutes}`;
};

/**
 * 할 일 통계 계산
 * @param {Array<Object>} todos - 할 일 배열
 * @returns {{total: number, completed: number, pending: number}} 통계 객체
 */
const calculateStats = (todos) => {
    const total = todos.length;
    const completed = todos.filter((todo) => todo.completed).length;
    const pending = total - completed;

    return { total, completed, pending };
};

/**
 * 할 일 필터링
 * @param {Array<Object>} todos - 할 일 배열
 * @param {'all'|'pending'|'completed'} filter - 필터 타입
 * @returns {Array<Object>} 필터된 할 일 배열
 */
const filterTodos = (todos, filter) => {
    switch (filter) {
        case 'pending':
            return todos.filter((todo) => !todo.completed);
        case 'completed':
            return todos.filter((todo) => todo.completed);
        default:
            return todos;
    }
};

/**
 * 텍스트 이스케이프 (XSS 방지)
 * @param {string} text - 원본 텍스트
 * @returns {string} 이스케이프된 텍스트
 * @description HTML 태그와 속성에서 사용될 수 있는 모든 특수 문자를 이스케이프합니다.
 */
const escapeHtml = (text) => {
    if (typeof text !== 'string') {
        return '';
    }

    const escapeMap = {
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#x27;',
        '/': '&#x2F;',
        '`': '&#x60;',
        '=': '&#x3D;',
    };

    return text.replace(/[&<>"'`=/]/g, (char) => escapeMap[char]);
};

/**
 * 디바운스 함수
 * @param {Function} func - 실행할 함수
 * @param {number} wait - 대기 시간 (ms)
 * @returns {Function} 디바운스된 함수
 */
const debounce = (func, wait) => {
    let timeout;
    return (...args) => {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
};

// 테스트를 위한 모듈 내보내기 (Node.js 환경)
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        STORAGE_KEY,
        MAX_TODO_LENGTH,
        MAX_TODOS_COUNT,
        IS_PRODUCTION,
        safeLog,
        isValidTodo,
        validateTodoInput,
        loadTodos,
        saveTodos,
        generateId,
        formatDate,
        calculateStats,
        filterTodos,
        escapeHtml,
        debounce,
    };
}
