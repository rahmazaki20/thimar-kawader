/* eslint-disable react/prop-types */
import { useState, useMemo } from "react";
import { useFormContext } from "react-hook-form";
import {
  CreditCard,
  Mail,
  Lock,
  User,
  Phone,
  EyeOff,
  Eye,
  Globe,
} from "lucide-react";

const FIELD_ICONS = {
  text: User,
  email: Mail,
  password: Lock,
  tel: Phone,
  country: Globe,
  number: CreditCard,
};
const ARABIC_LABELS = {
  text: "اسم المستخدم",
  email: "البريد الإلكتروني",
  password: "كلمة المرور",
  confirmPassword: "تأكيد كلمة المرور",
  tel: "رقم الهاتف",
};
// const ARABIC_PLACEHOLDERS = {
//   userName: "أدخل اسم المستخدم",
//   email: "أدخل البريد الإلكتروني",
//   password: "أدخل كلمة المرور",
//   confirmPassword: "أعد إدخال كلمة المرور",
//   phoneNumber: "أدخل رقم الهاتف",
//   country: "اختر الدولة",
//   firstName: "أدخل الاسم الأول",
//   lastName: "أدخل اسم العائلة",
//   fullName: "أدخل الاسم الكامل",
//   seed: "أدخل الرقم التسلسلي",
// };
export default function FormInput({
  name,
  type = "text",
  rules,
  placeholder,
  disabled = false,
  label,
}) {
  const {
    register,
    formState: { errors },
  } = useFormContext();

  const [showPassword, setShowPassword] = useState(false);
  const [isFocused, setIsFocused] = useState(false);
  const IconComponent = useMemo(() => FIELD_ICONS[type] || Lock, [type]);
  const togglePasswordVisibility = () => {
    setShowPassword((prev) => !prev);
  };
  const isPasswordField = type === "password";
  const inputType = isPasswordField && showPassword ? "text" : type;
  const hasError = !!errors[name];
  const displayLabel = label || ARABIC_LABELS[type];
  const displayPlaceholder = placeholder || `أدخل ${displayLabel}`;
  return (
    <div className="mb-6">
      <label
        htmlFor={name}
        className="block text-sm font-semibold text-gray-700 mb-4        text-right"
      >
        {displayLabel}
      </label>
      <div
        className={`
        relative flex rounded-xl overflow-hidden shadow-sm transition-all duration-200
        ${
          hasError
            ? "ring-2 ring-red-200 shadow-red-100"
            : isFocused
            ? "ring-2 ring-gray-300 shadow-md"
            : "ring-1 ring-gray-200 hover:ring-gray-300"
        }
        ${disabled ? "opacity-60" : ""}
      `}
      >
        <div
          className={`
          flex items-center justify-center px-4 transition-colors duration-200
          ${hasError ? "bg-red-50" : isFocused ? "bg-gray-100" : "bg-white"}
        `}
        >
          <IconComponent
            size={20}
            className={`
              transition-colors duration-200
              ${
                hasError
                  ? "text-red-400"
                  : isFocused
                  ? "text-gray-600"
                  : "text-gray-400"
              }
            `}
          />
        </div>
        <input
          id={name}
          type={inputType}
          placeholder={displayPlaceholder}
          disabled={disabled}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          {...register(name, rules)}
          className={`
            flex-1 px-4 py-3 bg-white border-0 
            placeholder-gray-400 text-gray-700 font-medium
            focus:outline-none transition-all duration-200
            disabled:bg-gray-50 disabled:text-gray-400 disabled:cursor-not-allowed
            ${hasError ? "bg-red-50/50" : ""}
          `}
        />
        {isPasswordField && (
          <button
            type="button"
            onClick={togglePasswordVisibility}
            className={`
              flex items-center justify-center px-4 transition-all duration-200
              hover:bg-gray-50 focus:outline-none focus:bg-gray-100
              ${
                hasError
                  ? "bg-red-50 hover:bg-red-100"
                  : isFocused
                  ? "bg-gray-100"
                  : "bg-white"
              }
            `}
            aria-label={showPassword ? "Hide password" : "Show password"}
          >
            {showPassword ? (
              <Eye
                size={20}
                className={`
                  transition-colors duration-200
                  ${
                    hasError
                      ? "text-red-400"
                      : "text-gray-500 hover:text-gray-700"
                  }
                `}
              />
            ) : (
              <EyeOff
                size={20}
                className={`
                  transition-colors duration-200
                  ${
                    hasError
                      ? "text-red-400"
                      : "text-gray-500 hover:text-gray-700"
                  }
                `}
              />
            )}
          </button>
        )}
      </div>
      {hasError && (
        <div className="mt-2 flex items-center gap-2">
          <div className="w-1 h-1 bg-red-400 rounded-full"></div>
          <p className="text-sm text-red-600 font-medium">
            {errors[name]?.message}
          </p>
        </div>
      )}
    </div>
  );
}
