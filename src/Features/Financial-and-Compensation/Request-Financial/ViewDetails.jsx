/* eslint-disable react/prop-types */
import { MessageSquare, Package, CalendarDays, CalendarX } from "lucide-react";
import DetailsTableItems from "../../../shared/DetailstTableiItems/DetailsTableItems";

export default function ViewDetails({ data }) {
  return (
    <>
      <div className="space-y-3">
        <DetailsTableItems
          icon={Package}
          label="نوع العهدة"
          value={
            <span className="font-medium text-gray-800">
              {data.custodyType}
            </span>
          }
        />
        <DetailsTableItems
          icon={MessageSquare}
          label="سبب الطلب"
          value={
            <span className="text-gray-800 text-right max-w-xs break-words">
              {data.requestReason}
            </span>
          }
        />
        <DetailsTableItems
          icon={CalendarDays}
          label="تاريخ التسليم"
          value={
            <span className="font-medium text-gray-800">
              {data.deliveryDate}
            </span>
          }
        />
        <DetailsTableItems
          icon={CalendarX}
          label="تاريخ الاستلام"
          value={
            <span className="font-medium text-gray-800">
              {data.repaymentDate}
            </span>
          }
        />
      </div>
    </>
  );
}
