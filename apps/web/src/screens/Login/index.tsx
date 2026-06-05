import { useLoginHook } from './hook';
import { LoginContainer, LoginForm, InputField, SubmitButton } from './style';

export default function Login() {
  const { email, password, handleEmailChange, handlePasswordChange, handleSubmit, isLoading } =
    useLoginHook();

  return (
    <LoginContainer>
      <LoginForm onSubmit={handleSubmit}>
        <h2>Login</h2>

        <InputField
          type="email"
          placeholder="Email"
          value={email}
          onChange={handleEmailChange}
          disabled={isLoading}
        />

        <InputField
          type="password"
          placeholder="Senha"
          value={password}
          onChange={handlePasswordChange}
          disabled={isLoading}
        />

        <SubmitButton type="submit" disabled={isLoading}>
          {isLoading ? 'Entrando...' : 'Entrar'}
        </SubmitButton>
      </LoginForm>
    </LoginContainer>
  );
}
