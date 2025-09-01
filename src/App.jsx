import NameDisplay from "./NameDisplay";

export default function App() {
  return (
    <main style={pageStyles}>
      <NameDisplay />
    </main>
  );
}

const pageStyles = {
  minHeight: "100vh",
  minWidth: "100vh",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  background: "#f9fafb",
  fontFamily: "system-ui, sans-serif",
};


