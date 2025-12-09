/* eslint-disable react/prop-types */
import DetailsTableItems from "../../../shared/DetailstTableiItems/DetailsTableItems";
import { Plane, Calendar, CalendarDays, MessageSquare } from "lucide-react";

export default function ViewDetails({ data }) {
  return (
    <>
      <div className="space-y-3">
        <DetailsTableItems
          icon={Plane}
          label="نوع التأشيرة"
          value={
            <span className="font-medium text-gray-800">{data.visaType}</span>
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

        <DetailsTableItems
          icon={MessageSquare}
          label="السبب"
          value={
            <span className="font-medium text-gray-800">{data.reason}</span>
          }
        />
      </div>
    </>
  );
}
