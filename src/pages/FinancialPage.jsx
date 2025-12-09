/* eslint-disable react/prop-types */
import { Banknote } from "lucide-react";
import HeaderTable from "../shared/HeaderTable/HeaderTable";

export default function FinancialPage({ children }) {
  return (
    <div className="min-h-screen bg-gradient-to-br  via-white to-amber-50 p-4">
      <div className="mx-auto">
        <HeaderTable
          icon={Banknote}
          title={{
            header: "طلبات مالية وتعويضات",
            subheader: "إدارة وتتبع جميع العمليات المالية",
          }}
          style={["from-blue-600 to-indigo-700", "text-blue-100"]}
        />
        {children}
      </div>
    </div>
  );
}
