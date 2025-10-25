import { BrowserRouter, Route, Routes } from "react-router-dom";
import "./App.css";
import Navbar from "./components/Navbar.jsx";
import ProtectedRoute from "./components/ProtectedRoute.jsx";
import Appointments from "./pages/Appointments.jsx";
import Home from "./pages/Home.jsx";
import Login from "./pages/Login.jsx";
import Register from "./pages/Register.jsx";
import Teachers from "./pages/Teachers.jsx";
import './app.css'

export default function App() {
  return (
    <BrowserRouter >
      <Navbar />
      <Routes >
        <Route id="home" path="/" element={<Home />} />
        <Route id="login" path="/login" element={<Login />} />
        <Route id="register" path="/register" element={<Register />} />
        <Route
          path="/teachers"
          element={
            <ProtectedRoute>
              <Teachers />
            </ProtectedRoute>
          }
        />
        <Route
          path="/appointments"
          element={
            <ProtectedRoute>
              <Appointments />
            </ProtectedRoute>
          }
        />
      </Routes>
    </BrowserRouter>
  );
}