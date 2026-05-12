import axios from "axios";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Signup() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const signupUser = async () => {
    try {
      await axios.post("http://localhost:5000/api/auth/signup", {
        name,
        email,
        password
      });

      alert("Signup Successful ✅ Please Login");
      navigate("/login");

    } catch (err) {
      alert("Signup Failed ❌");
    }
  };

  return (
    <div style={{ padding: 50 }}>
      <h2>Signup</h2>

      <input
        placeholder="Name"
        onChange={(e) => setName(e.target.value)}
        style={{ display: "block", margin: 10 }}
      />

      <input
        placeholder="Email"
        onChange={(e) => setEmail(e.target.value)}
        style={{ display: "block", margin: 10 }}
      />

      <input
        placeholder="Password"
        type="password"
        onChange={(e) => setPassword(e.target.value)}
        style={{ display: "block", margin: 10 }}
      />

      <button onClick={signupUser}>
        Signup
      </button>
    </div>
  );
}