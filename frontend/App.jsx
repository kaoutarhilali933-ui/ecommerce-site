import { useEffect, useState } from "react";

function App() {
  const [message, setMessage] = useState("");

  useEffect(() => {
    fetch("http://localhost:3001")
      .then((res) => res.text())
      .then((data) => setMessage(data))
      .catch((err) => console.error(err));
  }, []);

  return (
    <div style={{ padding: "40px", fontSize: "20px" }}>
      <h1>Front React</h1>
      <p>Message du backend :</p>
      <strong>{message}</strong>
    </div>
  );
}

export default App;