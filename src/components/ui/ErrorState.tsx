interface ErrorStateProps {
  message: string;
  onRetry: () => void;
}

export function ErrorState({ message, onRetry }: ErrorStateProps) {
  return (
    <div className="bg-surface-raised text-center py-16 px-6">
      <svg className="mx-auto h-10 w-10 text-error" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
      </svg>
      <p className="mt-3 text-sm text-text-secondary">{message}</p>
      <button
        onClick={onRetry}
        className="mt-5 px-4 py-2 bg-primary text-white rounded-md hover:bg-primary-hover text-sm font-medium transition-colors duration-(--transition-fast)"
      >
        Retry
      </button>
    </div>
  );
}
