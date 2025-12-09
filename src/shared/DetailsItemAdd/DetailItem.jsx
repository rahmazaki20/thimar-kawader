/* eslint-disable react/prop-types */
export default function DetailItem({ icon: Icon, label, valueStyle }) {
  return (
    <div className="space-y-8">
      <div className="flex items-center gap-3 mb-6">
        <div
          className={`w-10 h-10 ${valueStyle.icon[0]} rounded-2xl flex items-center justify-center`}
        >
          <Icon className={`w-5 h-5 ${valueStyle.icon[1]}`} />
        </div>
        <h4 className="text-2xl font-bold text-gray-800">{label}</h4>
        <div
          className={`flex-1 h-px bg-gradient-to-r ${valueStyle.line} to-transparent`}
        ></div>
      </div>
    </div>
  );
}
