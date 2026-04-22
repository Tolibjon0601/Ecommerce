interface LoadingStateProps {
  cards?: number;
}

const LoadingState = ({ cards = 8 }: LoadingStateProps) => {
  return (
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {Array.from({ length: cards }).map((_, index) => (
        <div
          className="surface-card animate-pulse overflow-hidden p-4"
          key={`loading-card-${index}`}
        >
          <div className="mb-4 h-56 rounded-2xl bg-slate-100" />
          <div className="space-y-3">
            <div className="h-4 w-20 rounded-full bg-slate-100" />
            <div className="h-6 w-5/6 rounded-full bg-slate-100" />
            <div className="h-4 w-3/5 rounded-full bg-slate-100" />
            <div className="h-10 rounded-2xl bg-slate-100" />
          </div>
        </div>
      ))}
    </div>
  );
};

export default LoadingState;
