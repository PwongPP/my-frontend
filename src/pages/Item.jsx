import React, { useState } from "react";
import {
  Card,
  Form,
  Input,
  InputNumber,
  Button,
  Table,
  Space,
  Modal,
} from "antd";
import { EditOutlined } from "@ant-design/icons";

export default function DrugItems() {
  const [form] = Form.useForm();
  const [editForm] = Form.useForm();
  const [data, setData] = useState([]);
  const [editingRecord, setEditingRecord] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  // เพิ่มข้อมูล
  const handleAdd = (values) => {
    const newItem = {
      key: Date.now(),
      ...values,
    };

    setData([...data, newItem]);
    form.resetFields();
  };

  // เปิด modal แก้ไข
  const handleEdit = (record) => {
    setEditingRecord(record);
    editForm.setFieldsValue(record);
    setIsModalOpen(true);
  };

  // บันทึกแก้ไข
  const handleUpdate = () => {
    editForm.validateFields().then((values) => {
      const updated = data.map((item) =>
        item.key === editingRecord.key
          ? { ...item, ...values }
          : item
      );

      setData(updated);
      setIsModalOpen(false);
    });
  };

  const columns = [
    {
      title: "รายการ",
      dataIndex: "item",
    },
    {
      title: "จำนวน",
      dataIndex: "quantity",
    },
    {
      title: "หน่วย",
      dataIndex: "unit",
    },
    {
      title: "ราคา",
      dataIndex: "price",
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
      <Card title="เพิ่มไอเทมยา">
        {/* 🔹 ฟอร์มเพิ่มข้อมูล */}
        <Form
          form={form}
          layout="inline"
          onFinish={handleAdd}
          style={{ marginBottom: 20 }}
        >
          <Form.Item
            name="item"
            rules={[{ required: true, message: "กรอกชื่อรายการ" }]}
          >
            <Input placeholder="รายการ" />
          </Form.Item>

          <Form.Item
            name="quantity"
            rules={[{ required: true, message: "กรอกจำนวน" }]}
          >
            <InputNumber placeholder="จำนวน" min={1} />
          </Form.Item>

          <Form.Item
            name="unit"
            rules={[{ required: true, message: "กรอกหน่วย" }]}
          >
            <Input placeholder="หน่วย" />
          </Form.Item>

          <Form.Item
            name="price"
            rules={[{ required: true, message: "กรอกราคา" }]}
          >
            <InputNumber
              placeholder="ราคา"
              min={0}
              style={{ width: 120 }}
            />
          </Form.Item>

          <Form.Item>
            <Button type="primary" htmlType="submit">
              บันทึก
            </Button>
          </Form.Item>
        </Form>

        {/* 🔹 ตารางแสดงข้อมูล */}
        <Table
          columns={columns}
          dataSource={data}
          pagination={false}
        />
      </Card>

      {/* 🔹 Modal แก้ไข */}
      <Modal
        title="แก้ไขไอเทมยา"
        open={isModalOpen}
        onCancel={() => setIsModalOpen(false)}
        footer={null}
      >
        <Form form={editForm} layout="vertical">
          <Form.Item
            label="รายการ"
            name="item"
            rules={[{ required: true }]}
          >
            <Input />
          </Form.Item>

          <Form.Item
            label="จำนวน"
            name="quantity"
            rules={[{ required: true }]}
          >
            <InputNumber style={{ width: "100%" }} min={1} />
          </Form.Item>

          <Form.Item
            label="หน่วย"
            name="unit"
            rules={[{ required: true }]}
          >
            <Input />
          </Form.Item>

          <Form.Item
            label="ราคา"
            name="price"
            rules={[{ required: true }]}
          >
            <InputNumber style={{ width: "100%" }} min={0} />
          </Form.Item>

          <Space style={{ display: "flex", justifyContent: "end" }}>
            <Button onClick={() => setIsModalOpen(false)}>
              ยกเลิก
            </Button>
            <Button type="primary" onClick={handleUpdate}>
              บันทึก
            </Button>
          </Space>
        </Form>
      </Modal>
    </div>
  );
}
