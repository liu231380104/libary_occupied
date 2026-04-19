import React, { useState } from "react";
import api from "../../services/api";
import { useNavigate } from "react-router-dom";

const Register = () => {
  const [formData, setFormData] = useState({
    username: "",
    password: "",
  });
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await api.post("/auth/register", formData);
      setMessage(response.data.message);
      if (response.status === 201) {
        navigate("/login");
      }
    } catch (error) {
      setMessage(error.response?.data?.message || "注册失败");
    }
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        padding: "0 16px",
        boxSizing: "border-box",
      }}
    >
      <div
        style={{
          maxWidth: "400px",
          margin: "0 auto",
          padding: "20px",
          border: "1px solid #d8d2c9",
          borderRadius: "8px",
          backgroundColor: "#fcfbf8",
          boxSizing: "border-box",
          transform: "translateY(-14px)",
        }}
      >
        <h2 style={{ marginTop: 0 }}>用户注册</h2>
        <form onSubmit={handleSubmit}>
          <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "12px" }}>
            <label style={{ width: "64px", flexShrink: 0 }}>用户名:</label>
            <input
              type="text"
              name="username"
              value={formData.username}
              onChange={handleChange}
              required
              style={{ flex: 1, minWidth: 0, boxSizing: "border-box" }}
            />
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "12px" }}>
            <label style={{ width: "64px", flexShrink: 0 }}>密码:</label>
            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              required
              style={{ flex: 1, minWidth: 0, boxSizing: "border-box" }}
            />
          </div>
          <button type="submit" style={{ background: "#7f95a6", color: "#fff", border: "none", borderRadius: "6px", padding: "8px 14px", marginTop: "10px", cursor: "pointer" }}>注册</button>
        </form>
        {message && <p>{message}</p>}
        <p>
          <a href="/login">已有账号？登录</a>
        </p>
        <p>
          <a href="/admin-login">管理员登录</a>
        </p>
      </div>
    </div>
  );
};

export default Register;
