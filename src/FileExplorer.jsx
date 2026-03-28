import { useState } from "react";
// 1. Tauri ke Dialog plugin se 'save' aur 'open' function mangwaye
import { save, open } from "@tauri-apps/plugin-dialog";
// 2. Rust se baat karne ke liye invoke
import { invoke } from "@tauri-apps/api/core";

export default function FileExplorer() {
  const [fileContent, setFileContent] = useState(""); // Jo text hum file mein likhna chahte hain
  const [openedData, setOpenedData] = useState("");   // Jo file hum ne read ki hai uska data
  const [filePath, setFilePath] = useState("");       // Selected file ka rasta

  // --- FUNCTION: File Save Karna (CREATE) ---
  const handleSave = async () => {
    try {
      // a. Computer ka "Save As" dialog kholo
      const selectedPath = await save({
        filters: [{ name: "Text Files", extensions: ["txt"] }],
        defaultPath: "mubashar_notes.txt"
      });

      // b. Agar user ne path select kiya (cancel nahi kiya)
      if (selectedPath) {
        // c. Rust ko rasta aur data bhej do
        const response = await invoke("save_text_file", { 
          path: selectedPath, 
          content: fileContent 
        });
        alert(response);
      }
    } catch (err) {
      console.error("Save error:", err);
    }
  };

  // --- FUNCTION: File Open Karna (READ) ---
  const handleOpen = async () => {
    try {
      // a. Computer ka "Open File" dialog kholo
      const selectedPath = await open({
        multiple: false, // Ek waqt mein sirf ek file
        filters: [{ name: "Text Files", extensions: ["txt"] }]
      });

      if (selectedPath) {
        setFilePath(selectedPath);
        // b. Rust ko rasta bhej kar file ka data mangwao
        const data = await invoke("read_text_file", { path: selectedPath });
        setOpenedData(data);
      }
    } catch (err) {
      console.error("Open error:", err);
    }
  };

  return (
    <div style={{ padding: "20px", border: "1px solid #555", borderRadius: "8px", marginTop: "10px" }}>
      <h3>📁 File System Explorer</h3>

      {/* Write Section */}
      <section>
        <textarea 
          placeholder="Write something to save..." 
          value={fileContent} 
          onChange={(e) => setFileContent(e.target.value)}
          rows="4"
          style={{ width: "100%" }}
        />
        <br />
        <button onClick={handleSave} style={{ backgroundColor: "#4CAF50", color: "white" }}>
          💾 Save to Computer
        </button>
      </section>

      <hr />

      {/* Read Section */}
      <section>
        <button onClick={handleOpen} style={{ backgroundColor: "#2196F3", color: "white" }}>
          📂 Open File from Computer
        </button>
        
        {filePath && <p><small>Path: {filePath}</small></p>}
        
        {openedData && (
          <div style={{ backgroundColor: "#f4f4f4", padding: "10px", marginTop: "10px", color: "#333" }}>
            <strong>File Content:</strong>
            <pre>{openedData}</pre>
          </div>
        )}
      </section>
    </div>
  );
}