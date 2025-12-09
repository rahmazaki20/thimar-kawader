import { useRef } from "react";
import { ChevronDown, LogOut, User } from "lucide-react";
import { Link } from "react-router-dom";

export default function UserDropdown({ user, dropdownOpen, toggleDropdown, handleLogout }) {
    const dropdownRef = useRef(null);
    return (
        <>
            <div ref={dropdownRef} className="relative">
                <button
                    onClick={toggleDropdown}
                    className="flex items-center space-x-3 px-4 py-2 rounded-full bg-gray-50 hover:bg-gray-100 border border-gray-200 shadow-sm hover:shadow-md">
                    <div className="w-8 h-8 bg-gradient-to-br from-gray-100 to-gray-200 rounded-full flex items-center justify-center">
                        <User className="w-4 h-4 text-gray-600" />
                    </div>
                    <div className="text-left">
                        <div className="text-sm font-semibold text-gray-800">{user?.result?.name}</div>
                        <div className="text-xs text-gray-500">{user?.result?.username}</div>
                    </div>
                    <ChevronDown
                        className={`w-4 h-4 text-gray-500 transition-transform duration-200 ${dropdownOpen ? "rotate-180" : ""
                            }`} />
                </button>
                {dropdownOpen && (
                    <div className="absolute right-0 mt-2 w-48 bg-white rounded-xl shadow-lg border border-gray-100 py-2 z-50">
                        <button
                            onClick={handleLogout}
                            className="flex items-center w-full px-4 py-2 text-sm text-red-500 hover:bg-red-50 hover:text-red-600">
                            <LogOut className="w-4 h-4 mr-3 ml-1" />
                            Logout
                        </button>
                        <Link to="/New-Leave/profile">
                            <button className="flex items-center w-full px-4 py-2 text-sm text-red-500 hover:bg-red-50 hover:text-red-600">
                                <User className="w-4 h-4 mr-3 ml-1" />
                                Profile
                            </button>
                        </Link>
                    </div>
                )}
            </div>
        </>
    );
}
