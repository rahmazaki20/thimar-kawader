import { useState } from "react";
import logo from "../../assets/MainLogo.png";
export default function SidebarHeader() {
    const [collapsed, setCollapsed] = useState(false);
    return (
        <>
            <div className="relative p-6  border-b-2 border-gradient-to-r from-blue-100 to-indigo-100">
                <div className="absolute inset-0 bg-gradient-to-r from-blue-500/5 to-indigo-500/5"></div>
                <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-blue-200/20 to-transparent rounded-full -translate-y-16 translate-x-16"></div>
                <div className="absolute bottom-0 left-0 w-24 h-24 bg-gradient-to-tr from-indigo-200/20 to-transparent rounded-full translate-y-12 -translate-x-12"></div>
                <div className="relative z-10">
                    <div className="flex items-center justify-between">
                        {!collapsed && (
                            <div className="flex items-center space-x-4 rtl:space-x-reverse">
                                <div className="relative">
                                    <img
                                        src={logo}
                                        className="w-12 h-12 object-contain bg-cover "
                                    />
                                </div>
                                <div>
                                    <h1 className="text-xl font-bold bg-gradient-to-r from-gray-800 to-gray-600 bg-clip-text text-transparent">
                                        كوادر
                                    </h1>
                                    <div className="flex items-center space-x-2 rtl:space-x-reverse mt-1">
                                        <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                                        <p className="text-gray-500 text-sm font-medium">
                                            إدارة الطلبات والمهام
                                        </p>
                                    </div>
                                </div>
                            </div>
                        )}

                        <div className="relative group  z-[9999]">
                            <button
                                onClick={() => setCollapsed(!collapsed)}
                                className="relative p-3 rounded-2xl bg-white/80 backdrop-blur-sm border border-gray-200/50 hover:border-blue-300/50 shadow-lg hover:shadow-xl transition-all duration-300 group-hover:scale-105"
                            >
                                <div className="absolute inset-0 bg-gradient-to-r from-blue-500/10 to-indigo-500/10 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                                <div className="relative flex items-center justify-center">
                                    <svg
                                        className={`w-5 h-5 text-gray-700 transition-all duration-300 ${collapsed ? "rotate-180" : ""
                                            }`}
                                        fill="none"
                                        stroke="currentColor"
                                        viewBox="0 0 24 24"
                                    >
                                        <path
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            strokeWidth={2.5}
                                            d="M11 19l-7-7 7-7m8 14l-7-7 7-7"
                                        />
                                    </svg>
                                </div>
                            </button>

                            <div className="absolute top-full left-1/2 transform -translate-x-1/2 mt-2 px-2 py-1 bg-gray-800 text-white text-xs rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-200 whitespace-nowrap z-50">
                                {collapsed ? "توسيع القائمة" : "تصغير القائمة"}
                                <div className="absolute -top-1 left-1/2 transform -translate-x-1/2 w-2 h-2 bg-gray-800 rotate-45"></div>
                            </div>
                        </div>
                    </div>

                    {collapsed && (
                        <div className="mt-4 flex justify-center">

                            <img
                                src={logo}
                                className="w-12 h-12 object-contain bg-cover "
                            />
                        </div>
                    )}
                </div>
            </div>
        </>
    )
}
