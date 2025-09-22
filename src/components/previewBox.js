import { useRef, useEffect } from "react";

export default function PreviewBox({ editableMessage, setEditableMessage, theme }) {
  const textareaRef = useRef(null);

  // Adjust height based on content
  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = "auto"; // reset
      textareaRef.current.style.height = `${textareaRef.current.scrollHeight}px`;
    }
  }, [editableMessage]);

  return (
    <div style={{ width: "100%", maxWidth: 500, marginLeft: 50, marginRight: 50, marginBottom: 12, flexFlow: 1}}>
        <textarea
            ref={textareaRef}
            value={editableMessage}
            onChange={(e) => setEditableMessage(e.target.value)}
            style={{
              marginTop: 8,
              minHeight: 200,
              borderRadius: 8,
              border: "1px solid rgba(255,255,255,0.12)",
              background: theme === "dark" ? "rgba(0,0,0,0.35)" : "rgba(255,255,255,1)",
              padding: 12,
              fontFamily: "system-ui, -apple-system, 'Segoe UI', Roboto, 'Helvetica Neue', Arial",
              fontSize: 14,
              textAlign: "start",
              maxWidth: 600,
              width: "100%",
              color: theme === "dark" ? "white" : "black",
              resize: "none", // prevent manual resize to avoid conflict
              overflow: "hidden", // hide scrollbar
            }}
        />
    </div>
  );
}
