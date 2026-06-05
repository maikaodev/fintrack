import { createContext, useContext, useState, type ReactNode } from 'react';
import type { AppContextType, User } from '../@types/app.types';

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [theme, setTheme] = useState<'light' | 'dark'>('light');

  const logout = () => {
    setUser(null);
  };

  const value: AppContextType = {
    user,
    isLoading,
    theme,
    setUser,
    setIsLoading,
    setTheme,
    logout,
  };

  return (
    <AppContext.Provider value={value}>
      {children}
    </AppContext.Provider>
  );
};

// eslint-disable-next-line react-refresh/only-export-components
export const useAppContext = () => {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useAppContext deve ser usado dentro de AppProvider');
  }
  return context;
};
