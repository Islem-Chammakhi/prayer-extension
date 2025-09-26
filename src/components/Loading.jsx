const Loading = () => {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-background/80  backdrop-blur-sm">
      <div className="flex flex-col items-center gap-6 p-8 rounded-2xl shadow-xl bg-white/80  border border-zinc-200 ">
        <div className="relative flex items-center justify-center">
          <span className="sr-only">Loading...</span>
          <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin" />
          <div className="absolute w-6 h-6 bg-primary/20 rounded-full blur-xl animate-pulse" />
        </div>
        <div className="text-lg font-medium text-zinc-700  transition-colors">
          Please wait...
        </div>
      </div>
    </div>
  );
};

export default Loading;
