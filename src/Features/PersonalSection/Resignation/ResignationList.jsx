import { Eye, FileSearch } from "lucide-react";
import AddModal from "../../../shared/AddModal/AddModal";
import Filteration from "../../../shared/Fiteration/Filteration";
import { useState, useEffect } from "react";
import useModal from "../../../hooks/useModal ";
import ReusableTable from "../../../shared/ReusableTable/TableShared";
import ViewModal from "../../../shared/ViewModal/ViewModal";
import ViewDetails from "./ViewDetails";
import PersonalPage from "../../../pages/PersonalPage";
import ResignationData from "./ResignationData";
import { States , getStateColor } from "../../../shared/Utils/Utils";
import { apiClient } from "../../../services/apiConfig";

export default function ResignationList() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [pagination, setPagination] = useState(null);
  const [currentPage, setCurrentPage] = useState(0);
    const fetchData = async (currentPage, pageSize = 20) => {
          setLoading(true); 
      try {
        const response = await apiClient(
          "/api/v1/get_data?model=hr.resignation",
          {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            credentials: "include",
            body: JSON.stringify({
              filter: "[('request_type','=','resignation_request')]",
              fields:
                "resignation_request_date,notice_end_date,last_working_day,resignation_reason,notice_exemption,contract_type,states",
            page_number: 1 + currentPage,
            page_size: pageSize,
            }),
          }
        );

        if (response.status === 200 && response.data) {
          const mappedData = response.data.map((item) => ({
            id: item.id,
            lastWorkDate: item.last_working_day,
            noticeWaiver: item.notice_exemption,
            requestDate: item.resignation_request_date,
            resignation_reason: item.resignation_reason,
            noticeEndDate: item.notice_end_date,
            contractType: item.contract_type,
            state: States[item.states] || "—",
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

    const contractTypeTranslations = {
    limited: "عقد محدد المدة",
    unlimited: "عقد غير محدد المدة",
  };
    const noticeWaiverTranslations = {
    yes: "نعم",
    no: "لا", 
  };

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
      key: "تاريخ تقديم الطلب",
      title: "تاريخ تقديم الطلب",
      className: "font-medium text-gray-700",
      render: (row) => row.requestDate,
    },
    {
      key: "تاريخ نهاية فترة الإشعار",
      title: "تاريخ نهاية فترة الإشعار",
      className: "font-medium text-gray-700",
      render: (row) => row.noticeEndDate,
    },
    {
      key: "تاريخ آخر يوم عمل للموظف",
      title: "تاريخ آخر يوم عمل للموظف",
      className: "font-medium text-gray-700",
      render: (row) => row.lastWorkDate,
    },
    {
      key: "طلب إعفاء من فترة الإشعار",
      title: "طلب إعفاء من فترة الإشعار",
      // render: (row) => row.noticeWaiver,
      render : (row) => noticeWaiverTranslations[row.noticeWaiver] || row.noticeWaiver,
    },
      {
        key: "نوع العقد",
        title: "نوع العقد",
        render: (row) => contractTypeTranslations[row.contractType] || row.contractType,
      }
      ,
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
          onAddNew={{ title: "انشاء", onClick: handleAddItem }}
          title={{
            headerTitle: "طلبات الاستقالة",
            subheader: "يمكنك البحث أو إضافة طلب جديد لاستقالة موظف.",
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
    لا توجد طلبات استقالة حالياً
  </p>
)}

      </PersonalPage>
      {isOpen("ViewDetails") && (
        <ViewModal
          isOpen={isOpen("ViewDetails")}
          title="عرض تفاصيل طلب الاستقالة"
          Icon={FileSearch}
          onClose={closeModal}
        >
          <ViewDetails data={selectedItem} />
        </ViewModal>
      )}
      {isOpen("AddItem") && (
        <AddModal
          header={"طلب استقالة"}
          isOpen={isOpen("AddItem")}
          closeModal={closeModal}
          size="xl"
        >
          <ResignationData closeModal={closeModal} fetchfunction={fetchData}/>
        </AddModal>
      )}
    </>
  );
}
