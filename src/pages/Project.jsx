import React, { useState } from "react";
import { Tabs, Card, Button, Modal, Form, Input, DatePicker } from "antd";
import dayjs from "dayjs";
import { useNavigate } from "react-router-dom";
const token = localStorage.getItem("token");
export default function App() {
  const navigate = useNavigate();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [form] = Form.useForm();
  const [selectedIndex, setSelectedIndex] = useState(null);
  const [activeType, setActiveType] = useState(""); // upcoming หรือ previous

  const [upcoming, setUpcoming] = useState([
    {
      key: 1,
      name: "Sea Game",
      startDate: "2026-05-01",
      endDate: "2026-05-10",
      image:
        "https://images.unsplash.com/photo-1507525428034-b723cf961d3e",
    },
  ]);

  const [previous, setPrevious] = useState([
    {
      key: 2,
      name: "Asian Game",
      startDate: "2024-03-01",
      endDate: "2024-03-15",
      image:
        "https://images.unsplash.com/photo-1517649763962-0c623066013b",
    },
    {
      key: 3,
      name: "Olympic",
      startDate: "2023-07-01",
      endDate: "2023-07-20",
      image:
        "https://images.unsplash.com/photo-1521412644187-c49fa049e84d",
    },
  ]);

  const showModal = (index, type) => {
    setSelectedIndex(index);
    setActiveType(type);

    const project =
      type === "upcoming" ? upcoming[index] : previous[index];

    form.setFieldsValue({
      name: project.name,
      startDate: dayjs(project.startDate),
      endDate: dayjs(project.endDate),
    });

    setIsModalOpen(true);
  };

  const handleOk = () => {
    form.validateFields().then((values) => {
      const updatedProject = {
        name: values.name,
        startDate: values.startDate.format("YYYY-MM-DD"),
        endDate: values.endDate.format("YYYY-MM-DD"),
      };

      if (activeType === "upcoming") {
        const updated = [...upcoming];
        updated[selectedIndex] = {
          ...updated[selectedIndex],
          ...updatedProject,
        };
        setUpcoming(updated);
      } else {
        const updated = [...previous];
        updated[selectedIndex] = {
          ...updated[selectedIndex],
          ...updatedProject,
        };
        setPrevious(updated);
      }

      setIsModalOpen(false);
    });
  };

  const renderCard = (project, index, type) => (
    <Card
      key={project.key}
      style={{ width: 600 }}
      cover={
        <div style={{ position: "relative" }}>
          <img
            src={project.image}
            alt={project.name}
            onClick={() => navigate("/dashboard")}
            style={{
              width: "100%",
              aspectRatio: "16/9",
              objectFit: "cover",
              cursor: "pointer",
            }}
          />

          <div
            style={{
              position: "absolute",
              top: 16,
              left: 16,
              color: "#fff",
              fontSize: 20,
              fontWeight: "bold",
              textShadow: "0 2px 8px rgba(0,0,0,0.6)",
            }}
          >
            {project.name}
          </div>

          <div
            style={{
              position: "absolute",
              bottom: 16,
              right: 16,
              color: "#fff",
              background: "rgba(0,0,0,0.5)",
              padding: "4px 12px",
              borderRadius: 6,
            }}
          >
            {project.startDate} - {project.endDate}
          </div>
        </div>
      }
    >
      <Button
        type="primary"
        block
        onClick={() => showModal(index, type)}
      >
        แก้ไข
      </Button>
    </Card>
  );

  const items = [
    {
      key: "1",
      label: "Upcoming",
      children: (
        <div style={{ display: "flex", justifyContent: "center" }}>
          {upcoming.map((project, index) =>
            renderCard(project, index, "upcoming")
          )}
        </div>
      ),
    },
    {
      key: "2",
      label: "Previous",
      children: (
        <div
          style={{
            display: "flex",
            gap: 24,
            justifyContent: "center",
            flexWrap: "wrap",
          }}
        >
          {previous.map((project, index) =>
            renderCard(project, index, "previous")
          )}
        </div>
      ),
    },
  ];

  return (
    <>
      <Tabs defaultActiveKey="1" items={items} />

      <Modal
        title="แก้ไขข้อมูลโครงการ"
        open={isModalOpen}
        onOk={handleOk}
        onCancel={() => setIsModalOpen(false)}
        okText="บันทึก"
        cancelText="ยกเลิก"
      >
        <Form layout="vertical" form={form}>
          <Form.Item
            label="ชื่อโครงการ"
            name="name"
            rules={[{ required: true }]}
          >
            <Input />
          </Form.Item>

          <Form.Item
            label="วันเริ่มโครงการ"
            name="startDate"
            rules={[{ required: true }]}
          >
            <DatePicker style={{ width: "100%" }} />
          </Form.Item>

          <Form.Item
            label="วันสิ้นสุดโครงการ"
            name="endDate"
            rules={[{ required: true }]}
          >
            <DatePicker style={{ width: "100%" }} />
          </Form.Item>
        </Form>
      </Modal>
    </>
  );
}
