
// export default FormInputCrud;
/* eslint-disable react/prop-types */
import { ChevronDown, Info, Upload } from "lucide-react";
import { useRef } from "react";

function FormInputCrud({
  label,
  type = "text",
  register,
  name,
  rules,
  options,
  index,
  className = "",
  labelClassName = "",
  inputClassName = "",
  placeholder,
  error,
  onChange,
}) {
  const isSelect = type === "select";
  const isTextarea = type === "textarea";
  const isFile = type === "file";
  const fileInputRef = useRef(null);
  const handleClick = () => {
    fileInputRef.current?.click();
  };


  const renderOptions = () => {
    return options.map((option, index) => {
      return (
      <option
        key={option.value || index}
        value={option.value}
        className="bg-white py-2 text-gray-700 hover:bg-gray-50"
      >
        {option.label}
      </option>
      );
    });
  };

  const getInputHeight = () => {
    if (isTextarea) return "h-24";
    return "h-14";
  };

  const getInputClasses = () => {
    const baseClasses = `w-full bg-white border ${
      error
        ? "border-red-200 focus:border-red-400 focus:ring-red-100"
        : "border-gray-200 focus:border-gray-400 focus:ring-gray-100"
    } rounded-xl px-4 py-3 text-gray-700 placeholder-gray-400 shadow-sm transition-all duration-300 ease-in-out hover:border-gray-300 hover:shadow-md focus:outline-none focus:ring-4 focus:shadow-lg`;
    const heightClass = isTextarea ? "h-24" : "h-14";
    const resizeClass = isTextarea ? "resize-none" : "";
    return `${baseClasses} ${heightClass} ${resizeClass} ${inputClassName}`;
  };

  return (
    <div className={`group ${className}`}>
      {!isFile && (
        <label
          className={`mb-3 block text-sm font-medium text-gray-600 transition-colors duration-200 group-focus-within:text-gray-800 ${labelClassName}`}
        >
          {label}
        </label>
      )}

      <div className="relative">
        {isFile ? (
          <div className="bg-gradient-to-br from-indigo-50/50 to-purple-50/50 rounded-2xl  hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
            <div
              className={`border-2 border-dashed ${
                error
                  ? "border-red-300 hover:border-red-400 hover:bg-red-50"
                  : "border-gray-300 hover:border-indigo-400 hover:bg-indigo-50"
              } rounded-2xl p-6 text-center transition-all duration-300 cursor-pointer group mb-4`}
              onClick={handleClick}
            >
              <div
                className={`w-12 h-12 ${
                  error
                    ? "bg-red-100 group-hover:bg-red-100"
                    : "bg-gray-100 group-hover:bg-indigo-100"
                } rounded-2xl flex items-center justify-center mx-auto mb-3 transition-all duration-300`}
              >
                <Upload
                  className={`w-6 h-6 ${
                    error
                      ? "text-red-400 group-hover:text-red-500"
                      : "text-gray-400 group-hover:text-indigo-500"
                  }`}
                />
              </div>
              <p className="text-gray-600 font-medium mb-1 text-sm">
                {placeholder || "اسحب الملفات هنا أو انقر للاختيار"}
              </p>
            </div>
            <input
              ref={(e) => {
                register(name, rules).ref(e);
                fileInputRef.current = e;
              }}
              type="file"
              className="hidden"
              accept="*/*"
              onChange={(e) => {
                  if (onChange) onChange(e);
                }}
            />
          </div>
        ) : isSelect ? (
          <>
            <select
              className={`w-full bg-white border ${getInputHeight()}  ${
                error
                  ? "border-red-200 focus:border-red-400 focus:ring-red-100"
                  : "border-gray-200 focus:border-gray-400 focus:ring-gray-100"
              } appearance-none rounded-xl px-4 py-3  text-gray-700 shadow-sm transition-all duration-300 ease-in-out hover:border-gray-300 hover:shadow-md focus:outline-none focus:ring-4 focus:shadow-lg h-12 ${inputClassName}`}
              {...register(name, rules)}
            >
              <option value="" className="text-gray-400">
                {placeholder}
              </option>
              {renderOptions()}
            </select>
            <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-4">
              <ChevronDown className="h-6 w-6 text-gray-400 transition-colors duration-200 group-focus-within:text-gray-600" />
            </div>
          </>
        ) : isTextarea ? (
          <textarea
            className={getInputClasses()}
            {...register(name, rules)}
            placeholder={placeholder}
          />
        ) : (
          <input
            type={type}
            className={getInputClasses()}
            {...register(name, rules)}
            placeholder={placeholder}
          />
        )}
      </div>

      {error && (
        <div className="mt-2 flex gap-2 items-center animate-pulse">
          <Info className="h-4 w-4 text-red-400 flex-shrink-0" />
          <p className="text-sm text-red-500 leading-relaxed">
            {typeof error === "string" ? error : error?.message}
          </p>
        </div>
      )}
    </div>
  );
}
export default FormInputCrud;
