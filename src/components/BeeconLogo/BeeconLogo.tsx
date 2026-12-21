import logoDark from '../../assets/beecon-logo-dark.webp';
import logoLight from '../../assets/beecon-logo-light.webp';
import markDark from '../../assets/beecon-mark-dark.webp';
import markLight from '../../assets/beecon-mark-light.webp';
import type { Theme } from '../../hooks/useTheme';

interface BeeconLogoProps {
  theme: Theme;
  variant?: 'full' | 'mark';
  className?: string;
  alt?: string;
  forceDarkSurface?: boolean;
  loading?: 'eager' | 'lazy';
  fetchPriority?: 'high' | 'low' | 'auto';
}

export function BeeconLogo({
  theme,
  variant = 'full',
  className = '',
  alt = 'Beecon Solutions logo',
  forceDarkSurface = false,
  loading = 'eager',
  fetchPriority = 'auto',
}: BeeconLogoProps) {
  const useDarkVariant = forceDarkSurface || theme === 'dark';
  const isMark = variant === 'mark';

  const src = isMark
    ? useDarkVariant
      ? markDark
      : markLight
    : useDarkVariant
      ? logoDark
      : logoLight;

  return (
    <img
      src={src}
      alt={alt}
      width={isMark ? 213 : 269}
      height={isMark ? 212 : 288}
      loading={loading}
      decoding="async"
      fetchPriority={fetchPriority}
      className={`select-none object-contain ${className}`}
      draggable={false}
    />
  );
}
