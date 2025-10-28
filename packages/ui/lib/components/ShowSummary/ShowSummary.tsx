import { useState, useEffect } from 'react';

const CheckIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="size-5">
    <path
      fillRule="evenodd"
      d="M19.916 4.626a.75.75 0 0 1 .208 1.04l-9 13.5a.75.75 0 0 1-1.154.114l-6-6a.75.75 0 0 1 1.06-1.06l5.353 5.353 8.493-12.74a.75.75 0 0 1 1.04-.207Z"
      clipRule="evenodd"
    />
  </svg>
);

type ShowSummaryProps = {
  summary: string;
  isCopied?: boolean;
};

export const ShowSummary = ({ summary, isCopied = false }: ShowSummaryProps) => {
  const [showNotification, setShowNotification] = useState(false);

  useEffect(() => {
    if (isCopied) {
      setShowNotification(true);
      const timer = setTimeout(() => setShowNotification(false), 2000);
      return () => clearTimeout(timer);
    }

    return () => {};
  }, [isCopied]);

  return (
    <div className="z-15 relative mt-3 flex h-[calc(100%-96px)] w-full flex-col overflow-hidden rounded-lg border border-slate-700/50 bg-slate-900/95 p-3 shadow-2xl backdrop-blur-md">
      {showNotification && (
        <div className="absolute inset-0 flex items-center justify-center rounded-lg bg-slate-900/90 backdrop-blur-sm">
          <div className="flex items-center gap-2 rounded-lg bg-green-600/90 px-4 py-2 text-white shadow-lg">
            <CheckIcon />
            <span className="font-medium">Copied!</span>
          </div>
        </div>
      )}
      <pre className="flex-1 overflow-y-auto whitespace-pre-wrap break-words text-sm text-slate-300">{summary}</pre>
    </div>
  );
};
