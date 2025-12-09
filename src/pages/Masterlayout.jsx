import { Outlet } from "react-router-dom";
import Navbar from "../shared/Navbar/Navbar";
import SideBar from "../shared/Sidebar/SideBar";

const MasterAdminLayout = () => {
  return (
    <div className="flex h-screen">
      <SideBar />
      <div className="flex-1 flex flex-col  min-h-screen">
        <Navbar />
        <div className="flex-1 overflow-y-auto bg-gray-50">

          <Outlet />
        </div>
      </div>
    </div>
  );
};

export default MasterAdminLayout;
