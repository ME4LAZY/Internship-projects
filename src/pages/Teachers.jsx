import React, { useEffect, useState } from "react";
import api from "../api/axiosConfig.js";

export default function Teachers() {
  const [teachers, setTeachers] = useState([]);

  useEffect(() => {
    api.get("/teachers").then((res) => setTeachers(res.data));
  }, []);

  return (
    <div>
      <h2>Teachers</h2>
      {teachers.map((t) => (
        <div key={t._id}>
          <strong>{t.name}</strong> — {t.department}
        </div>
      ))}
    </div>
  );
}