import { useState } from 'react';
import { useAppContext } from '@/store';

export const useHomeHook = () => {
  const [count, setCount] = useState(0);
  const { user } = useAppContext();

  const handleIncrement = () => setCount(c => c + 1);
  const handleDecrement = () => setCount(c => c - 1);

  return {
    count,
    user,
    handleIncrement,
    handleDecrement,
  };
};
