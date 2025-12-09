/* eslint-disable react/no-unknown-property */
import { Outlet, useLocation } from "react-router-dom";
import logo from "../assets/MainLogo.png";
import kwader from "../assets/image.png";
import { FaPhone, FaMapMarkerAlt, FaEnvelope, FaGlobe } from "react-icons/fa";

export default function AuthLayout() {
  const location = useLocation();
  const isRegisterPage = location.pathname === "/Register";
  return (
    <div className=" min-h-screen bg-gradient-to-br from-[#3A5A8C] to-white flex items-center justify-center p-4 relative overflow-hidden">
      <div className="absolute inset-0">
        <div className="absolute top-0 left-0 w-72 h-72 bg-gray-200/30 rounded-full blur-xl animate-pulse"></div>
        <div className="absolute top-0 right-20 w-96 h-96 bg-gray-100/50 rounded-full blur-2xl animate-bounce slow-bounce"></div>
        <div className="absolute bottom-20 left-1/4 w-64 h-64 bg-slate-100/40 rounded-full blur-xl animate-pulse delay-1000"></div>
        <div className="absolute top-1/4 right-1/3 w-32 h-32 border-2 border-gray-300/60 rotate-45 animate-spin-slow"></div>
        <div className="absolute bottom-1/3 left-1/4 w-24 h-24 border border-gray-200/70 rounded-full animate-ping slow-ping"></div>
      </div>
      <div className=" w-[70%] h-[80vh] rounded-[16px] flex justify-center bg-whiterelative z-10">
        <div
          className={`
           w-[50%] flex flex-col bg-white justify-start gap-14 p-10 backdrop-blur-sm rounded-r-2xl shadow-2xl   border border-white/40
            ${
              isRegisterPage
                ? "max-w-4xl w-full"
                : "max-w-2xl w-full sm:max-w-md md:max-w-lg lg:max-w-xl"
            }
          `}
        >
          <div className="flex justify-start mb-6">
            <div className="w-20 h-20 flex items-center justify-center  transition-all duration-300 hover:shadow-sm hover:scale-105">
              <img
                src={logo}
                alt="logoAuth"
                className="w-18 h-18 object-cover bg-cover "
              />
            </div>
          </div>
          <div className="text-center">
            <h2 className="text-[#141b2a] text-[27px]">تسجيل الدخول</h2>
          </div>
          <Outlet />
        </div>
        <div className="w-[50%] bg-white rounded-l-[16px] h-[80vh] overflow-hidden relative">
          <div className="absolute bg-black sm:text-[16px] opacity-20 inset-0 z-10"></div>
          <img
            src={kwader}
            className="w-full h-full object-cover object-center relative z-0"
            alt="food"
          />

          {/* ✅ التذييل داخل الصورة */}
          <div className="absolute bottom-4 left-0 right-0 z-20 flex flex-col items-center text-white text-sm space-y-2 px-4 text-center">
            <p className="font-semibold">
              صمم نفذ بواسطة شركة أريز لتقنية المعلومات
            </p>

            <div className="flex flex-wrap justify-center gap-4 items-center text-[11px] sm:text-[16px]">
              <div className="flex items-center gap-1">
                <FaPhone className="text-blue-300" />
                <span>966-568258558+</span>
              </div>

              <div className="flex items-center gap-1">
                <FaEnvelope className="text-yellow-300" />
                <span>info@areez.co</span>
              </div>

              <div className="flex items-center gap-1">
                <FaGlobe className="text-green-300" />
                <span>www.areez.co</span>
              </div>
            </div>
          </div>
        </div>
      </div>
      <style>{`
        @keyframes spin-slow {
          from {
            transform: rotate(45deg);
          }
          to {
            transform: rotate(405deg);
          }
        }
        .animate-spin-slow {
          animation: spin-slow 20s linear infinite;
        }
        .slow-bounce {
          animation: bounce 3s infinite;
        }
        .slow-ping {
          animation: ping 3s cubic-bezier(0, 0, 0.2, 1) infinite;
        }
      `}</style>
    </div>
  );
}
