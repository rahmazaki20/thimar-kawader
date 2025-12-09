/* eslint-disable react/prop-types */
/* eslint-disable no-unused-vars */
import { MessageSquare, Save, Package, CalendarX } from "lucide-react";
import FormInputCrud from "../../../shared/FormInput/FormInput";
import { useForm } from "react-hook-form";
import DetailItem from "../../../shared/DetailsItemAdd/DetailItem";
import { useState } from "react";
import { apiClient } from "../../../services/apiConfig";
import { toast } from "react-toastify";

export default function RequestnonFinancialData({ closeModal, fetchfunction }) {
  const [custodyType, setCustodyType] = useState("");
  const [deliveryDate, setDeliveryDate] = useState("");
  const [expectedReceiveDate, setExpectedReceiveDate] = useState("");
  const [reason, setReason] = useState("");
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
    const start = new Date(data.deliveryDate);
    const end = new Date(data.repaymentDate);
    if (end < start) {
      toast.error("❌ تاريخ النهاية يجب أن يكون بعد تاريخ البداية");
      setLoading(false);
      return;
    }

    const user = JSON.parse(localStorage.getItem("user"));
    const employeeId = user?.result?.user?.employee_id?.[0];

    const ApiData = {
      // employee_id: employeeId,
      employee_id: 1,
      custody_type: data.custodyType,
      custody_reason: data.requestReason,
      delivery_date: data.deliveryDate,
      return_date: data.repaymentDate,
    };
    try {
      const response = await apiClient(
        "/api/v1/create_data?model=hr.custody.nonfinancial",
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
      toast.error("تعذر الاتصال بالخادم");
    }
  };
  return (
    <div className="p-8 space-y-10">
      <form onSubmit={handleSubmit(onSubmit)}>
        <div className="space-y-8 mb-6">
          <DetailItem
            icon={Package}
            label="معلومات طلب العهدة"
            valueStyle={{
              icon: ["bg-purple-100", "text-purple-600"],
              line: "from-purple-300",
            }}
          />

          <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
            <FormInputCrud
              label="نوع العهدة"
              name="custodyType"
              type="text"
              placeholder="اكتب نوع العهدة"
              register={register}
              rules={{ required: "هذا الحقل مطلوب" }}
              // error={"هذا الحقل مطلوب"}
              value={custodyType}
              onChange={(e) => setCustodyType(e.target.value)}
            />
            <FormInputCrud
              type="date"
              label="تاريخ التسليم"
              name="deliveryDate"
              register={register}
              rules={{ required: "هذا الحقل مطلوب" }}
              // error={"هذا الحقل مطلوب"}
              value={deliveryDate}
              onChange={(e) => setDeliveryDate(e.target.value)}
            />
          </div>
        </div>

        <div className="space-y-8 mb-6">
          <DetailItem
            icon={CalendarX}
            label="تفاصيل الإرجاع"
            valueStyle={{
              icon: ["bg-red-100", "text-red-600"],
              line: "from-red-200",
            }}
          />
          <div className="grid grid-cols-1 lg:grid-cols-1 gap-6">
            <FormInputCrud
              type="date"
              label="تاريخ الإرجاع"
              name="repaymentDate"
              register={register}
              rules={{ required: "هذا الحقل مطلوب" }}
              // error={"هذا الحقل مطلوب"}
              value={expectedReceiveDate}
              onChange={(e) => expectedReceiveDate(e.target.value)}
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
          <div className="grid grid-cols-1 lg:grid-cols-1 gap-6">
            <FormInputCrud
              label="سبب طلب العهدة"
              name="requestReason"
              type="textarea"
              placeholder="اكتب سبب طلب العهدة بالتفصيل..."
              register={register}
              rules={{ required: "هذا الحقل مطلوب" }}
              // error={"هذا الحقل مطلوب"}
              value={reason}
              onChange={(e) => setReason(e.target.value)}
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
