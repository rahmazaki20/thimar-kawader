import { Link } from "react-router-dom";
import { AlertTriangle, Home } from "lucide-react";

export default function NotFoundPage() {
  return (
    <div className="container mx-auto px-4">
      <div className="flex items-center justify-center min-h-screen">
        <div className="w-full max-w-2xl text-center">
          <AlertTriangle size={120} className="text-yellow-500 mb-4 mx-auto" />
          <h1 className="text-6xl font-bold text-gray-900 mb-2">404</h1>
          <p className="text-3xl font-bold text-gray-900 mb-3">
            Oops, page lost!
          </p>
          <p className="text-lg text-gray-600 mb-6 leading-relaxed">
            It seems you are following a broken link or the page has been moved.
          </p>
          <Link
            to="/New-Leave"
            className="inline-flex items-center bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 px-6 rounded-full text-lg transition-colors duration-200"
          >
            <Home size={20} className="mr-2" />
            Go to Homepage
          </Link>
        </div>
      </div>
    </div>
  );
}
