/* eslint-disable react/prop-types */
/* eslint-disable no-unused-vars */
import {
  FileText,
  Save,
  Calendar,
  Type,
  CalendarDays,
  Paperclip,
} from "lucide-react";
import FormInputCrud from "../../../shared/FormInput/FormInput";
import { useForm } from "react-hook-form";
import DetailItem from "../../../shared/DetailsItemAdd/DetailItem";
import { apiClient } from "../../../services/apiConfig";
import { toast } from "react-toastify";
import { useState } from "react";

export default function OvertimeAssignmentData({ closeModal, fetchfunction }) {
  const {
    register,
    handleSubmit,
    reset,
    setValue,
    formState: { errors },
  } = useForm();

  function timeToFloat(tiem) {
    const [h, m] = tiem.split(":").map(Number);
    return parseFloat((h + m / 60).toFixed(4));
  }
  const [attachments, setAttachments] = useState(null);
  const [loading, setLoading] = useState(false);
  const toBase64 = (file) =>
    new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => resolve(reader.result);
      reader.onerror = (error) => reject(error);
  });

  const onSubmit = async (data) => {
    setLoading(true);
    console.log("Form Data:", data);

    const user = JSON.parse(localStorage.getItem("user"));
    const employeeId = user?.result?.user?.employee_id?.[0];

  console.log("Base64 Attachment:", attachments);

    const fileToBase64Object = async (file) => {
        const base64Data = await toBase64(file);
        return base64Data.split(",")[1]
      };

      
    const i = await fileToBase64Object(attachments);
    const ApiData = {
      // request_type: "overtime_assignment",
      // employee_id: employeeId,
      employee_id: 1,
      overtime_type: data.overtimeType,
      overtime_assign_time_from: timeToFloat(data.overtimeTime),
      overtime_assign_time_to: timeToFloat(data.overtimeTimeTo),
      overtime_assign_hours: data.overtimeHours,
      overtime_days_text: data.overtimeDays,
      overtime_assignment_notes: data.notes,
      overtime_assignment_file: i,
    };

    try {
      const response = await apiClient(
        "/api/v1/create_data?model=overtime.assignment",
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
            label="معلومات الإضافي"
            valueStyle={{
              icon: ["bg-blue-100", "text-blue-600"],
              line: "from-blue-300",
            }}
          />
          <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
            <FormInputCrud
              label="نوع الإضافي"
              name="overtimeType"
              type="text"
              placeholder="مثال: عمل مكتبي"
              register={register}
              rules={{ required: "هذا الحقل مطلوب" }}
            />
            <FormInputCrud
              label="وقت الإضافي(من)"
              name="overtimeTime"
              type="time"
              placeholder=" "
              register={register}
              rules={{ required: "هذا الحقل مطلوب" }}
            />
            <FormInputCrud
              label="(الي)وقت الإضافي"
              name="overtimeTimeTo"
              type="time"
              placeholder=" "
              register={register}
              rules={{ required: "هذا الحقل مطلوب" }}
            />
          </div>
        </div>

        <div className="space-y-8 mb-6">
          <DetailItem
            icon={Calendar}
            label="ساعات وأيام الإضافي"
            valueStyle={{
              icon: ["bg-green-100", "text-green-600"],
              line: "from-green-200",
            }}
          />
          <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
            <FormInputCrud
              type="number"
              label=" ساعات العمل الاضافي"
              name="overtimeHours"
              placeholder="أدخل عدد الساعات"
              register={register}
              rules={{
                required: "هذا الحقل مطلوب",
                min: { value: 1, message: "يجب أن يكون العدد أكبر من 0" },
              }}
            />
            <FormInputCrud
              type="number"
              label="عدد أيام الإضافي"
              name="overtimeDays"
              placeholder="أدخل عدد الأيام"
              register={register}
              rules={{
                required: "هذا الحقل مطلوب",
                min: { value: 1, message: "يجب أن يكون العدد أكبر من 0" },
              }}
            />
          </div>
        </div>

        <div className="space-y-8 mb-6">
          <DetailItem
            icon={FileText}
            label="الملاحظات "
            valueStyle={{
              icon: ["bg-orange-100", "text-orange-600"],
              line: "from-orange-200",
            }}
          />
          <FormInputCrud
            label="الملاحظات"
            name="notes"
            type="textarea"
            placeholder="مثال: إعداد تقارير شهرية"
            register={register}
          />
        </div>
        <div className="space-y-8 mb-6">
          <DetailItem
            icon={Paperclip}
            label="المرفقات"
            valueStyle={{
              icon: ["bg-purple-100", "text-purple-600"],
              line: "from-purple-200",
            }}
          />
                    <div className="grid grid-cols-1 lg:grid-cols-1 gap-6">
          <FormInputCrud
            name="attachments"
            type="file"
            placeholder="ارفق الإيصالات أو المستندات"
            register={register}
            onChange={(e) => setAttachments(e.target.files[0])}
          />
        {attachments && (
    <p className="text-sm text-gray-600 bg-gray-50 px-3 py-2 rounded-md border border-gray-200">
      <Paperclip className="inline w-4 h-4 text-purple-500 m-1" />
      <span>{attachments.name}</span>
    </p>
  )}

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
