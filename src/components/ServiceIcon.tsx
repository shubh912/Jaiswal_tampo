import { Home, PackageOpen, Store, Truck } from 'lucide-react';

export default function ServiceIcon({ name, className = 'h-5 w-5' }: { name: string; className?: string }) {
  if (name === 'home') return <Home className={className} aria-hidden="true" />;
  if (name === 'store') return <Store className={className} aria-hidden="true" />;
  if (name === 'package') return <PackageOpen className={className} aria-hidden="true" />;
  return <Truck className={className} aria-hidden="true" />;
}
