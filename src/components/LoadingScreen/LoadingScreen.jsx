const LoadingScreen = ({ label = "Loading Capture Academy..." }) => {
  return (
    <div
      role="status"
      aria-live="polite"
      className="flex min-h-[70vh] w-full flex-col items-center justify-center gap-4 px-4"
    >
      <div className="relative flex h-12 w-12 items-center justify-center">
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500/25" />
        <span className="h-10 w-10 animate-spin rounded-full border-[3px] border-slate-200 border-t-emerald-600 dark:border-slate-700 dark:border-t-emerald-400" />
      </div>
      <p className="text-sm font-medium tracking-wide text-slate-600 dark:text-slate-400">
        {label}
      </p>
    </div>
  );
};

export default LoadingScreen;