import { useContext, useState } from "react";
import { AuthContext } from "../context/AuthContext.jsx";
import './loginform.css';

export default function LoginForm() {
  const { login } = useContext(AuthContext);
  const [form, setForm] = useState({ email: "", password: "" });

  async function handleSubmit(e) {
    e.preventDefault();
    await login(form.email, form.password);
  }

  return (
    <div className="log1">
      <div className="card"></div>
      <div className="cover">
        <div className="card1">
          <form onSubmit={handleSubmit} className="loginForm">
            <input id="logEmail" type="email" placeholder="Email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} required />
            <input id="logPassword" type="password" placeholder="Password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} required />
            <button className="Login" type="submit">Login</button>
          </form>
        </div>
      </div>
    </div>
  );
}