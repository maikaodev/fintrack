import { useState } from 'react';
import { useAppContext } from '@/store';

export const useLoginHook = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const { setUser, setIsLoading, isLoading } = useAppContext();

  const handleEmailChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setEmail(e.target.value);
  };

  const handlePasswordChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setPassword(e.target.value);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!email || !password) {
      alert('Preencha todos os campos');
      return;
    }

    try {
      setIsLoading(true);
      // Simulando chamada de API
      await new Promise(resolve => setTimeout(resolve, 1000));

      setUser({
        id: '1',
        name: 'Usuário',
        email,
      });

      alert('Login realizado com sucesso!');
    } catch (error) {
      alert('Erro ao fazer login');
    } finally {
      setIsLoading(false);
    }
  };

  return {
    email,
    password,
    isLoading,
    handleEmailChange,
    handlePasswordChange,
    handleSubmit,
  };
};
