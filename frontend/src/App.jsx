import { useEffect, useState } from "react";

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
    <div>
      <h1>KnowSphere AI</h1>
      <p>{message}</p>
    </div>
  );
}

export default App;
