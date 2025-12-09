import { useState, useEffect } from "react";
import { ClipboardList, Eye, CheckCircle, Plus } from "lucide-react";
import useModal from "../../../hooks/useModal ";
import ViewModal from "../../../shared/ViewModal/ViewModal";
import AddModal from "../../../shared/AddModal/AddModal";
import LeaveData from "./LeaveData";
import VisaData from "../../PersonalSection/visa/VisaData";
import ReusableTable from "../../../shared/ReusableTable/TableShared";
import Filteration from "../../../shared/Fiteration/Filteration";
import { useFilter } from "../../../hooks/useFilter";
import LeavePage from "../../../pages/LeavePage";
import ViewDetailsLeaves from "./ViewDetailsLeaves";
import ExtensionData from "../ExtensionLeave/ExtensionData";
import WorkAfterLeaveListData from "../WorkAfter-Leave/WorkAfterLeaveListData";
import { apiClient } from "../../../services/apiConfig";

export default function LeaveList() {
  const { isOpen, closeModal, openModal } = useModal();
  const [selectedVacation, setSelectedVacation] = useState(null);
  const [selectedExtensionOfLeave, setSelectedExtensionOfLeave] =
    useState(null);
  const [selectedDirectRequest, setSelectedDirectRequest] = useState(null);
  const [activeModal, setActiveModal] = useState("leave");
  const [vacations, setVacations] = useState([]);
  const [pagination, setPagination] = useState(null);
  const [currentPage, setCurrentPage] = useState(0);
  const [loading, setLoading] = useState(false);

  const leaveStates = {
    draft: "للإرسال",
    confirm: "بانتظار الموافقة",
    refuse: "تم الرفض",
    validate: "تمت الموافقة",
    validate1: "الموافقة النهائية",
  };

  const getStateColor = (state) => {
    switch (state) {
      case "تمت الموافقة": 
        return "bg-green-500 text-white px-3 py-1 rounded-lg";
      case "الموافقة النهائية":
        return "bg-blue-500 text-white px-3 py-1 rounded-lg";
      case "تم الرفض": 
        return "bg-red-500 text-white px-3 py-1 rounded-lg";
      case "بانتظار الموافقة": 
        return "bg-yellow-500 text-white px-3 py-1 rounded-lg";
      case "للإرسال": 
        return "bg-gray-500 text-white px-3 py-1 rounded-lg";
      default:
        return "bg-gray-200 text-gray-700 px-3 py-1 rounded-lg";
    }
  };

  const fetchVacations = async (page = 0, pageSize = 20) => {
    setLoading(true);
    try {
      const response = await apiClient("/api/v1/get_data?model=hr.leave", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({
          filter: "[]",
          fields:
            "holiday_status_id,request_date_to,number_of_days_display,name,display_name,state,number_of_hours_text",
          page_number: page,
          page_size: pageSize,
        }),
      });

      if (response?.data) {
        const mappedVacations = response.data.map((item) => ({
          id: item.id,
          type:[item.holiday_status_id[1]] ||
            item.holiday_status_id[1],
          startDate: item.request_date_from
            ? item.request_date_from.split("T")[0]
            : "—",
          endDate: item.request_date_to
            ? item.request_date_to.split("T")[0]
            : "—",
          days: item.number_of_days_display,
          reason: item.name || "—",
          vacationName: item.display_name
            ? item.display_name.replace(":", ":\n")
            : "—",
          state: leaveStates[item.state] || item.state || "—",
        }));
        setVacations(mappedVacations);
        setPagination(response.pagination_info);
        setCurrentPage(response.pagination_info.currentPageNumber);
      }
    } catch (error) {
      console.error("Error fetching vacations:", error);
    } finally {
      setLoading(false);
    }
  };
  useEffect(() => {
    fetchVacations(currentPage);
  }, [currentPage]);

  const [width, setWidth] = useState(
    typeof window !== "undefined" ? window.innerWidth : 1200
  );

  useEffect(() => {
    const onResize = () => setWidth(window.innerWidth);
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  const showTypeAndDays = width >= 1200;
  const showDates = width >= 900;
  const searchFilterConfig = {
    filters: [
      {
        key: "نوع الإجازة",
        type: "select",
        placeholder: "اختر نوع الإجازة",
        filterFunction: (item, value) => item.type === value,
        getUniqueValues: (data) => [...new Set(data.map((item) => item.type))],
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
  } = useFilter(vacations, searchFilterConfig);

  const handleViewVacation = (id) => {
    setSelectedVacation(vacations.find((vacation) => vacation.id === id));
    openModal("ViewVacation");
  };
  const handleAddVacation = () => {
    openModal("AddVacation");
  };

  const handleExtensionOfLeave = (id) => {
    setSelectedExtensionOfLeave(vacations.find((v) => v.id === id));
    openModal("ExtendVacation");
  };

  const handleDirectRequest = (id) => {
    setSelectedDirectRequest(vacations.find((v) => v.id === id));
    openModal("DirectWork");
  };

  const getTypeColor = (type) => {
    switch (type) {
      case "إجازة سنوية":
        return "bg-blue-100 text-blue-800 border-blue-200";
      case "إجازة مرضية":
        return "bg-purple-100 text-purple-800 border-purple-200";
      case "إجازة طارئة":
        return "bg-orange-100 text-orange-800 border-orange-200";
      default:
        return "bg-gray-100 text-gray-800 border-gray-200";
    }
  };

  const columns = [
    ...(showTypeAndDays
      ? [
          {
            key: "type",
            title: "نوع الإجازة",
            render: (row) => (
        <span
          className={`inline-block px-3 py-2 rounded-lg text-sm font-medium border whitespace-normal break-words ${getTypeColor(
            row.type
          )}`}
        >
          {row.type}
        </span>
            ),
          },
        ]
      : []),

    ...(showDates
      ? [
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
          ...(showTypeAndDays
            ? [
                {
                  key: "days",
                  title: "عدد الأيام",
                  render: (row) => (
                  <span className="inline-block px-3 py-2 bg-green-100 text-green-800 rounded-lg text-sm font-bold border border-green-200 whitespace-normal break-words">
              {row.days} أيام
            </span>
                              ),
                },
              ]
            : []),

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
        ]
      : []),

    {
      key: "action",
      title: "الإجراءات",
      render: (row) => (
        <div className="flex items-center justify-center gap-1">
          <button
            onClick={() => handleViewVacation(row.id)}
            title="عرض التفاصيل"
            className="bg-gray-100 hover:bg-gray-200 text-gray-800 p-1 rounded-md flex items-center justify-center transition"
          >
            <Eye className="w-4 h-4 mt-1" />

            <span className="hidden md:inline ms-2">عرض التفاصيل</span>
          </button>

          <button
            onClick={() => handleExtensionOfLeave(row.id)}
            title="تمديد الإجازة"
            className="bg-green-100 hover:bg-green-200 text-green-700 p-1 rounded-md flex items-center justify-center transition"
          >
            <Plus className="w-4 h-4 mt-1" />
            <span className="te hidden md:inline ms-2">تمديد الإجازة</span>
          </button>

          <button
            onClick={() => handleDirectRequest(row.id)}
            title="مباشرة العمل"
            className="bg-blue-100 hover:bg-blue-200 text-blue-700 p-1 rounded-md flex items-center justify-center transition"
          >
            <CheckCircle className="w-4 h-4 mt-1" />
            <span className="hidden md:inline ms-2">مباشرة العمل</span>
          </button>
        </div>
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
            headerTitle: "فلترة وإدارة طلبات الإجازات",
            subheader: "ابحث وفلتر الإجازات أو أضف إجازة جديدة",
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
              <div className="flex justify-end mt-6 gap-2">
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
            لا توجد إجازات حالياً
          </p>
        )}
      </LeavePage>

      {isOpen("ViewVacation") && (
        <ViewModal
          isOpen={isOpen("ViewVacation")}
          onClose={closeModal}
          title={"عرض تفاصيل الإجازة"}
          Icon={ClipboardList}
        >
          <ViewDetailsLeaves Vacation={selectedVacation} />
        </ViewModal>
      )}
      {isOpen("AddVacation") && (
        <AddModal
          header={"اضافة اجازة جديدة"}
          isOpen={isOpen("AddVacation")}
          closeModal={closeModal}
          size="xl"
        >
          {activeModal === "leave" && (
            <LeaveData
              closeModal={closeModal}
              fetchFunction={fetchVacations}
              // fetchFunction={fetchFunction}
              openVisa={() => setActiveModal("visa")}
            />
          )}

          {activeModal === "visa" && (
            <VisaData closeModal={() => setActiveModal("leave")} />
          )}
        </AddModal>
      )}
      {isOpen("ExtendVacation") && (
        <AddModal
          header={"تمديد الإجازة"}
          isOpen={isOpen("ExtendVacation")}
          closeModal={closeModal}
          size="lg"
        >
          <ExtensionData
            closeModal={closeModal}
            vacation={selectedExtensionOfLeave}
          />
        </AddModal>
      )}

      {isOpen("DirectWork") && (
        <AddModal
          header={"طلب مباشرة العمل"}
          isOpen={isOpen("DirectWork")}
          closeModal={closeModal}
          size="lg"
        >
          <WorkAfterLeaveListData
            closeModal={closeModal}
            vacation={selectedDirectRequest}
          />
        </AddModal>
      )}
    </>
  );
}
