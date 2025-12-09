/* eslint-disable react/prop-types */
import { FileText, Calendar, Type, CalendarDays } from "lucide-react";
import DetailsTableItems from "../../../shared/DetailstTableiItems/DetailsTableItems";

export default function ViewDetails({ data }) {
  return (
    <>
      <div className="space-y-3">
        <DetailsTableItems
          icon={Type}
          label="نوع المهمة"
          value={
            <span className="font-medium text-gray-800">{data.taskType}</span>
          }
        />
        <DetailsTableItems
          icon={Calendar}
          label="تاريخ البداية"
          value={
            <span className="font-medium text-gray-800">{data.startDate}</span>
          }
        />
        <DetailsTableItems
          icon={CalendarDays}
          label="تاريخ النهاية"
          value={
            <span className="font-medium text-gray-800">{data.endDate}</span>
          }
        />
        {data.notes && (
          <DetailsTableItems
            icon={FileText}
            label="ملاحظات"
            value={
              <span className="text-gray-800 text-right max-w-xs break-words">
                {data.notes}
              </span>
            }
          />
        )}
      </div>
    </>
  );
}
