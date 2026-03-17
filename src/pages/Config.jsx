import React, { useState } from "react";
import {
  Tabs,
  Card,
  Button,
  Table,
  Modal,
  Form,
  Input,
  Select,
  Space,
  Tag,
} from "antd";
import { PlusOutlined, EditOutlined } from "@ant-design/icons";

const { TabPane } = Tabs;
const { Option } = Select;

const tabList = [
  "blood",
  "food",
  "gove_profession",
  "hospital",
  "illnesses",
  "infectionus",
  "orthopedics",
  "pointteam",
  "profession",
  "refercolor",
  "results",
  "sex",
  "sport",
];

export default function ConfigTabs() {
  const [form] = Form.useForm();
  const [activeTab, setActiveTab] = useState("blood");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingRecord, setEditingRecord] = useState(null);

  // 🔹 เก็บข้อมูลแยกตาม tab
  const [data, setData] = useState(
    tabList.reduce((acc, tab) => {
      acc[tab] = [];
      return acc;
    }, {})
  );

  // เปิด modal เพิ่ม
  const handleAdd = () => {
    setEditingRecord(null);
    form.resetFields();
    setIsModalOpen(true);
  };

  // เปิด modal แก้ไข
  const handleEdit = (record) => {
    setEditingRecord(record);
    form.setFieldsValue(record);
    setIsModalOpen(true);
  };

  // บันทึกข้อมูล
  const handleSave = () => {
    form.validateFields().then((values) => {
      const currentData = data[activeTab];

      if (editingRecord) {
        const updated = currentData.map((item) =>
          item.key === editingRecord.key
            ? { ...item, ...values }
            : item
        );

        setData({
          ...data,
          [activeTab]: updated,
        });
      } else {
        const newItem = {
          key: Date.now(),
          ...values,
        };

        setData({
          ...data,
          [activeTab]: [...currentData, newItem],
        });
      }

      setIsModalOpen(false);
      form.resetFields();
    });
  };

  const getStatusColor = (status) =>
    status === "ใช้งาน" ? "green" : "red";

  const columns = [
    {
      title: "Code",
      dataIndex: "code",
    },
    {
      title: "ชื่อ",
      dataIndex: "name",
    },
    {
      title: "สถานะการใช้งาน",
      dataIndex: "status",
      render: (status) => (
        <Tag color={getStatusColor(status)}>
          {status}
        </Tag>
      ),
    },
    {
      title: "แก้ไข",
      render: (_, record) => (
        <EditOutlined
          style={{ cursor: "pointer", color: "#1890ff" }}
          onClick={() => handleEdit(record)}
        />
      ),
    },
  ];

  return (
    <div style={{ padding: 24 }}>
      <Card title="Config Management">
        <Tabs activeKey={activeTab} onChange={setActiveTab}>
          {tabList.map((tab) => (
            <TabPane tab={tab} key={tab}>
              <Card
                style={{ marginTop: 16 }}
                extra={
                  <Button
                    type="primary"
                    icon={<PlusOutlined />}
                    onClick={handleAdd}
                  >
                    เพิ่มข้อมูล
                  </Button>
                }
              >
                <Table
                  columns={columns}
                  dataSource={data[tab]}
                  pagination={false}
                />
              </Card>
            </TabPane>
          ))}
        </Tabs>
      </Card>

      {/* 🔹 Modal เพิ่ม / แก้ไข */}
      <Modal
        title={editingRecord ? "แก้ไขข้อมูล" : "เพิ่มข้อมูล"}
        open={isModalOpen}
        onCancel={() => setIsModalOpen(false)}
        footer={null}
      >
        <Form form={form} layout="vertical">
          <Form.Item
            label="Code"
            name="code"
            rules={[{ required: true, message: "กรุณากรอก code" }]}
          >
            <Input />
          </Form.Item>

          <Form.Item
            label="ชื่อ"
            name="name"
            rules={[{ required: true, message: "กรุณากรอกชื่อ" }]}
          >
            <Input />
          </Form.Item>

          <Form.Item
            label="สถานะการใช้งาน"
            name="status"
            rules={[{ required: true, message: "กรุณาเลือกสถานะ" }]}
          >
            <Select>
              <Option value="ใช้งาน">ใช้งาน</Option>
              <Option value="ระงับ">ระงับ</Option>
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
