import { Users } from "lucide-react";

export default function FamilyItem() {
  const familyData = [
    { label: "الزوجة", value: "فاطمة أحمد" },
    { label: "الأطفال", value: "محمد (8 سنوات), سارة (5 سنوات)" },
    { label: "حالة التأمين العائلي", value: "مفعل" },
    { label: "عدد المعالين", value: "3 أفراد" },
  ];

  return (
    <div className="p-4">
      <h2 className="text-lg font-bold flex items-center gap-2 text-teal-700">
        <Users className="w-5 h-5" />
        معلومات العائلة
      </h2>
      <ul className="mt-3 space-y-2">
        {familyData.map((item, idx) => (
          <li key={idx} className="flex justify-between bg-gray-50 p-3 rounded-lg shadow-sm border">
            <span className="font-medium text-gray-700">{item.label}</span>
            <span className="text-gray-900">{item.value}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
