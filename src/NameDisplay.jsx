import { useState } from "react";

export default function NameDisplay() {
  // State to store the name typed by the user
  const [name, setName] = useState("");

  return (
    <div style={styles.card}>
      <h1 style={styles.title}>Name Display</h1>

      {/* Input field */}
      <input
        type="text"
        placeholder="Type your name..."
        value={name}
        onChange={(e) => setName(e.target.value)}
        style={styles.input}
      />

      {/* Display the name live */}
      <p style={styles.output}>
        {name ? `Hello, ${name}! 👋` : "Start typing above..."}
      </p>
    </div>
  );
}

// Inline CSS styles
const styles = {
card: {
  /* width: 320, */  // ❌ remove this
  padding: 24,
  borderRadius: 16,
  boxShadow: "0 8px 30px rgba(0,0,0,0.08)",
  background: "white",
  display: "grid",
  gap: 16,
  justifyItems: "center",
  textAlign: "center",  // ✅ helps center content
},

  title: { margin: 0, fontSize: 24 },
  input: {
    width: "100%",
    padding: "10px 12px",
    fontSize: 16,
    border: "1px solid #ccc",
    borderRadius: 8,
  },
  output: {
    fontSize: 18,
    fontWeight: 500,
    color: "#333",
  },
};
