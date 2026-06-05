import styled, { css } from 'styled-components';

export interface ButtonProps {
  variant?: 'primary' | 'secondary';
}

const baseButtonStyles = css`
  padding: 10px 20px;
  border: none;
  border-radius: 5px;
  font-size: 1rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;

  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }
`;

const primaryStyles = css`
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;

  &:hover:not(:disabled) {
    transform: translateY(-2px);
    box-shadow: 0 10px 20px rgba(102, 126, 234, 0.3);
  }

  &:active:not(:disabled) {
    transform: translateY(0);
  }
`;

const secondaryStyles = css`
  background: transparent;
  color: #667eea;
  border: 2px solid #667eea;

  &:hover:not(:disabled) {
    background: #f0f0f0;
  }

  &:active:not(:disabled) {
    background: #e0e0e0;
  }
`;

export const StyledButton = styled.button<ButtonProps>`
  ${baseButtonStyles}
  ${props => (props.variant === 'secondary' ? secondaryStyles : primaryStyles)}
`;
