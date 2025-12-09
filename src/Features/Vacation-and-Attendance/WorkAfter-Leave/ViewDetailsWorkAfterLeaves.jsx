/* eslint-disable react/prop-types */
import { Calendar, MessageSquare, UserSearch } from "lucide-react";
import DetailsTableItems from "../../../shared/DetailstTableiItems/DetailsTableItems";

export default function ViewDetailsWorkAfterLeaves({ data }) {
  return (
    <div className="space-y-3">
      <DetailsTableItems
        icon={UserSearch}
        label="اسم الموظف"
        value={<span className="font-medium text-gray-800">{data.name}</span>}
      />
      <DetailsTableItems
        icon={Calendar}
        label="تاريخ مباشرة العمل"
        value={
          <span className="font-medium text-gray-800">{data?.directDate}</span>
        }
      />
      <DetailsTableItems
        icon={MessageSquare}
        label="سبب الإجازة"
        value={
          <span className="text-gray-800 text-right max-w-xs break-words">
            {data?.notes}
          </span>
        }
      />
    </div>
  );
}
