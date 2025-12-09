import { Eye, FileSearch } from "lucide-react";
import AddModal from "../../../shared/AddModal/AddModal";
import Filteration from "../../../shared/Fiteration/Filteration";
import { useState, useEffect } from "react";
import useModal from "../../../hooks/useModal ";
import ReusableTable from "../../../shared/ReusableTable/TableShared";
import ViewModal from "../../../shared/ViewModal/ViewModal";
import ViewDetails from "./ViewDetails";
import OfficialtasksPage from "../../../pages/OfficialtasksPage";
import OvertimeRequestData from "./OvertimeAssignmentData";
import { States , getStateColor } from "../../../shared/Utils/Utils";
import { apiClient } from "../../../services/apiConfig";

export default function OvertimeAssignment() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [pagination, setPagination] = useState(null);
  const [currentPage, setCurrentPage] = useState(0);

  function floatToDayTimeString(floatTime) {
    const totalHours = Math.floor(floatTime);
    const minutes = Math.round((floatTime - totalHours) * 60);
    const days = Math.floor(totalHours / 24);
    const hoursInDay = totalHours % 24;
    const pad = (n) => String(n).padStart(2, "0");

    return `اليوم ${days} - ${pad(hoursInDay)}:${pad(minutes)}`;
  }

  function floatToTime(floatTime) {
    const hours = Math.floor(floatTime);
    const minutes = Math.round((floatTime - hours) * 60);
    return `${String(hours).padStart(2, "0")}:${String(minutes).padStart(
      2,
      "0"
    )}`;
  }

  const fetchData = async (currentPage, pageSize = 20) => {
    setLoading(true);
    try {
      const response = await apiClient("/api/v1/get_data?model=overtime.assignment", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({
          filter: "[]",
          fields:
            "overtime_type,overtime_assign_time_from,overtime_assign_time_to,overtime_assign_hours,overtime_days_text,overtime_assignment_notes,states",
        page_number: 1 + currentPage,
        page_size: pageSize,
        }),
      });

      if (response?.data) {
        const mappedData = response.data.map((item) => ({
          id: item.id,
          overtimeType: item.overtime_type,
          overtimeAssignTimeFrom: floatToTime(item.overtime_assign_time_from),
          overtimeTimeTo: floatToTime(item.overtime_assign_time_to),
          overtimeTime: floatToTime(item.overtime_assign_hours),
          overtimeDays: item.overtime_days_text,
          notes: item.overtime_assignment_notes,
          overtime_file: item.overtime_file,
          state: States[item.states] || "—",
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

  const [selectedItem, setSelectedItem] = useState(null);
  const { isOpen, closeModal, openModal } = useModal();

  const handleViewItem = (id) => {
    setSelectedItem(data.find((item) => item.id === id));
    openModal("ViewDetails");
  };
  const handleAddItem = () => {
    openModal("AddItem");
  };

  const columns = [
    {
      key: "نوع العمل الإضافي",
      title: "نوع العمل الإضافي",
      className: "font-medium text-gray-700",
      render: (row) => row.overtimeType,
    },
    {
      key: "وقت العمل الإضافي",
      title: "وقت العمل الإضافي",
      className: "font-medium text-gray-700",
      render: (row) => row.overtimeAssignTimeFrom,
    },
    {
      key: " انهاء وقت العمل الإضافي",
      title: " انهاء وقت العمل الإضافي",
      className: "font-medium text-gray-700",
      render: (row) => row.overtimeTimeTo,
    },
    {
      key: "ساعات العمل الإضافي",
      title: " ساعات العمل الإضافي",
      render: (row) => row.overtimeTime,
    },
    {
      key: "عدد أيام العمل الإضافي",
      title: "عدد أيام العمل الإضافي",
      render: (row) => row.overtimeDays,
    },
    {
      key: "ملاحظات",
      title: "ملاحظات",
      render: (row) => row.notes,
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
      <OfficialtasksPage>
        <Filteration
          onAddNew={{ title: "انشاء", onClick: handleAddItem }}
          title={{
            headerTitle: "طلبات تكليف عمل إضافي",
            subheader:
              "يمكنك البحث أو إضافة طلب جديد لتكليف الموظفين بعمل إضافي.",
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
            لا توجد طلبات تكليف عمل إضافي حالياً
          </p>
        )}
      </OfficialtasksPage>
      {isOpen("ViewDetails") && (
        <ViewModal
          isOpen={isOpen("ViewDetails")}
          title="عرض تفاصيل تكليف العمل الإضافي"
          Icon={FileSearch}
          onClose={closeModal}
        >
          <ViewDetails data={selectedItem} />
        </ViewModal>
      )}
      {isOpen("AddItem") && (
        <AddModal
          header={"طلب تكليف عمل إضافي"}
          isOpen={isOpen("AddItem")}
          closeModal={closeModal}
          size="xl"
        >
          <OvertimeRequestData
            closeModal={closeModal}
            fetchfunction={fetchData}
          />
        </AddModal>
      )}
    </>
  );
}
