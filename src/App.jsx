import { useState } from "react";
import Navbar from "./components/Navbar";
import Dashboard from "./components/Dashboard";
import Transactions from "./components/Transactions";
import Insights from "./components/Insights";

function App() {
  const [dark, setDark] = useState(false);

  return (
    <div style={{ 
      background: dark ? "black" : "white", 
      color: dark ? "white" : "black",
      minHeight: "100vh"
    }}>
      <button onClick={() => setDark(!dark)}>Toggle Mode</button>

      <Navbar />
      <Dashboard />
      <Transactions />
      <Insights />
    </div>
  );
}

export default App;