import { useEffect, useState } from "react";
import "./App.css";
import { Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Sidebar from "./components/Sidebar";
import Dashboard from "./pages/Dashboard";
import Documents from "./pages/Documents";
import Research from "./pages/Research";
import ChatHistory from "./pages/ChatHistory";
import Settings from "./pages/Settings";

function App() {
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(function () {
    fetch("http://localhost:5000/")
      .then(function (response) {
        return response.json();
      })
      .then(function (data) {
        setMessage(data.message);
        setLoading(false);
      })
      .catch(function (error) {
        console.log("Error:", error);
        setError("Unable to connect to backend.");
        setLoading(false);
      });
  }, []);

  return (
    <div className="app">
      <Navbar />

      <div className="main-layout">
        <Sidebar />

        <Routes>
          <Route
            path="/"
            element={
              <Dashboard message={message} loading={loading} error={error} />
            }
          />

          <Route path="/documents" element={<Documents />} />

          <Route path="/research" element={<Research />} />

          <Route path="/history" element={<ChatHistory />} />

          <Route path="/settings" element={<Settings />} />
        </Routes>
      </div>
    </div>
  );
}

export default App;
