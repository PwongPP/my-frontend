import React, { useState } from "react";
import {
  Card,
  Form,
  Input,
  InputNumber,
  Button,
  DatePicker,
  Select,
  Space,
  Divider,
  message,
  Row,
  Col,
} from "antd";
import { PlusOutlined, MinusCircleOutlined } from "@ant-design/icons";
import dayjs from "dayjs";
import { useNavigate } from "react-router-dom";

const { Option } = Select;

export default function TreatmentForm() {
  const [form] = Form.useForm();
  const navigate = useNavigate();
  const [savedInfo, setSavedInfo] = useState("");

  const onFinish = (values) => {
    console.log("FORM DATA:", values);

    const now = dayjs().format("DD/MM/YYYY HH:mm");
    setSavedInfo(`บันทึกโดย Admin เมื่อ ${now}`);

    message.success("บันทึกข้อมูลเรียบร้อย");
  };

  return (
    <div style={{ padding: 24 }}>
      <Button onClick={() => navigate("/dashboard")}>
        🔙 ย้อนกลับ Dashboard
      </Button>

      <Card title="บันทึกการรักษาพยาบาล" style={{ marginTop: 16 }}>
        <Form
          form={form}
          layout="vertical"
          onFinish={onFinish}
          initialValues={{
            date: dayjs(),
          }}
        >
          {/* ================== ส่วนที่ 1 ================== */}
          <Divider orientation="left">ข้อมูลผู้ป่วย</Divider>
          <Row gutter={12}>
            <Col xs={24} md={6}>
              <Form.Item label="วันที่" name="date">
                <DatePicker style={{ width: "100%" }} />
              </Form.Item>
            </Col>
          </Row>
          <Row gutter={16}>
            <Col xs={24} md={12}>
              <Form.Item label="ชื่อ-สกุล" name="fullname">
                <Input />
              </Form.Item>
            </Col>
            <Col xs={12} md={4}>
              <Form.Item label="อายุ" name="age">
                <InputNumber style={{ width: "100%" }} />
              </Form.Item>
            </Col>
            <Col xs={12} md={4}>
              <Form.Item label="เพศ" name="gender">
                <Select>
                  <Option value="ชาย">ชาย</Option>
                  <Option value="หญิง">หญิง</Option>
                </Select>
              </Form.Item>
            </Col>
            <Col xs={12} md={4}>
              <Form.Item label="สัญชาติ" name="nationality">
                <Input />
              </Form.Item>
            </Col>
          </Row>


          <Row gutter={16}>
            <Col xs={12} md={10}>
              <Form.Item label="เบอร์โทร" name="phone">
                <Input />
              </Form.Item>
            </Col>

            <Col xs={10} md={8}>
              <Form.Item label="ฝ่ายสังกัด" name="department">
                <Input />
              </Form.Item>
            </Col>
            <Col xs={12} md={6}>
              <Form.Item label="ประเภทผู้ป่วย" name="patientType">
                <Select>
                  <Option value="ผู้เข้าร่วมประชุม">ผู้เข้าร่วมประชุม</Option>
                  <Option value="กรรมการ">กรรมการ</Option>
                  <Option value="นักกีฬา">นักกีฬา</Option>
                </Select>
              </Form.Item>
            </Col>
          </Row>


          <Row gutter={16}>
            <Col xs={12} md={6}> 
             <Form.Item label="การแข่งขัน" name="competition">
              <Input />
            </Form.Item>
            </Col>

            <Col xs={12} md={6}>  
            <Form.Item label="จุดเกิดเหตุอุบัติเหตุ" name="accidentPoint">
              <Input />
            </Form.Item>
            
            </Col>
            </Row>


          <Row gutter={16}>

 <Col xs={12} md={5}>  <Form.Item label="Body temperature (°C)" name="temp">
          <InputNumber style={{ width: "100%" }} />
        </Form.Item></Col>

 <Col xs={12} md={5}>   <Form.Item label="Pulse rate (beats/minute)" name="pulse">
          <InputNumber style={{ width: "100%" }} />
        </Form.Item> </Col>
     
 <Col xs={12} md={5}> <Form.Item label="Blood pressure (x/x mmHg)" name="bp">
          <Input placeholder="120/80" />
        </Form.Item> </Col>
       
 <Col xs={12} md={5}>   <Form.Item label="Respiratory rate" name="rr">
          <InputNumber style={{ width: "100%" }} />
        </Form.Item></Col>
      
 <Col xs={12} md={4}> <Form.Item label="Oxygen saturation (%)" name="oxygen">
          <InputNumber style={{ width: "100%" }} />
        </Form.Item> </Col>
       


          </Row>




       

        <Form.Item label="อาการนำ" name="symptom">
          <Input.TextArea rows={3} />
        </Form.Item>

        <Form.Item
          label="ประเภทการเข้ารับบริการ"
          name="serviceType"
        >
          <Select>
            <Option value="ปฐมพยาบาล">ปฐมพยาบาล</Option>
            <Option value="ทำแผล">ทำแผล</Option>
            <Option value="รักษาโดยแพทย์">รักษาโดยแพทย์</Option>
          </Select>
        </Form.Item>

        {/* ===== เพิ่มยา ===== */}
        <Divider orientation="left">ยาที่ใช้</Divider>

        <Form.List name="medicines">
          {(fields, { add, remove }) => (
            <>
              {fields.map(({ key, name, ...restField }) => (
                <Space key={key} align="baseline">
                  <Form.Item
                    {...restField}
                    name={[name, "medicine"]}
                    rules={[{ required: true }]}
                  >
                    <Select
                      style={{ width: 200 }}
                      placeholder="เลือกยา"
                    >
                      <Option value="Paracetamol">
                        Paracetamol
                      </Option>
                      <Option value="Ibuprofen">
                        Ibuprofen
                      </Option>
                    </Select>
                  </Form.Item>

                  <Form.Item
                    {...restField}
                    name={[name, "qty"]}
                    rules={[{ required: true }]}
                  >
                    <InputNumber placeholder="จำนวน" />
                  </Form.Item>

                  <MinusCircleOutlined
                    onClick={() => remove(name)}
                  />
                </Space>
              ))}

              <Button
                type="dashed"
                onClick={() => add()}
                icon={<PlusOutlined />}
              >
                เพิ่มยา
              </Button>
            </>
          )}
        </Form.List>

        {/* ================== ส่วนที่ 2 ================== */}
        <Form.Item shouldUpdate>
          {({ getFieldValue }) =>
            getFieldValue("serviceType") ===
            "รักษาโดยแพทย์" && (
              <>
                <Divider orientation="left">
                  ส่วนที่ 2 (แพทย์)
                </Divider>

                <Form.Item
                  label="เฝ้าระวังโรคติดต่อ"
                  name="infectionWatch"
                >
                  <Input />
                </Form.Item>

                <Form.Item
                  label="รายละเอียดอาหาร"
                  name="foodDetail"
                >
                  <Input />
                </Form.Item>

                <Form.Item
                  label="ผลการวินิจฉัย"
                  name="diagnosis"
                >
                  <Input.TextArea rows={3} />
                </Form.Item>

                <Form.Item
                  label="ผลการรักษา"
                  name="result"
                >
                  <Select>
                    <Option value="จำหน่าย">
                      จำหน่าย
                    </Option>
                    <Option value="รีเฟอร์">
                      รีเฟอร์
                    </Option>
                  </Select>
                </Form.Item>
              </>
            )
          }
        </Form.Item>

        {/* ================== ส่วนที่ 3 ================== */}
        <Form.Item shouldUpdate>
          {({ getFieldValue }) =>
            getFieldValue("result") === "รีเฟอร์" && (
              <>
                <Divider orientation="left">
                  ส่วนที่ 3 (รีเฟอร์)
                </Divider>

                <Form.Item
                  label="เคสนำส่งสี"
                  name="referColor"
                >
                  <Select>
                    <Option value="แดง">แดง</Option>
                    <Option value="เหลือง">เหลือง</Option>
                    <Option value="เขียว">เขียว</Option>
                  </Select>
                </Form.Item>

                <Form.Item
                  label="โรงพยาบาล"
                  name="hospital"
                >
                  <Input />
                </Form.Item>

                <Form.Item
                  label="ทีมที่นำส่ง"
                  name="team"
                >
                  <Input />
                </Form.Item>
              </>
            )
          }
        </Form.Item>

        <Button type="primary" htmlType="submit">
          บันทึก
        </Button>

        {savedInfo && (
          <div style={{ marginTop: 16, color: "green" }}>
            {savedInfo}
          </div>
        )}
      </Form>
    </Card>
    </div >
  );
}
