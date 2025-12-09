// /* eslint-disable react/prop-types */
// export default function ReusableTable({ columns, data }) {
//   return (
//     <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
//       <table className="w-full">
//         <thead>
//           <tr className="bg-gradient-to-r from-gray-50 to-gray-100">
//             {columns?.map((column) => (
//               <th
//                 key={column.key}
//                 className="px-6 py-4 text-center font-semibold text-gray-700 border-b border-gray-200"
//               >
//                 {column.title}
//               </th>
//             ))}
//           </tr>
//         </thead>
//         <tbody>
//           {data?.map((item, index) => (
//             <tr
//               key={item.id || index}
//               className="hover:bg-gray-50 transition-colors duration-150"
//             >
//               {columns?.map((column) => (
//                 <td
//                   key={column.key}
//                   className={`px-6 py-4 text-center border-b border-gray-100 ${
//                     column.className ? column.className : ""
//                   }`}
//                 >
//                   {column.render ? column.render(item) : item[column.key]}
//                 </td>
//               ))}
//             </tr>
//           ))}
//         </tbody>
//       </table>
//     </div>
//   );
// }
/* eslint-disable react/prop-types */
export default function ReusableTable({ columns, data }) {
  return (
    <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
      {/* Table layout for large screens */}
      <div className="overflow-x-auto hidden lg:block">
        <table className="w-full">
          <thead>
            <tr className="bg-gradient-to-r from-gray-50 to-gray-100">
              {columns?.map((column) => (
                <th
                  key={column.key}
                  className="px-6 py-4 text-center font-semibold text-gray-700 border-b border-gray-200"
                >
                  {column.title}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {data?.map((item, index) => (
              <tr
                key={item.id || index}
                className="hover:bg-gray-50 transition-colors duration-150"
              >
                {columns?.map((column) => (
                  <td
                    key={column.key}
                    className={`px-6 py-4 text-center border-b border-gray-100 ${
                      column.className ? column.className : ""
                    }`}
                  >
                    {column.render ? column.render(item) : item[column.key]}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {/* Responsive stacked layout for md and smaller */}
      <div className="block lg:hidden divide-y divide-gray-200">
        {data?.map((item, index) => (
          <div
            key={item.id || index}
            className="p-4 hover:bg-gray-50 transition rounded-xl"
          >
            {columns?.map((column) => (
              <div
                key={column.key}
                className="flex flex-col mb-3 sm:flex-row sm:items-center sm:justify-between"
              >
                <span className="text-sm font-semibold text-gray-500 sm:w-1/3">
                  {column.title}
                </span>
                <span className="m-4 text-gray-800 sm:w-2/3">
                  {column.render ? column.render(item) : item[column.key]}
                </span>
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
