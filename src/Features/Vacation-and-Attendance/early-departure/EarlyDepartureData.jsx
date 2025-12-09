/* eslint-disable react/prop-types */
/* eslint-disable no-unused-vars */
import { MessageSquare, Save, User } from "lucide-react";
import FormInputCrud from "../../../shared/FormInput/FormInput";
import { useForm } from "react-hook-form";
import { useState } from "react";
import { apiClient } from "../../../services/apiConfig";
import { toast } from "react-toastify";

export default function EarlyDepartureData({ closeModal, fetchfunction }) {
  const [EarlyDepartureData, setEarlyDepartureData] = useState("");
  const [EarlyDepartureTime, setEarlyDepartureTime] = useState("");
  const [EarlyDepartureNotes, setEarlyDepartureNotes] = useState("");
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
  const convertTimeToFloat = (timeStr) => {
    const [hours, minutes] = timeStr.split(":").map(Number);
    return hours + minutes / 60;
  };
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

    const user = JSON.parse(localStorage.getItem("user"));
    const employeeId = user?.result?.user?.employee_id?.[0];

    const ApiData = {
      // employee_id: employeeId,
      employee_id: 1,
      date: data.startDate,
      time: convertTimeToFloat(data.endDate),
      reason: data.reason,
    };

    try {
      const response = await apiClient(
        "/api/v1/create_data?model=kawader.early_checkout",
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
            icon={User}
            label="معلومات طلب الانصراف"
            valueStyle={{
              icon: ["bg-blue-100", "text-blue-600"],
              line: "from-blue-300",
            }}
          />

          <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
            <FormInputCrud
              type="date"
              label="تاريخ الانصراف"
              name="startDate"
              register={register}
              rules={{ required: "هذا الحقل مطلوب" }}
              // error={"هذا الحقل مطلوب"}
              value={EarlyDepartureData}
              onChange={(e) => setEarlyDepartureData(e.target.value)}
            />
            <FormInputCrud
              type="time"
              label="وقت الانصراف"
              name="endDate"
              register={register}
              rules={{ required: "هذا الحقل مطلوب" }}
              // error={"هذا الحقل مطلوب"}
              value={EarlyDepartureTime}
              onChange={(e) => setEarlyDepartureTime(e.target.value)}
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
              label="سبب الانصراف المبكر "
              name="reason"
              type="textarea"
              placeholder="اكتب سبب طلب الانصراف بالتفصيل..."
              register={register}
              rules={{ required: "هذا الحقل مطلوب" }}
              // error={"هذا الحقل مطلوب"}
              value={EarlyDepartureNotes}
              onChange={(e) => setEarlyDepartureNotes(e.target.value)}
            />
          </div>
        </div>
        <div className="flex justify-between gap-4">
          {/* <button
            type="submit"
            className="px-8 py-4 bg-gradient-to-r from-green-500 via-green-600 to-green-600 text-white rounded-2xl transition-all duration-200 font-semibold shadow-lg hover:shadow-xl flex items-center gap-3 hover:-translate-y-1"
          >
            <Save className="w-5 h-5" />
            حفظ
          </button> */}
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
