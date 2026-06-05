export const useButtonHook = (onClick?: () => void) => {
  const handleClick = () => {
    if (onClick) {
      onClick();
    }
  };

  return { handleClick };
};
