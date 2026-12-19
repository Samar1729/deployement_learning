import { useState } from "react";
import { useEffect } from "react";
import "./App.css";

function App() {
  const [msg, setMsg] = useState("");

  useEffect(() => {
    fetch("http://localhost:4001/api/message")
      .then((res) => res.json())
      .then((data) => {
        setMsg(data.message);
      });
  }, []);

  return (
    <>
      <h1>{msg} this is the code we received from backend</h1>
    </>
  );
}

export default App;
