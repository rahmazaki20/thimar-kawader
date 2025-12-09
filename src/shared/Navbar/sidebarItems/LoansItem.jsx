import { CreditCard } from "lucide-react";

export default function LoansItem() {
  const loansData = [
    { label: "القرض الشخصي", value: "50,000 جنيه" },
    { label: "المبلغ المتبقي", value: "35,000 جنيه" },
    { label: "القسط الشهري", value: "2,500 جنيه" },
    { label: "تاريخ الاستحقاق التالي", value: "15 سبتمبر 2025" },
  ];

  return (
    <div className="p-4">
      <h2 className="text-lg font-bold flex items-center gap-2 text-blue-700">
        <CreditCard className="w-5 h-5" />
        معلومات القروض
      </h2>
      <ul className="mt-3 space-y-2">
        {loansData.map((item, idx) => (
          <li key={idx} className="flex justify-between bg-gray-50 p-3 rounded-lg shadow-sm border">
            <span className="font-medium text-gray-700">{item.label}</span>
            <span className="text-gray-900">{item.value}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
