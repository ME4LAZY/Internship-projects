import { useContext, useState } from "react";
import { AuthContext } from "../context/AuthContext.jsx";
import './register.css';

export default function RegisterForm() {
  const { register } = useContext(AuthContext);
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    role: "student"
  });

  async function handleSubmit(e) {
    e.preventDefault();
    await register(form.name, form.email, form.password, form.role);
    alert("Registration successful. Please login.");
  }

  return (
    <div>
      <div></div>
      <div className="form-container"> 
        <form onSubmit={handleSubmit} className="registerForm">
      
          <input className="name" type="text" placeholder="Name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required />
          <input className="email" type="email" placeholder="Email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} required />
          <input className="Password" type="password" placeholder="Password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} required />
      
          <select value={form.role} onChange={(e) => setForm({ ...form, role: e.target.value })}>
            <option value="student">Student</option>
            <option value="teacher">Teacher</option>
          </select>

          <button className="btnSubmit" type="submit">Register</button>
        </form>
      </div>
    </div>
  );
}