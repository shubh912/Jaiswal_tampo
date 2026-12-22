import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';

export default function Breadcrumbs({
  items,
  light = false,
}: {
  items: { name: string; path?: string }[];
  light?: boolean;
}) {
  return (
    <nav aria-label="Breadcrumb" className={`text-sm ${light ? 'text-white/70' : 'text-muted'}`}>
      <ol className="flex flex-wrap items-center gap-1.5">
        <li>
          <Link to="/" className={light ? 'hover:text-brand-yellow' : 'hover:text-navy-800'}>
            Home
          </Link>
        </li>
        {items.map((item, i) => (
          <li key={item.name} className="flex items-center gap-1.5">
            <ChevronRight className="h-3.5 w-3.5 opacity-60" aria-hidden="true" />
            {item.path && i < items.length - 1 ? (
              <Link to={item.path} className={light ? 'hover:text-brand-yellow' : 'hover:text-navy-800'}>
                {item.name}
              </Link>
            ) : (
              <span aria-current="page" className={light ? 'font-medium text-white' : 'font-medium text-navy-950'}>
                {item.name}
              </span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
