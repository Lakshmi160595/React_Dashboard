import React, { useEffect, useState } from "react";
import API from "../services/api";

function Dashboard() {
  const [message, setMessage] = useState("");

  useEffect(() => {
    API.get("/dashboard")
      .then((res) => {
        setMessage(res.data.message);
      })
      .catch((err) => {
        console.log(err);
      });
  }, []);

  return (
    <div>
      <h2>Dashboard</h2>
      <p>{message}</p>
    </div>
  );
}

export default Dashboard;

