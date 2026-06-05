// Tipos globais da aplicação
export interface User {
  id: string;
  name: string;
  email: string;
}

export interface AppContextType {
  // Estado
  user: User | null;
  isLoading: boolean;
  theme: 'light' | 'dark';

  // Actions
  setUser: (user: User | null) => void;
  setIsLoading: (loading: boolean) => void;
  setTheme: (theme: 'light' | 'dark') => void;
  logout: () => void;
}
