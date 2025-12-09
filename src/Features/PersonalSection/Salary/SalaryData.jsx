/* eslint-disable react/prop-types */
/* eslint-disable no-unused-vars */
import { User, FileText, Globe, MessageSquare, Save } from "lucide-react";
import FormInputCrud from "../../../shared/FormInput/FormInput";
import { useForm } from "react-hook-form";
import DetailItem from "../../../shared/DetailsItemAdd/DetailItem";
import { apiClient } from "../../../services/apiConfig";
import { toast } from "react-toastify";
import { useState } from "react";

export default function SalaryData({ closeModal, fetchfunction }) {
  const {
    register,
    handleSubmit,
    reset,
    setValue,
    formState: { errors },
  } = useForm();

  const lang = [
    { value: "ar", label: " العربية" },
    { value: "en", label: " الانجليزية" },
  ];
  const [loading, setLoading] = useState(false);
  const onSubmit = async (data) => {
    setLoading(true);
    console.log("Form Data:", data);

    const user = JSON.parse(localStorage.getItem("user"));
    const employeeId = user?.result?.user?.employee_id?.[0];

    const ApiData = {
      // request_type: "salary_certificate_request",
      // employee_id: employeeId,
      employee_id: 1,
      salary_certificate_entity: data.recipient,
      salary_certificate_purpose: data.purpose,
      salary_certificate_language: data.language,
      salary_certificate_notes: data.notes,
    };

    try {
      const response = await apiClient(
        "/api/v1/create_data?model=salary.certificate.request",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify(ApiData),
        }
      );

      setLoading(false); 
      if (response.status === 200 || response.status === 201) {
        toast.success("تم الحفظ بنجاح ✅");
        await fetchfunction();
        closeModal();
      } else {
        console.error("❌ Error:", response);
        toast.error("خطأ أثناء الحفظ");
      }
    } catch (error) {
      console.error("⚠️ Fetch Error:", error);
      toast.error("تعذر الاتصال بالخادم");
    }
  };

  return (
    <div className="p-8 space-y-10">
      <form onSubmit={handleSubmit(onSubmit)}>
        <div className="space-y-8 mb-6">
          <DetailItem
            icon={User}
            label="الجهة الموجهة لها الخطاب"
            valueStyle={{
              icon: ["bg-blue-100", "text-blue-600"],
              line: "from-blue-300",
            }}
          />
          <div className="grid grid-cols-1 lg:grid-cols-1 gap-6">
            <FormInputCrud
              label="الجهة الموجهة لها الخطاب"
              name="recipient"
              type="text"
              placeholder="اكتب الجهة الموجهة لها الخطاب... (مثل: وزارة العمل)"
              register={register}
              rules={{ required: "هذا الحقل مطلوب" }}
            />
          </div>
        </div>

        <div className="space-y-8 mb-6">
          <DetailItem
            icon={FileText}
            label="الغرض من الخطاب"
            valueStyle={{
              icon: ["bg-green-100", "text-green-600"],
              line: "from-green-200",
            }}
          />
          <div className="grid grid-cols-1 lg:grid-cols-1 gap-6">
            <FormInputCrud
              label="الغرض من الخطاب"
              name="purpose"
              type="text"
              placeholder="اكتب الغرض من الخطاب... (مثل: طلب تجديد رخصة الشركة)"
              register={register}
              rules={{ required: "هذا الحقل مطلوب" }}
            />
          </div>
        </div>

        <div className="space-y-8 mb-6">
          <DetailItem
            icon={Globe}
            label="لغة الخطاب المطلوبة"
            valueStyle={{
              icon: ["bg-orange-100", "text-orange-600"],
              line: "from-orange-200",
            }}
          />
          <div className="grid grid-cols-1 lg:grid-cols-1 gap-6">
            <FormInputCrud
              label="لغة الخطاب المطلوبة"
              name="language"
              type="select"
              placeholder="اختر لغة الخطاب المطلوبة"
              options={lang}
              register={register}
              rules={{ required: "هذا الحقل مطلوب" }}
            />
          </div>
        </div>

        <div className="space-y-8 mb-6">
          <DetailItem
            icon={MessageSquare}
            label="الملاحظات"
            valueStyle={{
              icon: ["bg-purple-100", "text-purple-600"],
              line: "from-purple-200",
            }}
          />
          <div className="grid grid-cols-1 lg:grid-cols-1 gap-6">
            <FormInputCrud
              label="الملاحظات"
              name="notes"
              type="text"
              placeholder="اكتب الملاحظات... (مثل: يُفضل تسليم الخطاب يدويًا)"
              register={register}
              rules={{ required: "هذا الحقل مطلوب" }}
            />
          </div>
        </div>

        <div className="flex justify-between gap-4">
          <button
          type="submit"
          disabled={loading}
          className={`px-8 py-4 rounded-2xl font-semibold flex items-center gap-3 transition-all duration-200 shadow-lg hover:shadow-xl 
            ${loading
              ? "bg-gray-400 cursor-not-allowed"
              : "bg-gradient-to-r from-green-500 via-green-600 to-green-600 text-white hover:-translate-y-1"
            }`}
        >
          {loading ? (
            <span className="animate-pulse">جاري الحفظ...</span>
          ) : (
            <>
              <Save className="w-5 h-5" />
              حفظ
            </>
          )}
        </button>
          <button
            type="button"
            onClick={closeModal}
            className="px-8 py-4 border-2 border-gray-300 text-gray-700 rounded-2xl hover:bg-gray-100 hover:border-gray-400 transition-all duration-200 font-semibold hover:-translate-y-1 hover:shadow-lg"
          >
            إلغاء
          </button>
        </div>
      </form>
    </div>
  );
}
