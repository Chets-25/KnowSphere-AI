import { useEffect, useState } from "react";
import "./App.css";
import Navbar from "./components/Navbar";
import Sidebar from "./components/Sidebar";

function App() {
  // Store the message received from backend
  const [message, setMessage] = useState("");

  // Get data from backend when the page loads
  useEffect(function () {
    fetch("http://localhost:5000/")
      .then(function (response) {
        return response.json();
      })
      .then(function (data) {
        setMessage(data.message);
      })
      .catch(function (error) {
        console.log("Error:", error);
      });
  }, []);

  return (
    <div className="app">
      <Navbar />

      <div className="main-layout">
        <Sidebar />

        <div className="main-content">
          <h1>KnowSphere AI</h1>
          <p>Your Intelligent Document Research Assistant</p>

          <div className="dashboard">
            <h2>Welcome to KnowSphere AI</h2>
            <p>{message}</p>

            <div className="stats">
              <div className="stat-card">
                <h3>0</h3>
                <p>Total Documents</p>
              </div>

              <div className="stat-card">
                <h3>0</h3>
                <p>Research Chats</p>
              </div>

              <div className="stat-card">
                <h3>0</h3>
                <p>Documents Processed</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
