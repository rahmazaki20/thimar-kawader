import { Eye, Repeat } from "lucide-react";
import LeavePage from "../../../pages/LeavePage";
import AddModal from "../../../shared/AddModal/AddModal";
import Filteration from "../../../shared/Fiteration/Filteration";
import { useState, useEffect } from "react";
import useModal from "../../../hooks/useModal ";
import ReusableTable from "../../../shared/ReusableTable/TableShared";
import ExtensionData from "./ExtensionData";
import ViewDetailsExtension from "./ViewDetailsExtension";
import ViewModal from "../../../shared/ViewModal/ViewModal";
import { apiClient } from "../../../services/apiConfig";
import { States , getStateColor } from "../../../shared/Utils/Utils";

export default function ExtensionlLeaveList() {
  const [extensions, setExtensions] = useState([]);
  const [loading, setLoading] = useState(false);
  const [pagination, setPagination] = useState(null);
  const [currentPage, setCurrentPage] = useState(0);
  const fetchExtensions = async (currentPage, pageSize = 20) => {
    setLoading(true);
    try {
      const response = await apiClient(
        "/api/v1/get_data?model=kawader.extend_leave",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          credentials: "include",
          body: JSON.stringify({
            filter: "[]",
            fields:
              "extend_start_date,extend_end_date,extend_reason,states",
            page_number: 1 + currentPage,
            page_size: pageSize,
          }),
        }
      );
      if (response?.data) {
        const mappedExtensions = response.data.map((item) => ({
          id: item.id,
          startDate: item.extend_start_date,
          endDate: item.extend_end_date,
          reason: item.extend_reason || "—",
          state: States[item.states] || item.states || "—",
        }));

        setExtensions(mappedExtensions);
        setPagination(response.pagination_info);
        setCurrentPage(response.pagination_info.currentPageNumber);
      }
    } catch (error) {
      console.error("Error fetching extensions:", error);
    }
    finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchExtensions(currentPage);
  }, [currentPage]);
  const [selectedExtension, setSelectedExtension] = useState(null);
  const { isOpen, closeModal, openModal } = useModal();
  const handleViewExtension = (id) => {
    setSelectedExtension(extensions.find((extensions) => extensions.id === id));
    openModal("ViewExtension");
  };
  const handleAddExtension = () => {
    openModal("AddExtension");
  };

  const columns = [
    {
      key: "startDate",
      title: "تاريخ البداية",
      className: "font-medium text-gray-700",
      render: (row) => row?.startDate,
    },
    {
      key: "endDate",
      title: "تاريخ النهاية",
      className: "font-medium text-gray-700",
      render: (row) => row?.endDate,
    },
    {
      key: "reason",
      title: "سبب الإجازة",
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
          onClick={() => handleViewExtension(row.id)}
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
          onAddNew={{ title: "انشاء", onClick: handleAddExtension }}
          title={{
            headerTitle: "إدارة تمديد الإجازات",
            subheader: "ابحث وفلتر الإجازات أو أضف تمديد جديد",
          }}
        />
        {loading ? (
          <p className="text-center text-gray-500 py-6 text-lg font-medium">
            ⏳ جاري تحميل البيانات...
          </p>
        ) : extensions.length > 0 ? (
         <>
          <ReusableTable data={extensions} columns={columns} />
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
            لا توجد تمديدات حالياً
          </p>
        )}
      </LeavePage>
      {isOpen("ViewExtension") && (
        <ViewModal
          isOpen={isOpen("ViewExtension")}
          title="عرض تفاصيل تمديد الإجازة"
          Icon={Repeat}
          onClose={closeModal}
        >
          <ViewDetailsExtension data={selectedExtension} />
        </ViewModal>
      )}
      {isOpen("AddExtension") && (
        <AddModal
          header={"إضافة تمديد إجازة"}
          isOpen={isOpen("AddExtension")}
          closeModal={closeModal}
          size="xl"
        >
          <ExtensionData closeModal={closeModal} fechfunction={fetchExtensions} />
        </AddModal>
      )}
    </>
  );
}
