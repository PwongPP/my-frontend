import { Card, Form, Input, Button, Divider } from "antd";
import { UserOutlined, LockOutlined } from "@ant-design/icons";
import { useNavigate } from "react-router-dom";
import "../styles/Login.css";

export default function Login() {
  const navigate = useNavigate();



  const onFinish = async (values) => {
    console.log("Form Submitted", values)
    const res = await fetch("http://localhost:3000/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(values),
    });

    const data = await res.json();
    console.log("Login data:", data);
    if (res.ok) {
      alert("Login สำเร็จ");
      localStorage.setItem("token", data.token);
      localStorage.setItem("name", data.user.name);
      localStorage.setItem("role", data.user.role);
      navigate("/project");
    } else {
      alert(data.message);
    }
  };


  return (
    <div className="login-container">
      <Card className="login-card">
        <div className="login-header">
          <div className="login-logo"></div>
          <h2>Medical Outpatient Record</h2>
          {/*<p>Material Management System</p>*/}
        </div>

        <Form layout="vertical" onFinish={onFinish}>
          <Form.Item
            label="ชื่อผู้ใช้งาน"
            name="username"
            rules={[{ required: true, message: "กรุณากรอกชื่อผู้ใช้งาน" }]}
          >
            <Input prefix={<UserOutlined />} placeholder="Username" />
          </Form.Item>

          <Form.Item
            label="รหัสผ่าน"
            name="password"
            rules={[{ required: true, message: "กรุณากรอกรหัสผ่าน" }]}
          >
            <Input.Password
              prefix={<LockOutlined />}
              placeholder="Password"
            />
          </Form.Item>

          <Button type="primary" htmlType="submit" block size="large">
            เข้าสู่ระบบ
          </Button>

          <Divider>หรือ</Divider>

          <Button
            type="default"
            block
            size="large"
            onClick={() => navigate("/user/new")}
          >
            สมัครสมาชิก
          </Button>
        </Form>

        <div className="login-footer">
          © 2026 กองวิชาการแพทย์
        </div>
      </Card>
    </div>
  );
}
