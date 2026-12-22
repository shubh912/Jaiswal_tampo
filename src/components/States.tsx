import { AlertTriangle, RefreshCw } from 'lucide-react';

/** Friendly inline error state with an optional retry action. */
export default function ErrorBox({ message, onRetry }: { message: string; onRetry?: () => void }) {
  return (
    <div
      role="alert"
      className="flex flex-col items-start gap-3 rounded-2xl border border-brand-red/25 bg-brand-red-light p-5 text-sm text-brand-red-dark sm:flex-row sm:items-center sm:justify-between"
    >
      <p className="flex items-start gap-2.5">
        <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
        <span>{message}</span>
      </p>
      {onRetry ? (
        <button type="button" onClick={() => void onRetry()} className="btn btn-outline btn-sm shrink-0">
          <RefreshCw className="h-4 w-4" aria-hidden="true" /> Try again
        </button>
      ) : null}
    </div>
  );
}
