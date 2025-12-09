import { Heart } from "lucide-react";

export default function InsuranceItem() {
  const insuranceData = [
    { label: "نوع التأمين", value: "تأمين شامل" },
    { label: "رقم البوليصة", value: "INS-2025-001" },
    { label: "تاريخ انتهاء الصلاحية", value: "31 ديسمبر 2025" },
    { label: "المستشفيات المعتمدة", value: "15 مستشفى" },
  ];

  return (
    <div className="p-4">
      <h2 className="text-lg font-bold flex items-center gap-2 text-red-700">
        <Heart className="w-5 h-5" />
        التأمين الطبي
      </h2>
      <ul className="mt-3 space-y-2">
        {insuranceData.map((item, idx) => (
          <li key={idx} className="flex justify-between bg-gray-50 p-3 rounded-lg shadow-sm border">
            <span className="font-medium text-gray-700">{item.label}</span>
            <span className="text-gray-900">{item.value}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
