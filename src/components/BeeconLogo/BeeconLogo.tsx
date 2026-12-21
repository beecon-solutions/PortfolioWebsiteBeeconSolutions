import logoDark from '../../assets/beecon-logo-dark.png';
import logoLight from '../../assets/beecon-logo-light.png';
import markDark from '../../assets/beecon-mark-dark.png';
import markLight from '../../assets/beecon-mark-light.png';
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

  const src =
    variant === 'mark'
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
      loading={loading}
      decoding="async"
      fetchPriority={fetchPriority}
      className={`select-none object-contain ${className}`}
      draggable={false}
    />
  );
}
