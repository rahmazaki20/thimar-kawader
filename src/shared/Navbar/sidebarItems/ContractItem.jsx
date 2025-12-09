// src/menuItems/ContractItem.jsx
import { FileText } from "lucide-react";

export default function ContractItem() {
  // 🔹 بيانات ثابتة للتجربة
  const contractData = [
    { label: "رقم العقد", value: "C-2025-001" },
    { label: "تاريخ البداية", value: "2025-01-15" },
    { label: "تاريخ الانتهاء", value: "2026-01-15" },
    { label: "نوع العقد", value: "عقد سنوي" },
    { label: "الراتب الأساسي", value: "10,000 ريال" },
  ];

  return (
    <div className="p-4">
      <h2 className="text-lg font-bold flex items-center gap-2 text-indigo-700">
        <FileText className="w-5 h-5" />
        معلومات العقد
      </h2>

      <ul className="mt-3 space-y-2">
        {contractData.map((item, idx) => (
          <li
            key={idx}
            className="flex justify-between bg-gray-50 p-3 rounded-lg shadow-sm border border-gray-200"
          >
            <span className="font-medium text-gray-700">{item.label}</span>
            <span className="text-gray-900">{item.value}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
