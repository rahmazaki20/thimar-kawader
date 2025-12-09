// import { useState } from "react";
// import { Eye, LogIn } from "lucide-react";
// import useModal from "../../hooks/useModal ";
// import ViewModal from "../../shared/ViewModal/ViewModal";
// import AddModal from "../../shared/AddModal/AddModal";
// import ReusableTable from "../../shared/ReusableTable/TableShared";
// import Filteration from "../../shared/Fiteration/Filteration";
// import { useFilter } from "../../hooks/useFilter";
// import LeavePage from "../../pages/LeavePage";
// import ViewDetailsWorkAfterLeaves from "./ViewDetailsWorkAfterLeaves";
// import WorkAfterLeaveListData from "./WorkAfterLeaveListData";

// export default function WorkAfterLeaveList() {
//   const { isOpen, closeModal, openModal } = useModal();
//   const [selecteData, setSelectedData] = useState(null);
//   const data = [
//     {
//       id: 1,
//       name: "احمد علي",
//       directDate: "2025-09-21",
//       notes: "توقف العمل يومين بسبب الأمطار",
//     },
//     {
//       id: 2,
//       name: "سارة محمد",
//       directDate: "2025-09-22",
//       notes: "تأخير في تسليم المشروع",
//     },
//     {
//       id: 3,
//       name: "محمد حسن",
//       directDate: "2025-09-23",
//       notes: "تأخير في استلام المواد",
//     },
//     {
//       id: 4,
//       name: "فاطمة أحمد",
//       directDate: "2025-09-24",
//       notes: "تأخير في تجهيز المعدات",
//     },
//     {
//       id: 5,
//       name: "عمر خالد",
//       directDate: "2025-09-25",
//       notes: "تأخير في استلام المواد",
//     },
//   ];
//   const searchFilterConfig = {
//     filters: [
//       {
//         key: "اسم الموظف",
//         type: "search",
//         placeholder: "البحث عن الموظف...",
//         className: "flex-1",
//         filterFunction: (item, value) =>
//           item.name.toLowerCase().includes(value.toLowerCase()),
//       },
//     ],
//   };
//   const {
//     filters,
//     hasActiveFilters,
//     clearFilters,
//     filteredData,
//     updateFilter,
//     getUniqueValues,
//   } = useFilter(data, searchFilterConfig);

//   const handleViewDetails = (id) => {
//     setSelectedData(data.find((item) => item.id === id));
//     openModal("ViewDetails");
//   };
//   const handleAddWorkAfterLeave = () => {
//     openModal("AddWorkAfterLeave");
//   };
//   const columns = [
//     {
//       key: "اسم",
//       title: "اسم الموظف",
//       render: (row) => row.name,
//     },
//     {
//       key: "directDate",
//       title: "التاريخ المباشر",
//       className: "font-medium text-gray-700",
//       render: (row) => row?.directDate,
//     },

//     {
//       key: "notes",
//       title: "ملاحظات",
//       className: "text-gray-600 max-w-xs",
//       render: (row) => (
//         <div className="truncate" title={row.notes}>
//           {row.notes}
//         </div>
//       ),
//     },
//     {
//       key: "action",
//       title: "الإجراءات",
//       render: (row) => (
//         <button
//           onClick={() => handleViewDetails(row.id)}
//           className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg flex items-center gap-2 mx-auto transition-colors duration-150 font-medium"
//         >
//           <Eye className="w-4 h-4" />
//           عرض التفاصيل
//         </button>
//       ),
//     },
//   ];
//   return (
//     <>
//       <LeavePage>
//         <Filteration
//           config={searchFilterConfig}
//           filters={filters}
//           updateFilter={updateFilter}
//           getUniqueValues={getUniqueValues}
//           onAddNew={{
//             title: "طلب مباشرة بعد الإجازة",
//             onClick: handleAddWorkAfterLeave,
//           }}
//           title={{
//             headerTitle: "فلترة وإدارة طلبات مباشرة اzzzلإجازات",
//             subheader:
//               "ابحث وفلتر طلبات مباشرة بعد الإجازات أو أضف طلب عمل بعد الاجازة",
//           }}
//           clearFilters={clearFilters}
//           hasActiveFilters={hasActiveFilters}
//         />
//         <ReusableTable data={filteredData} columns={columns} />
//       </LeavePage>
//       {isOpen("ViewDetails") && (
//         <ViewModal
//           isOpen={isOpen("ViewDetails")}
//           onClose={closeModal}
//           title={"عرض تفاصيل مباشرة العمل بعد الإجازة"}
//           Icon={LogIn}
//         >
//           <ViewDetailsWorkAfterLeaves data={selecteData} />
//         </ViewModal>
//       )}
//       {isOpen("AddWorkAfterLeave") && (
//         <AddModal
//           header={"اضافة طلب مباشرة العمل"}
//           isOpen={isOpen("AddWorkAfterLeave")}
//           closeModal={closeModal}
//           size="lg"
//         >
//           <WorkAfterLeaveListData closeModal={closeModal} />
//         </AddModal>
//       )}
//     </>
//   );
// }

// // const calculateDays = (startDate, endDate) => {
// //   if (!startDate || !endDate) return 0;
// //   const start = new Date(startDate);
// //   const end = new Date(endDate);
// //   const diffTime = Math.abs(end - start);
// //   const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24)) + 1;
// //   return diffDays;
// // };
// // const handleDateChange = (field, value) => {
// //   const updated = { ...newVacation, [field]: value };
// //   if (field === "startDate" || field === "endDate") {
// //     updated.days = calculateDays(updated.startDate, updated.endDate);
// //   }
// //   setNewVacation(updated);
// // };
