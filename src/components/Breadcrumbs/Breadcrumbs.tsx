import { Link } from 'react-router-dom';

export interface BreadcrumbItem {
  label: string;
  to?: string;
}

interface BreadcrumbsProps {
  items: BreadcrumbItem[];
  className?: string;
}

export function Breadcrumbs({ items, className = '' }: BreadcrumbsProps) {
  return (
    <nav aria-label="Breadcrumb" className={`mb-5 text-xs sm:text-sm ${className}`}>
      <ol className="flex flex-wrap items-center gap-2 text-[var(--text-tertiary)]">
        {items.map((item, idx) => {
          const isLast = idx === items.length - 1;
          return (
            <li key={`${item.label}-${idx}`} className="inline-flex items-center gap-2">
              {idx > 0 ? (
                <span
                  aria-hidden="true"
                  className="hex-clip inline-block h-1.5 w-1.5 bg-[var(--accent)] opacity-75"
                />
              ) : null}
              {item.to && !isLast ? (
                <Link
                  to={item.to}
                  className="transition-colors hover:text-[var(--text-primary)]"
                >
                  {item.label}
                </Link>
              ) : (
                <span
                  aria-current={isLast ? 'page' : undefined}
                  className={isLast ? 'font-medium text-[var(--text-primary)]' : undefined}
                >
                  {item.label}
                </span>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
