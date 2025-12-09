import {
  Briefcase,
  ClipboardList,
  Eye,
  CheckCircle,
  Plus,
  FileSearch,
} from "lucide-react";
import { useEffect } from "react";
import AddModal from "../../../shared/AddModal/AddModal";
import Filteration from "../../../shared/Fiteration/Filteration";
import { useState } from "react";
import useModal from "../../../hooks/useModal ";
import ReusableTable from "../../../shared/ReusableTable/TableShared";
import ViewModal from "../../../shared/ViewModal/ViewModal";
import ViewDetails from "./ViewDetails";
import OfficialtasksPage from "../../../pages/OfficialtasksPage";
import WorkAssignmentRequestData from "./MissionAssignmentData";
import MissionCompletionData from "../mission-completion/MissionCompletionData";
import TravelBookingData from "../travel-booking/TravelBookingData";
import { States , getStateColor } from "../../../shared/Utils/Utils";
import { apiClient } from "../../../services/apiConfig";

export default function MissionAssignmentList() {
  const [data, setData] = useState([]);
  const [selectedItem, setSelectedItem] = useState(null);
  const { isOpen, closeModal, openModal } = useModal();
  const [selectedDirectly, setSelectedDirectly] = useState(null);
  const [selectedReservationRequest, setSelectedReservationRequest] =
    useState(null);
  const [loading, setLoading] = useState(false);
  const [pagination, setPagination] = useState(null);
  const [currentPage, setCurrentPage] = useState(0);
  const fetchMissionAssignments = async (currentPage, pageSize = 20) => {
    setLoading(true);
    try {
      const response = await apiClient(
        "/api/v1/get_data?model=mission.request",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          credentials: "include",
          body: JSON.stringify({
            filter: "[]",
            fields:
              "id,mission_type,mission_start,mission_end,mission_notes,states",
          page_number: 1 + currentPage,
          page_size: pageSize,
          }),
        });
      if (response.status === 200 && response.data) {
        // Transform API data to match your component structure
        const transformedData = response.data.map((item) => ({
          id: item.id,
          taskType: item.mission_type,
          startDate: item.mission_start,
          endDate: item.mission_end,
          notes: item.mission_notes,
          state: States[item.states] || "—",
        }));

        setData(transformedData);
        setPagination(response.pagination_info);
        setCurrentPage(response.pagination_info.currentPageNumber);
      }
    }
    catch (error) {
      console.error("Error fetching mission assignments:", error);
    }
    finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMissionAssignments(currentPage);
  }, [currentPage]);

  const handleViewItem = (id) => {
    setSelectedItem(data.find((item) => item.id === id));
    openModal("ViewDetails");
  };

  const handleDirectly = (id) => {
    setSelectedDirectly(data.find((item) => item.id === id));
    openModal("Directly");
  };
  const handleReservationRequest = (id) => {
    setSelectedReservationRequest(data.find((item) => item.id === id));
    openModal("Reservation");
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
      key: "تاريخ البداية",
      title: "تاريخ البداية",
      className: "font-medium text-gray-700",
      render: (row) => row.startDate,
    },
    {
      key: "تاريخ النهاية",
      title: "تاريخ النهاية",
      className: "font-medium text-gray-700",
      render: (row) => row.endDate,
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
        <div className="flex items-center justify-center gap-2">
          <button
            onClick={() => handleViewItem(row.id)}
            // title="
            className="bg-gray-100 hover:bg-gray-200 text-gray-800 px-3 py-2 rounded-md flex items-center justify-center transition"
          >
            <Eye className="w-4 h-4 me-2 mt-1" />
            عرض التفاصيل
          </button>

          <button
            onClick={() => handleDirectly(row.id)}
            className="bg-green-100 hover:bg-green-200 text-green-700 px-3 py-2 rounded-md flex items-center justify-center transition"
          >
            <CheckCircle className="w-4 h-4 me-2 mt-1" />
            مباشره بعد انتهاء المهمه
          </button>

          <button
            onClick={() => handleReservationRequest(row.id)}
            className="bg-blue-100 hover:bg-blue-200 text-blue-700 px-3 py-2 rounded-md flex items-center justify-center transition"
          >
            <Plus className="w-4 h-4 me-2 mt-1" />
            طلب حجز
          </button>
        </div>
      ),
    },
  ];

  return (
    <>
      <OfficialtasksPage>
        <Filteration
          onAddNew={{ title: "انشاء", onClick: handleAddItem }}
          title={{
            headerTitle: "طلبات تكليف بمهمة عمل",
            subheader: "يمكنك البحث أو إضافة طلب جديد  تكليف بمهمة عمل",
          }}
          Icon={Briefcase}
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
            لا توجد طلبات تكليف بمهمة عمل حالياً
          </p>
        )}

      </OfficialtasksPage>

      {isOpen("ViewDetails") && selectedItem && (
        <ViewModal
          isOpen={isOpen("ViewDetails")}
          title="عرض تفاصيل تكليف بمهمة عمل"
          Icon={FileSearch}
          onClose={closeModal}
        >
          <ViewDetails data={selectedItem} />
        </ViewModal>
      )}
      {isOpen("AddItem") && (
        <AddModal
          header={"طلب  تكليف بمهمة عمل"}
          isOpen={isOpen("AddItem")}
          closeModal={closeModal}
          size="xl"
          Icon={Briefcase}
        >
          <WorkAssignmentRequestData closeModal={closeModal} fetchfunction={fetchMissionAssignments} />
        </AddModal>
      )}
      {isOpen("Directly") && (
        <AddModal
          header={" مباشره بعد انتهاء المهمه"}
          isOpen={isOpen("Directly")}
          closeModal={closeModal}
          size="lg"
        >
          <MissionCompletionData
            closeModal={closeModal}
            mission={selectedDirectly}
          />
        </AddModal>
      )}

      {isOpen("Reservation") && (
        <AddModal
          header={"طلب مباشرة العمل"}
          isOpen={isOpen("Reservation")}
          closeModal={closeModal}
          size="lg"
        >
          <TravelBookingData
            closeModal={closeModal}
            mission={selectedReservationRequest}
          />
        </AddModal>
      )}
    </>
  );
}
