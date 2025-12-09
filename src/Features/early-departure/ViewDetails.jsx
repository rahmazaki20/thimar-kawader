/* eslint-disable react/prop-types */
import { Calendar, MessageSquare, Timer, UserSearch } from "lucide-react";
import DetailsTableItems from "../../shared/DetailstTableiItems/DetailsTableItems";

export default function ViewDetails({ data }) {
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
          label="تاريخ الانصراف"
          value={<span className="font-medium text-gray-800">{data.date}</span>}
        />
        <DetailsTableItems
          icon={Timer}
          label="وقت الانصراف"
          value={<span className="font-medium text-gray-800">{data.time}</span>}
        />
        <DetailsTableItems
          icon={MessageSquare}
          label="سبب الانصراف"
          value={
            <span className="text-gray-800 text-right max-w-xs break-words">
              {data.reason}
            </span>
          }
        />
      </div>
    </>
  );
}
