import { useState, useEffect, useRef } from "react";
import { Menu, LogOut, User, X, } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { Calendar, momentLocalizer } from "react-big-calendar";
import moment from "moment";
import { MenuItems } from "./menuItems";
import UserDropdown from "./UserDropdown";

export default function Navbar() {
  // const [currentPath, setCurrentPath] = useState("/dashboard");
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [selectedMenuItem, setSelectedMenuItem] = useState(null);
  const navigate = useNavigate();
  const localizer = momentLocalizer(moment);

  //   {
  //     id: "contract",
  //     title: "معلومات العقد",
  //     icon: FileText,
  //     component: <ContractItem />,
  //   },
  //   {
  //     id: "salary",
  //     title: "الراتب",
  //     icon: DollarSign,
  //     component: <SalaryItem />,
  //   },
  //   { id: "loan", title: "القروض", icon: CreditCard, component: <LoansItem /> },
  //   {
  //     id: "Custody",
  //     title: "العهدة",
  //     icon: FileText,
  //     component: <CustodyItem />,
  //   },
  //   {
  //     id: "Calendar",
  //     title: "التقويم",
  //     icon: Calendar1,
  //     component: <CalendarItem />,
  //   },
  //   {
  //     id: "insurance",
  //     title: "التأمين الطبي",
  //     icon: Heart,
  //     component: <InsuranceItem />,
  //   },
  //   {
  //     id: "family",
  //     title: "معلومات العائلة",
  //     icon: User,
  //     component: <FamilyItem />,
  //   },
  // ];

  const handleLogout = () => {
    localStorage.clear();
    navigate("/", { replace: true });
  };

  const myEventsList = [
    {
      title: "اجتماع مع الفريق",
      start: new Date(2025, 8, 28, 10, 0),
      end: new Date(2025, 8, 28, 11, 0),
    },
    {
      title: "مكالمة عميل",
      start: new Date(2025, 8, 29, 14, 30),
      end: new Date(2025, 8, 29, 15, 30),
    },
  ];

  const toggleMobileMenu = () => setMobileMenuOpen((prev) => !prev);
  const toggleDropdown = () => setDropdownOpen((prev) => !prev);

  const handleMenuItemClick = (item) => {
    setSelectedMenuItem(item);
    setSidebarOpen(true);
    setMobileMenuOpen(false);
  };

  const closeSidebar = () => {
    setSidebarOpen(false);
    setSelectedMenuItem(null);
  };

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const userData = localStorage.getItem("user");
  const user = JSON.parse(userData);

  return (
    <>
      <nav className="bg-white border-b border-gray-100 shadow-sm backdrop-blur-lg relative z-40 m-2">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 ">
          <div className="flex items-center justify-between h-16 ">
            <div className="hidden md:flex items-center space-x-2 m-2 ">
              {MenuItems.map((item) => {
                const IconComponent = item.icon;
                return (
                  <button
                    key={item.id}
                    onClick={() => handleMenuItemClick(item)}
                    className="group relative flex items-center justify-between px-4 py-2 m-5
                   rounded-md bg-white 
                   hover:scale-105 hover:shadow-md 
                   border border-transparent hover:border-[#548ea4]
                   transition-all duration-500"
                  >
                    <div className="w-12 h-12 flex items-center justify-center rounded-full border border-[#548ea4] bg-[#548ea4] text-white ">
                      <IconComponent className="w-7 h-7" />
                    </div>
                    <div className="overflow-hidden ml-2 transition-all duration-500 ">
                      <span
                        className="p-4 hidden text-sm font-lg text-gray-700 group-hover:inline whitespace-nowrap 
             -translate-x-4 group-hover:translate-x-0 
             transition-all duration-500
     "
                      >
                        {item.title}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
            <div className="hidden md:block">
              <div className="flex items-center space-x-4">

                <UserDropdown
                  user={user}
                  dropdownOpen={dropdownOpen}
                  toggleDropdown={toggleDropdown}
                  handleLogout={handleLogout}
                  dropdownRef={dropdownRef}
                />

              </div>
            </div>
            <div className="md:hidden">
              <button
                onClick={toggleMobileMenu}
                className="p-2 rounded-lg bg-gray-50 hover:bg-gray-100 border border-gray-200"
              >
                <Menu className="w-5 h-5 text-gray-700" />
              </button>
            </div>
          </div>
        </div>
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-gray-100 bg-white">
            <div className="px-4 py-4 space-y-2">
              {MenuItems.map((item) => {
                const IconComponent = item.icon;
                return (
                  <button
                    key={item.id}
                    onClick={() => handleMenuItemClick(item)}
                    className="flex items-center w-full space-x-3 p-3 rounded-lg text-gray-700 hover:bg-gray-50 hover:text-gray-900"
                  >
                    <IconComponent className="w-5 h-5" />
                    <span className="font-medium">{item.title}</span>
                  </button>
                );
              })}

              {/* Mobile User Info */}
              <div className="flex items-center space-x-3 p-3 rounded-lg bg-gray-50 mt-4">
                <div className="w-10 h-10 bg-gradient-to-br from-gray-100 to-gray-200 rounded-full flex items-center justify-center">
                  <User className="w-5 h-5 text-gray-600" />
                </div>
                <div>
                  <div className="font-semibold text-gray-800">
                    {user?.first_name}
                  </div>
                  <div className="text-sm text-gray-500">{user?.role}</div>
                </div>
              </div>

              <button
                onClick={handleLogout}
                className="flex items-center w-full p-3 rounded-lg text-red-500 hover:bg-red-50 hover:text-red-600"
              >
                <LogOut className="w-4 h-4 mr-3" />
                <span className="font-medium">Logout</span>
              </button>
            </div>
          </div>
        )}
      </nav>
      <div
        className={`fixed inset-0 bg-black bg-opacity-50 z-[9999] transition-opacity duration-300 ${sidebarOpen
          ? "opacity-100 pointer-events-auto"
          : "opacity-0 pointer-events-none"
          }`}
        onClick={closeSidebar}
      >
        <div
          className={`fixed right-0 top-0 h-full w-1/2 bg-white shadow-2xl transform transition-transform duration-300 z-[10000] ${sidebarOpen ? "translate-x-0" : "translate-x-full"
            }`}
          onClick={(e) => e.stopPropagation()}
        >
          <div className="flex items-center justify-between p-6 border-b border-gray-200 bg-gradient-to-r from-blue-50 to-indigo-50">
            <div className="flex items-center space-x-3">
              {selectedMenuItem && (
                <>
                  <div className="p-2 bg-blue-100 rounded-lg">
                    <selectedMenuItem.icon className="w-5 h-5 text-blue-600" />
                  </div>
                  <h2
                    className="text-lg font-bold text-gray-800"
                    id="sidebar-title"
                  >
                    {selectedMenuItem.title}
                  </h2>
                </>
              )}
            </div>
            <button
              onClick={closeSidebar}
              className="p-2 hover:bg-gray-100 rounded-lg"
            >
              <X className="w-5 h-5 text-gray-500" />
            </button>
          </div>

          <div className="p-4 overflow-y-auto h-full pb-20">
            {selectedMenuItem?.id === "training" ? (
              <div className="p-6 bg-white rounded-2xl border border-gray-200 shadow-sm">
                <Calendar
                  localizer={localizer}
                  events={myEventsList}
                  startAccessor="start"
                  endAccessor="end"
                  views={["month", "week", "day"]}
                  defaultView="month"
                  defaultDate={new Date()}
                  style={{ height: "600px" }}
                  rtl
                />
              </div>
            ) : (
              selectedMenuItem?.component
            )}
          </div>
        </div>
      </div>
    </>
  );
}
