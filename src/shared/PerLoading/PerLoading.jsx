export default function PerLoading() {
  return (
    <div className="flex flex-col items-center justify-center space-y-4">
      <div className="relative">
        <div className="w-12 h-12 border-4 border-gray-200 rounded-full animate-spin"></div>
        <div className="absolute inset-0 w-12 h-12 border-4 border-transparent border-t-gray-600 rounded-full animate-spin"></div>
      </div>
      <h1 className="text-lg font-medium text-gray-600 tracking-wide">
        جاري التحميل...
      </h1>
    </div>
  );
}
