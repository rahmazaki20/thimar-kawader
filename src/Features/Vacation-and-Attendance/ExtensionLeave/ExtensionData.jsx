/* eslint-disable react/prop-types */
/* eslint-disable no-unused-vars */
import { useEffect, useState } from "react";
import { MessageSquare, Save, User } from "lucide-react";
import FormInputCrud from "../../../shared/FormInput/FormInput";
import { useForm } from "react-hook-form";
import { apiClient } from "../../../services/apiConfig";
import { toast } from "react-toastify";
export default function ExtensionData({ closeModal, vacation, fechfunction }) {
  const [extentionType, setExtentionType] = useState("");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [vacationReason, setVacationReason] = useState("");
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

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    formState: { errors },
  } = useForm({
    defaultValues: {
      startDate: vacation?.startDate || "",
      endDate: vacation?.endDate || "",
      
      reason: "",
    },
  });

  const [Allvacations, setVacations] = useState([]);
  const fetchVacations = async () => {
    try {
      const response = await apiClient("/api/v1/get_data?model=hr.leave", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({
          filter: "[]",
          fields: "display_name",
        }),
      });

      if (response?.data) {
        const mappedVacations = response.data.map((item) => ({
          value: item.id,
          label: item.display_name
            ? item.display_name.replace(":", ":\n")
            : "—",
        }));
        setVacations(mappedVacations);
      }
    } catch (error) {
      console.error("Error fetching vacations:", error);
    }
  };
  const vacationOptions = Allvacations;

  useEffect(() => {
    fetchVacations();
  }, []);

  const onSubmit = async (data) => {
    setLoading(true);
    console.log(extentionType);
    console.log("Form Data:", data);
    const start = new Date(data.startDate);
    const end = new Date(data.endDate);
    if (end < start) {
      toast.error("❌ تاريخ النهاية يجب أن يكون بعد تاريخ البداية");
      setLoading(false); 
      return;
    }
    const user = JSON.parse(localStorage.getItem("user"));
    const employeeId = user?.result?.user?.employee_id?.[0];
    const ApiData = {
      // employee_id: employeeId,
      related_leave_id:data.vacationId,
      employee_id: 1,
      extend_start_date: data.startDate,
      extend_end_date: data.endDate,
      extend_reason: data.reason,
      // hr_leave_id: data.vacationId,
    };

    try {
      const response = await apiClient(
        "/api/v1/create_data?model=kawader.extend_leave",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify(ApiData),
        }
      );
      const result = response.data;
      setLoading(false); 
      if (response.status === 201) {
        console.log("✅ Success:", result);
        toast.success("تم حفظ الطلب بنجاح ✅");
        closeModal();
        if(!vacation) fechfunction();
       
      } else {
        console.error("❌ Error:", result);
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
            label="معلومات تمديد الاجازة"
            valueStyle={{
              icon: ["bg-blue-100", "text-blue-600"],
              line: "from-blue-300",
            }}
          />
          {!vacation ? (
            <FormInputCrud
              label="الإجازة"
              register={register}
              rules={{ required: "هذا الحقل مطلوب" }}
              name="vacationId"
              type="select"
              placeholder="اختر الإجازة المراد تمديدها"
              options={vacationOptions || []}
              value={extentionType}
              onChange={(e) => setExtentionType(e.target.value)} // value = id
            />
          ) : (
            <div className="text-gray-700 font-semibold mb-4">
              <span className="text-gray-900">الإجازة:</span> {" "}
              <span className="text-gray-700">{vacation.vacationName}</span>
              {/* تمديد الإجازة: من{" "} */}
              {/* <span className="text-blue-600">{vacation.startDate}</span> إلى{" "}
              <span className="text-blue-600">{vacation.endDate}</span> */}
            </div>
          )}
          <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
            <FormInputCrud
              type="date"
              label="تاريخ البداية"
              name="startDate"
              register={register}
              rules={{ required: "هذا الحقل مطلوب" }}
              value={startDate}
              onChange={(e) => setStartDate(e.target.value)}
            />
            <FormInputCrud
              type="date"
              label="تاريخ النهاية"
              name="endDate"
              register={register}
              rules={{ required: "هذا الحقل مطلوب" }}
              value={endDate}
              onChange={(e) => setEndDate(e.target.value)}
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
              label="سبب تمديد الإجازة"
              name="reason"
              type="textarea"
              placeholder="اكتب سبب تمديد الإجازة بالتفصيل..."
              register={register}
              rules={{ required: "هذا الحقل مطلوب" }}
              value={vacationReason}
              onChange={(e) => setVacationReason(e.target.value)}
            />
          </div>
        </div>
        <div className="flex flex-row-reverse justify-between gap-4">
          <button
            type="button"
            onClick={closeModal}
            className="px-8 py-4 border-2 border-gray-300 text-gray-700 rounded-2xl hover:bg-gray-100 hover:border-gray-400 transition-all duration-200 font-semibold hover:-translate-y-1 hover:shadow-lg"
          >
            إلغاء
          </button>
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
        </div>
      </form>
    </div>
  );
}
