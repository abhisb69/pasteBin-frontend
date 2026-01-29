import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";

export default function ViewPaste() {
  const { id } = useParams();
  const [content, setContent] = useState("");
  const [error, setError] = useState("");
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    fetch(`${import.meta.env.VITE_API_URL}/api/pastes/${id}`)
      .then(res => res.json())
      .then(data => {
        if (data.error) throw new Error(data.error);
        setContent(data.content);
      })
      .catch(err => setError(err.message));
  }, [id]);

  function copyContent() {
    navigator.clipboard.writeText(content);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  if (error) return <p style={{ textAlign: "center" }}>{error}</p>;

  return (
    <div style={styles.page}>
      <div style={styles.container}>
        <h2>View Paste</h2>

        <textarea
          readOnly
          value={content}
          style={styles.textarea}
        />

        <button onClick={copyContent}>
          {copied ? "Copied!" : "Copy All"}
        </button>
      </div>
    </div>
  );
}

const styles = {
  page: {
    minHeight: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    padding: "16px"
  },
  container: {
    width: "100%",
    maxWidth: "800px",
    display: "flex",
    flexDirection: "column",
    gap: "12px"
  },
  textarea: {
    width: "100%",
    minHeight: "300px",
    padding: "14px",
    fontFamily: "monospace"
  }
};
