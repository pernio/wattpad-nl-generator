import { useMemo, useState, useEffect } from "react";
import "./styles/App.css";
import Navbar from "./components/navbar";
import messagesData from "./messages";
import PreviewBox from "./components/previewBox";

const categoryMap = { "Read in": 0, "Write in": 1, "Party": 2 };
const announcementMap = { "Eerste aankondiging": 0, "Tweede aankondiging": 1, "Dag zelf": 2 };

function App() {
  const [category, setCategory] = useState("Read in");
  const [announcement, setAnnouncement] = useState("Eerste aankondiging");
  const [theme, setTheme] = useState("light");
  const [editableMessage, setEditableMessage] = useState(""); // editable preview content

  const WEBHOOK_URL = process.env.REACT_APP_DISCORD_WEBHOOK || null;

  // Detect system preference on mount
  useEffect(() => {
    const darkQuery = window.matchMedia("(prefers-color-scheme: dark)");
    setTheme(darkQuery.matches ? "dark" : "light");

    const handler = (e) => setTheme(e.matches ? "dark" : "light");
    darkQuery.addEventListener("change", handler);
    return () => darkQuery.removeEventListener("change", handler);
  }, []);

  // compute selected message
  const selectedMessageObj = useMemo(() => {
    const categoryIdx = categoryMap[category];
    const announcementIdx = announcementMap[announcement];
    return messagesData.find(
      (m) => m.category === categoryIdx && m.announcement === announcementIdx
    );
  }, [category, announcement]);

  // Update editable message when selection changes
  useEffect(() => {
    if (selectedMessageObj) {
      setEditableMessage(selectedMessageObj.message);
    } else {
      setEditableMessage("");
    }
  }, [selectedMessageObj]);

  const sendMessage = async () => {
    if (!editableMessage.trim()) {
      alert("Message is empty!");
      return;
    }
    if (!WEBHOOK_URL) {
      alert("No webhook provided");
      return;
    }
    try {
      await fetch(WEBHOOK_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ content: editableMessage }),
      });
      alert("Message sent!");
    } catch (error) {
      console.error("Error sending message:", error);
      alert("Failed to send message.");
    }
  };

  const toggleTheme = () => setTheme((prev) => (prev === "light" ? "dark" : "light"));

  return (
    <div className="App" data-theme={theme}>
      <Navbar />
      <div style={{display: "flex", flex: 1, flexDirection: "row"}}>
        <div style={{display: "flex", flexDirection: "column", justifyContent: "center", padding: 20, paddingLeft: 50, rowGap: 20}}>
          <div style={{ display: "flex", flexDirection: "column", rowGap: 10 }}>
            <label>Categorie:</label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              style={{ padding: 6, borderRadius: 6 }}
            >
              <option>Read in</option>
              <option>Write in</option>
              <option>Party</option>
            </select>
          </div>

          <div style={{ display: "flex", flexDirection: "column", rowGap: 10 }}>
            <label>Tijd / Aankondiging:</label>
            <select
              value={announcement}
              onChange={(e) => setAnnouncement(e.target.value)}
              style={{ padding: 6, borderRadius: 6 }}
            >
              <option>Eerste aankondiging</option>
              <option>Tweede aankondiging</option>
              <option>Dag zelf</option>
            </select>
          </div>
          <button
            onClick={sendMessage}
            style={{
              padding: "10px 20px",
              borderRadius: "8px",
              cursor: "pointer",
              marginRight: "auto"
            }}
          >
            Send
          </button>
        </div>
        <div style={{display: "flex", flex: 1, justifyContent: "end", alignItems: "center"}}>
          <PreviewBox editableMessage={editableMessage} setEditableMessage={setEditableMessage} theme={theme} />
        </div>
      </div>

      <div style={{ display: "flex", justifyContent: "flex-end", margin: 10, position: "absolute", top: 30, right: 30 }}>
        <button
          onClick={toggleTheme}
          style={{ padding: "6px 10px", borderRadius: 6, cursor: "pointer" }}
        >
          Switch to {theme === "light" ? "Dark" : "Light"} Mode
        </button>
      </div>
    </div>
  );
}

export default App;
