import React, { useState, useEffect } from "react";
import axios from "axios";
import {
  Card,
  Select,
  Table,
  Space,
  Tag,
  Modal,
  Form,
  Button,
  message,
} from "antd";
import { EditOutlined } from "@ant-design/icons";
const token = localStorage.getItem("token");

const { Option } = Select;

export default function UserManagement() {
  const [statusFilter, setStatusFilter] = useState("ทั้งหมด");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedUser, setSelectedUser] = useState(null);
  const [users, setUsers] = useState([]);
  const [form] = Form.useForm();
  const openEditModal = (record) => {
    setSelectedUser(record);
    const [selectedUser, setSelectedUser] = useState(null);


    setIsModalOpen(true);
  };
  // 🔹 ข้อมูลตัวอย่าง

  /*const [users, setUsers] = useState([
    {
      key: 1,
      department: "แผนกไอที",
      name: "สมชาย ใจดี",
      phone: "0812345678",
      email: "somchai@test.com",
      role: "Admin",
      status: "รออนุมัติ",
    },
    {
      key: 2,
      department: "บัญชี",
      name: "สมหญิง แสงทอง",
      phone: "0898765432",
      email: "somying@test.com",
      role: "User",
      status: "ใช้งาน",
    },
    {
      key: 3,
      department: "HR",
      name: "อนันต์ สุขใจ",
      phone: "0822223333",
      email: "anan@test.com",
      role: "User",
      status: "ระงับ",
    },
  ]);*/
  const statusMap = {
    A: "อนุมัติ",
    W: "รออนุมัติ",
    D: "ระงับ"
  };

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const res = await axios.get("http://localhost:3000/users?mode=2");
        console.log(res.data);
        const formattedUsers = res.data.map(user => ({
          key: user.u_id,
          department: user.hospital || "-",
          name: `${user.tname || ""} ${user.tlname || ""}`,
          phone: user.tel || "-",
          email: user.email || "-",
          role: user.u_class === "admin" ? "Admin" : "User",
          status: statusMap[user.u_status] || "-"
        }));

        setUsers(formattedUsers);
        console.log(formattedUsers);
      } catch (err) {
        console.error(err);
      }
    };

    fetchUsers();
  }, []);
  // 🔹 เปิด Modal
  const handleEdit = (record) => {
    setSelectedUser(record);
    form.setFieldsValue({ status: record.status });
    setIsModalOpen(true);
  };

  // 🔹 บันทึกการแก้ไข
  const handleSave = async () => {
    try {
      const values = await form.validateFields();

      const res =await axios.put("http://localhost:3000/api/users/status", {
        userId: selectedUser.key,
        status: values.status
      });
      console.log("SAVE");
      console.log(res.data);
      message.success("อัปเดตสถานะสำเร็จ");

      setIsModalOpen(false);
      fetchUsers();

    } catch (err) {
      console.error(err);
      message.error("อัปเดตไม่สำเร็จ");
    }
  };
  // 🔹 filter ตามสถานะ
  const filteredUsers =
    statusFilter === "ทั้งหมด"
      ? users
      : users.filter((u) => u.status === statusFilter);

  // 🔹 กำหนดสี Tag
  const getStatusColor = (status) => {
    if (status === "ใช้งาน") return "green";
    if (status === "รออนุมัติ") return "orange";
    if (status === "ระงับ") return "red";
  };

  const columns = [
    {
      title: "หน่วยงาน",
      dataIndex: "department",
    },
    {
      title: "ชื่อสกุล",
      dataIndex: "name",
    },
    {
      title: "เบอร์โทร",
      dataIndex: "phone",
    },
    {
      title: "อีเมลล์",
      dataIndex: "email",
    },
    {
      title: "สิทธิ์การใช้งาน",
      dataIndex: "role",
    },
    {
      title: "สถานะ",
      dataIndex: "status",
      render: (status) => (
        <Tag color={getStatusColor(status)}>{status}</Tag>
      ),
    },
    {
      title: "แก้ไข",
      render: (_, record) => (
        <EditOutlined
          style={{ cursor: "pointer", color: "#1890ff" }}
          onClick={() => {
            setSelectedUser(record);
            form.setFieldsValue({
              status: record.rawStatus
            });
            setIsModalOpen(true);
          }}
        />
      ),
    },
  ];


  return (
    <div style={{ padding: 24 }}>
      <Card
        title="จัดการผู้ใช้งาน"
        extra={
          <Space>
            <span>สถานะ:</span>
            <Select
              defaultValue="ทั้งหมด"
              style={{ width: 150 }}
              onChange={(value) => setStatusFilter(value)}
            >
              <Option value="ทั้งหมด">ทั้งหมด</Option>
              <Option value="รออนุมัติ">รออนุมัติ</Option>
              <Option value="ใช้งาน">ใช้งาน</Option>
              <Option value="ระงับ">ระงับ</Option>
            </Select>
          </Space>
        }
      >
        <Table columns={columns} dataSource={filteredUsers} />
      </Card>


      {/* 🔹 Modal แก้ไขสถานะ */}
      <Modal
        title="แก้ไขสถานะการใช้งาน"
        open={isModalOpen}
        onCancel={() => setIsModalOpen(false)}
        footer={null}
      >
        <Form form={form} layout="vertical">
          <Form.Item
            label="สถานะการใช้งาน"
            name="status"
            rules={[{ required: true, message: "กรุณาเลือกสถานะ" }]}
          >
            <Select>
              <Option value="W">รออนุมัติ</Option>
              <Option value="A">ใช้งาน</Option>
              <Option value="D">ระงับ</Option>
            </Select>
          </Form.Item>

          <Space style={{ display: "flex", justifyContent: "end" }}>
            <Button onClick={() => setIsModalOpen(false)}>
              ยกเลิก
            </Button>
            <Button type="primary" onClick={handleSave}>
              บันทึก
            </Button>
          </Space>
        </Form>
      </Modal>
    </div>
  );
}
