import type { ButtonHTMLAttributes } from 'react';

interface PrimaryButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost';
}

export function PrimaryButton({ variant = 'primary', className = '', ...props }: PrimaryButtonProps) {
  return <button className={`btn btn--${variant} ${className}`.trim()} {...props} />;
}
