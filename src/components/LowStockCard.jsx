import { Card, Tag } from "antd";

export default function LowStockCard({ title, amount, status }) {
  return (
    <div className={`low-stock-item ${status}`}>
      <div className="low-stock-left">
        <div className="low-stock-title">{title}</div>
        <div className="low-stock-amount">คงเหลือ: {amount}</div>
      </div>

      <div className="low-stock-status">{status}</div>
    </div>
  );
}

