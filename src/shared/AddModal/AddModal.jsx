/* eslint-disable react/prop-types */
import { X } from "lucide-react";
import { useRef } from "react";

export default function AddModal({
  isOpen,
  closeModal,
  header,
  size = "md",
  children,
}) {
  const modalRef = useRef(null);
  if (!isOpen) return null;
  const handleOutsideClick = (event) => {
    if (modalRef.current && !modalRef.current.contains(event.target)) {
      closeModal();
    }
  };
  const sizeClasses = {
    sm: "max-w-md",
    md: "max-w-lg",
    lg: "max-w-2xl",
    xl: "max-w-4xl",
    full: "max-w-full mx-4",
  };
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
          <div className="overflow-hidden rounded-xl bg-white shadow-2xl">
            <div className="flex items-center justify-between border-b border-gray-200 bg-gradient-to-r from-gray-50 to-gray-100 px-6 py-4">
              <h2 className="text-2xl font-bold tracking-tight text-gray-800">
                {header}
              </h2>
              <div className="flex items-center space-x-2">
                <button
                  onClick={closeModal}
                  className="group flex h-12 w-12 transform items-center justify-center rounded-lg bg-red-500 text-white shadow-lg transition-all duration-200 ease-in-out hover:scale-105 hover:bg-red-600 hover:shadow-xl"
                  title="Close Modal"
                >
                  <X className="text-lg transition-transform duration-200 group-hover:scale-110" />
                </button>
              </div>
            </div>
            <div className="bg-white">
              <div className="custom-scrollbar max-h-[calc(90vh-80px)] overflow-y-auto ">
                {children}
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
/* eslint-disable react/prop-types */
// import { X } from "lucide-react";
// import { useRef } from "react";

// export default function AddModal({
//   isOpen,
//   closeModal,
//   header,
//   size = "md",
//   children,
// }) {
//   const modalRef = useRef(null);

//   if (!isOpen) return null;

//   const handleOutsideClick = (event) => {
//     if (modalRef.current && !modalRef.current.contains(event.target)) {
//       closeModal();
//     }
//   };

//   const sizeClasses = {
//     sm: "max-w-md",
//     md: "max-w-lg",
//     lg: "max-w-2xl",
//     xl: "max-w-4xl",
//     full: "max-w-full mx-4",
//   };

//   return (
//     <>
//       <div
//         className="animate-fadeIn fixed inset-0 z-50 flex items-center justify-center bg-slate-900/70 p-4 backdrop-blur-md"
//         onClick={handleOutsideClick}
//         role="dialog"
//         aria-modal="true"
//         aria-labelledby="modal-title"
//       >
//         <div
//           ref={modalRef}
//           className={`${sizeClasses[size]} animate-slideIn max-h-[92vh] w-full transform overflow-hidden rounded-2xl bg-white/95 shadow-2xl backdrop-blur-sm transition-all duration-300 ease-out border border-slate-200/50`}
//         >
//           {/* Header Section */}
//           <div className="flex items-center justify-between border-b border-slate-200/60 bg-gradient-to-r from-slate-50/80 to-slate-100/60 px-6 py-4 backdrop-blur-sm">
//             <h2
//               id="modal-title"
//               className="text-xl font-semibold tracking-tight text-slate-800 leading-tight"
//             >
//               {header}
//             </h2>
//             <button
//               onClick={closeModal}
//               className="group flex h-10 w-10 transform items-center justify-center rounded-full bg-slate-100 text-slate-600 shadow-sm transition-all duration-200 ease-in-out hover:scale-110 hover:bg-slate-200 hover:text-slate-800 hover:shadow-md focus:outline-none focus:ring-2 focus:ring-slate-400/50 focus:ring-offset-2"
//               title="إغلاق"
//               aria-label="إغلاق النافذة"
//             >
//               <X className="h-5 w-5 transition-transform duration-200 group-hover:scale-110" />
//             </button>
//           </div>
//           {/* Content Section */}
//           <div className="bg-white/90 backdrop-blur-sm">
//             <div className="custom-scrollbar max-h-[calc(92vh-88px)] overflow-y-auto scrollbar-thin scrollbar-track-slate-100 scrollbar-thumb-slate-300 hover:scrollbar-thumb-slate-400">
//               {children}
//             </div>
//           </div>
//         </div>
//       </div>
//     </>
//   );
// }
