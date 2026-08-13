export default function LoadingSpinner() {
  return (
    <div className="flex items-center justify-center min-h-screen">
      <div className="relative w-16 h-16">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full animate-spin"></div>
        <div className="absolute inset-2 bg-white rounded-full"></div>
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="text-blue-600 font-semibold">Loading...</span>
        </div>
      </div>
    </div>
  );
}
