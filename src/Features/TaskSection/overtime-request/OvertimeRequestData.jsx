/* eslint-disable react/prop-types */
/* eslint-disable no-unused-vars */
import { FileText, Save, Calendar, Type, CalendarDays } from "lucide-react";
import FormInputCrud from "../../../shared/FormInput/FormInput";
import { useForm } from "react-hook-form";
import DetailItem from "../../../shared/DetailsItemAdd/DetailItem";
import { apiClient } from "../../../services/apiConfig";
import { toast } from "react-toastify";
import { useState } from "react";
import { Paperclip } from "lucide-react";
export default function OvertimeRequestData({ closeModal, fetchfunction }) {
  const {
    register,
    handleSubmit,
    reset,
    setValue,
    formState: { errors },
  } = useForm();
  const [attachments, setAttachments] = useState(null);
  const officialAssignmentOptions = [
    { value: "yes", label: "  نعم" },
    { value: "no", label: " لا" },
  ];

  const toBase64 = (file) =>
    new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => resolve(reader.result);
      reader.onerror = (error) => reject(error);
  });
  const [loading, setLoading] = useState(false);
  const onSubmit = async (data) => {
    setLoading(true);
    console.log("Form Data:", data);

    const user = JSON.parse(localStorage.getItem("user"));
    const employeeId = user?.result?.user?.employee_id?.[0];

  console.log("Base64 Attachment:", attachments);

    function timeToFloat(tiem) {
      const [h, m] = tiem.split(":").map(Number);
      return parseFloat((h + m / 60).toFixed(4));
    }

    const fileToBase64Object = async (file) => {
        const base64Data = await toBase64(file);
        return base64Data.split(",")[1]
      };

      
    const i = await fileToBase64Object(attachments);
    const ApiData = {
      // request_type: "overtime_request",
      // employee_id: employeeId,
      employee_id: 1,
      overtime_date: data.overtimeDate,
      overtime_time_from: timeToFloat(data.overtimeTime),
      overtime_time_to: timeToFloat(data.overtimeTimeTo),
      overtime_hours: data.overtimeHours,
      overtime_days: data.overtimeDays,
      is_official_assignment: data.officialAssignment,
      overtime_file: i,
    };

    console.log(ApiData);
    try {
      const response = await apiClient(
        "/api/v1/create_data?model=overtime.request",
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
        toast.success("تم حفظ  الطلب بنجاح ✅");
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
              label="تاريخ الإضافي"
              name="overtimeDate"
              type="date"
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
              label="عدد ساعات الإضافي"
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
            label="التكليف الرسمي والمرفقات"
            valueStyle={{
              icon: ["bg-orange-100", "text-orange-600"],
              line: "from-orange-200",
            }}
          />
          <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
            <FormInputCrud
              label="التكليف الرسمي"
              name="officialAssignment"
              placeholder={"اختر"}
              type="select"
              options={officialAssignmentOptions}
              register={register}
              rules={{ required: "هذا الحقل مطلوب" }}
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
    <p className="text-sm text-gray-700 bg-gray-50 px-3 py-2 rounded-md border border-gray-200 mt-2 flex items-center gap-2">
      <Paperclip className="w-4 h-4 text-purple-500" />
      <span>{attachments.name}</span>
    </p>
  )}
            </div>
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
