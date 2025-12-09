/* eslint-disable react/prop-types */
import { FileText } from "lucide-react";
import HeaderTable from "../shared/HeaderTable/HeaderTable";

export default function PersonalPage({ children }) {
  return (
    <div className="min-h-screen bg-gradient-to-br  via-white to-rose-50 p-4">
      <div className="mx-auto">
        <HeaderTable
          icon={FileText}
          title={{
            header: "الطلبات الإدارية والشخصية",
            subheader: "إدارة وتتبع جميع الطلبات الإدارية والشخصية",
          }}
          style={["from-blue-600 to-indigo-700", "text-blue-100"]}
        />
        {children}
      </div>
    </div>
  );
}
