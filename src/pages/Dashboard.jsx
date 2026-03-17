import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Row,
  Col,
  Card,
  Table,
  Button,
  DatePicker,
  Input,
  Space,
  Tag,
  Modal,
  Form,
  Select,
} from "antd";
import { PlusOutlined, DownloadOutlined } from "@ant-design/icons";

const { Search } = Input;
const { RangePicker } = DatePicker;
const { Option } = Select;

export default function Dashboard() {
  const [modalOpen, setModalOpen] = useState(false);
  const [form] = Form.useForm();

  // ------------------ ข้อมูลตัวอย่าง 8 record ------------------
  const patientData = [
    { key: 1, name: "สมชาย", symptom: "ไข้", reg: true, note: true, dispo: false },
    { key: 2, name: "สมหญิง", symptom: "ไอ", reg: true, note: false, dispo: false },
    { key: 3, name: "วิชัย", symptom: "ปวดหัว", reg: true, note: true, dispo: true },
    { key: 4, name: "สุดา", symptom: "เวียนหัว", reg: true, note: false, dispo: false },
    { key: 5, name: "อนันต์", symptom: "เจ็บคอ", reg: true, note: false, dispo: false },
    { key: 6, name: "นิตยา", symptom: "คลื่นไส้", reg: true, note: true, dispo: false },
    { key: 7, name: "ปกรณ์", symptom: "ปวดท้อง", reg: true, note: false, dispo: false },
    { key: 8, name: "จันทร์", symptom: "ไข้สูง", reg: true, note: true, dispo: true },
  ];

  const columns = [
    { title: "ลำดับ", dataIndex: "key" },
    { title: "ชื่อ", dataIndex: "name" },
    { title: "อาการนำ", dataIndex: "symptom" },
    {
      title: "registration",
      dataIndex: "reg",
      render: (val) =>
        val ? <div style={{ background: "#b7eb8f" }}>.</div> : ""
    },
    {
      title: "doctor note",
      dataIndex: "note",
      render: (val) =>
        val ? <div style={{ background: "#17db28" }}>.</div> : ""
    },
    {
      title: "disposition",
      dataIndex: "dispo",
      render: (val) =>
        val ? <div style={{ background: "#078b12" }}>.</div> : ""
    },
  ];

  // ------------------ ตารางเข้าออก ------------------
  const checkInOutColumns = [
    { title: "วันเวลา", dataIndex: "datetime" },
    { title: "ประเภท", dataIndex: "type" },
    { title: "ผู้ลงทะเบียน", dataIndex: "user" },
  ];

  const checkInOutData = [
    { key: 1, datetime: "16/02/2026 08:00", type: "เข้า", user: "Admin" },
    { key: 2, datetime: "16/02/2026 12:00", type: "ออก", user: "Admin" },
  ];

  // ------------------ ตารางจุดบริการ ------------------
  const serviceColumns = [
    { title: "ชื่อจุดบริการ", dataIndex: "name" },
    { title: "เริ่มตั้งแต่", dataIndex: "start" },
    { title: "ถึง", dataIndex: "end" },
    {
      title: "มอบหมายให้",
      dataIndex: "assign",
      render: (tags) => tags.map((t) => <Tag key={t}>{t}</Tag>),
    },
  ];

  const [serviceData, setServiceData] = useState([]);

  const handleAddService = (values) => {
    setServiceData([
      ...serviceData,
      {
        key: Date.now(),
        name: values.name,
        start: values.start.format("DD/MM/YYYY"),
        end: values.end.format("DD/MM/YYYY"),
        assign: values.assign,
      },
    ]);
    setModalOpen(false);
    form.resetFields();
  };

  const navigate = useNavigate();

  return (
    <>
      <Row gutter={24}  style={{ padding: 24 }}>
        <Button onClick={() => navigate("/project")}>
          🔙 Project
        </Button>
      </Row>
      
      <Row gutter={16}>
        {/* ---------------- LEFT 16 ---------------- */}
        <Col span={16}>
          <Card
            title="ข้อมูลผู้รับบริการ"
            extra={<Space>
              <Button   icon={<PlusOutlined />} onClick={() => navigate("/opd")} >เพิ่ม</Button>
              <RangePicker />
              <Button icon={<DownloadOutlined />}>Export</Button>
              <Search placeholder="ค้นหา..." style={{ width: 200 }} />
            </Space>}
          >
            <Table columns={columns} dataSource={patientData} />
          </Card>
        </Col>

        {/* ---------------- RIGHT 8 ---------------- */}
        <Col span={8}>
          {/* ตารางบน */}
          <Card
            title="ทะเบียนเข้าออก"
            extra={<Space>
              <Button type="primary">เข้า</Button>
              <Button danger>ออก</Button>
              <DatePicker />
            </Space>}
            style={{ marginBottom: 16 }}
          >
            <Table
              columns={checkInOutColumns}
              dataSource={checkInOutData}
              pagination={false} />
          </Card>

          {/* ตารางล่าง */}
          <Card
            title="ข้อมูลจุดบริการ"
            extra={<Button
              type="primary"
              icon={<PlusOutlined />}
              onClick={() => setModalOpen(true)}
            >
              เพิ่ม
            </Button>}
          >
            <Table
              columns={serviceColumns}
              dataSource={serviceData}
              pagination={false} />
          </Card>
        </Col>

        {/* ---------------- MODAL ---------------- */}
        <Modal
          title="เพิ่มจุดบริการ"
          open={modalOpen}
          onCancel={() => setModalOpen(false)}
          footer={null}
        >
          <Form form={form} layout="vertical" onFinish={handleAddService}>
            <Form.Item
              label="ชื่อจุดบริการ"
              name="name"
              rules={[{ required: true }]}
            >
              <Input />
            </Form.Item>

            <Form.Item label="เริ่มตั้งแต่" name="start" rules={[{ required: true }]}>
              <DatePicker style={{ width: "100%" }} />
            </Form.Item>

            <Form.Item label="ถึง" name="end" rules={[{ required: true }]}>
              <DatePicker style={{ width: "100%" }} />
            </Form.Item>

            <Form.Item
              label="มอบหมายให้"
              name="assign"
              rules={[{ required: true }]}
            >
              <Select mode="tags" style={{ width: "100%" }} />
            </Form.Item>

            <Space>
              <Button type="primary" htmlType="submit">
                บันทึก
              </Button>
              <Button onClick={() => setModalOpen(false)}>
                ย้อนกลับ
              </Button>
            </Space>
          </Form>
        </Modal>
      </Row></>
  );
}
