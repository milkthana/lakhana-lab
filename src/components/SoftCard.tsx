import type { ReactNode } from 'react';

interface SoftCardProps {
  children: ReactNode;
  className?: string;
  accent?: 'pink' | 'lavender' | 'sage' | 'blue' | 'cream' | 'beige' | 'none';
}

export function SoftCard({ children, className = '', accent = 'none' }: SoftCardProps) {
  const accentClass = accent !== 'none' ? `soft-card--${accent}` : '';
  return <div className={`soft-card ${accentClass} ${className}`.trim()}>{children}</div>;
}
