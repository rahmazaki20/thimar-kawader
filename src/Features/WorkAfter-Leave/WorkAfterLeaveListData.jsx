// /* eslint-disable react/prop-types */
// /* eslint-disable no-unused-vars */
// import { MessageSquare, Save, User } from "lucide-react";
// import FormInputCrud from "../../shared/FormInput/FormInput";
// import { useForm } from "react-hook-form";

// export default function WorkAfterLeaveListData({ closeModal }) {
//   const DetailItem = ({ icon: Icon, label, valueStyle }) => (
//     <div className="space-y-8">
//       <div className="flex items-center gap-3 mb-6">
//         <div
//           className={`w-10 h-10 ${valueStyle.icon[0]} rounded-2xl flex items-center justify-center`}
//         >
//           <Icon className={`w-5 h-5 ${valueStyle.icon[1]}`} />
//         </div>
//         <h4 className="text-2xl font-bold text-gray-800">{label}</h4>
//         <div
//           className={`flex-1 h-px bg-gradient-to-r ${valueStyle.line} to-transparent`}
//         ></div>
//       </div>
//     </div>
//   );

//   const {
//     register,
//     handleSubmit,
//     reset,
//     setValue,
//     formState: { errors },
//   } = useForm();
//   const onSubmit = async (data) => {
//     // console.log("Form Data:", data);
//   };
//   return (
//     <div className="p-8 space-y-10">
//       <form onSubmit={handleSubmit(onSubmit)}>
//         <div className="space-y-8 mb-6">
//           <DetailItem
//             icon={User}
//             label="معلومات مباشرة العمل بعد الاجازة"
//             valueStyle={{
//               icon: ["bg-blue-100", "text-blue-600"],
//               line: "from-blue-300",
//             }}
//           />
//           <div>
//             <FormInputCrud
//               type="date"
//               label="تاريخ مباشرة العمل"
//               name="directDate"
//               register={register}
//               rules={{ required: "هذا الحقل مطلوب" }}
//               // error={"هذا الحقل مطلوب"}
//             />
//           </div>
//         </div>
//         <div className="space-y-8 mb-6">
//           <DetailItem
//             icon={MessageSquare}
//             label="تفاصيل إضافية"
//             valueStyle={{
//               icon: ["bg-orange-100", "text-orange-600"],
//               line: "from-orange-200",
//             }}
//           />
//           <div className="grid grid-cols-1 lg:grid-cols-1 gap-6">
//             <FormInputCrud
//               label="سبب مباشرة العمل بعد الإجازة"
//               name="reason"
//               type="textarea"
//               placeholder="اكتب سبب مباشرة العمل بالتفصيل..."
//               register={register}
//               rules={{ required: "هذا الحقل مطلوب" }}
//               // error={"هذا الحقل مطلوب"}
//             />
//           </div>
//         </div>
//         <div className="flex justify-end gap-4">
//           <button
//             type="button"
//             onClick={closeModal}
//             className="px-8 py-4 border-2 border-gray-300 text-gray-700 rounded-2xl hover:bg-gray-100 hover:border-gray-400 transition-all duration-200 font-semibold hover:-translate-y-1 hover:shadow-lg"
//           >
//             إلغاء
//           </button>
//           <button
//             type="submit"
//             className="px-8 py-4 bg-gradient-to-r from-green-500 via-green-600 to-green-600 text-white rounded-2xl transition-all duration-200 font-semibold shadow-lg hover:shadow-xl flex items-center gap-3 hover:-translate-y-1"
//           >
//             <Save className="w-5 h-5" />
//             حفظ الطلب
//           </button>
//         </div>
//       </form>
//     </div>
//   );
// }
