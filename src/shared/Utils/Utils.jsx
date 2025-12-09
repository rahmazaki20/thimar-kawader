export const States = {
  draft: "طلب مقدم",
  approved: "طلب مؤكد",
  rejected: "طلب مرفوض",
};

export const getStateColor = (state) => {
  switch (state) {
    case "طلب مؤكد": 
      return "bg-green-500 text-white px-3 py-1 rounded-lg";
    case "طلب مرفوض":
      return "bg-red-500 text-white px-3 py-1 rounded-lg";
    case "طلب مقدم":
      return "bg-gray-500 text-white px-3 py-1 rounded-lg";
    default:
      return "bg-gray-200 text-gray-700 px-3 py-1 rounded-lg";
  }
};
