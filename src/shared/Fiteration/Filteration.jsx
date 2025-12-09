/* eslint-disable react/prop-types */
import { Plus, Search, X } from "lucide-react";
const Filteration = ({
  config,
  filters,
  updateFilter,
  getUniqueValues,
  onAddNew,
  clearFilters,
  hasActiveFilters,
  title,
}) => {
  const renderFilter = (filterConfig) => {
    const value = filters[filterConfig.key] || "";
    switch (filterConfig.type) {
      case "search":
        return (
          <div
            key={filterConfig.key}
            className={filterConfig.className || "flex-1"}
          >
            <div className="relative">
              <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-3">
                <Search size={18} className="text-gray-400" />
              </div>
              <input
                type="text"
                placeholder={filterConfig.placeholder}
                value={value}
                onChange={(e) => updateFilter(filterConfig.key, e.target.value)}
                className="block w-full rounded-xl border border-gray-200 py-3 pr-12 pl-4 text-sm placeholder:text-gray-400 focus:border-blue-400 focus:ring-4 focus:ring-blue-50 transition-all duration-200 bg-gray-50/50 hover:bg-white"
                dir="rtl"
              />
              {value && (
                <button
                  onClick={() => updateFilter(filterConfig.key, "")}
                  className="absolute inset-y-0 left-0 flex items-center pl-3 hover:bg-gray-100 rounded-l-xl transition-colors"
                >
                  <X size={16} className="text-gray-400 hover:text-gray-600" />
                </button>
              )}
            </div>
          </div>
        );

      case "select":
        return (
          <div
            key={filterConfig.key}
            className={filterConfig.className || "lg:w-52"}
          >
            <div className="relative">
              <select
                value={value}
                onChange={(e) => updateFilter(filterConfig.key, e.target.value)}
                className="block w-full rounded-xl border border-gray-200 px-4 py-3 pr-10 text-sm focus:border-blue-400 focus:ring-4 focus:ring-blue-50 transition-all duration-200 bg-gray-50/50 hover:bg-white cursor-pointer appearance-none"
                dir="rtl"
                style={{
                  backgroundImage: `url("data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 20 20'%3e%3cpath stroke='%236b7280' stroke-linecap='round' stroke-linejoin='round' stroke-width='1.5' d='m6 8 4 4 4-4'/%3e%3c/svg%3e")`,
                  backgroundPosition: "left 12px center",
                  backgroundRepeat: "no-repeat",
                  backgroundSize: "16px",
                }}
              >
                <option value="" className="text-gray-500 italic">
                  {filterConfig.placeholder}
                </option>
                {getUniqueValues(filterConfig.key).map((option) => (
                  <option
                    key={option}
                    value={option}
                    className="text-gray-800 font-medium py-2 hover:bg-blue-50"
                  >
                    {filterConfig.formatOption
                      ? filterConfig.formatOption(option)
                      : option}
                  </option>
                ))}
                {/* {getUniqueValues(filterConfig.key).map((option, idx) => (
  <option
    key={`${filterConfig.key}-${option}-${idx}`}
    value={option}
    className="text-gray-800 font-medium py-2 hover:bg-blue-50"
  >
    {filterConfig.formatOption
      ? filterConfig.formatOption(option)
      : option}
  </option> */}
{/* ))} */}

              </select>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="bg-[#548ea4] rounded-b-2xl  flex justify-between items-center    border-gray-100 p-3 mb-8">
      <div className=" gap-4 mb-6">
        <div>
          <h2 className="text-xl font-bold text-gray-100 mb-1 mr-16">
            {title?.headerTitle}
          </h2>
          {/* <p className="text-sm text-gray-200">{title?.subheader}</p> */}
        </div>
      
      </div>
      <div className="  flex justify-start gap-6">
        
        {config?.filters.map(renderFilter)}

        {hasActiveFilters && (
          <div>
            <button
              onClick={clearFilters}
              className="lg:w-auto px-4 py-3 bg-gray-100 hover:bg-gray-200 text-gray-600 hover:text-gray-800 rounded-xl border border-gray-200 transition-all duration-200 text-sm font-medium flex items-center justify-center gap-2"
            >
              <X className="w-4 h-4" />
              مسح الفلاتر
            </button>
          </div>
        )}
          <button
          onClick={onAddNew.onClick}
          className="bg-gradient-to-r from-[#558596] to-[#4B7F93] hover:from-[#294550] border border-white hover:to-[#294550] text-white px-6 py-3 rounded-xl flex items-center gap-2 font-bold transition-all duration-200 shadow-md hover:shadow-lg transform hover:-translate-y-0.5 whitespace-nowrap"
        >
          <Plus className="w-5 h-5" />
          {onAddNew.title}
        </button>
      </div>
      

    </div>
  );
};

export default Filteration;
