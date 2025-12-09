/* eslint-disable react/prop-types */
import { ChevronLeft, ChevronRight } from "lucide-react";
export default function Pagination({
  total,
  currentOffset,
  setCurrentOffset,
  limit = 10,
  count,
  currentPage,
}) {
  const totalPages = Math.ceil(total / limit);
  const activePage = currentPage;

  if (totalPages <= 1) {
    return null;
  }

  const startIndex = currentOffset + 1;
  const endIndex = Math.min(currentOffset + limit, total);

  const goToPage = (page) => {
    const validPage = Math.max(1, Math.min(page, totalPages));
    const newOffset = (validPage - 1) * limit;
    setCurrentOffset(newOffset);
  };

  const goToOffset = (offset) => {
    const validOffset = Math.max(0, Math.min(offset, (totalPages - 1) * limit));
    setCurrentOffset(validOffset);
  };

  const getVisiblePages = () => {
    // تقليل النطاق للشاشات الصغيرة
    const delta = window.innerWidth < 640 ? 1 : 2;
    const range = [];
    const rangeWithDots = [];

    for (
      let i = Math.max(2, activePage - delta);
      i <= Math.min(totalPages - 1, activePage + delta);
      i++
    ) {
      range.push(i);
    }

    if (activePage - delta > 2) {
      rangeWithDots.push(1, "...");
    } else {
      rangeWithDots.push(1);
    }

    rangeWithDots.push(...range);

    if (activePage + delta < totalPages - 1) {
      rangeWithDots.push("...", totalPages);
    } else if (totalPages > 1) {
      rangeWithDots.push(totalPages);
    }
    return rangeWithDots;
  };
  return (
    <div className="my-4 sm:my-6 flex flex-col items-center gap-4 sm:gap-6 px-2 sm:px-0">
      {/* Info Section */}
      <div className="flex flex-col items-center gap-2 w-full max-w-sm">
        <div className="text-xs sm:text-sm font-medium text-gray-700 bg-white/80 px-3 sm:px-4 py-2 rounded-xl ring-1 ring-gray-200/50 backdrop-blur-sm text-center w-full">
          عرض {startIndex.toLocaleString("ar-EG")}-
          {endIndex.toLocaleString("ar-EG")} من {total.toLocaleString("ar-EG")}{" "}
          عنصر
          {count && (
            <span className="block sm:inline">
              {" "}
              ({count.toLocaleString("ar-EG")} في هذه الصفحة)
            </span>
          )}
        </div>
        <div className="text-xs text-gray-500 bg-gray-50/80 px-3 py-1 rounded-lg">
          الصفحة {activePage.toLocaleString("ar-EG")} من{" "}
          {totalPages.toLocaleString("ar-EG")}
        </div>
      </div>
      {/* Pagination Controls */}
      <div className="flex items-center gap-1 sm:gap-2 overflow-x-auto pb-2 w-full justify-center">
        <div className="flex items-center gap-1 sm:gap-2 min-w-fit">
          {/* First Button */}
          <button
            onClick={() => goToOffset(0)}
            disabled={currentOffset === 0}
            className=" hidden md:flex group items-center gap-1 sm:gap-2 rounded-xl sm:rounded-2xl border-0 bg-white px-2 sm:px-4 py-2 text-xs sm:text-sm font-medium text-gray-700 transition-all duration-300 hover:bg-gray-50 hover:shadow-md disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:shadow-none ring-1 ring-gray-200/50 hover:ring-gray-300/70 transform hover:scale-105 active:scale-95 disabled:transform-none shadow-sm whitespace-nowrap"
          >
            <div className="w-1 h-1 sm:w-1.5 sm:h-1.5 bg-gray-400 rounded-full group-hover:bg-gray-600 transition-colors duration-200" />
            <span>الأولى</span>
          </button>
          {/* Previous Button */}
          <button
            onClick={() => goToOffset(currentOffset - limit)}
            disabled={currentOffset === 0}
            className="group rounded-xl sm:rounded-2xl border-0 bg-white p-2 sm:p-3 transition-all duration-300 hover:bg-gray-50 hover:shadow-md disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:shadow-none ring-1 ring-gray-200/50 hover:ring-gray-300/70 transform hover:scale-105 active:scale-95 disabled:transform-none shadow-sm"
            title="الصفحة السابقة"
          >
            <ChevronRight
              size={window.innerWidth < 640 ? 16 : 18}
              className="text-gray-500 group-hover:text-gray-700 transition-colors duration-200"
            />
          </button>
          {/* Page Numbers */}
          <div className="flex items-center gap-1 sm:gap-2">
            {getVisiblePages().map((page, index) =>
              page === "..." ? (
                <span
                  key={`dots-${index}`}
                  className="px-2 sm:px-3 py-2 text-gray-400 font-medium text-xs sm:text-sm"
                >
                  ...
                </span>
              ) : (
                <button
                  key={page}
                  onClick={() => typeof page === "number" && goToPage(page)}
                  className={`
                    min-w-[36px] sm:min-w-[44px] h-9 sm:h-11 rounded-xl sm:rounded-2xl font-semibold transition-all duration-300 transform hover:scale-105 active:scale-95 shadow-sm text-xs sm:text-sm
                    ${
                      activePage === page
                        ? "bg-gradient-to-r from-gray-700 to-gray-800 text-white shadow-lg ring-2 sm:ring-4 ring-gray-300/30 hover:from-gray-800 hover:to-gray-900"
                        : "bg-white text-gray-700 hover:bg-gray-50 hover:shadow-md ring-1 ring-gray-200/50 hover:ring-gray-300/70"
                    }
                  `}
                >
                  {typeof page === "number"
                    ? page.toLocaleString("ar-EG")
                    : page}
                </button>
              )
            )}
          </div>
          {/* Next Button */}
          <button
            onClick={() => goToOffset(currentOffset + limit)}
            disabled={currentOffset + limit >= total}
            className="group rounded-xl sm:rounded-2xl border-0 bg-white p-2 sm:p-3 transition-all duration-300 hover:bg-gray-50 hover:shadow-md disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:shadow-none ring-1 ring-gray-200/50 hover:ring-gray-300/70 transform hover:scale-105 active:scale-95 disabled:transform-none shadow-sm"
            title="الصفحة التالية"
          >
            <ChevronLeft
              size={window.innerWidth < 640 ? 16 : 18}
              className="text-gray-500 group-hover:text-gray-700 transition-colors duration-200"
            />
          </button>
          {/* Last Button */}
          <button
            onClick={() => goToOffset((totalPages - 1) * limit)}
            disabled={currentOffset + limit >= total}
            className=" hidden md:flex  group items-center gap-1 sm:gap-2 rounded-xl sm:rounded-2xl border-0 bg-white px-2 sm:px-4 py-2 text-xs sm:text-sm font-medium text-gray-700 transition-all duration-300 hover:bg-gray-50 hover:shadow-md disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:shadow-none ring-1 ring-gray-200/50 hover:ring-gray-300/70 transform hover:scale-105 active:scale-95 disabled:transform-none shadow-sm whitespace-nowrap"
          >
            <span>الأخيرة</span>
            <div className="w-1 h-1 sm:w-1.5 sm:h-1.5 bg-gray-400 rounded-full group-hover:bg-gray-600 transition-colors duration-200"></div>
          </button>
        </div>
      </div>
    </div>
  );
}
