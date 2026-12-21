import type { ReactNode } from 'react';

interface GlassCardProps {
  children: ReactNode;
  className?: string;
  strong?: boolean;
}

export function GlassCard({ children, className = '', strong = false }: GlassCardProps) {
  return (
    <div className={`${strong ? 'glass-panel-strong' : 'glass-panel'} rounded-2xl ${className}`}>
      {children}
    </div>
  );
}
