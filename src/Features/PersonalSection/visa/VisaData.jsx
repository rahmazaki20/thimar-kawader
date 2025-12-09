/* eslint-disable react/prop-types */
/* eslint-disable no-unused-vars */
import { Calendar, Plane, MessageSquare, Save } from "lucide-react";
import FormInputCrud from "../../../shared/FormInput/FormInput";
import { useForm } from "react-hook-form";
import DetailItem from "../../../shared/DetailsItemAdd/DetailItem";
import { apiClient } from "../../../services/apiConfig";
import { toast } from "react-toastify";
import { useState } from "react";

export default function VisaData({ closeModal, fetchfunction }) {
  const {
    register,
    handleSubmit,
    reset,
    setValue,
    formState: { errors },
  } = useForm();

  const selections = [
    { value: "exit_entry", label: " تاشيرة خروج و عودة" },
    { value: "multiple_exit_entry", label: " خروج و عودة متعدد" },
    { value: "final_exit", label: " خروج نهائي" },
  ];

  const [loading, setLoading] = useState(false);
  const onSubmit = async (data) => {
    setLoading(true);
    const start = new Date(data.startDate);
    const end = new Date(data.endDate);
    if (end < start) {
      toast.error("❌ تاريخ النهاية يجب أن يكون بعد تاريخ البداية");
      setLoading(false); 
      return;
    }
    console.log("Form Data:", data);

    const user = JSON.parse(localStorage.getItem("user"));
    const employeeId = user?.result?.user?.employee_id?.[0];

    const ApiData = {
      // request_type: "visa_request",
      // employee_id: employeeId,
      employee_id: 1,
      visa_type: data.visaType,
      visa_start_date: data.startDate,
      visa_end_date: data.endDate,
      visa_reason: data.reason,
    };

    try {
      const response = await apiClient(
        "/api/v1/create_data?model=visa.request ",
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
      if (response.status === 201) {
        console.log("✅ Success:", response);
        toast.success("تم حفظ الطلب بنجاح ✅");
        closeModal();
        fetchfunction();
      } else {
        console.error("❌ Error:", response);
        toast.error("حدث خطأ أثناء الحفظ");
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
            icon={Plane}
            label="معلومات التأشيرة"
            valueStyle={{
              icon: ["bg-blue-100", "text-blue-600"],
              line: "from-blue-300",
            }}
          />
          <div className="grid grid-cols-1 lg:grid-cols-1 gap-6">
            <FormInputCrud
              label="نوع التأشيرة"
              name="visaType"
              type="select"
              placeholder="اختر نوع التأشيرة"
              options={selections}
              register={register}
              rules={{ required: "هذا الحقل مطلوب" }}
            />
          </div>
        </div>

        <div className="space-y-8 mb-6">
          <DetailItem
            icon={Calendar}
            label="تواريخ السفر"
            valueStyle={{
              icon: ["bg-green-100", "text-green-600"],
              line: "from-green-200",
            }}
          />
          <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
            <FormInputCrud
              label="تاريخ البداية"
              name="startDate"
              type="date"
              register={register}
              rules={{ required: "هذا الحقل مطلوب" }}
            />
            <FormInputCrud
              label="تاريخ النهاية"
              name="endDate"
              type="date"
              register={register}
              rules={{ required: "هذا الحقل مطلوب" }}
            />
          </div>
        </div>

        <div className="space-y-8 mb-6">
          <DetailItem
            icon={MessageSquare}
            label="سبب السفر"
            valueStyle={{
              icon: ["bg-purple-100", "text-purple-600"],
              line: "from-purple-200",
            }}
          />
          <div className="grid grid-cols-1 lg:grid-cols-1 gap-6">
            <FormInputCrud
              label="سبب السفر"
              name="reason"
              type="textarea"
              placeholder="اكتب سبب السفر... (مثل: مؤتمر دولي، إجازة، زيارة عائلية)"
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
