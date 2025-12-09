import { FileText } from "lucide-react";

export default function CustodyItem() {
  const custodyData = [
    { label: "لابتوب Dell", value: "مستلم" },
    { label: "هاتف محمول", value: "مستلم" },
    { label: "مفاتيح المكتب", value: "مستلم" },
    { label: "كارت الدخول", value: "مستلم" },
  ];

  return (
    <div className="p-4">
      <h2 className="text-lg font-bold flex items-center gap-2 text-purple-700">
        <FileText className="w-5 h-5" />
        العهد المستلمة
      </h2>
      <ul className="mt-3 space-y-2">
        {custodyData.map((item, idx) => (
          <li key={idx} className="flex justify-between bg-gray-50 p-3 rounded-lg shadow-sm border">
            <span className="font-medium text-gray-700">{item.label}</span>
            <span className="text-gray-900">{item.value}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
