import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Layout } from "antd";

import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import UserForm from "./pages/UserForm";
import Plans from "./pages/Plans1";

import Sidebar from "./components/Sidebar";
import Navbar from "./components/Navbar";
import Project from "./pages/Project";
import Users from "./pages/Users";
import Config from "./pages/Config";
import Item from "./pages/Item";
import Report from "./pages/Report";
import ChangePassword from "./pages/ChangePassword";
import Opd from "./pages/opd";
import ProtectedRoute from "./routes/ProtectedRoute";
import Logout from "./pages/Logout";




const { Content } = Layout;

export default function App() {
  return (
    <BrowserRouter>
      <Layout style={{ minHeight: "100vh" }}>

        {/* Sidebar ซ้าย */}
        {/*<Sidebar />*/}

        <Layout>
          {/* Navbar ด้านบน */}
          <Navbar />

          {/* ส่วนแสดงผลหน้า */}
          <Content
            style={{
              margin: "24px",
              padding: 24,
              background: "#f5f7fb",
              borderRadius: 8,
            }}
          >
            <Routes>
              <Route path="/" element={<Login />} />
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/user/new" element={<UserForm />} />
              <Route path="/plans" element={<Plans />} />
              <Route
                path="/project"
                element={
                  <ProtectedRoute>
                    <Project />
                  </ProtectedRoute>
                }
              />
              <Route path="/users" element={<ProtectedRoute><Users /></ProtectedRoute> } />
              <Route path="/config" element={<Config />} />
              <Route path="/item" element={<Item />} />
              <Route path="/report" element={<Report />} />
              <Route path="/change-password" element={<ChangePassword />} />
              <Route path="/opd" element={<Opd />} />
              <Route path="/logout" element={<Logout />} />
            </Routes>
          </Content>
        </Layout>

      </Layout>
    </BrowserRouter>
  );
}
