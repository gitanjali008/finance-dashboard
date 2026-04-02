import { useState } from "react";

function Insights() {
  const [transactions] = useState([
    { id: 1, amount: 5000, type: "income", category: "Salary" },
    { id: 2, amount: 200, type: "expense", category: "Food" },
    { id: 3, amount: 1000, type: "expense", category: "Shopping" },
    { id: 4, amount: 800, type: "expense", category: "Food" },
  ]);

  // Find highest expense category
  const categoryTotals = {};

  transactions.forEach((t) => {
    if (t.type === "expense") {
      categoryTotals[t.category] =
        (categoryTotals[t.category] || 0) + t.amount;
    }
  });

  let maxCategory = "";
  let maxAmount = 0;

  for (let key in categoryTotals) {
    if (categoryTotals[key] > maxAmount) {
      maxAmount = categoryTotals[key];
      maxCategory = key;
    }
  }

  return (
    <div style={{ marginTop: "30px" }}>
      <h2>Insights</h2>

      <div style={{ background: "#eee", padding: "20px", marginTop: "10px" }}>
        <p>Highest Spending Category: {maxCategory}</p>
        <p>Amount: ₹ {maxAmount}</p>
      </div>
    </div>
  );
}

export default Insights;