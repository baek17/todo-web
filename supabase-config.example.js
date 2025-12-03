/**
 * Supabase 설정 파일 예제
 *
 * 사용 방법:
 * 1. 이 파일을 supabase-config.js로 복사하세요
 * 2. Supabase 프로젝트의 Settings > API에서 값을 복사하세요
 * 3. 아래 값들을 실제 값으로 교체하세요
 */

const SUPABASE_URL = 'https://your-project-id.supabase.co';
const SUPABASE_ANON_KEY = 'your-anon-key-here';

// Supabase 클라이언트 초기화
const supabase = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
