import React from "react";
import { useEffect, useState } from "react";
import axios from "axios";

import {
  Card,
  Form,
  Input,
  Select,
  DatePicker,
  Row,
  Col,
  Button,
  Radio,
  Upload,
  message,
} from "antd";
import { UploadOutlined } from "@ant-design/icons";
import "../styles/userform.css";
import { useNavigate } from "react-router-dom";

const { Option } = Select;

export default function UserForm() {
  const [departments, setDepartments] = useState([]);
  const [profession, setProfession] = useState([]);
  const [gove_profession, setGoveprofession] = useState([]);
  const navigate = useNavigate();
  const [form] = Form.useForm();

  

  // ✅ 2. ดึงข้อมูลตอนโหลดหน้า
  useEffect(() => {
    axios.get("http://localhost:3000/api/departments")
      .then(res => {
        //console.log("API DATA:", res.data); 
        setDepartments(res.data);
      })
      .catch(err => console.error(err));
  }, []);


 // ✅ดึงข้อมูลตอนโหลดหน้า profession
  useEffect(() => {
    axios.get("http://localhost:3000/api/profession")
      .then(res => {
        //console.log("API DATA:", res.data); 
        setProfession(res.data);
      })
      .catch(err => console.error(err));
  }, []);

   // ✅ดึงข้อมูลตอนโหลดหน้า gove_profession
  useEffect(() => {
    axios.get("http://localhost:3000/api/gove_profession")
      .then(res => {
       // console.log("API DATA:", res.data); 
        setGoveprofession(res.data);
      })
      .catch(err => console.error(err));
  }, []);
///////////////////////////////////////////////////////////
  const onFinish = async (values) => {
    console.log("🔥 FORM SUBMIT", values);
    try {

      const response = await fetch("http://localhost:3000/api/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(values),
      });

      const data = await response.json();

      if (response.ok) {

        alert("สมัครสมาชิกสำเร็จ");
        form.resetFields();
      } else {
        alert(data.message);
      }
    } catch (error) {
      console.error("Error:", error);
    }
  };


  const onFinishFailed = (err) => {
    console.log("validation failed:", err);
    message.error("กรุณาตรวจสอบข้อมูลให้ครบถ้วน");
  };

  // ตรวจ password confirm
  const validatePasswordConfirm = ({ getFieldValue }) => ({
    validator(_, value) {
      if (!value || getFieldValue("password") === value) {
        return Promise.resolve();
      }
      return Promise.reject(new Error("รหัสผ่านไม่ตรงกัน"));
    },
  });

  return (


    <div className="userform-page">
      <Card variant="borderless">

        <div className="userform-header">
          <h2>ข้อมูลผู้ใช้งาน</h2>
          <p className="subtitle">กรอกข้อมูลเพื่อสมัครเข้าใช้งานระบบ</p>
        </div>

        <Form
          form={form}
          layout="vertical"
          onFinish={onFinish}
          onFinishFailed={onFinishFailed}
          initialValues={{
            role: "user",
            status: "active",
            title: "นาย",

          }}
        >
          {/* บล็อกบน: username / status / avatar upload */}
          <Row gutter={16}>
            <Col xs={24} md={12}>
              <Form.Item
                label="Username"
                name="username"
                rules={[{ required: true, message: "กรุณากรอก Username" }]}
              >
                <Input placeholder="ชื่อผู้ใช้งาน" />
              </Form.Item>
            </Col>


          </Row>

          {/* password */}
          <Row gutter={16}>
            <Col xs={24} md={12}>
              <Form.Item
                label="Password"
                name="password"
                rules={[
                  { required: true, message: "กรุณากรอกรหัสผ่าน" },
                  { min: 6, message: "รหัสผ่านอย่างน้อย 6 ตัวอักษร" },
                ]}
              >
                <Input.Password placeholder="รหัสผ่าน" />
              </Form.Item>
            </Col>

            <Col xs={24} md={12}>
              <Form.Item
                label="Confirm Password"
                name="confirm"
                dependencies={["password"]}
                rules={[
                  { required: true, message: "กรุณายืนยันรหัสผ่าน" },
                  validatePasswordConfirm,
                ]}
              >
                <Input.Password placeholder="ยืนยันรหัสผ่าน" />
              </Form.Item>
            </Col>
          </Row>
          <Row gutter={16}>
            <Col xs={24} md={12}>
              <Form.Item
                label="นามเรียกขาน"
                name="aka"
                rules={[{ required: true, message: "กรุณากรอกชื่อ" }]}
              >
                <Input placeholder="ชื่อ (ภาษาไทย)" />
              </Form.Item>
            </Col>


          </Row>


          {/* ชื่อ-นามสกุล / ตำแหน่ง */}
          <Row gutter={16}>
            <Col xs={24} md={4}>
              <Form.Item label="คำนำหน้า" name="title">
                <Select>
                  <Option value="นาย">นาย</Option>
                  <Option value="นาง">นาง</Option>
                  <Option value="นางสาว">นางสาว</Option>
                </Select>
              </Form.Item>
            </Col>

            <Col xs={24} md={10}>
              <Form.Item
                label="ชื่อ (ภาษาไทย)"
                name="firstName"
                rules={[{ required: true, message: "กรุณากรอกชื่อ" }]}
              >
                <Input placeholder="ชื่อ (ภาษาไทย)" />
              </Form.Item>
            </Col>

            <Col xs={24} md={10}>
              <Form.Item
                label="นามสกุล (ภาษาไทย)"
                name="lastName"
                rules={[{ required: true, message: "กรุณากรอกนามสกุล" }]}
              >
                <Input placeholder="นามสกุล (ภาษาไทย)" />
              </Form.Item>
            </Col>
          </Row>



          {/* เลขบัตร / วันเกิด / เพศ / หน่วยงาน */}
          <Row gutter={16}>
            <Col xs={24} md={8}>
              <Form.Item
                label="เลขบัตรประชาชน"
                name="cid"
                rules={[{ required: true, message: "กรุณากรอกเลขบัตร" }]}
              >
                <Input placeholder="13 หลัก" maxLength={13} />
              </Form.Item>
            </Col>

            <Col xs={24} md={8}>
              <Form.Item
                label="เบอร์โทรศัพท์"
                name="phone"
                rules={[{ required: true, message: "กรุณากรอกเบอร์" }]}
              >
                <Input placeholder="08x-xxx-xxxx" />
              </Form.Item>
            </Col>

            <Col xs={24} md={8}>
              <Form.Item
                label="อีเมลล์"
                name="email"
                rules={[{ required: true, message: "กรุณากรอกอีเมลล์" }]}
              >
                <Input placeholder="abc@dms.mail.com" />
              </Form.Item>
            </Col>
          </Row>

          {/* หน่วยงาน / ตำแหน่ง / เบอร์โทร */}
          <Row gutter={16}>
            <Col xs={24} md={8}>

              <Form.Item name="department" label="หน่วยงาน">
                <Select
                  placeholder="เลือกหน่วยงาน"
                  options={departments}
                />
              </Form.Item>
            </Col>
            <Col xs={24} md={8}>
              <Form.Item name="profession" label="หน่วยงาน">
                <Select
                  placeholder="เลือกหน่วยงาน"
                  options={profession}
                />
              </Form.Item>
            </Col>
            <Col xs={24} md={8}>
              <Form.Item label="ระดับทั่วไป" name="gove_profession">
                <Select
                  placeholder="เลือกหน่วยงาน"
                  options={gove_profession}
                />
              </Form.Item>
            </Col>



          </Row>

          {/* การศึกษา / ระดับ / กลุ่มผู้ใช้งาน (role) */}
          <Row gutter={16}>






          </Row>

          {/* Avatar upload */}


          {/* submit */}
          <Row justify="end">
            <Col>
              <Button onClick={() => navigate("/")}>
                🔙 ย้อนกลับ Dashboard
              </Button>
            </Col>
            <Col>
              <Form.Item>


                <Button type="primary" htmlType="submit">
                  บันทึกข้อมูล
                </Button>
              </Form.Item>
            </Col>
          </Row>
        </Form>
      </Card>
    </div>

  );
}
