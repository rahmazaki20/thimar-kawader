/* eslint-disable react/prop-types */
// import { X } from "lucide-react";
import { X } from "lucide-react";
import { useEffect, useRef } from "react";

export default function ViewModal({
  isOpen,
  onClose,
  title,
  Icon,
  children,
  size = "lg",
}) {
  const modalRef = useRef(null);
  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === "Escape" && isOpen) {
        onClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "unset";
    };
  }, [isOpen, onClose]);
  const handleOutsideClick = (event) => {
    if (modalRef.current && !modalRef.current.contains(event.target)) {
      onClose();
    }
  };
  const sizeClasses = {
    sm: "max-w-md",
    md: "max-w-lg",
    lg: "max-w-2xl",
    xl: "max-w-4xl",
    full: "max-w-full mx-4",
  };
  if (!isOpen) return null;
  return (
    <>
      <div
        className="animate-fadeIn fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm"
        onClick={handleOutsideClick}
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-title"
      >
        <div
          ref={modalRef}
          className={`${sizeClasses[size]} animate-slideIn max-h-[90vh] w-full transform overflow-hidden rounded-xl bg-white shadow-2xl transition-all duration-300 ease-out`}
        >
          <div className="custom-scrollbar max-h-[calc(100vh-80px)]  overflow-y-auto  space-y-4 p-4 bg-white rounded-xl shadow-sm border border-gray-200">

            <div className="space-y-4 p-6 bg-white rounded-xl shadow-sm border border-gray-200">
              <div className="border-b border-gray-200 pb-4 mb-6">
                <div className="flex items-center justify-between">
                  <h3 className="text-xl font-bold text-gray-800 flex items-center gap-2">
                    <Icon className="w-5 h-5 text-blue-600" />
                    {title || "عرض التفاصيل"}
                  </h3>
                  <button
                    onClick={onClose}
                    className="p-2 hover:bg-gray-100 rounded-lg transition-colors group"
                    aria-label="إغلاق"
                  >
                    <X
                      size={20}
                      className=" text-gray-500 group-hover:text-gray-700"
                    />
                  </button>
                </div>
              </div>
              {children}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

{
  /* <div className="flex items-center justify-between border-b border-gray-200 bg-gradient-to-r from-gray-50 to-gray-100 px-6 py-4">
            <h2
              id="modal-title"
              className="text-2xl font-bold tracking-tight text-gray-800"
            >
              {title}
            </h2>
            <button
              onClick={onClose}
              className="group flex h-10 w-10 transform items-center justify-center rounded-lg bg-gray-200 text-gray-600 shadow-md transition-all duration-200 ease-in-out hover:scale-105 hover:bg-red-500 hover:text-white hover:shadow-lg"
              aria-label="Close modal"
              title="Close Modal"
            >
              <X
                size={20}
                className="transition-transform duration-200 group-hover:scale-110"
              />
            </button>
          </div> */
}
