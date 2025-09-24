import { useDispatch, useSelector } from "react-redux";
import type { RootState } from "../store/store";
import { toggleMenu } from "../store/slices/PTIT_IT04_CNTT3_SS35_EX5";

import {
  DashboardOutlined,
  UserOutlined,
  DollarOutlined,
  BarChartOutlined,
  FileOutlined,
  MenuFoldOutlined,
  MenuUnfoldOutlined,
} from "@ant-design/icons";

const menuItems = [
  { key: "dashboard", label: "Bảng điều khiển", icon: <DashboardOutlined /> },
  { key: "account", label: "Tài khoản", icon: <UserOutlined /> },
  { key: "asset", label: "Tài sản", icon: <DollarOutlined /> },
  { key: "stats", label: "Thống kê", icon: <BarChartOutlined /> },
  { key: "docs", label: "Tài liệu", icon: <FileOutlined /> },
];

export default function Menu() {
  const dispatch = useDispatch();
  const collapsed = useSelector((state: RootState) => state.menu.collapsed);

  return (
    <div
      style={{
        width: collapsed ? "60px" : "200px",
        background: "#001529",
        color: "white",
        minHeight: "100vh",
        padding: "10px",
        transition: "all 0.3s ease",
      }}
    >
      {menuItems.map((item) => (
        <div
          key={item.key}
          style={{
            display: "flex",
            alignItems: "center",
            gap: "10px",
            padding: "10px",
            cursor: "pointer",
          }}
        >
          {item.icon}
          {!collapsed && <span>{item.label}</span>}
        </div>
      ))}

      <div
        onClick={() => dispatch(toggleMenu())}
        style={{
          display: "flex",
          alignItems: "center",
          gap: "10px",
          padding: "10px",
          cursor: "pointer",
        }}
      >
        {collapsed ? <MenuUnfoldOutlined /> : <MenuFoldOutlined />}
        {!collapsed && <span>Thu gọn</span>}
      </div>
    </div>
  );
}
