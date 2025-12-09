/* eslint-disable react/prop-types */
export default function DetailsTableItems({
  icon: Icon,
  label,
  value,
  valueStyle = "",
}) {
  return (
    <div className="flex items-start justify-between p-4 bg-gray-50 rounded-lg border border-gray-200 hover:bg-gray-100 transition-colors">
      <div className="flex items-center gap-3">
        <div className="p-2 bg-white rounded-md shadow-sm">
          <Icon className="w-4 h-4 text-gray-600" />
        </div>
        <span className="font-medium text-gray-700">{label}</span>
      </div>
      <div className={`text-right ${valueStyle}`}>{value}</div>
    </div>
  );
}
