interface LoadingProps {
  message?: string;
}

export function Loading({ message = "Carregando dados..." }: LoadingProps) {
  return (
    <div className="flex flex-col items-center justify-center min-h-[50vh] text-text-muted space-y-4">
      <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-accent"></div>
      <p className="font-mono">{message}</p>
    </div>
  );
}

interface ErrorStateProps {
  message: string;
  onRetry?: () => void;
}

export function ErrorState({ message, onRetry }: ErrorStateProps) {
  return (
    <div className="flex flex-col items-center justify-center min-h-[50vh] text-danger space-y-4">
      <div className="bg-danger/10 p-4 rounded-full">
        <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10" /><line x1="12" y1="8" x2="12" y2="12" /><line x1="12" y1="16" x2="12.01" y2="16" /></svg>
      </div>
      <p className="font-sans font-medium text-lg">{message}</p>
      {onRetry && (
        <button
          onClick={onRetry}
          className="mt-4 px-4 py-2 bg-bg-surface border border-border hover:border-border-hover rounded text-text-primary transition-colors font-mono text-sm"
        >
          Tentar Novamente
        </button>
      )}
    </div>
  );
};
