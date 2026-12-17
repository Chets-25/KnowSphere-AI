import { useEffect, useState } from "react";
import axios from "axios";

function Documents() {
  const [documents, setDocuments] = useState([]);

  useEffect(() => {
    const token = localStorage.getItem("token");

    axios
      .get("http://localhost:5000/api/documents", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })
      .then((response) => {
        setDocuments(response.data.documents);
        console.log("Documents:", response.data);
      })
      .catch((error) => {
        console.log("Error:", error.response?.data?.message);
      });
  }, []);

  return (
    <div className="main-content">
      <h1>My Documents</h1>
      <p>Upload and manage your research documents.</p>

      {documents.map((document) => (
        <p key={document._id}>{document.filename}</p>
      ))}
    </div>
  );
}

export default Documents;
