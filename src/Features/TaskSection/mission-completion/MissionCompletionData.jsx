/* eslint-disable react/prop-types */
/* eslint-disable no-unused-vars */
import { useEffect , useState } from "react";
import { FileText, Save, Calendar, Type, CalendarDays } from "lucide-react";
import FormInputCrud from "../../../shared/FormInput/FormInput";
import { useForm } from "react-hook-form";
import DetailItem from "../../../shared/DetailsItemAdd/DetailItem";
import { apiClient } from "../../../services/apiConfig";
import { toast } from "react-toastify";

export default function MissionCompletionData({
  closeModal,
  mission,
  fetchfunction,
}) {
  const {
    register,
    handleSubmit,
    reset,
    setValue,
    formState: { errors },
  } = useForm({
    defaultValues: {
      departureDate: "",
      notes: "",
    },
  });

  useEffect(() => {
    if (mission) {
      reset({
        departureDate: mission.departureDate || "",
        notes: mission.notes || "",
      });
    }
  }, [mission, reset]);
  const [loading, setLoading] = useState(false);
  const onSubmit = async (data) => {
    setLoading(true);
    console.log("Form Data:", data);
    const user = JSON.parse(localStorage.getItem("user"));
    const employeeId = user?.result?.user?.employee_id?.[0];
    
    const ApiData = {
      // employee_id: employeeId,
      employee_id: 1,
      // request_type:"direct_after_mission",
      related_task: data.type,
      resume_date: data.departureDate,
      resume_notes: data.notes,
    };

    try {
      const response = await apiClient(
        "/api/v1/create_data?model=direct.after.mission",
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
        toast.success("تم حفظ الطلب ✅");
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
  const [AllOptions, setMissionOptions] = useState([]);
  const fetchMissions = async () => {
    try {
      const response = await apiClient("/api/v1/get_data?model=mission.request", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({
          filter: "[]",
          fields: "id,mission_type",
        }),
      });

      if (response?.data) {
        const mappedVacations = response.data.map((item) => ({
          value: item.id,
          label: item.mission_type,
        }));

        setMissionOptions(mappedVacations);
      }
    } catch (error) {
      console.error("Error fetching vacations:", error);
    }
  };
  const missionOptions = AllOptions;

  useEffect(() => {
    fetchMissions();
  }, []);

  return (
    <div className="p-8 space-y-10">
      <form onSubmit={handleSubmit(onSubmit)}>
        <div className="space-y-8 mb-6">
          <DetailItem
            icon={Calendar}
            label="التواريخ"
            valueStyle={{
              icon: ["bg-green-100", "text-green-600"],
              line: "from-green-200",
            }}
          />
          {!mission ? (
            <FormInputCrud
              label="مهمه العمل"
              register={register}
              rules={{ required: "هذا الحقل مطلوب" }}
              name="type"
              type="select"
              placeholder="اختر مهمه العمل"
              options={missionOptions}
            />
          ) : (
            <div className="text-gray-700 font-semibold mb-4">
              مهمة: <span className="text-blue-600">{mission.taskType}</span>
            </div>
          )}

          <div className="grid grid-cols-1  gap-6">
            <FormInputCrud
              type="date"
              label="تاريخ المباشرة"
              name="departureDate"
              register={register}
              rules={{ required: "هذا الحقل مطلوب" }}
            />
          </div>
        </div>
        <div className="space-y-8 mb-6">
          <DetailItem
            icon={FileText}
            label="التفاصيل والملاحظات"
            valueStyle={{
              icon: ["bg-orange-100", "text-orange-600"],
              line: "from-orange-200",
            }}
          />
          <FormInputCrud
            label="الملاحظات"
            name="notes"
            type="textarea"
            placeholder="أدخل الملاحظات..."
            register={register}
          />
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
