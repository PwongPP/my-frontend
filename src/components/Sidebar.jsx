import { Layout, Menu } from "antd";
import {
  DashboardOutlined,
  InboxOutlined,
  SwapOutlined,
  FileTextOutlined,
  SettingOutlined,
  VerticalAlignTopOutlined, 
  EditTwoTone, 
} from "@ant-design/icons";
import { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";


const { Sider } = Layout;

export default function Sidebar() {
  const [collapsed, setCollapsed] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  return (
    <Sider
      collapsible
      collapsed={collapsed}
      onCollapse={setCollapsed}
      width={220}
      collapsedWidth={80}
      style={{ background: "#1f2937" }}
    >
      {/* LOGO */}
      <div
        className="logo"
        style={{
          height: 64,
          display: "flex",
          alignItems: "center",
          justifyContent: collapsed ? "center" : "flex-start",
          paddingLeft: collapsed ? 0 : 20,
          color: "#60a5fa",
          fontWeight: "bold",
          fontSize: 18,
        }}
      >
        {!collapsed ? "ระบบวัสดุ" : "📦"}
      </div>

      <Menu
        theme="dark"
        mode="inline"
        selectedKeys={[location.pathname]}
        onClick={({ key }) => navigate(key)}
        items={[
          {
            key: "/config",
            icon: <EditTwoTone />,
            label: "blood",
          },
          {
            key: "/config",
            icon: <EditTwoTone />,
            label: "food",
          },
          {

            key: "/config", // ยืม-คืน → คลังวัสดุ
            icon: <EditTwoTone />,
            label: "gove_profession",
          },
          {
            key: "/config",
            icon: <EditTwoTone />,
            label: "hospital",
          },
          {
            key: "/config",
            icon: <EditTwoTone />,
            label: "illnessed",
          },
          {
            key: "",
            icon: <EditTwoTone />,
            label: "orthopedics",
          },
          {
            key: "",
            icon: <EditTwoTone />,
            label: "pointteam",
          },
          {
            key: "",
            icon: <EditTwoTone />,
            label: "profession",
          },
          {
            key: "",
            icon: <EditTwoTone />,
            label: "refer color",
          },
          {
            key: "",
            icon: <EditTwoTone />,
            label: "refer result",
          },
          {
            key: "",
            icon: <EditTwoTone />,
            label: "results",
          },
          {
            key: "",
            icon: <EditTwoTone />,
            label: "sport",
          },
          {
            key: "",
            icon: <EditTwoTone />,
            label: "ttl",
          },
          {
            key: "",
            icon: <EditTwoTone />,
            label: "typeperson",
          },
          {
            key: "",
            icon: <EditTwoTone />,
            label: "typeserv",
          },
        ]}
      />
    </Sider>
  );
}
