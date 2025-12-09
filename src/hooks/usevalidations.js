// أسماء الحقول بالعربية
const FIELD_NAMES_ARABIC = {
  Email: "البريد الإلكتروني",
  Password: "كلمة المرور",
  "User Name": "اسم المستخدم",
  "Confirm Password": "تأكيد كلمة المرور",
  "Phone Number": "رقم الهاتف",
  Country: "الدولة",
  OTP: "رمز التحقق",
};
const getArabicFieldName = (fieldName) =>
  FIELD_NAMES_ARABIC[fieldName] || fieldName;

export const getRequiredMessage = (fieldName) =>
  `${getArabicFieldName(fieldName)} مطلوب`;

export const getValidationRules = (watch) => ({
  email: {
    required: getRequiredMessage("Email"),
    pattern: {
      // value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
      message: "تنسيق البريد الإلكتروني غير صحيح",
    },
  },

  password: {
    required: getRequiredMessage("Password"),
    minLength: {
      value: 2,
      message: "كلمة المرور يجب أن تكون 8 أحرف على الأقل",
    },
    pattern: {
      // value:
      //   /^(?=.*[a-z])$/,
      message:
        "كلمة المرور يجب أن تحتوي على حرف كبير وحرف صغير ورقم ورمز خاص على الأقل",
    },
  },

  userName: {
    required: getRequiredMessage("User Name"),
    minLength: {
      value: 3,
      message: "اسم المستخدم يجب أن يكون 3 أحرف على الأقل",
    },
    maxLength: {
      value: 20,
      message: "اسم المستخدم لا يجب أن يزيد عن 20 حرف",
    },
    pattern: {
      value: /^[a-zA-Z0-9_]+$/,
      message: "اسم المستخدم يجب أن يحتوي على أحرف وأرقام وشرطة سفلية فقط",
    },
  },

  confirmPassword: {
    required: getRequiredMessage("Confirm Password"),
    validate: (value) =>
      value === watch("password") || "كلمة المرور غير متطابقة",
  },

  confirmNewPassword: {
    required: getRequiredMessage("Confirm Password"),
    validate: (value) =>
      value === watch("newPassword") || "كلمة المرور غير متطابقة",
  },

  phoneNumber: {
    required: getRequiredMessage("Phone Number"),
    pattern: {
      value: /^[0-9]{10,15}$/,
      message: "رقم الهاتف يجب أن يكون بين 10 و 15 رقم",
    },
  },

  country: {
    required: getRequiredMessage("Country"),
    minLength: {
      value: 2,
      message: "اسم الدولة يجب أن يكون حرفين على الأقل",
    },
  },

  OTP: {
    required: getRequiredMessage("OTP"),
    pattern: {
      value: /^[0-9]{4,6}$/,
      message: "رمز التحقق يجب أن يكون من 4 إلى 6 أرقام",
    },
  },
});
