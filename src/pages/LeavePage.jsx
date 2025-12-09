/* eslint-disable react/prop-types */
import { Calendar } from "lucide-react";
import HeaderTable from "../shared/HeaderTable/HeaderTable";

export default function LeavePage({ children }) {
  return (
    <div className="min-h-screen bg-gradient-to-br via-white to-indigo-50 p-4">
      <div className="mx-auto">
        <HeaderTable
          icon={Calendar}
          title={{
            header: " طلبات الاجازة والحضور",
            subheader: " ادارة وتتبع جميع طلبات الاجازات والحضور",
          }}
          style={["from-blue-600 to-indigo-700", "text-blue-100"]}
        />
        {children}
      </div>
    </div>
  );
}
