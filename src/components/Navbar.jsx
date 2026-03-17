import React, { useEffect, useState } from "react";
import { Layout, Menu, Dropdown, Space } from "antd";
import {
  ProjectOutlined,
  TeamOutlined,
  SettingOutlined,
  AppstoreOutlined,
  BarChartOutlined,
  UserOutlined,
  LogoutOutlined,
  LockOutlined,
} from "@ant-design/icons";
import { useNavigate, useLocation } from "react-router-dom";


const { Header } = Layout;

const Navbar = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const [role, setRole] = useState(null);
  const [token, setToken] = useState(null);
  const [name, setName] = useState(null);

  // โหลด role จาก localStorage
  useEffect(() => {
    const storedRole = localStorage.getItem("role");
    const storedToken = localStorage.getItem("token");
    const storedName = localStorage.getItem("name");

    setToken(storedToken);
    setRole(storedRole);
    setName(storedName);
  }, []);
  // เมนูหลักด้านซ้าย
  const menuItems = [
    {
      key: "/project",
      icon: <ProjectOutlined />,
      label: "โปรเจค",
    },
  ];

  // 🟢 user → project + report
  if (role === "user") {
    menuItems.push({
      key: "/report",
      icon: <BarChartOutlined />,
      label: "Report",
    });
  }

  // 🔵 dadmin → project + user + report
  if (role === "dadmin") {
    menuItems.push(
      {
        key: "/users",
        icon: <TeamOutlined />,
        label: "User",
      },
      {
        key: "/report",
        icon: <BarChartOutlined />,
        label: "Report",
      }
    );
  }

  // 🔴 sadmin → เห็นทั้งหมด
  if (role === "sadmin") {
    menuItems.push(
      {
        key: "/users",
        icon: <TeamOutlined />,
        label: "User",
      },
      {
        key: "/config",
        icon: <SettingOutlined />,
        label: "Config",
      },
      {
        key: "/item",
        icon: <AppstoreOutlined />,
        label: "Item",
      },
      {
        key: "/report",
        icon: <BarChartOutlined />,
        label: "Report",
      }
    );
  }


  // เมนู dropdown user
  const userMenu = [
    {
      key: "change-password",
      icon: <LockOutlined />,
      label: "เปลี่ยนรหัสผ่าน",
    },
    {
      key: "logout",
      icon: <LogoutOutlined />,
      label: "Log out",
    },
  ];

  const handleUserClick = ({ key }) => {
    if (key === "logout") {
      navigate("/logout");
    }
    if (key === "change-password") {
      navigate("/change-password");
    }
  };
  const storedToken = localStorage.getItem("token");
  if (!storedToken) return null;
  return (
    <Header
      style={{
        background: "#ffffff",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "0 24px",
      }}
    >
      {/* ฝั่งซ้าย */}
      <div style={{ display: "flex", alignItems: "center", flex: 1 }}>
        <div
          style={{
            fontSize: 18,
            fontWeight: "bold",
            marginRight: 40,
          }}
        >
          MOR System
        </div>

        <Menu
          mode="horizontal"
          selectedKeys={[location.pathname]}
          items={menuItems}
          onClick={(e) => navigate(e.key)}
        />
      </div>

      {/* ฝั่งขวา (User Dropdown) */}
      <Dropdown
        menu={{
          items: userMenu,
          onClick: handleUserClick,
        }}
      >
        <Space style={{ cursor: "pointer", fontWeight: 500 }}>
          <UserOutlined />
          {name} {role}
        </Space>
      </Dropdown>
    </Header>
  );
};

export default Navbar;
