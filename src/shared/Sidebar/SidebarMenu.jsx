import { Menu, SubMenu, MenuItem } from "react-pro-sidebar";
import { Link, useLocation } from "react-router-dom";

export default function SidebarMenu({ data, openSubMenu, onToggle }) {
    const location = useLocation();
    const currentPath = location.pathname;
    const isActive = (path) => {
        return currentPath === path || currentPath.endsWith(`/${path}`);
    };
    const isSubMenuActive = (subitems) =>
        subitems.some((item) => currentPath === item.path);
    return (
        <>
            <Menu>
                {data.map((item, index) => (
                    <SubMenu
                        key={index}
                        label={item.title}
                        icon={<span className="text-xl">{item.icon}</span>}
                        open={openSubMenu === index}
                        onOpenChange={() => onToggle(index)}
                        rootStyles={{
                            "& > .ps-menu-button": {
                                backgroundColor: isSubMenuActive(item.subitems) ? "#e5e7eb" : "#fff",
                                borderLeft: isSubMenuActive(item.subitems)
                                    ? "4px solid #6b7280"
                                    : "4px solid transparent",
                            },
                        }}
                    >
                        {item.subitems.map((sub, subIndex) => (
                            <MenuItem
                                key={subIndex}
                                icon={<span className="text-lg">{sub.icon}</span>}
                                component={<Link to={sub.path} />}
                                active={isActive(sub.path)}
                            >
                                {sub.title}
                            </MenuItem>
                        ))}
                    </SubMenu>
                ))}
            </Menu>
        </>
    );
}
