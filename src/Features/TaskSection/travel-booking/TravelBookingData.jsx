/* eslint-disable react/prop-types */
/* eslint-disable no-unused-vars */
import { useEffect } from "react";
import {
  FileText,
  Save,
  Calendar,
  Type,
  CalendarDays,
  Paperclip,
} from "lucide-react";
import FormInputCrud from "../../../shared/FormInput/FormInput";
import { useForm } from "react-hook-form";
import DetailItem from "../../../shared/DetailsItemAdd/DetailItem";
import { useState } from "react";
import { apiClient } from "../../../services/apiConfig";
import { toast } from "react-toastify";

export default function TravelBookingData({
  closeModal,
  mission,
  fetchfunction,
}) {
  const [type, setType] = useState("");
  const [destination, setDestination] = useState("");
  const [tickets, setTickets] = useState("");
  const [departureDate, setDepartureDate] = useState("");
  const [returnDate, setReturnDate] = useState("");
  const [notes, setNotes] = useState("");
  const [attachments, setAttachments] = useState(null);
  const [loading, setLoading] = useState(false);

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
    const start = new Date(data.departureDate);
    const end = new Date(data.returnDate);
    if (end < start) {
      toast.error("❌ تاريخ النهاية يجب أن يكون بعد تاريخ البداية");
      setLoading(false); 
      return;
    }
    console.log("Form Data:", data);
    const user = JSON.parse(localStorage.getItem("user"));
    const employeeId = user?.result?.user?.employee_id?.[0];

    console.log("Base64 Attachment:", attachments);

    const fileToBase64Object = async (file) => {
        const base64Data = await toBase64(file);
        return base64Data.split(",")[1]
      };

      
    const i = await fileToBase64Object(attachments);
    const ApiData = {
      // request_type: "travel_request",
      // employee_id: employeeId,
      employee_id: 1,
      related_task: data.type,
      travel_place: data.destination,
      travel_date: data.departureDate,
      return_date: data.returnDate,
      ticket_number: data.tickets,
      travel_notes: data.notes,
      travel_attachment: i,
    };

    try {
      const response = await apiClient(
        "/api/v1/create_data?model=travel.request",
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
        toast.success("تم حفظ  الطلب بنجاح ✅");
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
  //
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
            icon={Type}
            label="معلومات المهمة"
            valueStyle={{
              icon: ["bg-blue-100", "text-blue-600"],
              line: "from-blue-300",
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
              options={missionOptions || []}
              value={type}
              onChange={(e) => setType(e.target.value)}
            />
          ) : (
            <div className="text-gray-700 font-semibold mb-4">
              مهمة: <span className="text-blue-600">{mission.taskType}</span>
            </div>
          )}
          <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
            <FormInputCrud
              label="وجهة السفر"
              name="destination"
              type="text"
              placeholder="أدخل مكان السفر"
              register={register}
              rules={{ required: "هذا الحقل مطلوب" }}
              value={destination}
              onChange={(e) => setDestination(e.target.value)}
            />
            <FormInputCrud
              label="عدد التذاكر"
              name="tickets"
              type="number"
              placeholder="أدخل عدد التذاكر"
              register={register}
              rules={{
                required: "هذا الحقل مطلوب",
                min: { value: 1, message: "يجب أن يكون العدد أكبر من 0" },
              }}
              value={tickets}
              onChange={(e) => setTickets(e.target.value)}
            />
          </div>
        </div>
        <div className="space-y-8 mb-6">
          <DetailItem
            icon={Calendar}
            label=" معلومات التواريخ"
            valueStyle={{
              icon: ["bg-green-100", "text-green-600"],
              line: "from-green-200",
            }}
          />
          <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
            <FormInputCrud
              type="date"
              label="تاريخ السفر"
              name="departureDate"
              register={register}
              rules={{ required: "هذا الحقل مطلوب" }}
              value={departureDate}
              onChange={(e) => setDepartureDate(e.target.value)}
            />
            <FormInputCrud
              type="date"
              label="تاريخ العودة"
              name="returnDate"
              register={register}
              rules={{ required: "هذا الحقل مطلوب" }}
              value={returnDate}
              onChange={(e) => setReturnDate(e.target.value)}
            />
          </div>
        </div>

        <div className="space-y-8 mb-6">
          <DetailItem
            icon={FileText}
            label="التفاصيل "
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
          <div className="grid grid-cols-1 lg:grid-cols-1 gap-6">
          <FormInputCrud
            name="attachments"
            type="file"
            placeholder="ارفق الإيصالات أو المستندات"
            register={register}
            value={attachments}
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
