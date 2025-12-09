/* eslint-disable react/prop-types */
import { Loader2 } from "lucide-react";

function ButtonForm({ children, isSubmitting, className = "" }) {
  return (
    <button
      type="submit"
      disabled={isSubmitting}
      className={`
        w-full mt-6 px-6 py-3
        bg-gradient-to-r from-gray-700 to-gray-800
        hover:from-gray-800 hover:to-gray-900
        disabled:from-gray-400 disabled:to-gray-500 disabled:cursor-not-allowed
        text-white font-semibold capitalize
        rounded-xl transition-all duration-300 ease-out
        focus:outline-none focus:ring-4 focus:ring-gray-300/50 focus:ring-offset-2
        shadow-lg hover:shadow-xl disabled:shadow-md
        transform hover:scale-[1.02] active:scale-[0.98] disabled:transform-none
        flex items-center justify-center gap-2
        relative overflow-hidden
        before:absolute before:inset-0 before:bg-gradient-to-r 
        before:from-white/0 before:via-white/10 before:to-white/0
        before:translate-x-[-100%] hover:before:translate-x-[100%]
        before:transition-transform before:duration-700 before:ease-out
        ${className}
      `}
    >
      <span className="relative z-10 flex items-center justify-center gap-2">
        {isSubmitting ? (
          <>
            <span className="tracking-wide">جاري التحميل</span>
            <Loader2 size={20} className="animate-spin" />
          </>
        ) : (
          <span className="tracking-wide">{children}</span>
        )}
      </span>
    </button>
  );
}

export default ButtonForm;
