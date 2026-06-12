import { useState } from 'react';
import '/src/App.css';
import LoginForm from './components/LoginForm';
import NoticeBoard from './components/NoticeBoard';

function App() {
  const [view, setView] = useState<'home' | 'login' | 'notice'>('home');
  const [notices, setNotices] = useState<string[]>([]);

  // 로그인 성공 시 알림으로 처리
  const handleLogin = (email: string, password: string) => {
    alert(`로그인 요청을 보냈습니다.\n이메일: ${email}\n비밀번호: ${'*'.repeat(password.length)}`);
    if(email === 'kyobo@kyobo.com' && password === '1234') {
      alert('로그인 되었습니다');
      setView('home');
    }else{
      alert('로그인 실패: 이메일 또는 비밀번호가 올바르지 않습니다.');
      setEmail('');
      setPassword('');
    } 
  };

  const handleAddNotice = (notice: string) => {
    setNotices((prev) => [notice, ...prev]);
  };

  const handleDeleteNotices = (indexes: number[]) => {
    setNotices((prev) => prev.filter((_, idx) => !indexes.includes(idx)));
  };

  return (
    <div className="app">
      {view === 'home' && (
        <div className="home-screen">
          <h1>환영합니다!</h1>
          <p className="subtitle">메인 페이지입니다. 원하는 화면으로 이동하세요.</p>
          <button className="nav-button" onClick={() => setView('login')}>
            로그인 화면으로 이동
          </button>
          <button className="nav-button secondary" onClick={() => setView('notice')}>
            공지사항 페이지로 이동
          </button>
        </div>
      )}

      {view === 'login' && (
        <div className="login-screen">
          <h1>로그인 화면</h1>
          <p className="subtitle">로그인테스트 (서버 X) </p>
          <p>이메일 : kyobo@kyobo.com <br></br>비밀번호 : 1234</p>
          <LoginForm onLogin={handleLogin} />
          <button className="nav-button" onClick={() => setView('signup')}>
            회원가입
          </button>
          <button className="nav-button secondary" onClick={() => setView('home')}>
            메인 화면으로 돌아가기
          </button>
        </div>
      )}

      {view === 'notice' && (
        <div className="notice-screen">
          <h1>공지사항</h1>
          <p className="subtitle">행 추가 테스트(map)</p>
          <NoticeBoard notices={notices} onAddNotice={handleAddNotice} onDeleteNotices={handleDeleteNotices} />
          <button className="nav-button secondary" onClick={() => setView('home')}>
            메인 화면으로 돌아가기
          </button>
        </div>
      )}
    </div>
  );
}

export default App;
