/* eslint-disable react/prop-types */
import {
  FileText,
  Calendar,
  CalendarDays,
  MapPin,
  Ticket,
  Paperclip,
} from "lucide-react";
import DetailsTableItems from "../../../shared/DetailstTableiItems/DetailsTableItems";

export default function ViewDetails({ data }) {
  if (!data) return null;

  return (
    <div className="space-y-3">
      <DetailsTableItems
        icon={MapPin}
        label="الوجهة"
        value={
          <span className="font-medium text-gray-800">
            {data.travel_place}
          </span>
        }
      />

      <DetailsTableItems
        icon={Calendar}
        label="تاريخ المغادرة"
        value={
          <span className="font-medium text-gray-800">
            {data.travel_date}
          </span>
        }
      />

      <DetailsTableItems
        icon={CalendarDays}
        label="تاريخ العودة"
        value={
          <span className="font-medium text-gray-800">
            {data.return_date}
          </span>
        }
      />

      <DetailsTableItems
        icon={Ticket}
        label="عدد التذاكر"
        value={
          <span className="font-medium text-gray-800">
            {data.ticket_number}
          </span>
        }
      />

      {data.travel_notes && (
        <DetailsTableItems
          icon={FileText}
          label="ملاحظات"
          value={
            <span className="text-gray-800 text-right max-w-xs break-words">
              {data.travel_notes}
            </span>
          }
        />
      )}

      {data.travel_attachment && (
        <DetailsTableItems
          icon={Paperclip}
          label="المرفقات"
          value={
            <div className="flex items-center gap-2 text-blue-600 hover:text-blue-800 cursor-pointer transition-colors">
              <FileText className="w-4 h-4" />
              <span className="font-medium">{data.travel_attachment}</span>
            </div>
          }
        />
      )}
    </div>
  );
}
