import { DollarSign } from "lucide-react";

export default function SalaryItem() {
  const salaryData = [
    { label: "الراتب الأساسي", value: "15,000 جنيه" },
    { label: "البدلات", value: "3,000 جنيه" },
    { label: "إجمالي الراتب", value: "18,000 جنيه" },
    { label: "تاريخ آخر صرف", value: "1 سبتمبر 2025" },
  ];

  return (
    <div className="p-4">
      <h2 className="text-lg font-bold flex items-center gap-2 text-green-700">
        <DollarSign className="w-5 h-5" />
        معلومات الراتب
      </h2>
      <ul className="mt-3 space-y-2">
        {salaryData.map((item, idx) => (
          <li key={idx} className="flex justify-between bg-gray-50 p-3 rounded-lg shadow-sm border">
            <span className="font-medium text-gray-700">{item.label}</span>
            <span className="text-gray-900">{item.value}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
