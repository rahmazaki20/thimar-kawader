import { useState } from "react";
import { Sidebar, Menu } from "react-pro-sidebar";
import SidebarHeader from "./SidebarHeader";
import SidebarMenu from "./SidebarMenu";
import SidebarServices from "./SidebarServices";
import { DataSideBar, ServiceData } from "./DataSidebar";

export default function SideBar() {
  const [collapsed, setCollapsed] = useState(false);
  const [openSubMenu, setOpenSubMenu] = useState(null);

  return (
    <>
      <Sidebar
        collapsed={collapsed}
        width="320px"
        collapsedWidth="100px"
        backgroundColor="white"
        rootStyles={{
          border: "none",
          boxShadow: "2px 0 15px rgba(0,0,0,0.1)",
          fontFamily: "Cairo",
        }}
      >
        <SidebarHeader
          collapsed={collapsed}
          onToggle={() => setCollapsed(!collapsed)}
        />
        <Menu>
          <SidebarMenu
            data={DataSideBar}
            openSubMenu={openSubMenu}
            onToggle={(i) => setOpenSubMenu(openSubMenu === i ? null : i)}
          />
        </Menu>
        <hr className="my-4 border-gray-200" />
        <Menu>
          <SidebarServices services={ServiceData} collapsed={collapsed} />
        </Menu>
      </Sidebar>
    </>
  );
}
