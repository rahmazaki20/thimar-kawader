/* eslint-disable react/prop-types */
import HeaderTable from "../shared/HeaderTable/HeaderTable";
import { Briefcase } from "lucide-react";

export default function OfficialtasksPage({ children }) {
  return (
    <div className="min-h-screen bg-gradient-to-br  via-white to-emerald-50 p-4">
      <div className="mx-auto">
        <HeaderTable
          icon={Briefcase}
          title={{
            header: "طلبات المهام الرسمية",
            subheader: "ادارة وتتبع جميع طلبات المهام الرسمية",
          }}
          style={["from-blue-600 to-indigo-700", "text-blue-100"]}
        />
        {children}
      </div>
    </div>
  );
}
