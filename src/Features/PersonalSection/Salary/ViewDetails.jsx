/* eslint-disable react/prop-types */
import DetailsTableItems from "../../../shared/DetailstTableiItems/DetailsTableItems";
import { Building2, FileText, Languages, StickyNote } from "lucide-react";

export default function ViewDetails({ data }) {
  return (
    <>
      <div className="space-y-3">
        <DetailsTableItems
          icon={Building2}
          label="الجهة الموجهة لها الخطاب"
          value={
            <span className="font-medium text-gray-800">{data.recipient}</span>
          }
        />
        <DetailsTableItems
          icon={FileText}
          label="الغرض من الخطاب"
          value={
            <span className="font-medium text-gray-800">{data.purpose}</span>
          }
        />
        <DetailsTableItems
          icon={Languages}
          label="لغة الخطاب"
          value={
            <span className="font-medium text-gray-800">{data.language}</span>
          }
        />
        <DetailsTableItems
          icon={StickyNote}
          label="الملاحظات"
          value={
            <span className="font-medium text-gray-800">{data.notes}</span>
          }
        />
      </div>
    </>
  );
}
