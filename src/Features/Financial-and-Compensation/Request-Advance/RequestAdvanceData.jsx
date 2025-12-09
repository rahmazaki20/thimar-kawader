/* eslint-disable react/prop-types */
/* eslint-disable no-unused-vars */
import { MessageSquare, Save, DollarSign, CreditCard } from "lucide-react";
import FormInputCrud from "../../../shared/FormInput/FormInput";
import { useForm } from "react-hook-form";
import DetailItem from "../../../shared/DetailsItemAdd/DetailItem";
import { useState } from "react";
import { apiClient } from "../../../services/apiConfig";
import { toast } from "react-toastify";

export default function RequestAdvanceData({ closeModal, fetchfunction }) {
  const [amount, setAmount] = useState(0);
  const [firstPaymentDate, setFirstPaymentDate] = useState("");
  const [installments, setInstallments] = useState("");
  const [reason, setReason] = useState("");
  const [loading, setLoading] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    formState: { errors },
  } = useForm();

  const FirstPaymentDate = [
    { value: "one", label: " دفعة واحدة" },
    { value: "two", label: " دفعتين" },
    { value: "three", label: "  ثلاث دفعات " },
    { value: "other", label: "  اخري" },
  ];

  const onSubmit = async (data) => {
    setLoading(true);
    console.log("Form Data:", data);
    const user = JSON.parse(localStorage.getItem("user"));
    const employeeId = user?.result?.user?.employee_id?.[0];
    const ApiData = {
      // employee_id: employeeId,
      employee_id: 1,
      loan_amount: data.amount,
      reason: data.reason,
      payment_type: data.installments,
      first_payment_date: data.firstPaymentDate,
    };

    try {
      const response = await apiClient("/api/v1/create_data?model=hr.loan", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(ApiData),
      });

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
            icon={DollarSign}
            label="معلومات طلب السلفة"
            valueStyle={{
              icon: ["bg-green-100", "text-green-600"],
              line: "from-green-300",
            }}
          />

          <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
            <FormInputCrud
              type="number"
              label="المبلغ"
              name="amount"
              placeholder="أدخل المبلغ المطلوب"
              register={register}
              rules={{ required: "هذا الحقل مطلوب" }}
              // error={"هذا الحقل مطلوب"}
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
            />
            <FormInputCrud
              type="date"
              label="تاريخ الدفعة الأولى"
              name="firstPaymentDate"
              register={register}
              rules={{ required: "هذا الحقل مطلوب" }}
              // error={"هذا الحقل مطلوب"}
              value={firstPaymentDate}
              onChange={(e) => setFirstPaymentDate(e.target.value)}
            />
          </div>
        </div>

        <div className="space-y-8 mb-6">
          <DetailItem
            icon={CreditCard}
            label="تفاصيل الأقساط"
            valueStyle={{
              icon: ["bg-blue-100", "text-blue-600"],
              line: "from-blue-200",
            }}
          />
          <div className="grid grid-cols-1 lg:grid-cols-1 gap-6">
            <FormInputCrud
              label="عدد الأقساط"
              name="installments"
              type="select"
              options={FirstPaymentDate}
              placeholder="اختر عدد الدفعات"
              register={register}
              rules={{ required: "هذا الحقل مطلوب" }}
              // error={"هذا الحقل مطلوب"}
              value={installments}
              onChange={(e) => setInstallments(e.target.value)}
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
              label="سبب طلب السلفة"
              name="reason"
              type="textarea"
              placeholder="اكتب سبب طلب السلفة بالتفصيل..."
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
