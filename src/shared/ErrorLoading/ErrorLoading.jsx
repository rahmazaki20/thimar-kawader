import { TriangleAlert } from "lucide-react";

/* eslint-disable react/prop-types */
export default function ErrorLoading({ message }) {
  return (
    <div className="flex flex-col items-center justify-center space-y-6 p-6 bg-white rounded-xl shadow-sm border border-gray-100 max-w-md mx-auto">
      <div className="w-16 h-16 bg-red-100 rounded-2xl flex items-center justify-center animate-pulse">
        <TriangleAlert className="w-10 h-10 text-red-500" />
      </div>
      <div className="text-center">
        <p className="text-xl font-semibold text-red-600 tracking-tight">
          Error Loading {message}
        </p>
        <p className="mt-2 text-gray-500 text-base leading-relaxed">
          Something went wrong. Please try again later.
        </p>
      </div>
    </div>
  );
}
