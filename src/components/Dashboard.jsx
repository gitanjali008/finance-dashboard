import { useState } from "react";
import { LineChart, Line, XAxis, YAxis, Tooltip, PieChart, Pie } from "recharts";

function Dashboard() {
  const [transactions] = useState([
    { id: 1, amount: 5000, type: "income", month: "Apr" },
    { id: 2, amount: 200, type: "expense", month: "Apr" },
    { id: 3, amount: 1000, type: "expense", month: "Apr" },
  ]);

  const income = transactions
    .filter((t) => t.type === "income")
    .reduce((a, b) => a + b.amount, 0);

  const expense = transactions
    .filter((t) => t.type === "expense")
    .reduce((a, b) => a + b.amount, 0);

  const balance = income - expense;

  // Chart Data
  const chartData = [
    { name: "Income", value: income },
    { name: "Expense", value: expense },
  ];

  return (
    <div>
      {/* Cards */}
      <div style={{ display: "flex", gap: "20px", marginTop: "20px" }}>
        <div style={{ background: "lightgreen", padding: "20px" }}>
          <h3>Balance</h3>
          <p>₹ {balance}</p>
        </div>

        <div style={{ background: "lightblue", padding: "20px" }}>
          <h3>Income</h3>
          <p>₹ {income}</p>
        </div>

        <div style={{ background: "salmon", padding: "20px" }}>
          <h3>Expense</h3>
          <p>₹ {expense}</p>
        </div>
      </div>

      {/* Charts */}
      <div style={{ display: "flex", gap: "40px", marginTop: "30px" }}>
        
        <LineChart width={300} height={200} data={transactions}>
          <XAxis dataKey="month" />
          <YAxis />
          <Tooltip />
          <Line type="monotone" dataKey="amount" />
        </LineChart>

        <PieChart width={300} height={200}>
          <Pie data={chartData} dataKey="value" nameKey="name" />
        </PieChart>

      </div>
    </div>
  );
}

export default Dashboard;