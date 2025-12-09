import React, { useState, useMemo, useEffect } from "react";
import {
  format,
  subMonths,
  addMonths,
  getDaysInMonth,
  startOfMonth,
  isToday,
  getDate,
} from "date-fns";
import { MdOutlineKeyboardArrowLeft } from "react-icons/md";
import { MdOutlineKeyboardArrowRight } from "react-icons/md";
import { Link } from "react-router-dom";
// import profileImage from "../../assets/image_bf70f7.png";
import { apiClient } from "../../services/apiConfig"
import { eachDayOfInterval, parseISO } from "date-fns"

import { FiSun, FiClock, FiCheckCircle, FiLogOut, FiAlertCircle } from "react-icons/fi";
import { MdOutlineFingerprint, MdOutlineAttachMoney, MdOutlineWork } from "react-icons/md";
import { FaMoneyBillWave, FaHandshake, FaPlaneDeparture, FaClipboardList } from "react-icons/fa";
import { RiBankFill, RiTicket2Line, RiTaskLine } from "react-icons/ri";
import { AiOutlineFileText } from "react-icons/ai";
import { FcCheckmark } from "react-icons/fc";
import { MdAssignmentTurnedIn } from "react-icons/md";
import { FaPlane } from "react-icons/fa";

const getTimelinePeriods = (logType) => {
  switch (logType) {
    case "today":
      return {
        periods: [
          {
            start: 0,
            width: 25,
            bgClass: "bg-blue-500",
            label: "Working time",
            labelBgClass: "bg-black",
          },
          {
            start: 25,
            width: 10,
            bgClass: "bg-green-500",
            label: "Break",
            labelBgClass: "bg-black",
            labelOffset: "-10%",
          },
          { start: 35, width: 25, bgClass: "bg-blue-500" },
          {
            start: 60,
            width: 15,
            bgClass: "bg-orange-500",
            label: "Over time",
            labelBgClass: "bg-black",
          },
        ],
        showApprove: true,
        totalTimeText: "Working time (3h 10m)",
      };
    case "day_off":
      return {
        periods: [
          {
            start: 0,
            width: 100,
            bgClass: "bg-yellow-500",

          },
        ],
        showApprove: false,
      };
    case "late":
      return {
        periods: [
          {
            start: 0,
            width: 10,
            bgClass: "bg-orange-500",
            label: "Late",
            labelBgClass: "bg-black",
          },
          {
            start: 10,
            width: 10,
            bgClass: "bg-green-500",
            label: "Break",
            labelBgClass: "bg-black",
            labelOffset: "-5%",
          },
          {
            start: 20,
            width: 50,
            bgClass: "bg-blue-500",
            label: "Working time",
            labelBgClass: "bg-black",
          },
        ],
        showApprove: false,
      };
    case "working":
      return {
        periods: [
          {
            start: 0,
            width: 30,
            bgClass: "bg-blue-500",
            label: "Working time",
            labelBgClass: "bg-black",
          },
          {
            start: 30,
            width: 10,
            bgClass: "bg-green-500",
            label: "Break",
            labelBgClass: "bg-black",
            labelOffset: "-5%",
          },
          {
            start: 40,
            width: 30,
            bgClass: "bg-blue-500",
            label: "Working time",
            labelBgClass: "bg-black",
          },
        ],
        // showApprove: false,
      };
    case "none":
    default:
      return {
        periods: [
          {
            start: 0,
            width: 100,
            bgClass: "bg-gray-300 opacity-50",
            label: "No activity recorded",
            labelBgClass: "bg-gray-500",
          },
        ],
        showApprove: false,
      };
  }
};
const getLeaveDates = (from, to) => {
  if (!from || !to) return [];
  const start = parseISO(from);
  const end = parseISO(to);
  return eachDayOfInterval({ start, end }).map((date) =>
    format(date, "yyyy-MM-dd")
  );
};

const TimelineBar = ({ periods, showApprove }) => (
  <div className="relative pt-6">
    <div className="flex justify-between text-xs text-gray-400 mb-2 absolute -top-1 left-0 w-full">
      {[9, 11, 13, 15, 17, 19, 21, 23].map((h) => (
        <span key={h} className="w-1 text-center -ml-0.5">
          {h}:00
        </span>
      ))}
    </div>
    <div className="absolute top-4 left-0 w-full h-2 bg-gray-200 rounded-full"></div>
    {periods.map((p, index) => (
      <div
        key={index}
        className={`absolute top-4 h-2 rounded-full ${p.bgClass}`}
        style={{ left: `${p.start}%`, width: `${p.width}%` }}
      >
        {p.label && (
          <span
            className={`absolute -top-7 text-[10px] whitespace-nowrap font-medium text-white px-2 py-0.5 rounded ${p.labelBgClass}`}
            style={{ left: p.labelOffset || "0%" }}
          >
            {p.label}
          </span>
        )}
      </div>
    ))}
  </div>
);
export default function Profile() {
  const today = new Date();
  const initialDate = new Date();
  const [currentDate, setCurrentDate] = useState(initialDate);
  const [employeeData, setEmployeeData] = useState(null);

  const handleMonthChange = (direction) => {
    setCurrentDate((prevDate) =>
      direction === "next" ? addMonths(prevDate, 1) : subMonths(prevDate, 1)
    );
  };


  const FetchEmployeeData = async () => {
    try {
      const response = await apiClient("/api/v1/profile", {
        method: "GET",
      });

      if (response?.data) {
        setEmployeeData(response.data);
      }
    } catch (error) {
      console.error("Failed to fetch employee data:", error);
    }
  };

  useEffect(() => {
    FetchEmployeeData();
  }, []);
  console.log("Metrics loan_count:", employeeData); // 👈 Add this

  const leaveDates = useMemo(() => {
    if (!employeeData?.leave_date_from || !employeeData?.leave_date_to) return [];
    return getLeaveDates(employeeData.leave_date_from, employeeData.leave_date_to);
  }, [employeeData]);

  const profileIMG = employeeData?.photo;

  console.log("Employee photo:", profileIMG);

  const daysOfMonth = useMemo(() => {
    const daysInMonth = getDaysInMonth(currentDate);
    const start = startOfMonth(currentDate);
    const days = Array.from({ length: daysInMonth }, (_, i) => {
      const dayDate = new Date(start.getFullYear(), start.getMonth(), i + 1);
      const dayKey = format(dayDate, "yyyy-MM-dd");

      let type = "none";

      if (isToday(dayDate)) {
        type = "today";
      } else if (leaveDates.includes(dayKey)) {
        type = "day_off"; // this will render yellow color
      }

      const log = {
        type,
        clockIn: "—",
        clockOut: "—",
        duration: "—",
        status: null,
      };

      return {
        date: dayDate,
        logEntry: log,
        type,
        timelineData: getTimelinePeriods(type),
      };
    });

    return days.reverse();
  }, [currentDate, leaveDates]);

  const metrics = useMemo(() => {
    if (!employeeData) return [];

    return [
      { title: <span className="flex items-center gap-1"><FiSun className="text-yellow-500" /> أيام الإجازات</span>, value: 12, color: "text-blue-500" },
      { title: <span className="flex items-center gap-1"><FiClock className="text-indigo-500" /> تمديدات الإجازات</span>, value: 4, color: "text-blue-500" },
      { title: <span className="flex items-center gap-1"><FiCheckCircle className="text-green-500" /> مباشرة العمل بعد الإجازة</span>, value: 5, color: "text-blue-500" },
      { title: <span className="flex items-center gap-1"><FiLogOut className="text-red-500" /> الانصراف المبكر</span>, value: 9, color: "text-blue-500" },
      { title: <span className="flex items-center gap-1"><FiAlertCircle className="text-orange-500" /> التأخير عن الدوام</span>, value: 9, color: "text-blue-500" },
      { title: <span className="flex items-center gap-1"><MdOutlineFingerprint className="text-purple-500" /> تصحيح البصمة</span>, value: 9, color: "text-blue-500" },
      { title: <span className="flex items-center gap-1"><MdOutlineAttachMoney className="text-emerald-500" /> السلف المالية</span>, value: 9, color: "text-blue-500" },
      { title: <span className="flex items-center gap-1"><RiBankFill className="text-blue-700" /> العهد المالية</span>, value: employeeData.custody_count ?? 0, color: "text-red-500" },
      { title: <span className="flex items-center gap-1"><FaClipboardList className="text-blue-700" /> العهد غير المالية</span>, value: employeeData.custody_count ?? 0, color: "text-red-500" },
      { title: <span className="flex items-center gap-1"><FaMoneyBillWave className="text-green-600" /> تعويض المصروفات</span>, value: employeeData.custody_count ?? 0, color: "text-red-500" },
      { title: <span className="flex items-center gap-1"><MdOutlineWork className="text-teal-600" /> صرف بدل مهمة العمل</span>, value: employeeData.custody_count ?? 0, color: "text-red-500" },
      { title: <span className="flex items-center gap-1"><RiTicket2Line className="text-indigo-600" /> صرف بدل التذاكر</span>, value: employeeData.custody_count ?? 0, color: "text-red-500" },
      { title: <span className="flex items-center gap-1"><MdAssignmentTurnedIn className="text-green-600" /> تكليف بمهمة عمل</span>, value: employeeData.total_overtime ?? 0, color: "text-blue-500" },
      { title: <span className="flex items-center gap-1"><FaPlane className="text-blue-600" /> حجز تذاكر سفر لمهمة عمل</span>, value: employeeData.total_overtime ?? 0, color: "text-blue-500" },
      { title: <span className="flex items-center gap-1"><FcCheckmark className="text-green-600" /> مباشرة بعد إنهاء مهمة عمل</span>, value: employeeData.total_overtime ?? 0, color: "text-blue-500" },
      { title: <span className="flex items-center gap-1"><FiClock className="text-blue-500" /> تسجيل بعمل إضافي</span>, value: employeeData.custody_count ?? 0, color: "text-red-500" },
      { title: <span className="flex items-center gap-1"><RiTaskLine className="text-orange-600" /> تكليف بعمل إضافي</span>, value: employeeData.custody_count ?? 0, color: "text-red-500" },
      { title: <span className="flex items-center gap-1"><AiOutlineFileText className="text-gray-700" /> الاستقالة</span>, value: employeeData.payslip_count ?? 0, color: "text-blue-500" },
      { title: <span className="flex items-center gap-1"><FaPlaneDeparture className="text-blue-500" /> التأشيرات</span>, value: employeeData.payslip_count ?? 0, color: "text-blue-500" },
      { title: <span className="flex items-center gap-1"><FiCheckCircle className="text-green-500" /> الموافقة على التأشيرات</span>, value: employeeData.payslip_count ?? 0, color: "text-blue-500" },
      { title: <span className="flex items-center gap-1"><FaHandshake className="text-gray-500" /> الطلبات المفتوحة</span>, value: employeeData.loan_count ?? 0, color: "text-gray-500" },
      { title: <span className="flex items-center gap-1"><AiOutlineFileText className="text-gray-500" /> تعريف الراتب</span>, value: 2, color: "text-gray-500" },
    ];

    ;

  }, [employeeData]);

  return (
    <div
      className="md:p-10 bg-gray-50 min-h-screen font-sans"
      style={{ fontFamily: "Cairo" }}
    >
      <div className="flex justify-between items-start mb-8">
        <div className="flex items-center">
          <img
            src={profileIMG}
            // src={employeeData?.photo .base64 ? `employeeData:photo/png;base64,${employeeData?.photo .base64}`:""}
            alt="Profile"
            className="w-16 h-16 rounded-full object-cover ring-2 ring-[#548ea4]"
          />
          <div className="flex flex-col space-y-4">
            {employeeData && (
              <>
                <h5 className="text-xl font-bold text-gray-800 leading-none pt-[30px] pr-[10px]">
                  {employeeData.name}
                </h5>
                <div className="flex items-start gap-x-12 m-2">
                  <div>
                    <p className="text-sm text-gray-500 font-normal">الدور</p>
                    <p className="text-base font-bold text-gray-900 mt-0.5">
                      {employeeData.job}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500 font-normal">رقم الجوال</p>
                    <div className="inline-flex mt-0.5">
                      <p className="text-base font-bold text-[#548ea4] px-3 py-1 rounded-lg bg-green-100">
                        {employeeData.phone}
                      </p>
                    </div>
                  </div>

                  <div>
                    <p className="text-sm text-gray-500 font-normal">البريد الإلكتروني</p>
                    <p className="text-base font-bold text-gray-900 mt-0.5">
                      {employeeData.email}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500 font-normal">القسم</p>
                    <p className="text-base font-bold text-gray-900 mt-0.5">
                      {employeeData.department}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500 font-normal">المدير</p>
                    <p className="text-base font-bold text-gray-900 mt-0.5">
                      {employeeData.manager}
                    </p>
                  </div>


                </div>
              </>
            )}
          </div>
        </div>
        {/* <div className="flex">
                    <Link to="/New-Leave">
                        <MdOutlineKeyboardArrowLeft className="w-8 h-8 flex items-center justify-center border border-gray-300 rounded-md text-[#548ea4] hover:bg-gray-100" />
                    </Link>

                </div> */}
      </div>
      <div className="grid grid-cols-2 md:grid-cols-6 gap-4 bg-white p-6 rounded-xl shadow-md mb-8">
        {metrics.map((metric, index) => (
          <div
            key={index}
            className={`pr-4 ${index < metrics.length - 1 ? "border-r border-gray-200" : ""
              }`}
          >
            <p className="text-sm text-gray-500 mb-1">{metric.title}</p>
            <h2 className="text-3xl font-bold text-gray-800 mb-1">
              {metric.value}
            </h2>
            <p className={`text-xs ${metric.color}`}>{metric.change}</p>
          </div>
        ))}
      </div>
      <div className="bg-white p-6 rounded-xl shadow-md">
        <div className="flex justify-between items-center mb-6">
          <div className="flex items-center space-x-3">
            <h2 className="text-xl font-semibold text-gray-800 ml-2">
              {format(currentDate, "MMMM yyyy")}
            </h2>
            <button
              onClick={() => handleMonthChange("next")}
              className="w-8 h-8 flex items-center justify-center border border-gray-300 rounded-md text-gray-500 hover:text-gray-800 hover:bg-gray-100"
            >
              <MdOutlineKeyboardArrowRight />
            </button>
            <button
              onClick={() => handleMonthChange("prev")}
              className="w-8 h-8 flex items-center justify-center border border-gray-300 rounded-md text-gray-500 hover:text-gray-800 hover:bg-gray-100"
            >
              <MdOutlineKeyboardArrowLeft />
            </button>
          </div>
        </div>
        <div className="max-h-[500px] overflow-y-auto pr-2">
          {daysOfMonth.map(({ date, logEntry, type, timelineData }, index) => {
            const dayOfWeek = format(date, "EEEE");
            const dayOfMonth = format(date, "d");
            let dayTitle;
            if (type === "today") {
              dayTitle = "Today";
            } else {
              dayTitle = `${dayOfWeek}, ${dayOfMonth}`;
            }
            return (
              <div
                key={index}
                className="py-5 border-b border-gray-100 last:border-b-0"
              >
                <div className="grid grid-cols-12 gap-4 items-start">
                  <div className="col-span-2">
                    <h3
                      className={`font-semibold ${type === "today" ? "text-indigo-600" : "text-gray-800"
                        }`}
                    >
                      {dayTitle}
                    </h3>
                    {type === "today" && (
                      <p className="text-sm text-gray-500">
                        {format(date, "MMMM")}
                      </p>
                    )}

                    <p className="text-sm text-gray-500 mt-2">Clock-in:</p>
                    <p className="font-semibold text-gray-800">
                      {logEntry.clockIn || "—"}
                    </p>
                  </div>
                  <div className="col-span-8">
                    <TimelineBar
                      periods={timelineData.periods}
                      showApprove={timelineData.showApprove}
                    />
                  </div>
                  <div className="col-span-2 text-right pt-2">
                    {logEntry.status && (
                      <div className="text-green-600 flex justify-end items-center mb-2 text-sm">
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          className="h-4 w-4 mr-1"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={3}
                            d="M5 13l4 4L19 7"
                          />
                        </svg>
                        {logEntry.status}
                      </div>
                    )}
                    <p className="text-sm text-gray-500">Clock-out:</p>
                    <p className="font-semibold text-gray-800">
                      {logEntry.clockOut || "—"}
                    </p>
                    <p className="text-xl font-bold text-gray-800 mt-1">
                      {logEntry.duration || "—"}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
