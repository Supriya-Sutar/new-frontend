import React, { useState } from "react";
import axios from "axios";

function UploadAudio() {
  const [title, setTitle] = useState("");
  const [audioFile, setAudioFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const handleFileChange = (e) => setAudioFile(e.target.files[0]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!audioFile || !title) return setMessage("Please provide title and file.");

    const formData = new FormData();
    formData.append("title", title);
    formData.append("audio", audioFile); // Must match backend key

    try {
      setLoading(true);
      const res = await axios.post(
        "http://localhost:5000/api/audio",
        formData,
        { headers: { "Content-Type": "multipart/form-data" } }
      );
      setMessage("Upload successful! URL: " + res.data.audioUrl);
      setTitle("");
      setAudioFile(null);
    } catch (err) {
      setMessage("Upload failed: " + err.response?.data?.error || err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Lecture Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <input type="file" onChange={handleFileChange} accept="audio/*" />
        <button type="submit" disabled={loading}>
          {loading ? "Uploading..." : "Upload"}
        </button>
      </form>
      {message && <p>{message}</p>}
    </div>
  );
}

export default UploadAudio;
