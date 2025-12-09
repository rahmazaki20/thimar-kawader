import { Folder } from "lucide-react";

/* eslint-disable react/prop-types */
const NotFound = ({ message }) => {
  return (
    <div className="flex flex-col items-center justify-center space-y-6 p-6 bg-white rounded-xl shadow-sm border border-gray-100 max-w-md mx-auto">
      <div className="w-16 h-16 bg-gray-100 rounded-2xl flex items-center justify-center animate-fade-in">
        <Folder className="w-10 h-10 text-gray-500" />
      </div>
      <div className="text-center">
        <p className="text-xl font-semibold text-gray-600 tracking-tight">
          No {message} Found
        </p>
        <p className="mt-2 text-gray-400 text-base leading-relaxed">
          There are no {message.toLowerCase()} to display!
        </p>
      </div>
    </div>
  );
};

export default NotFound;
