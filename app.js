// ========================================
// DOM 요소 가져오기 (인증 관련)
// ========================================

// 섹션
const authSection = document.getElementById('authSection');
const appSection = document.getElementById('appSection');

// 탭 버튼
const loginTabBtn = document.getElementById('loginTabBtn');
const signupTabBtn = document.getElementById('signupTabBtn');

// 폼
const loginForm = document.getElementById('loginForm');
const signupForm = document.getElementById('signupForm');
const loginFormElement = document.getElementById('loginFormElement');
const signupFormElement = document.getElementById('signupFormElement');

// 로그인 입력
const loginEmail = document.getElementById('loginEmail');
const loginPassword = document.getElementById('loginPassword');

// 회원가입 입력
const signupEmail = document.getElementById('signupEmail');
const signupPassword = document.getElementById('signupPassword');
const signupPasswordConfirm = document.getElementById('signupPasswordConfirm');

// 로그아웃 버튼
const logoutBtn = document.getElementById('logoutBtn');

// Google 로그인 버튼
const googleLoginBtn = document.getElementById('googleLoginBtn');

// 비밀번호 찾기 링크
const forgotPasswordLink = document.getElementById('forgotPasswordLink');

// 사용자 정보
const userEmailDisplay = document.getElementById('userEmail');

// ========================================
// 탭 전환 기능
// ========================================

loginTabBtn.addEventListener('click', () => {
    // 로그인 탭 활성화
    loginTabBtn.classList.add('bg-white', 'text-gray-800', 'shadow');
    loginTabBtn.classList.remove('text-gray-600');
    signupTabBtn.classList.remove('bg-white', 'text-gray-800', 'shadow');
    signupTabBtn.classList.add('text-gray-600');
    
    // 로그인 폼 표시
    loginForm.classList.remove('hidden');
    signupForm.classList.add('hidden');
});

signupTabBtn.addEventListener('click', () => {
    // 회원가입 탭 활성화
    signupTabBtn.classList.add('bg-white', 'text-gray-800', 'shadow');
    signupTabBtn.classList.remove('text-gray-600');
    loginTabBtn.classList.remove('bg-white', 'text-gray-800', 'shadow');
    loginTabBtn.classList.add('text-gray-600');
    
    // 회원가입 폼 표시
    signupForm.classList.remove('hidden');
    loginForm.classList.add('hidden');
});

// ========================================
// 회원가입 기능
// ========================================

signupFormElement.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const email = signupEmail.value.trim();
    const password = signupPassword.value;
    const passwordConfirm = signupPasswordConfirm.value;
    
    // 비밀번호 확인
    if (password !== passwordConfirm) {
        alert('비밀번호가 일치하지 않습니다.');
        return;
    }
    
    // 비밀번호 길이 확인
    if (password.length < 6) {
        alert('비밀번호는 최소 6자 이상이어야 합니다.');
        return;
    }
    
    try {
        const { data, error } = await supabase.auth.signUp({
            email: email,
            password: password
        });
        
        if (error) throw error;
        
        alert('회원가입 성공! 이메일 인증 링크를 확인해주세요.');
        console.log('✅ 회원가입 성공:', data);
        
        // 폼 초기화
        signupFormElement.reset();
        
        // 로그인 탭으로 전환
        loginTabBtn.click();
        
    } catch (error) {
        console.error('❌ 회원가입 실패:', error);
        alert(`회원가입 실패: ${error.message}`);
    }
});

// ========================================
// 로그인 기능
// ========================================

loginFormElement.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const email = loginEmail.value.trim();
    const password = loginPassword.value;
    
    try {
        const { data, error } = await supabase.auth.signInWithPassword({
            email: email,
            password: password
        });
        
        if (error) throw error;
        
        console.log('✅ 로그인 성공:', data);
        
        // 로그인 폼 초기화
        loginFormElement.reset();
        
        // Todo 앱 화면으로 전환
        showApp();
        
        // 할일 목록 로드
        loadTodos();
        
    } catch (error) {
        console.error('❌ 로그인 실패:', error);
        alert(`로그인 실패: ${error.message}`);
    }
});

// ========================================
// 로그아웃 기능
// ========================================

logoutBtn.addEventListener('click', async () => {
    try {
        const { error } = await supabase.auth.signOut();
        
        if (error) throw error;
        
        console.log('✅ 로그아웃 성공');
        
        // 로그인 화면으로 전환
        showAuth();
        
    } catch (error) {
        console.error('❌ 로그아웃 실패:', error);
        alert('로그아웃에 실패했습니다.');
    }
});

// ========================================
// Google 로그인 기능
// ========================================

googleLoginBtn.addEventListener('click', async () => {
    try {
        const { data, error } = await supabase.auth.signInWithOAuth({
            provider: 'google',
            options: {
                redirectTo: window.location.origin
            }
        });

        if (error) throw error;

        console.log('✅ Google 로그인 시도:', data);

    } catch (error) {
        console.error('❌ Google 로그인 실패:', error);
        alert(`Google 로그인 실패: ${error.message}`);
    }
});

// ========================================
// 비밀번호 재설정 기능
// ========================================

forgotPasswordLink.addEventListener('click', async (e) => {
    e.preventDefault();

    const email = prompt('비밀번호를 재설정할 이메일 주소를 입력하세요:');

    if (!email) return;

    try {
        const { error } = await supabase.auth.resetPasswordForEmail(email, {
            redirectTo: `${window.location.origin}/reset-password.html`
        });

        if (error) throw error;

        alert('비밀번호 재설정 이메일을 발송했습니다. 이메일을 확인해주세요.');
        console.log('✅ 비밀번호 재설정 이메일 발송 완료');

    } catch (error) {
        console.error('❌ 비밀번호 재설정 실패:', error);
        alert(`비밀번호 재설정 실패: ${error.message}`);
    }
});

// ========================================
// 화면 전환 함수
// ========================================

function showAuth() {
    authSection.classList.remove('hidden');
    appSection.classList.add('hidden');
}

function showApp() {
    authSection.classList.add('hidden');
    appSection.classList.remove('hidden');

    // 사용자 이메일 표시
    supabase.auth.getUser().then(({ data }) => {
        if (data.user) {
            userEmailDisplay.textContent = data.user.email;
        }
    });
}

// ========================================
// 세션 확인 및 초기화
// ========================================

async function checkSession() {
    try {
        // 현재 세션 가져오기
        const { data: { session }, error } = await supabase.auth.getSession();

        if (error) throw error;

        if (session) {
            // 로그인 상태
            console.log('✅ 세션 유효:', session.user.email);
            showApp();
            todos = await loadTodos();
            render();
        } else {
            // 비로그인 상태
            console.log('⚠️ 세션 없음 - 로그인 필요');
            showAuth();
        }
    } catch (error) {
        console.error('❌ 세션 확인 실패:', error);
        showAuth();
    }
}

// ========================================
// 인증 상태 변경 감지
// ========================================

supabase.auth.onAuthStateChange(async (event, session) => {
    console.log('🔔 인증 상태 변경:', event);

    switch(event) {
        case 'SIGNED_IN':
            console.log('✅ 로그인됨:', session.user.email);
            showApp();
            todos = await loadTodos();
            render();
            break;

        case 'SIGNED_OUT':
            console.log('⚠️ 로그아웃됨');
            showAuth();
            break;

        case 'TOKEN_REFRESHED':
            console.log('🔄 토큰 갱신됨');
            break;

        case 'USER_UPDATED':
            console.log('👤 사용자 정보 업데이트됨');
            break;
    }
});

// 페이지 로드 시 세션 확인
checkSession();

/**
 * 할 일 관리 애플리케이션
 * @module app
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
const init = () => {
    // 이벤트 리스너 등록
    todoForm.addEventListener('submit', handleAddTodo);
    todoList.addEventListener('click', handleTodoClick);
    todoList.addEventListener('keydown', handleTodoKeydown);
    filterButtons.forEach((btn) => {
        btn.addEventListener('click', handleFilterClick);
    });
    clearCompletedBtn.addEventListener('click', handleClearCompleted);

    // 초기 렌더링
    render();
};

/**
 * 할 일 추가 핸들러
 * @param {Event} e - 폼 제출 이벤트
 * @returns {void}
 */
const handleAddTodo = async (e) => {
    e.preventDefault();

    const text = todoInput.value;

    // 입력값 검증
    const validation = validateTodoInput(text);
    if (!validation.isValid) {
        alert(validation.error);
        todoInput.focus();
        return;
    }

    // 최대 개수 제한 검사
    if (todos.length >= MAX_TODOS_COUNT) {
        alert(`할 일은 최대 ${MAX_TODOS_COUNT}개까지만 추가할 수 있습니다.`);
        return;
    }

    const newTodo = await addTodo({
        text: text.trim(),
        completed: false,
    });

    if (newTodo) {
        todos = [newTodo, ...todos];
        todoInput.value = '';
        todoInput.focus();
        render();
    } else {
        alert('할 일 추가에 실패했습니다.');
    }
};

/**
 * 할 일 항목 클릭 핸들러
 * @param {Event} e - 클릭 이벤트
 * @returns {void}
 */
const handleTodoClick = (e) => {
    const { target } = e;
    const todoItem = target.closest('.todo-item');

    if (!todoItem) {
        return;
    }

    const todoId = todoItem.dataset.id;

    // 체크박스 클릭 - 완료 토글
    if (target.classList.contains('todo-checkbox')) {
        toggleTodo(todoId);
    }

    // 삭제 버튼 클릭
    if (target.classList.contains('todo-delete')) {
        deleteTodo(todoId);
    }
};

/**
 * 할 일 항목 키보드 핸들러 (접근성)
 * @param {KeyboardEvent} e - 키보드 이벤트
 * @returns {void}
 */
const handleTodoKeydown = (e) => {
    const { target, key } = e;

    // 삭제 버튼에서 Enter 또는 Space 키 처리
    if (target.classList.contains('todo-delete') && (key === 'Enter' || key === ' ')) {
        e.preventDefault();
        const todoItem = target.closest('.todo-item');
        if (todoItem) {
            deleteTodo(todoItem.dataset.id);
        }
    }
};

/**
 * 할 일 완료 상태 토글
 * @param {string} id - 할 일 고유 ID
 * @returns {void}
 */
const toggleTodo = async (id) => {
    const todo = todos.find(t => t.id === id);
    if (!todo) return;

    const newCompleted = !todo.completed;
    const success = await updateTodo(id, { completed: newCompleted });

    if (success) {
        todos = todos.map((t) =>
            t.id === id ? { ...t, completed: newCompleted } : t
        );
        render();
    } else {
        alert('할 일 수정에 실패했습니다.');
    }
};

/**
 * 할 일 삭제
 * @param {string} id - 삭제할 할 일의 고유 ID
 * @returns {void}
 */
const deleteTodo = async (id) => {
    const success = await deleteTodoFromDB(id);

    if (success) {
        todos = todos.filter((todo) => todo.id !== id);
        render();
    } else {
        alert('할 일 삭제에 실패했습니다.');
    }
};

/**
 * 필터 버튼 클릭 핸들러
 * @param {Event} e - 클릭 이벤트
 * @returns {void}
 */
const handleFilterClick = (e) => {
    const filter = e.target.dataset.filter;
    currentFilter = filter;

    // 활성 버튼 스타일 및 ARIA 상태 업데이트
    filterButtons.forEach((btn) => {
        const isActive = btn.dataset.filter === filter;
        btn.classList.toggle('active', isActive);
        btn.setAttribute('aria-pressed', isActive.toString());
    });

    render();
};

/**
 * 완료된 항목 모두 삭제
 * @returns {void}
 */
const handleClearCompleted = async () => {
    const completedTodos = todos.filter((todo) => todo.completed);

    if (completedTodos.length === 0) {
        alert('완료된 항목이 없습니다.');
        return;
    }

    if (confirm(`완료된 ${completedTodos.length}개 항목을 삭제하시겠습니까?`)) {
        // 모든 완료된 항목 삭제
        const deletePromises = completedTodos.map(todo => deleteTodoFromDB(todo.id));
        await Promise.all(deletePromises);

        todos = todos.filter((todo) => !todo.completed);
        render();
    }
};

/**
 * 화면 렌더링
 * @description 필터링된 할 일 목록을 렌더링하고, 통계를 업데이트합니다.
 * @returns {void}
 */
const render = () => {
    // 필터링된 할 일 목록
    const filteredTodos = filterTodos(todos, currentFilter);

    // 목록 렌더링
    renderTodoList(filteredTodos);

    // 통계 업데이트
    updateStats();

    // 빈 상태 메시지 표시/숨김
    toggleEmptyMessage(filteredTodos.length === 0);
};

/**
 * 할 일 목록 렌더링
 * @param {Array<Object>} todoItems - 렌더링할 할 일 배열
 * @returns {void}
 */
const renderTodoList = (todoItems) => {
    todoList.innerHTML = todoItems
        .map((todo) => `
            <li class="todo-item ${todo.completed ? 'completed' : ''}" data-id="${todo.id}" role="listitem">
                <input
                    type="checkbox"
                    class="todo-checkbox"
                    id="todo-${todo.id}"
                    ${todo.completed ? 'checked' : ''}
                    aria-label="${todo.completed ? '완료됨' : '미완료'}: ${escapeHtml(todo.text)}"
                >
                <label for="todo-${todo.id}" class="todo-text">${escapeHtml(todo.text)}</label>
                <button
                    class="todo-delete"
                    title="삭제"
                    aria-label="${escapeHtml(todo.text)} 삭제"
                    tabindex="0"
                >×</button>
            </li>
        `)
        .join('');
};

/**
 * 통계 업데이트
 * @description 전체, 완료, 미완료 개수를 화면에 표시합니다.
 * @returns {void}
 */
const updateStats = () => {
    const stats = calculateStats(todos);
    totalCount.textContent = stats.total;
    completedCount.textContent = stats.completed;
    pendingCount.textContent = stats.pending;
};

/**
 * 빈 상태 메시지 토글
 * @param {boolean} show - 메시지 표시 여부
 * @returns {void}
 */
const toggleEmptyMessage = (show) => {
    emptyMessage.classList.toggle('show', show);
};

// 앱 시작
document.addEventListener('DOMContentLoaded', init);

// 테스트를 위한 모듈 내보내기 (Node.js 환경)
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        init,
        handleAddTodo,
        handleTodoClick,
        handleTodoKeydown,
        toggleTodo,
        deleteTodo,
        handleFilterClick,
        handleClearCompleted,
        render,
        renderTodoList,
        updateStats,
        toggleEmptyMessage,
    };
}
