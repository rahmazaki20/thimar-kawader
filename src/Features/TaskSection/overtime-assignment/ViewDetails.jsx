/* eslint-disable react/prop-types */
import {
  FileText,
  Clock,
  Hourglass,
  CalendarCheck,
  CheckCircle,
  Paperclip,
  WorkflowIcon,
} from "lucide-react";
import DetailsTableItems from "../../../shared/DetailstTableiItems/DetailsTableItems";

export default function ViewDetails({ data }) {
  return (
    <>
      <div className="space-y-3">
        <DetailsTableItems
          icon={WorkflowIcon}
          label="نوع العمل الاضافي"
          value={
            <span className="font-medium text-gray-800">
              {data.overtimeType}
            </span>
          }
        />

        <DetailsTableItems
          icon={Clock}
          label="الوقت"
          value={
            <span className="font-medium text-gray-800">
              {data.overtimeTime}
            </span>
          }
        />

        <DetailsTableItems
          icon={Hourglass}
          label="عدد الساعات"
          value={
            <span className="font-medium text-gray-800">
              {data.overtimeHours}
            </span>
          }
        />

        <DetailsTableItems
          icon={CalendarCheck}
          label="عدد الأيام"
          value={
            <span className="font-medium text-gray-800">
              {data.overtimeDays}
            </span>
          }
        />
        <DetailsTableItems
          icon={CheckCircle}
          label="ملاحظات"
          value={
            <span className="font-medium text-gray-800">{data.notes}</span>
          }
        />
        {data.attachments && data.attachments.length > 0 && (
          <DetailsTableItems
            icon={Paperclip}
            label="المرفقات"
            value={
              <div className="flex flex-col gap-1">
                {data.attachments.map((file, index) => (
                  <div
                    key={index}
                    className="flex items-center gap-2 text-blue-600 hover:text-blue-800 cursor-pointer transition-colors"
                  >
                    <FileText className="w-4 h-4" />
                    <span className="font-medium">{file}</span>
                  </div>
                ))}
              </div>
            }
          />
        )}
      </div>
    </>
  );
}
