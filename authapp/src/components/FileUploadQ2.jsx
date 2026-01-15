import { useState } from "react";

function FileUpload() {
  const [file, setFile] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const handleFileChange = (e) => {
    setFile(e.target.files[0]);
  };
  const handleUpload = async (e) => {
    e.preventDefault();

    if (!file) {
      setMessage("Plese Select a File first...");
      return;
    }

    const formData = new FormData();
    formData.append("file", file);
    setLoading(true);
    setMessage("");

    try {
      const resposne = await fetch("https://example.com/uploadfile", {
        method: "POST",
        body: formData,
      });

      if (resposne.ok) {
        setMessage("Fileis uploaded Succesfully");
      } else {
        setMessage("File upload Failed");
      }
    } catch (error) {
      setMessage("Smothing went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <h2>Uplpad file</h2>
      <form onSubmit={handleUpload}>
        <input type="file" onChange={handleFileChange} />
        <br></br>
        <button type="submimt" disabled={loading}>
          {loading ? "Uploading.." : "Upload"}
        </button>
      </form>

      {message && <p>{message}</p>}
    </div>
  );
}
export default FileUpload;
