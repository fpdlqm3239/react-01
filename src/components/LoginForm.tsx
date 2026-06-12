import { FormEvent, useState } from 'react';

type LoginFormProps = {
  onLogin: (email: string, password: string) => void;
};

function LoginForm({ onLogin }: LoginFormProps) {
  // 입력 필드 상태 관리
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  // 폼 제출을 처리하는 함수
  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setIsLoading(true);

    // 실제 API 호출 대신 0.8초 후에 성공 가정
    setTimeout(() => {
      onLogin(email, password);
      setIsLoading(false);
    }, 800);
  };

  return (
    <form className="login-form" onSubmit={handleSubmit}>
      <label className="form-label">
        이메일
        <input
          type="email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          placeholder="example@domain.com"
          required
        />
      </label>

      <label className="form-label">
        비밀번호
        <input
          type="password"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          placeholder="8자 이상 입력"
          minLength={4}
          required
        />
      </label>

      <button type="submit" disabled={isLoading}>
        {isLoading ? '로그인 중...' : '로그인'}
      </button>
    </form>
  );
}

export default LoginForm;
