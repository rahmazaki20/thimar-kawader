/* eslint-disable no-unused-vars */
/* eslint-disable react/prop-types */
import { MessageSquare, Save, User } from "lucide-react";
import FormInputCrud from "../../../shared/FormInput/FormInput";
import { useForm } from "react-hook-form";
import DetailItem from "../../../shared/DetailsItemAdd/DetailItem";
import { useState } from "react";
import { apiClient } from "../../../services/apiConfig";
import { toast } from "react-toastify";

export default function LateArrivalData({ closeModal, fetchfunction }) {
  const [LateArrivalData, setLateArrivalData] = useState("");
  const [LateArrivalTime, setLateArrivalTime] = useState("");
  const [LateArrivalReason, setLateArrivalReason] = useState("");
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
    const user = JSON.parse(localStorage.getItem("user"));
    const employeeId = user?.result?.user?.employee_id?.[0];
    let floatTime = null;
    if (data.time) {
      const [hours, minutes] = data.time.split(":").map(Number);
      floatTime = hours + minutes / 60;
    }
    const ApiData = {
      // employee_id: employeeId,
      employee_id: 1,
      date: data.startDate,
      reason: data.reason,
      time: floatTime,
    };
    try {
      const response = await apiClient(
        "/api/v1/create_data?model=kawader.late_permission",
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
        console.log(":white_check_mark: Success:", response);
        toast.success("تم حفظ الطلب بنجاح ✅");
        closeModal();
        fetchfunction();
      } else {
        console.error(":x: Error:", response);
        toast.error("حدث خطأ أثناء الحفظ");
      }
    } catch (error) {
      console.error(":warning: Fetch Error:", error);
      toast.error("تعذر الاتصال بالخادم");
    }
  };

  return (
    <div className="p-8 space-y-10">
      <form onSubmit={handleSubmit(onSubmit)}>
        <div className="space-y-8 mb-6">
          <DetailItem
            icon={User}
            label="معلومات التاخير عن الدوام"
            valueStyle={{
              icon: ["bg-blue-100", "text-blue-600"],
              line: "from-blue-300",
            }}
          />

          <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
            <FormInputCrud
              type="date"
              label="تاريخ التاخير"
              name="startDate"
              register={register}
              rules={{ required: "هذا الحقل مطلوب" }}
              // error={"هذا الحقل مطلوب"}
              value={LateArrivalData}
              onChange={(e) => setLateArrivalData(e.target.value)}
            />
            <FormInputCrud
              type="time"
              label="وقت التاخير"
              name="time"
              register={register}
              rules={{ required: "هذا الحقل مطلوب" }}
              // error={"هذا الحقل مطلوب"}
              value={LateArrivalTime}
              onChange={(e) => setLateArrivalTime(e.target.value)}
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
              label="سبب الانصراف التاخير"
              name="reason"
              type="textarea"
              placeholder="اكتب سبب التاخير بالتفاصيل"
              register={register}
              rules={{ required: "هذا الحقل مطلوب" }}
              // error={"هذا الحقل مطلوب"}
              value={LateArrivalReason}
              onChange={(e) => setLateArrivalReason(e.target.value)}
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
