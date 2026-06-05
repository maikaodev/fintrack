import { useButtonHook } from './hook';
import { StyledButton, ButtonProps } from './style';

interface Props extends ButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  variant?: 'primary' | 'secondary';
  disabled?: boolean;
}

export default function Button({ children, onClick, variant = 'primary', disabled = false }: Props) {
  const { handleClick } = useButtonHook(onClick);

  return (
    <StyledButton variant={variant} onClick={handleClick} disabled={disabled}>
      {children}
    </StyledButton>
  );
}
