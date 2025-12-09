/* eslint-disable react/prop-types */
import DetailsTableItems from "../../../shared/DetailstTableiItems/DetailsTableItems";
import { Plane, StickyNote, Paperclip, FileText } from "lucide-react";

export default function ViewDetails({ data }) {
  // Expected data structure:
  // {
  //   visaType: "طلب موافقة على تأشيرة استقدام عائلة",
  //   notes: "إقامة دائمة للأسرة",
  //   attachments: "family-docs.zip",
  // }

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
          icon={StickyNote}
          label="الملاحظات"
          value={
            <span className="font-medium text-gray-800">{data.notes}</span>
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
