import { DollarSign, Eye } from "lucide-react";
import AddModal from "../../../shared/AddModal/AddModal";
import Filteration from "../../../shared/Fiteration/Filteration";
import { useState } from "react";
import { useEffect } from "react";
import useModal from "../../../hooks/useModal ";
import { useFilter } from "../../../hooks/useFilter";
import ReusableTable from "../../../shared/ReusableTable/TableShared";
import ViewModal from "../../../shared/ViewModal/ViewModal";
import ViewDetails from "./ViewDetails";
import EarlyDepartureData from "./RequestAdvanceData";
import FinancialPage from "../../../pages/FinancialPage";
import { apiClient } from "../../../services/apiConfig";

export default function RequestAdvanceList() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [pagination, setPagination] = useState(null);
  const [currentPage, setCurrentPage] = useState(0);

  const fetchData = async (currentPage, pageSize = 20) => {
        setLoading(true); 
    try {
      const response = await apiClient("/api/v1/get_data?model=hr.loan", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({
          filter: "[]",
          fields: "loan_amount,reason,payment_type,first_payment_date,states",
        page_number: 1 + currentPage,
        page_size: pageSize,
        }),
      });

    const installmentsoptions = {
      "one": "دفعة واحدة",
      "two":  "دفعتين",
      "three": "ثلاث دفعات",
      "others": " اخري",
    };

      if (response?.data) {
        const mappedData = response.data.map((item) => ({
          id: item.id,
          payment_type: item.payment_type,
          firstPaymentDate: item.first_payment_date,
          installments:installmentsoptions[item.payment_type] || item.payment_type,
          reason: item.reason,
          amount: item.loan_amount,
          state: item.states||"—",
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
const getStateColor = (state) => {
    switch (state) {
      case "تمت الموافقة": // validate
        return "bg-green-500 text-white px-3 py-1 rounded-lg";
      case "الموافقة النهائية": // validate1
        return "bg-blue-500 text-white px-3 py-1 rounded-lg";
      case "تم الرفض": // refuse
        return "bg-red-500 text-white px-3 py-1 rounded-lg";
      case "بانتظار الموافقة": // confirm
        return "bg-yellow-500 text-white px-3 py-1 rounded-lg";
      case "للإرسال": // draft
        return "bg-gray-500 text-white px-3 py-1 rounded-lg";
      default:
        return "bg-gray-200 text-gray-700 px-3 py-1 rounded-lg";
    }
  };
  const [selectedItem, setSelectedItem] = useState(null);
  const { isOpen, closeModal, openModal } = useModal();
  const getTypeColor = (type) => {
    switch (type) {
      case "دفعتين":
        return "bg-blue-100 text-blue-800 border-blue-200";
      case "دفعة واحدة":
        return "bg-purple-100 text-purple-800 border-purple-200";
      case "ثلاث دفعات":
        return "bg-orange-100 text-orange-800 border-orange-200";
      default:
        return "bg-gray-100 text-gray-800 border-gray-200";
    }
  };
  const searchFilterConfig = {
    filters: [
      {
        key: "نوع الدفعات",
        type: "select",
        placeholder: "اختر نوع الدفعة",
        filterFunction: (item, value) => item.installments === value,
        getUniqueValues: (data) => [
          ...new Set(data.map((item) => item.installments)),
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
      key: "مبلغ السلفة",
      title: "مبلغ السلفة",
      render: (row) => row.amount,
    },
    {
      key: "startDat",
      title: "تاريخ أول سداد للسلفة",
      className: "font-medium text-gray-700",
      render: (row) => row?.firstPaymentDate,
    },
    {
      key: "installments",
      title: "عدد دفعات سداد السلفة",
      className: "font-medium text-gray-700",
      render: (row) => (
        <span
          className={`inline-block px-3 py-2 rounded-lg text-sm font-medium border whitespace-normal break-words ${getTypeColor(
            row.installments
          )}`}
        >
          {row.installments}
        </span>
      ),
    },
    {
      key: "reason",
      title: "سبب السلفة",
      className: "text-gray-600 max-w-xs",
      render: (row) => (
        <div className="truncate" title={row.reason}>
          {row.reason}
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
      <FinancialPage>
        <Filteration
          config={searchFilterConfig}
          filters={filters}
          updateFilter={updateFilter}
          getUniqueValues={getUniqueValues}
          onAddNew={{ title: "انشاء", onClick: handleAddItem }}
          title={{
            headerTitle: "طلبات السلف المالية",
            subheader: "يمكنك البحث أو إضافة طلب جديد لسلفة مالية",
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
            لا توجد طلبات سلف مالية حالياً
          </p>
        )}
      </FinancialPage>
      {isOpen("ViewDetails") && (
        <ViewModal
          isOpen={isOpen("ViewDetails")}
          title="عرض طلب السلفة"
          Icon={DollarSign}
          onClose={closeModal}
        >
          <ViewDetails data={selectedItem} />
        </ViewModal>
      )}
      {isOpen("AddItem") && (
        <AddModal
          header={"طلب سلفة مالية"}
          isOpen={isOpen("AddItem")}
          closeModal={closeModal}
          size="xl"
        >
          <EarlyDepartureData
            closeModal={closeModal}
            fetchfunction={fetchData}
          />
        </AddModal>
      )}
    </>
  );
}
