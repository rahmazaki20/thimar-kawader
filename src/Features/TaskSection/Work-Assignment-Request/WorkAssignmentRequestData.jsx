/* eslint-disable react/prop-types */
/* eslint-disable no-unused-vars */
import { FileText, Save, Calendar, Type, CalendarDays } from "lucide-react";
import FormInputCrud from "../../../shared/FormInput/FormInput";
import { useForm } from "react-hook-form";
import DetailItem from "../../../shared/DetailsItemAdd/DetailItem";
import React from "react";

export default function WorkAssignmentRequestData({ closeModal }) {
  const {
    register,
    handleSubmit,
    reset,
    setValue,
    formState: { errors },
  } = useForm();

  const onSubmit = async (data) => {
    // console.log("Form Data:", data);
  };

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
          <div className="grid grid-cols-1 lg:grid-cols-1 gap-6">
            <FormInputCrud
              label="نوع المهمة"
              name="taskType"
              type="text"
              placeholder="اختر نوع المهمة"
              register={register}
              rules={{ required: "هذا الحقل مطلوب" }}
            />
          </div>
        </div>

        <div className="space-y-8 mb-6">
          <DetailItem
            icon={Calendar}
            label="التواريخ"
            valueStyle={{
              icon: ["bg-green-100", "text-green-600"],
              line: "from-green-200",
            }}
          />
          <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
            <FormInputCrud
              type="date"
              label="تاريخ البداية"
              name="startDate"
              register={register}
              rules={{ required: "هذا الحقل مطلوب" }}
            />
            <FormInputCrud
              type="date"
              label="تاريخ النهاية"
              name="endDate"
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
          <div className="grid grid-cols-1 lg:grid-cols-1 gap-6">
            <FormInputCrud
              label="ملاحظات المهمة"
              name="notes"
              type="textarea"
              placeholder="اكتب تفاصيل المهمة والملاحظات..."
              register={register}
              rules={{ required: "هذا الحقل مطلوب" }}
            />
          </div>
        </div>

        <div className="flex justify-between gap-4">
          <button
            type="button"
            onClick={closeModal}
            className="px-8 py-4 border-2 border-gray-300 text-gray-700 rounded-2xl hover:bg-gray-100 hover:border-gray-400 transition-all duration-200 font-semibold hover:-translate-y-1 hover:shadow-lg"
          >
            إلغاء
          </button>
          <button
            type="submit"
            className="px-8 py-4 bg-gradient-to-r from-blue-500 via-blue-600 to-blue-600 text-white rounded-2xl transition-all duration-200 font-semibold shadow-lg hover:shadow-xl flex items-center gap-3 hover:-translate-y-1"
          >
            <Save className="w-5 h-5" />
            حفظ
          </button>
        </div>
      </form>
    </div>
  );
}
