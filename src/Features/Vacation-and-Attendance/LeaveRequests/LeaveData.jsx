/* eslint-disable react/prop-types */
/* eslint-disable no-unused-vars */
import {
  MessageSquare,
  Paperclip,
  Plus,
  Save,
  Timer,
  Upload,
  User,
} from "lucide-react";
import FormInputCrud from "../../../shared/FormInput/FormInput";
import { useForm } from "react-hook-form";
import { useRef } from "react";
import { useMemo } from "react";
// import VisaData from "../../PersonalSection/visa/VisaData";
import { useState } from "react";
import { apiClient } from "../../../services/apiConfig";
import { toast } from "react-toastify";
import VisaDataForLeavs from "./VisaDataForLeavs";
import { useEffect } from "react";
export default function LeaveData({ closeModal, fetchFunction }) {
  const [VacationType, setVacationype] = useState("");
  const [StartDate, setStartDate] = useState("");
  const [enddate, setEnddate] = useState("");
  const [daysCount, setDayscount] = useState("");
  const [vacationDetails, setVacationDetails] = useState("");
  const [showVisa, setShowVisa] = useState(false);
  const [loading, setLoading] = useState(false);

  const [leaveTypes, setLeaveTypes] = useState([]);
  const fetchleaveTypes =async()=>{
    try{
      const response = await apiClient("/api/v1/get_data?model=hr.leave.type", { 
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({
          filter: "[]",
          fields: "name",
        }),
      });
      if(response?.data){
        const mappedleaveTypes = response.data.map((type) => ({
          value: type.id,
          label: type.name,
        }));
        setLeaveTypes(mappedleaveTypes);
      }  
  }
   catch(error){
        console.error("Error fetching leave types:", error);       
    }
  };

  useEffect(() => {
    fetchleaveTypes();
  }, []);
  const fileInputRef = useRef(null);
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
    watch,
  } = useForm();

  // const leaveTypes = [
  //   { value: "normal", label: "اجازة عادیه" },
  //   { value: "emergency", label: "اجازة اضطراریه" },
  //   { value: "sick", label: "اجازة مرضية" },
  //   { value: "maternity_birth", label: "اجازة وضع مولود" },
  //   { value: "maternity", label: "اجازة امومة" },
  //   { value: "mourning", label: "اجازة عدة وفاة" },
  //   { value: "exceptional", label: "اجازة استثنائية" },
  //   { value: "unpaid", label: "اجازة بدون راتب" },
  //   { value: "annually", label: "اجازة سنوية" },
  // ];

  const onSubmit = async (data) => {
    setLoading(true);
    console.log("Form Data:", data);

    const start = new Date(data.startDate);
    const end = new Date(data.endDate);
    if (end < start) {
      toast.error(":x: تاريخ النهاية يجب أن يكون بعد تاريخ البداية");
      setLoading(false);
      return;
    }

    const user = JSON.parse(localStorage.getItem("user"));
    const employeeId = user?.result?.user?.employee_id?.[0];
    
    const ApiData = {
      state: "draft",
      holiday_status_id: 1,
      holiday_type: "employee",
      // employee_ids: [employeeId],
      employee_id: 1,
      // kawader_leave_type_sel: data.type,
      request_date_from: data.startDate,
      request_date_to: data.endDate,
      name: data.reason,
    };

    try {
      const response = await apiClient("/api/v1/create_data?model=hr.leave", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        credentials: "include",
        body: JSON.stringify(ApiData),
      });

      setLoading(false);
      if (response.status === 201) {
        const leaveId = response.data[0]?.id;
        console.log(":white_check_mark: Vacation Saved with ID:", leaveId);

        if (data.type === "annually" && data.annualType === "external") {
          const VisaApiData = {
            request_type: "visa_request",
            // leave_id: leaveId,
            visa_type: data.visaType,
            visa_start_date: data.startDate,
            visa_end_date: data.endDate,
            visa_reason: data.reason,
          };

          const visaResponse = await apiClient(
            "/api/v1/create_data?model=hr.resignation",
            {
              method: "POST",
              credentials: "include",
              headers: {
                "Content-Type": "application/json",
                Accept: "application/json",
              },
              body: JSON.stringify(VisaApiData),
            }
          );
          if (visaResponse.status === 201) {
            toast.success(" تم حفظ الإجازة والتأشيرة بنجاح");
          } else {
            toast.error(":warning: تم حفظ الإجازة لكن حدث خطأ في التأشيرة");
          }
        } else {
          toast.success("تم حفظ الإجازة بنجاح");
        }

        closeModal();
        await fetchFunction();
      } else {
        console.error(":x: Error:", response);
        toast.error("خطأ أثناء حفظ الإجازة :x:");
      }
    } catch (error) {
      console.error(":warning: Fetch Error:", error);
      toast.error("لقد قمت بتقديم طلب إجازة في نفس الفترة ❌");
    }
  };
  const vacationType = watch("type");
  const annualType = watch("annualType");

  useEffect(() => {
    if (vacationType === "annually" && annualType === "external") {
      setShowVisa(true);
    } else {
      setShowVisa(false);
    }
  }, [vacationType, annualType]);

  const startDate = watch("startDate");
  const endDate = watch("endDate");

  const totalDays = useMemo(() => {
    if (startDate && endDate) {
      const start = new Date(startDate);
      const end = new Date(endDate);
      const diffTime = end - start;
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24)) + 1;
      return diffDays > 0 ? diffDays : 0;
    }
    return 0;
  }, [startDate, endDate]);

  return (
    <div className="p-8 space-y-10">
      <form onSubmit={handleSubmit(onSubmit)}>
        <div className="space-y-8 mb-6">
          <DetailItem
            icon={User}
            label="معلومات الاجازة"
            valueStyle={{
              icon: ["bg-blue-100", "text-blue-600"],
              line: "from-blue-300",
            }}
          />
          <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
            <FormInputCrud
              label="نوع الإجازة"
              register={register}
              rules={{ required: "هذا الحقل مطلوب" }}
              name="type"
              type="select"
              placeholder="اختر نوع الإجازة"
              options={leaveTypes || []}
              value={VacationType}
              onChange={(e) => setVacationype(e.target.value)}
            />
            {/* Show annual type only if annually is chosen */}
            {vacationType === "annually" && (
              <div className="form-group mt-5">
                <label>نوع الإجازة السنوية</label>
                <div className="pt-2">
                  <label>
                    <input
                      type="radio"
                      value="internal"
                      {...register("annualType", {
                        required: "اختر نوع الإجازة السنوية",
                      })}
                    />{" "}
                    داخلية
                  </label>
                  <label className="ms-3">
                    <input
                      type="radio"
                      value="external"
                      {...register("annualType", {
                        required: "اختر نوع الإجازة السنوية",
                      })}
                      //  onClick={() => setShowVisa(true)}
                    />{" "}
                    خارجية
                  </label>
                </div>
                {errors.annualType && (
                  <p className="text-danger">{errors.annualType.message}</p>
                )}
              </div>
            )}
            {vacationType === "إجازة سنوية" && (
              <div className="form-group mt-5">
                <label>نوع الإجازة السنوية</label>
                <div className="pt-2">
                  <label>
                    <input
                      type="radio"
                      value="داخلية"
                      {...register("annualType", {
                        required: "اختر نوع الإجازة السنوية",
                      })}
                    />{" "}
                    داخلية
                  </label>
                  <label className="ms-3">
                    <input
                      type="radio"
                      value="خارجية"
                      {...register("annualType", {
                        required: "اختر نوع الإجازة السنوية",
                      })}
                    />{" "}
                    خارجية
                  </label>
                </div>
                {errors.annualType && (
                  <p className="text-danger">{errors.annualType.message}</p>
                )}
              </div>
            )}
            {/* {vacationType === "annually" && watch("annualType") === "external" && (
              <div className="mt-6 ">
                <button
                  type="button"
                  className="px-6 py-3 bg-[#548ea4] text-white rounded-xl shadow hover:bg-[#548eb4] transition-all duration-200 font-semibold flex items-center "
                  onClick={() => setShowVisa(true)}  // ✅ toggle visa
                >
                  طلب تأشيرة
                </button>
           
              </div>
            )} */}
            <FormInputCrud
              type="date"
              label="تاريخ البداية"
              name="startDate"
              register={register}
              rules={{ required: "هذا الحقل مطلوب" }}
              value={StartDate}
              onChange={(e) => setStartDate(e.target.value)}
            />
            <FormInputCrud
              type="date"
              label="تاريخ النهاية"
              name="endDate"
              register={register}
              rules={{ required: "هذا الحقل مطلوب" }}
              value={enddate}
              onChange={(e) => setEnddate(e.target.value)}
            />
          </div>
        </div>
        <div className="space-y-8 mb-6">
          <DetailItem
            icon={Timer}
            label="عدد الأيام"
            valueStyle={{
              icon: ["bg-purple-100", "text-purple-600"],
              line: "from-purple-200",
            }}
            value={daysCount}
            onChange={(e) => setDayscount(e.target.value)}
          />
          <div className="bg-gray-50 flex items-center  gap-3 rounded-lg p-4">
            <div className="text-sm font-medium text-gray-700 ">عدد الأيام</div>
            <div className="text-2xl font-bold text-gray-900"> {totalDays}</div>

            <div className="text-xs text-gray-500 mt-1">يوم</div>
          </div>
          {showVisa && (
            <VisaDataForLeavs closeModal={() => setShowVisa(false)} />
          )}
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
              label="سبب الإجازة"
              name="reason"
              type="textarea"
              placeholder="اكتب سبب الإجازة بالتفصيل..."
              register={register}
              rules={{ required: "هذا الحقل مطلوب" }}
              value={vacationDetails}
              onChange={(e) => setVacationDetails(e.target.value)}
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
            ${
              loading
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
