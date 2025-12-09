/* eslint-disable react/prop-types */
import { FileText, DollarSign, Calendar, Type, Paperclip } from "lucide-react";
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
          icon={Type}
          label="سبب الصرف"
          value={
            <span className="font-medium text-gray-800">{data.reason}</span>
          }
        />
        <DetailsTableItems
          icon={Calendar}
          label="التاريخ"
          value={<span className="font-medium text-gray-800">{data.date}</span>}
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
        {data.attachments && (
          <DetailsTableItems
            icon={Paperclip}
            label="المرفقات"
            value={
              <div className="flex items-center gap-2 text-blue-600 hover:text-blue-800 cursor-pointer transition-colors">
                <FileText className="w-4 h-4" />
                <span className="font-medium">{data?.attachments}</span>
              </div>
            }
          />
        )}
      </div>
    </>
  );
}
