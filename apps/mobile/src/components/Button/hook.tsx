export const useButtonHook = (onPress?: () => void) => {
  const handlePress = () => {
    if (onPress) {
      onPress();
    }
  };

  return { handlePress };
};
