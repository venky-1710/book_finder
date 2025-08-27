const LoadingSpinner = ({ message = "Loading...", subMessage = null }) => {
  return (
    <div className="flex flex-col items-center justify-center py-16">
      <div className="relative">
        <div className="w-20 h-20 border-4 border-white/30 dark:border-gray-600/30 border-t-white dark:border-t-gray-300 rounded-full animate-spin"></div>
        <div className="w-20 h-20 border-4 border-transparent border-t-primary-400 rounded-full animate-spin absolute top-0 left-0" style={{ animationDirection: 'reverse', animationDuration: '1.5s' }}></div>
        <div className="w-12 h-12 border-2 border-transparent border-t-secondary-400 dark:border-t-secondary-300 rounded-full animate-spin absolute top-4 left-4" style={{ animationDuration: '0.8s' }}></div>
      </div>
      <p className="text-white dark:text-gray-200 mt-6 text-lg font-medium">{message}</p>
      {subMessage && (
        <p className="text-gray-300 dark:text-gray-400 mt-2 text-sm">{subMessage}</p>
      )}
      <div className="flex space-x-1 mt-4">
        <div className="w-2 h-2 bg-white/60 dark:bg-gray-400/60 rounded-full animate-pulse"></div>
        <div className="w-2 h-2 bg-white/60 dark:bg-gray-400/60 rounded-full animate-pulse" style={{ animationDelay: '0.2s' }}></div>
        <div className="w-2 h-2 bg-white/60 dark:bg-gray-400/60 rounded-full animate-pulse" style={{ animationDelay: '0.4s' }}></div>
      </div>
    </div>
  );
};

export default LoadingSpinner;