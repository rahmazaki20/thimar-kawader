import { useState, useEffect } from "react";
import { Eye, LogIn } from "lucide-react";
import useModal from "../../../hooks/useModal ";
import ViewModal from "../../../shared/ViewModal/ViewModal";
import AddModal from "../../../shared/AddModal/AddModal";
import ReusableTable from "../../../shared/ReusableTable/TableShared";
import Filteration from "../../../shared/Fiteration/Filteration";
import LeavePage from "../../../pages/LeavePage";
import ViewDetailsWorkAfterLeaves from "./ViewDetailsWorkAfterLeaves";
import WorkAfterLeaveListData from "./WorkAfterLeaveListData";
import { apiClient } from "../../../services/apiConfig";
import { States , getStateColor } from "../../../shared/Utils/Utils";
export default function WorkAfterLeaveList() {
  const { isOpen, closeModal, openModal } = useModal();
  const [selecteData, setSelectedData] = useState(null);
  const [data, setData] = useState([]);
  const [pagination, setPagination] = useState(null);
  const [currentPage, setCurrentPage] = useState(0);
  const [loading, setLoading] = useState(false);
  const fetchData = async (currentPage, pageSize = 20) => {
    setLoading(true);
    try {
      const response = await apiClient(
        "/api/v1/get_data?model=kawader.post_leave",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          credentials: "include",
          body: JSON.stringify({
            filter: "[]",
            fields: "return_date,notes,states",
            page_number: 1 + currentPage,
            page_size: pageSize,
          }),
        }
      );

      if (response?.data) {
        const mappedData = response.data.map((item) => ({
          id: item.id,
          directDate: item.return_date,
          notes: item.notes,   
          state: States[item.states] || item.states || "—",
        }));

        setPagination(response.pagination_info);
        setCurrentPage(response.pagination_info.currentPageNumber);
        setData(mappedData);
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

  const handleViewDetails = (id) => {
    setSelectedData(data.find((item) => item.id === id));
    openModal("ViewDetails");
  };
  const handleAddWorkAfterLeave = () => {
    openModal("AddWorkAfterLeave");
  };

  const columns = [
    {
      key: "directDate",
      title: "التاريخ المباشر",
      className: "font-medium text-gray-700",
      render: (row) => row?.directDate,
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
          onClick={() => handleViewDetails(row.id)}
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
          onAddNew={{
            title: "انشاء",
            onClick: handleAddWorkAfterLeave,
          }}
          title={{
            headerTitle: "فلترة وإدارة طلبات مباشرة الإجازات",
            subheader:
              "ابحث وفلتر طلبات مباشرة بعد الإجازات أو أضف طلب عمل بعد الاجازة",
          }}
        />
        {loading ? (
          <p className="text-center text-gray-500 py-6 text-lg font-medium">
            ⏳ جاري تحميل البيانات...
          </p>
        ) : data.length > 0 ? (
          <>
            <ReusableTable data={data} columns={columns} />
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
            لا توجد طلبات مباشرة بعد الإجازات حالياً
          </p>
        )}
      </LeavePage>
      {isOpen("ViewDetails") && (
        <ViewModal
          isOpen={isOpen("ViewDetails")}
          onClose={closeModal}
          title={"عرض تفاصيل مباشرة العمل بعد الإجازة"}
          Icon={LogIn}
        >
          <ViewDetailsWorkAfterLeaves data={selecteData} />
        </ViewModal>
      )}
      {isOpen("AddWorkAfterLeave") && (
        <AddModal
          header={"اضافة طلب مباشرة العمل"}
          isOpen={isOpen("AddWorkAfterLeave")}
          closeModal={closeModal}
          size="lg"
        >
          <WorkAfterLeaveListData
            closeModal={closeModal}
            fetchfunction={fetchData}
          />
        </AddModal>
      )}
    </>
  );
}
