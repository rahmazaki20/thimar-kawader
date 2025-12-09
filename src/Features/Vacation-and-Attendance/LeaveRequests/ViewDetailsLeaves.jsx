/* eslint-disable react/prop-types */
import {
  FileText,
  Calendar,
  Clock,
  Type,
  MessageSquare,
  Paperclip,
} from "lucide-react";
import DetailsTableItems from "../../../shared/DetailstTableiItems/DetailsTableItems";

export default function ViewDetailsLeaves({ Vacation }) {
  const getTypeColor = (type) => {
    const colors = {
      اعتيادية: "bg-blue-100 text-blue-800",
      مرضية: "bg-red-100 text-red-800",
      طارئة: "bg-orange-100 text-orange-800",
      سنوية: "bg-green-100 text-green-800",
    };
    return colors[type] || "bg-gray-100 text-gray-800";
  };

  return (
    <div className="space-y-3">
      <DetailsTableItems
        icon={Type}
        label="نوع الإجازة"
        value={
          <span
            className={`px-3 py-1 rounded-full text-sm font-medium ${getTypeColor(
              Vacation?.type
            )}`}
          >
            {Vacation?.type}
          </span>
        }
      />
      <DetailsTableItems
        icon={Calendar}
        label="تاريخ البداية"
        value={
          <span className="font-medium text-gray-800">
            {Vacation?.startDate}
          </span>
        }
      />
      <DetailsTableItems
        icon={Calendar}
        label="تاريخ النهاية"
        value={
          <span className="font-medium text-gray-800">{Vacation?.endDate}</span>
        }
      />
      <DetailsTableItems
        icon={Clock}
        label="عدد الأيام:"
        value={
          <div className="flex items-center gap-2">
            <span className="px-3 py-1 bg-emerald-100 text-emerald-800 rounded-full text-sm font-bold">
              {Vacation?.days}
            </span>
            <span className="text-sm text-gray-600">أيام</span>
          </div>
        }
      />
      <DetailsTableItems
        icon={MessageSquare}
        label="سبب الإجازة"
        value={
          <span className="text-gray-800 text-right max-w-xs break-words">
            {Vacation?.reason}
          </span>
        }
      />
      {/* {Vacation?.attachments && (
        <DetailsTableItems
          icon={Paperclip}
          label="المرفقات"
          value={
            <div className="flex items-center gap-2 text-blue-600 hover:text-blue-800 cursor-pointer transition-colors">
              <FileText className="w-4 h-4" />
              <span className="font-medium">{Vacation?.attachments}</span>
            </div>
          }
        />
      )} */}
    </div>
  );
}
