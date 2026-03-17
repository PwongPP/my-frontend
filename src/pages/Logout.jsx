import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

function Logout() {
  const navigate = useNavigate();

  useEffect(() => {
    // ลบ token
    localStorage.removeItem("token");

    // เด้งกลับหน้า login
    navigate("/");
  }, []);

  return <p>กำลังออกจากระบบ...</p>;
}

export default Logout;