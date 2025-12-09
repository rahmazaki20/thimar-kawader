/* eslint-disable react/prop-types */

export default function HeaderTable({ title, icon: Icon, style }) {
  return (
    <div className="bg-[#afdae9] rounded-t-2xl   overflow-hidden">
      <div className={`bg-[#548ea4] p-3`}>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="bg-white/20 p-3 rounded-xl">
              <Icon className="w-8 h-8 text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-white">{title.header}</h1>
              {/* <p className={`${style[1]} mt-1`}>{title.subheader}</p> */}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
// from-blue-600 to-indigo-700
// text-blue-100
