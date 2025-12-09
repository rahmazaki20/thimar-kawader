import { Eye, FileSearch } from "lucide-react";
import AddModal from "../../../shared/AddModal/AddModal";
import Filteration from "../../../shared/Fiteration/Filteration";
import { useState, useEffect } from "react";
import useModal from "../../../hooks/useModal ";
import ReusableTable from "../../../shared/ReusableTable/TableShared";
import ViewModal from "../../../shared/ViewModal/ViewModal";
import ViewDetails from "./ViewDetails";
import PersonalPage from "../../../pages/PersonalPage";
import VisaData from "./VisaData";
import { useFilter } from "../../../hooks/useFilter";
import { States , getStateColor } from "../../../shared/Utils/Utils";
import { apiClient } from "../../../services/apiConfig";

export default function VisaList() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [pagination, setPagination] = useState(null);
  const [currentPage, setCurrentPage] = useState(0);

    const fetchData = async (currentPage, pageSize = 20) => {
          setLoading(true); 
      try {
        const response = await apiClient(
          "/api/v1/get_data?model=visa.request",
          {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            credentials: "include",
            body: JSON.stringify({
              filter: "[]",
              fields: "visa_start_date,visa_end_date,visa_reason,visa_type,states",
            page_number: 1 + currentPage,
            page_size: pageSize,
            }),
          }
        );
        const visaTypeOptions = {
          "exit_entry": "تأشيرة خروج وعودة",
          "multiple_exit_entry": "خروج وعودة متعددة",
          "final_exit": "خروج نهائي",
        };

        if (response?.data) {
          const mappedData = response.data.map((item) => ({
            id: item.id,
            startDate: item.visa_start_date,
            endDate: item.visa_end_date,
            reason: item.visa_reason,
            visaType: visaTypeOptions [item.visa_type] || item.visa_type,
            state: States[item.states] || item.states || "—",

          }));
          setData(mappedData);
          setPagination(response.pagination_info);
          setCurrentPage(response.pagination_info.currentPageNumber);

        }
      } catch (error) {
        console.error("Error fetching Data:", error);
      }
       finally {
      setLoading(false);
    }
    };
  useEffect(() => {
    fetchData(currentPage);
  }, [currentPage]);
  const [selectedItem, setSelectedItem] = useState(null);
  const { isOpen, closeModal, openModal } = useModal();
  const searchFilterConfig = {
    filters: [
      {
        key: "نوع التاشيرة",
        type: "select",
        placeholder: "اختر نوع التاشيرة",
        filterFunction: (item, value) => item.visaType === value,
        getUniqueValues: (data) => [
          ...new Set(data.map((item) => item.visaType)),
        ],
      },
    ],
  };
  const { filters, filteredData, updateFilter, getUniqueValues } = useFilter(
    data,
    searchFilterConfig
  );
  const handleViewItem = (id) => {
    setSelectedItem(data.find((item) => item.id === id));
    openModal("ViewDetails");
  };
  const handleAddItem = () => {
    openModal("AddItem");
  };
  const columns = [
    {
      key: "نوع التأشيرة",
      title: "نوع التأشيرة",
      render: (row) => row.visaType,
    },
    {
      key: "تاريخ بداية التأشيرة",
      title: "تاريخ بداية التأشيرة",
      className: "font-medium text-gray-700",
      render: (row) => row.startDate,
    },
    {
      key: "تاريخ نهاية التأشيرة",
      title: "تاريخ نهاية التأشيرة",
      className: "font-medium text-gray-700",
      render: (row) => row.endDate,
    },
    {
      key: "سبب الطلب",
      title: "سبب الطلب",
      render: (row) => row.reason,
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
          onClick={() => handleViewItem(row.id)}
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
      <PersonalPage>
        <Filteration
          config={searchFilterConfig}
          filters={filters}
          updateFilter={updateFilter}
          getUniqueValues={getUniqueValues}
          onAddNew={{ title: "انشاء", onClick: handleAddItem }}
          title={{
            headerTitle: "طلبات التأشيرات",
            subheader: "يمكنك البحث أو إضافة طلب جديد للحصول على تأشيرة.",
          }}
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
    لا توجد طلبات تأشيرة حالياً
  </p>
)}

      </PersonalPage>
      {isOpen("ViewDetails") && (
        <ViewModal
          isOpen={isOpen("ViewDetails")}
          title="عرض تفاصيل طلب التأشيرة"
          Icon={FileSearch}
          onClose={closeModal}
        >
          <ViewDetails data={selectedItem} />
        </ViewModal>
      )}
      {isOpen("AddItem") && (
        <AddModal
          header={"طلب تأشيرة جديدة"}
          isOpen={isOpen("AddItem")}
          closeModal={closeModal}
          size="xl"
        >
          <VisaData closeModal={closeModal} fetchfunction={fetchData} />
        </AddModal>
      )}
    </>
  );
}
