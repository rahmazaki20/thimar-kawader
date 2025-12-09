import { RouterProvider } from "react-router";
import { createBrowserRouter } from "react-router-dom";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { useEffect } from "react";
import NotFoundPage from "./shared/NotFoundPage/NotFoundPage";
import Login from "./Features/Authentication/Login/Login";
import AuthLayout from "./pages/Authlayout";
import { Toaster } from "react-hot-toast";
import Masterlayout from "./pages/Masterlayout";
import "react-big-calendar/lib/css/react-big-calendar.css";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { Navigate } from "react-router-dom";
// import Dashboard from "./Features/Dashboard/Dashboard";
import LeaveList from "./Features/Vacation-and-Attendance/LeaveRequests/LeaveList";
import ExtensionlLeaveList from "./Features/Vacation-and-Attendance/ExtensionLeave/ExtensionlLeaveList";
import WorkAfterLeaveList from "./Features/Vacation-and-Attendance/WorkAfter-Leave/WorkAfterLeaveList";
import EarlyDepartureList from "./Features/Vacation-and-Attendance/early-departure/EarlyDepartureList";
import LateArrivalList from "./Features/Vacation-and-Attendance/late-arrival/LateArrivalList";
import FingerprintCorrectionList from "./Features/Vacation-and-Attendance/fingerprint-correction/FingerprintCorrectionList";
import RequestAdvanceList from "./Features/Financial-and-Compensation/Request-Advance/RequestAdvanceList";
import RequestFinancialList from "./Features/Financial-and-Compensation/Request-Financial/RequestFinancialList";
import RequestnonFinancialList from "./Features/Financial-and-Compensation/Request-non-Financial/RequestnonFinancialList";
import ReimbursementExpensesList from "./Features/Financial-and-Compensation/Request-Reimbursement-Expenses/ReimbursementExpensesList";
import WorkAssignmentList from "./Features/Financial-and-Compensation/Request -work-Assignment/WorkAssignmentList";
import RequestTicketList from "./Features/Financial-and-Compensation/ Request-Ticket/ RequestTicketList";
// import WorkAssignmentRequestList from "./Features/TaskSection/Work-Assignment-Request/WorkAssignmentRequestList";
import MissionAssignmentList from "./Features/TaskSection/work-mission-assignment/MissionAssignmentList";
import ResignationList from "./Features/PersonalSection/Resignation/ResignationList";
import VisaList from "./Features/PersonalSection/visa/VisaList";
import VisaApprovalList from "./Features/PersonalSection/visa-approval/VisaApprovalList";
import OpenRequestList from "./Features/PersonalSection/open-request/OpenRequestList";
import SalaryList from "./Features/PersonalSection/Salary/SalaryList";
import TravelBooking from "./Features/TaskSection/travel-booking/TravelBooking";
import MissionCompletion from "./Features/TaskSection/mission-completion/MissionCompletion";
import OvertimeRequest from "./Features/TaskSection/overtime-request/OvertimeRequest";
import OvertimeAssignment from "./Features/TaskSection/overtime-assignment/OvertimeAssignment";
import ProtectedRoute from "./ProtectedRoute/ProtectedRoute";
import Profile from "./shared/profile/Profile";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function App() {
  const queryClient = new QueryClient({
    defaultOptions: {
      queries: {
        staleTime: 60 * 1000,
        // staleTime: 0,
      },
    },
  });

  // const user = localStorage.getItem("user"); 

  const router = createBrowserRouter([
    {
      path: "/",
      element: <AuthLayout />,
      errorElement: <NotFoundPage />,
      children: [
        { index: true, element: <Login /> },
        { path: "Login", element: <Login /> },
      ],
    },
    
    // {
    //   path: "/profile",
    //   element: <Profile />,
    //   errorElement: <NotFoundPage />,
    // },
    {
      path: "/New-Leave",
      // element: user ? <Masterlayout /> : <Navigate to="/login" />,
      element: <Masterlayout />,
      errorElement: <NotFoundPage />,
      children: [
        {
          path: "profile",
          element: (
            <ProtectedRoute>
              <Profile />
            </ProtectedRoute>
          ),
        },
        {
          index: true,
          element: (
            <ProtectedRoute>
              <LeaveList />
            </ProtectedRoute>
          ),
        },
        {
          path: "New-Leave",
          element: (
            <ProtectedRoute>
              {" "}
              <LeaveList />{" "}
            </ProtectedRoute>
          ),
        },
        {
          path: "Extension-Leave",
          element: (
            <ProtectedRoute>
              {" "}
              <ExtensionlLeaveList />
            </ProtectedRoute>
          ),
        },
        {
          path: "work-after-leave",
          element: (
            <ProtectedRoute>
              <WorkAfterLeaveList />
            </ProtectedRoute>
          ),
        },
        {
          path: "early-departure",
          element: (
            <ProtectedRoute>
              <EarlyDepartureList />
            </ProtectedRoute>
          ),
        },
        {
          path: "late-arrival",
          element: (
            <ProtectedRoute>
              <LateArrivalList />{" "}
            </ProtectedRoute>
          ),
        },
        {
          path: "fingerprint-correction",
          element: (
            <ProtectedRoute>
              <FingerprintCorrectionList />
            </ProtectedRoute>
          ),
        },

        {
          path: "advance-request",
          element: (
            <ProtectedRoute>
              {" "}
              <RequestAdvanceList />
            </ProtectedRoute>
          ),
        },
        {
          path: "financial-custody",
          element: (
            <ProtectedRoute>
              {" "}
              <RequestFinancialList />{" "}
            </ProtectedRoute>
          ),
        },
        {
          path: "non-financial-custody",
          element: (
            <ProtectedRoute>
              {" "}
              <RequestnonFinancialList />{" "}
            </ProtectedRoute>
          ),
        },
        {
          path: "expense-reimbursement",
          element: (
            <ProtectedRoute>
              <ReimbursementExpensesList />{" "}
            </ProtectedRoute>
          ),
        },
        {
          path: "work-mission-allowance",
          element: (
            <ProtectedRoute>
              <WorkAssignmentList />{" "}
            </ProtectedRoute>
          ),
        },
        {
          path: "ticket-allowance",
          element: (
            <ProtectedRoute>
              <RequestTicketList />
            </ProtectedRoute>
          ),
        },
        // {
        //   path: "work-mission-request",
        //   element: <ProtectedRoute><WorkAssignmentRequestList /></ProtectedRoute>  ,
        // },
        {
          path: "work-mission-assignment",
          element: (
            <ProtectedRoute>
              <MissionAssignmentList />
            </ProtectedRoute>
          ),
        },
        {
          path: "travel-booking",
          element: (
            <ProtectedRoute>
              {" "}
              <TravelBooking />{" "}
            </ProtectedRoute>
          ),
        },
        {
          path: "mission-completion",
          element: (
            <ProtectedRoute>
              {" "}
              <MissionCompletion />{" "}
            </ProtectedRoute>
          ),
        },
        {
          path: "overtime-request",
          element: (
            <ProtectedRoute>
              {" "}
              <OvertimeRequest />
            </ProtectedRoute>
          ),
        },
        {
          path: "overtime-assignment",
          element: (
            <ProtectedRoute>
              <OvertimeAssignment />
            </ProtectedRoute>
          ),
        },
        {
          path: "resignation",
          element: (
            <ProtectedRoute>
              <ResignationList />
            </ProtectedRoute>
          ),
        },
        {
          path: "visa-request",
          element: (
            <ProtectedRoute>
              <VisaList />
            </ProtectedRoute>
          ),
        },
        {
          path: "visa-approval",
          element: (
            <ProtectedRoute>
              {" "}
              <VisaApprovalList />
            </ProtectedRoute>
          ),
        },
        {
          path: "open-request",
          element: (
            <ProtectedRoute>
              <OpenRequestList />
            </ProtectedRoute>
          ),
        },
        {
          path: "salary-certificate",
          element: (
            <ProtectedRoute>
              <SalaryList />
            </ProtectedRoute>
          ),
        },
      ],
    },
  ]);
  useEffect(() => {
    document.dir = "rtl";
    document.documentElement.lang = "ar";
    document.body.classList.add("rtl");
    return () => {
      document.body.classList.remove("rtl");
    };
  }, []);

  return (
    <>
      <QueryClientProvider client={queryClient}>
        <LocalizationProvider dateAdapter={AdapterDayjs}>
          <RouterProvider router={router} />
        </LocalizationProvider>
        <Toaster
          position="top-center"
          reverseOrder={false}
          toastOptions={{
            style: {
              direction: "rtl",
              textAlign: "right",
            },
          }}
        />
      </QueryClientProvider>
      <ToastContainer position="top-right" autoClose={3000} />
    </>
  );
}

export default App;
