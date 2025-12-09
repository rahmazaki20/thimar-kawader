/* eslint-disable no-unused-vars */
/* eslint-disable react/prop-types */
import {
  MessageSquare,
  Paperclip,
  Save,
  Timer,
  Upload,
  User,
} from "lucide-react";
import FormInputCrud from "../../../shared/FormInput/FormInput";
import { useForm } from "react-hook-form";
import { useRef, useState } from "react";
import { apiClient } from "../../../services/apiConfig";
import { toast } from "react-toastify";

export default function FingerprintCorrectionData({
  closeModal,
  fetchfunction,
}) {
  const [fingerprintType, setFingerprintType] = useState("");
  const [correctionDate, setCorrectionDate] = useState("");
  const [correctionTime, setCorrectionTime] = useState("");
  const [reason, setReason] = useState("");
  const [notes, setNotes] = useState("");
  const [attachments, setAttachments] = useState(null);
  const [loading, setLoading] = useState(false);
  
  const DetailItem = ({ icon: Icon, label, valueStyle }) => (
    <div className="space-y-8">
      <div className="flex items-center gap-3 mb-6">
        <div
          className={`w-10 h-10 ${valueStyle.icon[0]} rounded-2xl flex items-center justify-center`}
        >
          <Icon className={`w-5 h-5 ${valueStyle.icon[1]}`} />
        </div>
        <h4 className="text-2xl font-bold text-gray-800">{label}</h4>
        <div
          className={`flex-1 h-px bg-gradient-to-r ${valueStyle.line} to-transparent`}
        ></div>
      </div>
    </div>
  );
  const fileInputRef = useRef(null);
  const handleClick = () => {
    fileInputRef.current?.click();
  };

  const correctionType = [
    { value: "in", label: "بصمة الدخول" },
    { value: "out", label: "بصمة الخروج" },
    { value: "both", label: "بصمة الدخول والخروج" },
  ];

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
    console.log("Form Data:", data);

    const user = JSON.parse(localStorage.getItem("user"));
    const employeeId = user?.result?.user?.employee_id?.[0];

     console.log("Base64 Attachment:", attachments);

    const fileToBase64Object = async (file) => {
        const base64Data = await toBase64(file);
        return [{ name: file.name, data: base64Data.split(",")[1] }];
      };

      const i = await fileToBase64Object(attachments);

    const ApiData = {
      // employee_id: employeeId,
      employee_id: 1,
      correction_date: data.date,
      correct_time: data.time,
      correction_type: data.type,
      reason: data.reason,
      notes: data.notes,
      attachment_ids:i
    };

    try {
      const response = await apiClient(
        "/api/v1/create_data?model=kawader.attendance_correction",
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
        toast.success("تم الحفظ بنجاح ✅");
        closeModal();
        fetchfunction();
      } else {
        console.error("❌ Error:", response);
        toast.error("خطأ أثناء الحفظ");
      }
    } catch (error) {
      console.error("⚠️ Fetch Error:", error);
    }
  };

  // helper to convert file -> base64


  return (
    <div className="p-8 space-y-10">
      <form onSubmit={handleSubmit(onSubmit)}>
        <div className="space-y-8 mb-6">
          <DetailItem
            icon={User}
            label="معلومات تصحيح البصمة"
            valueStyle={{
              icon: ["bg-blue-100", "text-blue-600"],
              line: "from-blue-300",
            }}
          />
          <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
            <FormInputCrud
              label="نوع البصمة"
              register={register}
              rules={{ required: "هذا الحقل مطلوب" }}
              name="type"
              type="select"
              placeholder="اختر نوع البصمة"
              options={correctionType} // expects {value,label}
              value={fingerprintType}
              onChange={(e) => setFingerprintType(e.target.value)}
            />

            <FormInputCrud
              type="date"
              label="تاريخ التصحيح"
              name="date"
              register={register}
              rules={{ required: "هذا الحقل مطلوب" }}
              // error={"هذا الحقل مطلوب"}
              value={correctionDate}
              onChange={(e) => setCorrectionDate(e.target.value)}
            />
            <FormInputCrud
              type="time"
              label="وقت التصحيح"
              name="time"
              register={register}
              rules={{ required: "هذا الحقل مطلوب" }}
              // error={"هذا الحقل مطلوب"}
              value={correctionTime}
              onChange={(e) => setCorrectionTime(e.target.value)}
            />
          </div>
        </div>
        <div className="space-y-8 mb-6">
          <DetailItem
            icon={MessageSquare}
            label="تفاصيل إضافية"
            valueStyle={{
              icon: ["bg-orange-100", "text-orange-600"],
              line: "from-orange-200",
            }}
          />
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <FormInputCrud
              label="سبب التصحيح"
              name="reason"
              type="textarea"
              placeholder="اكتب سبب تصحيح البصمة بالتفاصيل ...."
              register={register}
              rules={{ required: "هذا الحقل مطلوب" }}
              // error={"هذا الحقل مطلوب"}
              value={reason}
              onChange={(e) => setReason(e.target.value)}
            />
            <FormInputCrud
              label="ملاحظات"
              name="notes"
              type="textarea"
              placeholder="اكتب ملاجظاتك...."
              register={register}
              rules={{ required: "هذا الحقل مطلوب" }}
              // error={"هذا الحقل مطلوب"}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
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

{/* <input type="file" name="attachments"
              onChange={(e) => setAttachments(e.target.files[0])} /> */}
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
