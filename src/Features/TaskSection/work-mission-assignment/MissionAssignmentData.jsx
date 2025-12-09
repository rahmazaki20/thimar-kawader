/* eslint-disable react/prop-types */
/* eslint-disable no-unused-vars */
import { FileText, Save, Calendar, Type } from "lucide-react";
import FormInputCrud from "../../../shared/FormInput/FormInput";
import { useForm } from "react-hook-form";
import DetailItem from "../../../shared/DetailsItemAdd/DetailItem";
import { useState } from "react";
import { apiClient } from "../../../services/apiConfig";
import { toast } from "react-toastify";

export default function WorkAssignmentRequestData({
  closeModal,
  fetchfunction,
}) {
  const [taskType, setTaskType] = useState("");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [notes, setNotes] = useState("");
  const [loading, setLoading] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    formState: { errors },
  } = useForm();

  const onSubmit = async (data) => {
    setLoading(true);
    console.log("Form Data:", data);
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
      // request_type: "mission_request",
      // employee_id: employeeId,
      employee_id: 1,
      mission_type: data.taskType,
      mission_start: data.startDate,
      mission_end: data.endDate,
      mission_notes: data.notes,
    };
    try {
      const response = await apiClient(
        "/api/v1/create_data?model=mission.request ",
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
            icon={Type}
            label="معلومات المهمة"
            valueStyle={{
              icon: ["bg-blue-100", "text-blue-600"],
              line: "from-blue-300",
            }}
          />

          <div className="grid grid-cols-1 xl:grid-cols-1 gap-6">
            <FormInputCrud
              label="نوع المهمة"
              name="taskType"
              type="text"
              placeholder="اكتب نوع المهمة"
              register={register}
              rules={{ required: "هذا الحقل مطلوب" }}
              value={taskType}
              onChange={(e) => setTaskType(e.target.value)}
            />
          </div>
        </div>

        <div className="space-y-8 mb-6">
          <DetailItem
            icon={Calendar}
            label="التواريخ"
            valueStyle={{
              icon: ["bg-green-100", "text-green-600"],
              line: "from-green-200",
            }}
          />
          <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
            <FormInputCrud
              type="date"
              label="تاريخ البداية"
              name="startDate"
              register={register}
              rules={{ required: "هذا الحقل مطلوب" }}
              value={startDate}
              onChange={(e) => setStartDate(e.target.value)}
            />
            <FormInputCrud
              type="date"
              label="تاريخ النهاية"
              name="endDate"
              register={register}
              rules={{ required: "هذا الحقل مطلوب" }}
              value={endDate}
              onChange={(e) => setEndDate(e.target.value)}
            />
          </div>
        </div>
        <div className="space-y-8 mb-6">
          <DetailItem
            icon={FileText}
            label="التفاصيل والملاحظات"
            valueStyle={{
              icon: ["bg-orange-100", "text-orange-600"],
              line: "from-orange-200",
            }}
          />
          <div className="grid grid-cols-1 lg:grid-cols-1 gap-6">
            <FormInputCrud
              label="ملاحظات المهمة"
              name="notes"
              type="textarea"
              placeholder="اكتب تفاصيل المهمة والملاحظات... (مثل: تدريب موظفين جدد)"
              register={register}
              rules={{ required: "هذا الحقل مطلوب" }}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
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
