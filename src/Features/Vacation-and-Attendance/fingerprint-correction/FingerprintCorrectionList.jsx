import { Eye, Fingerprint } from "lucide-react";
import FingerprintCorrectionData from "./FingerprintCorrectionData";
import LeavePage from "../../../pages/LeavePage";
import AddModal from "../../../shared/AddModal/AddModal";
import Filteration from "../../../shared/Fiteration/Filteration";
import { useState, useEffect } from "react";
import useModal from "../../../hooks/useModal ";
import { useFilter } from "../../../hooks/useFilter";
import ReusableTable from "../../../shared/ReusableTable/TableShared";
import ViewModal from "../../../shared/ViewModal/ViewModal";
import ViewDetails from "./ViewDetails";
import { apiClient } from "../../../services/apiConfig";
import { States , getStateColor } from "../../../shared/Utils/Utils";

export default function FingerprintCorrectionList() {
  const { isOpen, closeModal, openModal } = useModal();
  const [selectedItem, setSelectedItem] = useState(null);
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [pagination, setPagination] = useState(null);
  const [currentPage, setCurrentPage] = useState(0);

  const fetchData = async (currentPage, pageSize = 20) => {
    setLoading(true);
    try {
      const response = await apiClient(
        "/api/v1/get_data?model=kawader.attendance_correction",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          credentials: "include",
          body: JSON.stringify({
            filter: "[]",
            fields: "correction_date,correction_type,correct_time,reason,notes,states",
            page_number: 1 + currentPage,
            page_size: pageSize,
          }),
        }
      );

      const correctionTypeMap = {
        in: "بصمة الدخول",
        out: "بصمة الخروج",
        both: "بصمة الدخول والخروج",
      };

      if (response?.data) {
        const mappedData = response.data.map((item) => ({
          id: item.id,
          correctionDate: item.correction_date,
          correctionType:
            correctionTypeMap[item.correction_type] || item.correction_type,
          correctTime: item.correct_time,
          reasonCorrection: item.reason,
          notes: item.notes,
          state: States[item.states] || item.states || "—",
        }));

        setData(mappedData);
        setPagination(response.pagination_info);
        setCurrentPage(response.pagination_info.currentPageNumber);
      }
    } catch (error) {
      console.error("Error fetching Data:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData(currentPage);
  }, [currentPage]);

  const searchFilterConfig = {
    filters: [
      {
        key: "نوع البصمة",
        type: "select",
        placeholder: "اختر نوع البصمة",
        filterFunction: (item, value) => item.correctionType === value,
        getUniqueValues: (data) => [
          ...new Set(data.map((item) => item.correctionType)),
        ],
      },
    ],
  };
  const {
    filters,
    hasActiveFilters,
    clearFilters,
    filteredData,
    updateFilter,
    getUniqueValues,
  } = useFilter(data, searchFilterConfig);

  const handleViewVacation = (id) => {
    setSelectedItem(data.find((item) => item.id === id));
    openModal("ViewDetails");
  };

  const handleAddVacation = () => {
    openModal("AddItem");
  };
 
  const getTypeColor = (type) => {
    switch (type) {
      case "بصمة الدخول":
        return "bg-blue-50 text-blue-700 border-blue-100"; 
      case "بصمة الخروج":
        return "bg-sky-50 text-sky-700 border-sky-100"; 
      case "بصمة الدخول والخروج":
        return "bg-cyan-50 text-cyan-700 border-cyan-100";
      default:
        return "bg-gray-50 text-gray-700 border-gray-200"; 
    }
  };

  const columns = [
    {
      key: "نوع البصمة",
      title: "نوع البصمة",
      render: (row) => (
        <span
          className={`px-3 py-2 rounded-lg text-sm font-medium border ${getTypeColor(
            row.correctionType
          )}`}
        >
          {row.correctionType}
        </span>
      ),
    },
    {
      key: "correctionDate",
      title: "تاريخ التصحيح",
      className: "font-medium text-gray-700",
      render: (row) => row?.correctionDate,
    },
    {
      key: "correctTime",
      title: "وقت التصحيح",
      className: "font-medium text-gray-700",
      render: (row) => row?.correctTime,
    },
    {
      key: "reasonCorrection",
      title: "سبب التغيير",
      className: "text-gray-600 max-w-xs",
      render: (row) => (
        <div className="truncate" title={row.reasonCorrection}>
          {row.reasonCorrection}
        </div>
      ),
    },
    {
      key: "notes",
      title: "ملاحظات",
      className: "text-gray-600 max-w-xs",
      render: (row) => (
        <div className="truncate" title={row.notes}>
          {row.notes}
        </div>
      ),
    },
    {
            key: "state",
            title: "الحالة",
            className: "font-medium text-gray-700",
            render: (row) => (
              <span className={`inline-block px-3 py-2 rounded-lg text-sm font-medium whitespace-normal break-words ${getStateColor(row.state)}`}>
  {row.state}
</span>
            ),
          },
    {
      key: "action",
      title: "الإجراءات",
      render: (row) => (
        <button
          onClick={() => handleViewVacation(row.id)}
          className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg flex items-center gap-2 mx-auto transition-colors duration-150 font-medium"
        >
          <Eye className="w-4 h-4" />
          عرض التفاصيل
        </button>
      ),
    },
  ];

  return (
    <>
      <LeavePage>
        <Filteration
          config={searchFilterConfig}
          filters={filters}
          updateFilter={updateFilter}
          getUniqueValues={getUniqueValues}
          onAddNew={{ title: "انشاء", onClick: handleAddVacation }}
          title={{
            headerTitle: "طلبات تصحيح البصمة",
            subheader:
              "يمكنك البحث أو إضافة طلب جديد لتصحيح بيانات البصمة للموظفين.",
          }}
          clearFilters={clearFilters}
          hasActiveFilters={hasActiveFilters}
        />
        {loading ? (
          <p className="text-center text-gray-500 py-6 text-lg font-medium">
            ⏳ جاري تحميل البيانات...
          </p>
        ) : filteredData.length > 0 ? (
          <>
            <ReusableTable data={filteredData} columns={columns} />
            {pagination && pagination.totalPages > 1 && (
              <div className="flex justify-center mt-6 gap-2">
                <button
                  disabled={!pagination.hasPreviousPage}
                  onClick={() => setCurrentPage(currentPage - 1)}
                  className="w-10 h-10 flex items-center justify-center bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-full disabled:opacity-50"
                >
                  <svg
                    className="w-5 h-5"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={2}
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M9 5l7 7-7 7"
                    />
                  </svg>
                </button>
                {Array.from({ length: pagination.totalPages }).map((_, idx) => (
                  <button
                    key={idx}
                    onClick={() => setCurrentPage(idx)}
                    className={`w-10 h-10 flex items-center justify-center text-sm font-medium rounded-full border transition ${
                      currentPage === idx
                        ? "bg-blue-500 text-white border-blue-500"
                        : "bg-white text-gray-700 border border-gray-300"
                    }`}
                  >
                    {idx + 1}
                  </button>
                ))}
                <button
                  disabled={!pagination.hasNextPage}
                  onClick={() => setCurrentPage(currentPage + 1)}
                  className="w-10 h-10 flex items-center justify-center bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-full disabled:opacity-50"
                >
                  <svg
                    className="w-5 h-5"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={2}
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M15 19l-7-7 7-7"
                    />
                  </svg>
                </button>
              </div>
            )}
          </>
        ) : (
          <p className="text-center text-gray-500 py-6 text-lg font-medium">
            لا توجد طلبات تصحيح بصمة حالياً
          </p>
        )}
      </LeavePage>
      {isOpen("ViewDetails") && (
        <ViewModal
          isOpen={isOpen("ViewDetails")}
          onClose={closeModal}
          title={"عرض تفاصيل طلب تعديل البصمة"}
          Icon={Fingerprint}
        >
          <ViewDetails data={selectedItem} />
        </ViewModal>
      )}
      {isOpen("AddItem") && (
        <AddModal
          header={"تعديل البصمة"}
          isOpen={isOpen("AddItem")}
          closeModal={closeModal}
          size="xl"
        >
          <FingerprintCorrectionData
            closeModal={closeModal}
            fetchfunction={fetchData}
          />
        </AddModal>
      )}
    </>
  );
}
