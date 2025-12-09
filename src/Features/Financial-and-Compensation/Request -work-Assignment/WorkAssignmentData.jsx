/* eslint-disable react/prop-types */
/* eslint-disable no-unused-vars */
import {
  FileText,
  Save,
  DollarSign,
  Type,
  Paperclip,
  Clock,
} from "lucide-react";
import FormInputCrud from "../../../shared/FormInput/FormInput";
import { useForm } from "react-hook-form";
import DetailItem from "../../../shared/DetailsItemAdd/DetailItem";
import { useState } from "react";
import { apiClient } from "../../../services/apiConfig";
import { toast } from "react-toastify";

export default function WorkAssignmentData({ closeModal, fetchfunction }) {
  const [taskType, setTaskType] = useState("");
  const [taskDate, setTaskDate] = useState("");
  const [duration, setDuration] = useState("");
  const [amount, setAmount] = useState("");
  const [notes, setNotes] = useState("");
  const [attachment, setAttachment] = useState(null);
  const [loading, setLoading] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    formState: { errors },
  } = useForm();

  const toBase64 = (file) =>
    new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => resolve(reader.result);
      reader.onerror = (error) => reject(error);
  });

  const onSubmit = async (data) => {
    setLoading(true);
    // console.log("Form Data:", data);
    const user = JSON.parse(localStorage.getItem("user"));
    const employeeId = user?.result?.user?.employee_id?.[0];

     console.log("Base64 Attachment:", attachment);

    const fileToBase64Object = async (file) => {
        const base64Data = await toBase64(file);
        return base64Data.split(",")[1]
      };

      
    const i = await fileToBase64Object(attachment);

    const ApiData = {
      // employee_id: employeeId,
      employee_id: 1,
      mission_type: data.taskType,
      mission_date: data.taskDate,
      mission_duration: data.duration,
      amount: data.amount,
      notes: data.notes,
      attachment: i
    };

    try {
      const response = await apiClient(
        "/api/v1/create_data?model=hr.mission.allowance",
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
        toast.success("تم حفظ تمديد الإجازة بنجاح ✅");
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
          <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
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
            <FormInputCrud
              type="date"
              label="تاريخ المهمة"
              name="taskDate"
              register={register}
              rules={{ required: "هذا الحقل مطلوب" }}
              value={taskDate}
              onChange={(e) => setTaskDate(e.target.value)}
            />
          </div>
        </div>
        <div className="space-y-8 mb-6">
          <DetailItem
            icon={Clock}
            label="تفاصيل التوقيت والمدة"
            valueStyle={{
              icon: ["bg-indigo-100", "text-indigo-600"],
              line: "from-indigo-200",
            }}
          />
          <div className="grid grid-cols-1 lg:grid-cols-1 gap-6">
            <FormInputCrud
              type="number"
              label="المدة بالايام"
              name="duration"
              placeholder="أدخل مدة المهمة (مثال: 3 ايام)"
              register={register}
              rules={{ required: "هذا الحقل مطلوب" }}
              value={duration}
              onChange={(e) => setDuration(e.target.value)}
            />
          </div>
        </div>

        <div className="space-y-8 mb-6">
          <DetailItem
            icon={DollarSign}
            label="التفاصيل المالية"
            valueStyle={{
              icon: ["bg-green-100", "text-green-600"],
              line: "from-green-200",
            }}
          />
          <div className="grid grid-cols-1 lg:grid-cols-1 gap-6">
            <FormInputCrud
              type="number"
              label="المبلغ"
              name="amount"
              placeholder="أدخل مبلغ المهمة"
              register={register}
              rules={{ required: "هذا الحقل مطلوب" }}
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
            />
          </div>
        </div>

        <div className="space-y-8 mb-6">
          <DetailItem
            icon={FileText}
            label="الملاحظات"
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
              placeholder="أي ملاحظات إضافية (اختياري)..."
              register={register}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
            />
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
                placeholder="ارفق المستندات المتعلقة بالمهمة"
                register={register}
                value={attachment}
                onChange={(e) => setAttachment(e.target.files[0])}
              />
 {attachment && (
    <p className="text-sm text-gray-700 bg-gray-50 px-3 py-2 rounded-md border border-gray-200 mt-2 flex items-center gap-2">
      <Paperclip className="w-4 h-4 text-purple-500" />
      <span>{attachment.name}</span>
    </p>
  )}
              </div>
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
