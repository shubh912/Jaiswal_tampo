import { Link } from 'react-router-dom';

export default function Logo({ variant = 'light', onClick }: { variant?: 'light' | 'dark'; onClick?: () => void }) {
  const dark = variant === 'dark';
  return (
    <Link
      to="/"
      onClick={onClick}
      className="flex shrink-0 items-center gap-2 sm:gap-2.5"
    >
      <img
        src="/images/jts-logo-jaiswal-tempo-service.webp"
        width={360}
        height={236}
        alt=""
        className={dark ? 'h-10 w-auto rounded-lg bg-white p-1 sm:h-12' : 'h-9 w-auto sm:h-12'}
      />
      <span className="flex flex-col leading-none">
        <span
          className={`font-display text-[1.3rem] font-extrabold leading-none tracking-tight sm:text-[1.7rem] ${
            dark ? 'text-white' : 'text-brand-red'
          }`}
        >
          JAISWAL
        </span>
        <span
          className={`mt-0.5 font-display text-[0.86rem] font-bold leading-none tracking-[0.09em] sm:text-[1.15rem] ${
            dark ? 'text-brand-yellow' : 'text-navy-900'
          }`}
        >
          TEMPO SERVICE
        </span>
        <span className="sr-only">— Home</span>
      </span>
    </Link>
  );
}
