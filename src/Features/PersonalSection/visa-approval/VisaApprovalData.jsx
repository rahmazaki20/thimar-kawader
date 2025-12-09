/* eslint-disable react/prop-types */
/* eslint-disable no-unused-vars */
import { Calendar, Plane, MessageSquare, Save, Paperclip } from "lucide-react";
import FormInputCrud from "../../../shared/FormInput/FormInput";
import { useForm } from "react-hook-form";
import DetailItem from "../../../shared/DetailsItemAdd/DetailItem";
import { apiClient } from "../../../services/apiConfig";
import { toast } from "react-toastify";
import { useState } from "react";
export default function VisaApprovalData({ closeModal, fetchfunction }) {
  const {
    register,
    handleSubmit,
    reset,
    setValue,
    formState: { errors },
  } = useForm();
  

  const selection = [
    { value: "family_visit", label: " طلب موافقة علي تاشير زيارة عائلية" },
    {
      value: "family_sponsorship",
      label: " طلب موافقة علي تاشير استقدام عائلة",
    },
  ];
  const [loading, setLoading] = useState(false);
  const [attachments, setAttachments] = useState(null);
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

    const fileToBase64Object = async (file) => {
        const base64Data = await toBase64(file);
        return base64Data.split(",")[1]
    };

        console.log("Base64 Attachment:", attachments);
    const i = await fileToBase64Object(attachments);
    const ApiData = {
      // request_type: "visa_approval_request",
      // employee_id: employeeId,
      employee_id: 1,
      visa_approval_type: data.visaType,
      visa_approval_notes: data.notes,
      visa_approval_attachment: data.attachments,
    };

    try {
      const response = await apiClient(
        "/api/v1/create_data?model=visa.approve.request",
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
        toast.success("تم حفظ الطلب بنجاح ✅");
        closeModal();
        fetchfunction();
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
              options={selection}
              placeholder="اكتب نوع التأشيرة... (مثل: طلب موافقة على تأشيرة استقدام عائلة)"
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
              icon: ["bg-green-100", "text-green-600"],
              line: "from-green-200",
            }}
          />
          <div className="grid grid-cols-1 lg:grid-cols-1 gap-6">
            <FormInputCrud
              label="الملاحظات"
              name="notes"
              type="textarea"
              placeholder="اكتب الملاحظات... (مثل: إقامة دائمة للأسرة)"
              register={register}
              rules={{ required: "هذا الحقل مطلوب" }}
            />
          </div>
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
