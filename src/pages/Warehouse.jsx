import { Layout, Button, Select, Table, Tag } from "antd";
import { PlusOutlined, FilterOutlined } from "@ant-design/icons";

const { Content } = Layout;

const columns = [
  { title: "รหัสวัสดุ", dataIndex: "code" },
  { title: "ชื่อวัสดุ", dataIndex: "name" },
  { title: "หมวดหมู่", dataIndex: "category" },
  {
    title: "คงเหลือ",
    dataIndex: "stock",
    render: (value) => (
      <span style={{ color: value < 10 ? "red" : "#111" }}>{value}</span>
    ),
  },
  { title: "หน่วย", dataIndex: "unit" },
  { title: "ราคา/หน่วย", dataIndex: "price" },
  {
    title: "สถานะ",
    dataIndex: "status",
    render: (status) => {
      const color =
        status === "วิกฤต"
          ? "red"
          : status === "ต่ำ"
          ? "orange"
          : "green";
      return <Tag color={color}>{status}</Tag>;
    },
  },
];

const data = [
  {
    key: 1,
    code: "#MAT-001",
    name: "กระดาษ A4 80 แกรม",
    category: "เครื่องเขียน",
    stock: 8,
    unit: "รีม",
    price: "฿120",
    status: "วิกฤต",
  },
  {
    key: 2,
    code: "#MAT-002",
    name: "ปากกาลูกลื่น",
    category: "เครื่องเขียน",
    stock: 15,
    unit: "ด้าม",
    price: "฿8",
    status: "ต่ำ",
  },
];

export default function Warehouse() {
  return (
    <Content className="content">
      {/* Header */}
      <div className="page-header">
        <div>
          <h1>คลังวัสดุ</h1>
          <p>จัดการและติดตามสินค้าในคลัง</p>
        </div>

        <Button type="primary" icon={<PlusOutlined />}>
          เพิ่มวัสดุใหม่
        </Button>
      </div>

      {/* Filters */}
      <div className="filter-bar">
        <Select placeholder="ทุกหมวดหมู่" style={{ width: 160 }} />
        <Select placeholder="ทุกสถานะ" style={{ width: 160 }} />
        <Button icon={<FilterOutlined />} type="primary">
          กรอง
        </Button>
      </div>

      {/* Table */}
      <Table columns={columns} dataSource={data} />
    </Content>
  );
}
