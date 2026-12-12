import { ChevronRight } from 'lucide-react';
import type { BreadcrumbItem } from '../seo/seoRoutes';

interface BreadcrumbsProps {
  items: BreadcrumbItem[];
  onNavigate: (path: string) => void;
  dark?: boolean;
}

export function Breadcrumbs({ items, onNavigate, dark = false }: BreadcrumbsProps) {
  if (items.length <= 1) return null;

  return (
    <nav aria-label="Breadcrumb" className="mb-6">
      <ol
        className={`flex flex-wrap items-center gap-1.5 text-xs font-semibold ${
          dark ? 'text-neutral-400' : 'text-[#525252]'
        }`}
      >
        {items.map((item, idx) => {
          const isLast = idx === items.length - 1;
          return (
            <li key={item.path} className="inline-flex items-center gap-1.5">
              {idx > 0 && <ChevronRight className="h-3.5 w-3.5 opacity-60" aria-hidden="true" />}
              {isLast ? (
                <span aria-current="page" className={dark ? 'text-[#FFCC00]' : 'text-[#101010]'}>
                  {item.name}
                </span>
              ) : (
                <a
                  href={item.path}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(item.path);
                  }}
                  className={`hover:underline underline-offset-2 ${
                    dark ? 'hover:text-white' : 'hover:text-[#101010]'
                  }`}
                >
                  {item.name}
                </a>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
