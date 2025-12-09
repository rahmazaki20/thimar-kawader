/* eslint-disable react/prop-types */
import {
  MessageSquare,
  DollarSign,
  CreditCard,
  CalendarDays,
} from "lucide-react";
import DetailsTableItems from "../../../shared/DetailstTableiItems/DetailsTableItems";

export default function ViewDetails({ data }) {
  return (
    <>
      <div className="space-y-3">
        <DetailsTableItems
          icon={DollarSign}
          label="المبلغ"
          value={
            <span className="font-medium text-gray-800">{data.amount}</span>
          }
        />
        <DetailsTableItems
          icon={MessageSquare}
          label="سبب السلفة"
          value={
            <span className="text-gray-800 text-right max-w-xs break-words">
              {data.reason}
            </span>
          }
        />
        <DetailsTableItems
          icon={CreditCard}
          label="عدد الأقساط"
          value={
            <span className="font-medium text-gray-800">
              {data.installments}
            </span>
          }
        />
        <DetailsTableItems
          icon={CalendarDays}
          label="تاريخ الدفعة الأولى"
          value={
            <span className="font-medium text-gray-800">
              {data.firstPaymentDate}
            </span>
          }
        />
      </div>
    </>
  );
}
