/* eslint-disable react/prop-types */
import {
  Calendar,
  FileText,
  Fingerprint,
  MessageSquare,
  Paperclip,
  Timer,
  UserSearch,
} from "lucide-react";
import DetailsTableItems from "../../shared/DetailstTableiItems/DetailsTableItems";

export default function ViewDetails({ data }) {
  //  dateToCorrect: "2025-08-09",
  //   correctionType: "بصمة الدخول والخروج",
  //   correctTime: "11:20",
  //   ReasonCorrection: "نسيان تسجيل الدخول",
  //   notes: "تمت مراجعة السجلات اليدوية",
  //   attachments: "report.pdf",
  return (
    <>
      <div className="space-y-3">
        <DetailsTableItems
          icon={UserSearch}
          label="اسم الموظف"
          value={<span className="font-medium text-gray-800">{data.name}</span>}
        />
        <DetailsTableItems
          icon={Calendar}
          label="تاريخ التصحيح"
          value={
            <span className="font-medium text-gray-800">
              {data.dateToCorrect}
            </span>
          }
        />
        <DetailsTableItems
          icon={Timer}
          label="وقت التصحيح"
          value={
            <span className="font-medium text-gray-800">
              {data.correctTime}
            </span>
          }
        />
        <DetailsTableItems
          icon={Fingerprint}
          label="نوع البصمة"
          value={
            <span className="text-gray-800 text-right max-w-xs break-words">
              {data.correctionType}
            </span>
          }
        />
        <DetailsTableItems
          icon={MessageSquare}
          label="سبب التصحيح"
          value={
            <span className="text-gray-800 text-right max-w-xs break-words">
              {data.ReasonCorrection}
            </span>
          }
        />
        <DetailsTableItems
          icon={MessageSquare}
          label="سبب الانصراف"
          value={
            <span className="text-gray-800 text-right max-w-xs break-words">
              {data.ReasonCorrection}
            </span>
          }
        />
        <DetailsTableItems
          icon={MessageSquare}
          label="ملاحظات"
          value={
            <span className="text-gray-800 text-right max-w-xs break-words">
              {data.notes}
            </span>
          }
        />
        <DetailsTableItems
          icon={Paperclip}
          label="المرفقات"
          value={
            <div className="flex items-center gap-2 text-blue-600 hover:text-blue-800 cursor-pointer transition-colors">
              <FileText className="w-4 h-4" />
              <span className="font-medium">{data.attachments}</span>
            </div>
          }
        />
      </div>
    </>
  );
}
