import { MenuItem } from "react-pro-sidebar";
export default function SidebarServices({ services, collapsed }) {
    return (
        <>
            <div
                className="absolute bottom-4 left-0 right-0 px-4"
                style={{ width: collapsed ? "100px" : "320px", transition: "0.3s" }}>
                {services.map((service, i) => (
                    <MenuItem
                        key={i}
                        icon={<span className="text-xl">{service.icon}</span>}
                        component={<a href={service.path} target="_blank" rel="noopener noreferrer" />}
                        rootStyles={{
                            "& > .ps-menu-button": {
                                display: "flex",
                                justifyContent: collapsed ? "center" : "flex-start",
                                padding: "8px 12px",
                                borderRadius: "8px",
                                "&:hover": { backgroundColor: "#f3f4f6" },
                            },
                        }}>
                        {!collapsed && service.title}
                    </MenuItem>
                ))}
            </div>
        </>
    );
}
