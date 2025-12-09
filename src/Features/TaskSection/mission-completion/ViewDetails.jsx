/* eslint-disable react/prop-types */
import { FileText, Calendar } from "lucide-react";
import DetailsTableItems from "../../../shared/DetailstTableiItems/DetailsTableItems";

export default function ViewDetails({ data }) {
  return (
    <>
      <div className="space-y-3">
        <DetailsTableItems
          icon={Calendar}
          label="تاريخ المباشرة"
          value={
            <span className="font-medium text-gray-800">{data.startDate}</span>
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
