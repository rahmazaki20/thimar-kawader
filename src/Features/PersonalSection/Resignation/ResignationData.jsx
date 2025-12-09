/* eslint-disable react/prop-types */
/* eslint-disable no-unused-vars */
import { Calendar, FileText, MessageSquare, Save } from "lucide-react";
import FormInputCrud from "../../../shared/FormInput/FormInput";
import { useForm } from "react-hook-form";
import DetailItem from "../../../shared/DetailsItemAdd/DetailItem";
import { apiClient } from "../../../services/apiConfig";
import { toast } from "react-toastify";
import { useState } from "react";
export default function ResignationData({ closeModal, fetchfunction }) {
  const {
    register,
    handleSubmit,
    reset,
    setValue,
    formState: { errors },
  } = useForm();
  const noticeExemption = [
    { value: "yes", label: " نعم " },
    { value: "no", label: " لا" },
  ];
  const contractTypes = [
    { value: "limited", label: "عقد محدد المدة" },
    { value: "unlimited", label: "عقد غير محدد المدة" },
  ];

  const [loading, setLoading] = useState(false);
  const onSubmit = async (data) => {
    setLoading(true);
    console.log("Form Data:", data);

    const user = JSON.parse(localStorage.getItem("user"));
    const employeeId = user?.result?.user?.employee_id?.[0];

    const ApiData = {
      request_type: "resignation_request",
      // employee_id: employeeId,
      employee_id: 1,
      resignation_request_date: data.requestDate,
      notice_end_date: data.noticeEndDate,
      last_working_day: data.lastWorkDate,
      resignation_reason: data.reason,
      contract_type: data.contractType,
      notice_exemption: data.noticeWaiver,
    };

    try {
      const response = await apiClient(
        "/api/v1/create_data?model=hr.resignation",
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
    } catch (e) {
      console.log(e);
    }
  };

  return (
    <div className="p-8 space-y-10">
      <form onSubmit={handleSubmit(onSubmit)}>
        <div className="space-y-8 mb-6">
          <DetailItem
            icon={Calendar}
            label="تواريخ الاستقالة"
            valueStyle={{
              icon: ["bg-blue-100", "text-blue-600"],
              line: "from-blue-300",
            }}
          />
          <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
            <FormInputCrud
              label="تاريخ الطلب"
              name="requestDate"
              type="date"
              register={register}
              rules={{ required: "هذا الحقل مطلوب" }}
            />
            <FormInputCrud
              label="تاريخ انتهاء الإشعار"
              name="noticeEndDate"
              type="date"
              register={register}
              rules={{ required: "هذا الحقل مطلوب" }}
            />
            <FormInputCrud
              label="تاريخ آخر يوم عمل"
              name="lastWorkDate"
              type="date"
              register={register}
              rules={{ required: "هذا الحقل مطلوب" }}
            />
          </div>
        </div>

        <div className="space-y-8 mb-6">
          <DetailItem
            icon={MessageSquare}
            label="سبب الاستقالة"
            valueStyle={{
              icon: ["bg-green-100", "text-green-600"],
              line: "from-green-200",
            }}
          />
          <div className="grid grid-cols-1 lg:grid-cols-1 gap-6">
            <FormInputCrud
              label="سبب الاستقالة"
              name="reason"
              type="textarea"
              placeholder="اكتب سبب الاستقالة... (مثل: السفر إلى الخارج، فرصة عمل أفضل، ظروف شخصية)"
              register={register}
              rules={{ required: "هذا الحقل مطلوب" }}
            />
          </div>
        </div>

        <div className="space-y-8 mb-6">
          <DetailItem
            icon={FileText}
            label="تفاصيل العقد"
            valueStyle={{
              icon: ["bg-purple-100", "text-purple-600"],
              line: "from-purple-200",
            }}
          />
          <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
            <FormInputCrud
              label="نوع العقد"
              name="contractType"
              type="select"
              placeholder={"اختر نوع العقد"}
              options={contractTypes}
              register={register}
              rules={{ required: "هذا الحقل مطلوب" }}
            />
            <FormInputCrud
              label="إعفاء من الإشعار"
              name="noticeWaiver"
              type="select"
              placeholder={"اختر اشعار"}
              options={noticeExemption}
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
