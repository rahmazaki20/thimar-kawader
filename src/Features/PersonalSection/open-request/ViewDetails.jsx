/* eslint-disable react/prop-types */
import DetailsTableItems from "../../../shared/DetailstTableiItems/DetailsTableItems";
import { MessageSquare, FileText, Paperclip } from "lucide-react";

export default function ViewDetails({ data }) {
  return (
    <>
      <div className="space-y-3">
        <DetailsTableItems
          icon={MessageSquare}
          label="الموضوع"
          value={
            <span className="font-medium text-gray-800">{data.subject}</span>
          }
        />

        <DetailsTableItems
          icon={FileText}
          label="التفاصيل"
          value={
            <span className="font-medium text-gray-800">{data.details}</span>
          }
        />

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
      </div>
    </>
  );
}
