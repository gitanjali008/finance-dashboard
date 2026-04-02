import { useState } from "react";

function Transactions() {
  const [transactions] = useState([
    { id: 1, date: "2026-04-01", amount: 5000, type: "income" },
    { id: 2, date: "2026-04-02", amount: 200, type: "expense" },
    { id: 3, date: "2026-04-03", amount: 1000, type: "expense" },
  ]);

  const [filter, setFilter] = useState("all");
  const [role, setRole] = useState("viewer");

  const filteredData =
    filter === "all"
      ? transactions
      : transactions.filter((t) => t.type === filter);

  return (
    <div style={{ marginTop: "30px" }}>
      <h2>Transactions</h2>

      {/* Role Selection */}
      <select onChange={(e) => setRole(e.target.value)}>
        <option value="viewer">Viewer</option>
        <option value="admin">Admin</option>
      </select>

      {/* Filter Buttons */}
      <div style={{ marginTop: "10px" }}>
        <button onClick={() => setFilter("all")}>All</button>
        <button onClick={() => setFilter("income")}>Income</button>
        <button onClick={() => setFilter("expense")}>Expense</button>
      </div>

      {/* Admin Button */}
      {role === "admin" && (
        <button style={{ marginTop: "10px" }}>+ Add Transaction</button>
      )}

      {/* Transactions List */}
      {filteredData.map((t) => (
        <div
          key={t.id}
          style={{
            border: "1px solid gray",
            padding: "10px",
            marginTop: "10px",
          }}
        >
          <p>Date: {t.date}</p>
          <p>Amount: ₹ {t.amount}</p>
          <p>Type: {t.type}</p>
        </div>
      ))}
    </div>
  );
}

export default Transactions;