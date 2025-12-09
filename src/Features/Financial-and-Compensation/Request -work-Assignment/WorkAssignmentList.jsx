import { Briefcase, Eye, FileSearch } from "lucide-react";
import AddModal from "../../../shared/AddModal/AddModal";
import Filteration from "../../../shared/Fiteration/Filteration";
import { useState, useEffect } from "react";
import useModal from "../../../hooks/useModal ";
import ReusableTable from "../../../shared/ReusableTable/TableShared";
import ViewModal from "../../../shared/ViewModal/ViewModal";
import ViewDetails from "./ViewDetails";
import FinancialPage from "../../../pages/FinancialPage";
import ReimbursementExpensesData from "./WorkAssignmentData";
import { States , getStateColor } from "../../../shared/Utils/Utils";
import { apiClient } from "../../../services/apiConfig";


export default function WorkAssignmentList() {
  const [assignments, setAssignments] = useState([]);
  const [loading, setLoading] = useState(false);
  const [pagination, setPagination] = useState(null);
  const [currentPage, setCurrentPage] = useState(0);

  const fetchAssignments = async (currentPage, pageSize = 20) => {
    setLoading(true);
    try {
      const response = await apiClient(
        "/api/v1/get_data?model=hr.mission.allowance",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          credentials: "include",
          body: JSON.stringify({
            filter: "[]",
            fields:
              "mission_type,mission_date,mission_duration,amount,attachment,notes,states",
          page_number: 1 + currentPage,
          page_size: pageSize,
          }),
        }
      );

      if (response?.data) {
        const mappedAssignments = response.data.map((item) => ({
          id: item.id,
          taskType: item.mission_type,
          taskDate: item.mission_date,
          duration: item.mission_duration,
          amount: item.amount,
          attachment: item.attachment,
          notes: item.notes,
          state: States[item.states] || item.states || "—",
        }));
        setAssignments(mappedAssignments);
        setPagination(response.pagination_info);
        setCurrentPage(response.pagination_info.currentPageNumber);
      }
    } catch (error) {
      console.error("Error fetching Assignments:", error);
    }
    finally {
      setLoading(false);
    }
  };
  useEffect(() => {
    fetchAssignments(currentPage);
  }, [currentPage]);

  const [selectedItem, setSelectedItem] = useState(null);
  const { isOpen, closeModal, openModal } = useModal();

  const handleViewItem = (id) => {
    setSelectedItem(assignments.find((item) => item.id === id));
    openModal("ViewDetails");
  };

  const handleAddItem = () => {
    openModal("AddItem");
  };

  const columns = [
    {
      key: "نوع المهمة",
      title: "نوع المهمة",
      render: (row) => row.taskType,
    },
    {
      key: "تاريخ المهمة",
      title: "تاريخ المهمة",
      className: "font-medium text-gray-700",
      render: (row) => row.taskDate,
    },
    {
      key: "مدة المهمة",
      title: "مدة المهمة",
      className: "font-medium text-gray-700",
      render: (row) => row.duration,
    },
    {
      key: "المبلغ",
      title: "المبلغ",
      render: (row) => row.amount,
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
          onAddNew={{ title: "انشاء", onClick: handleAddItem }}
          title={{
            headerTitle: "طلبات صرف مهام العمل",
            subheader: "يمكنك البحث أو إضافة طلب جديد لصرف مهمة عمل",
          }}
          Icon={Briefcase}
        />
        {loading ? (
          <p className="text-center text-gray-500 py-6 text-lg font-medium">
            ⏳ جاري تحميل البيانات...
          </p>
        ) : assignments.length > 0 ? (
        <>
          <ReusableTable data={assignments} columns={columns} />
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
            لا توجد طلبات صرف مهام عمل حالياً
          </p>
        )}

      </FinancialPage>
      {isOpen("ViewDetails") && (
        <ViewModal
          isOpen={isOpen("ViewDetails")}
          title="عرض تفاصيل مهمة العمل"
          Icon={FileSearch}
          onClose={closeModal}
        >
          <ViewDetails data={selectedItem} />
        </ViewModal>
      )}
      {isOpen("AddItem") && (
        <AddModal
          header={"طلب صرف مهمة عمل"}
          isOpen={isOpen("AddItem")}
          closeModal={closeModal}
          size="xl"
          Icon={Briefcase}
        >
          <ReimbursementExpensesData
            closeModal={closeModal}
            fetchfunction={fetchAssignments}
          />
        </AddModal>
      )}
    </>
  );
}
