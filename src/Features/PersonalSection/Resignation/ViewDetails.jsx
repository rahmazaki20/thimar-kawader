/* eslint-disable react/prop-types */
import DetailsTableItems from "../../../shared/DetailstTableiItems/DetailsTableItems";
import {
  Calendar,
  CalendarX,
  Briefcase,
  MessageSquare,
  CheckCircle,
  FileText,
} from "lucide-react";

export default function ViewDetails({ data }) {
  return (
    <>
      <div className="space-y-3">
        <DetailsTableItems
          icon={Calendar}
          label="تاريخ الطلب"
          value={
            <span className="font-medium text-gray-800">
              {data.requestDate}
            </span>
          }
        />

        <DetailsTableItems
          icon={CalendarX}
          label="تاريخ انتهاء الإشعار"
          value={
            <span className="font-medium text-gray-800">
              {data.noticeEndDate}
            </span>
          }
        />

        <DetailsTableItems
          icon={Briefcase}
          label="تاريخ آخر يوم عمل"
          value={
            <span className="font-medium text-gray-800">
              {data.lastWorkDate}
            </span>
          }
        />

        <DetailsTableItems
          icon={MessageSquare}
          label="السبب"
          value={
            <span className="font-medium text-gray-800">{data.reason}</span>
          }
        />

        <DetailsTableItems
          icon={CheckCircle}
          label="إعفاء من الإشعار"
          value={
            <span className="font-medium text-gray-800">
              {data.noticeWaiver}
            </span>
          }
        />

        <DetailsTableItems
          icon={FileText}
          label="نوع العقد"
          value={
            <span className="font-medium text-gray-800">
              {data.contractType}
            </span>
          }
        />
      </div>
    </>
  );
}
