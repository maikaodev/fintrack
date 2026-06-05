import { StyleSheet } from 'react-native';

export const buttonStyles = (variant: 'primary' | 'secondary' = 'primary') => {
  return StyleSheet.create({
    button: {
      paddingVertical: 12,
      paddingHorizontal: 24,
      borderRadius: 8,
      backgroundColor: variant === 'primary' ? '#667eea' : 'transparent',
      borderWidth: variant === 'secondary' ? 2 : 0,
      borderColor: variant === 'secondary' ? '#667eea' : 'transparent',
    },
    pressed: {
      opacity: 0.8,
    },
    disabled: {
      opacity: 0.5,
    },
    text: {
      color: variant === 'primary' ? 'white' : '#667eea',
      fontSize: 16,
      fontWeight: '600',
      textAlign: 'center',
    },
  });
};
